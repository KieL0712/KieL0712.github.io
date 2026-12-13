"""Chronological comparison for P(identified order later in same session | first cart)."""

import numpy as np
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import HistGradientBoostingClassifier, RandomForestClassifier
from sklearn.metrics import (
    average_precision_score,
    log_loss,
    roc_auc_score,
    brier_score_loss,
)
from threadpoolctl import threadpool_limits


def evaluate(db):
    c = db.sql("select * from carts order by moment,uid,sid").df()
    c["weekend"] = (c.weekend_day.isin([0, 6])).astype(int)
    c["sin"] = np.sin(c.hour_utc * np.pi / 12)
    c["cos"] = np.cos(c.hour_utc * np.pi / 12)
    for v in [
        "pages",
        "views",
        "paths",
        "searches",
        "scrolls",
        "selections",
        "promos",
        "sn",
    ]:
        c[v] = np.log1p(c[v])
    numeric = [
        "pages",
        "views",
        "paths",
        "searches",
        "scrolls",
        "selections",
        "promos",
        "sn",
        "elapsed",
        "sin",
        "cos",
        "weekend",
    ]
    categories = ["dev", "channel"]
    X = c[numeric + categories]
    y = c.y.to_numpy()

    def predict(train, test):
        # Fit every transformation inside this training window.
        preprocess = ColumnTransformer(
            [
                ("num", StandardScaler(), numeric),
                (
                    "cat",
                    OneHotEncoder(handle_unknown="ignore", sparse_output=False),
                    categories,
                ),
            ]
        )
        a = preprocess.fit_transform(X[train])
        b = preprocess.transform(X[test])
        scores = {"Base rate": np.full(test.sum(), y[train].mean())}
        for name, m in [
            ("Logistic", LogisticRegression(C=0.25, max_iter=1000)),
            (
                "Forest",
                RandomForestClassifier(
                    n_estimators=240,
                    min_samples_leaf=25,
                    max_features=0.6,
                    random_state=13,
                    n_jobs=3,
                ),
            ),
            (
                "Boosting",
                HistGradientBoostingClassifier(
                    learning_rate=0.05,
                    max_leaf_nodes=9,
                    max_iter=100,
                    l2_regularization=3,
                    min_samples_leaf=45,
                    early_stopping=False,
                    random_state=13,
                ),
            ),
        ]:
            scores[name] = m.fit(a, y[train]).predict_proba(b)[:, 1]
        return scores

    def metrics(obs, prob):
        return dict(
            loss=log_loss(obs, prob),
            brier=brier_score_loss(obs, prob),
            ap=average_precision_score(obs, prob),
            auc=roc_auc_score(obs, prob),
        )

    def split(start, end):
        # Exclude sessions still open at the origin. Users may return, IDs never enter X.
        train = (c.last_d < pd.Timestamp(start)).to_numpy()
        test = (
            (c.moment >= pd.Timestamp(start))
            & (c.moment < pd.Timestamp(end))
            & (c.last_d < pd.Timestamp(end))
        ).to_numpy()
        assert c.last_d[train].max() < c.moment[test].min().normalize()
        return train, test

    records = []
    with threadpool_limits(limits=1):
        for start in pd.date_range("2020-12-21", periods=3, freq="7D"):
            tr, te = split(start, start + pd.Timedelta(days=7))
            for name, p in predict(tr, te).items():
                records.append(
                    dict(
                        model=name,
                        start=str(start.date()),
                        train=int(tr.sum()),
                        n=int(te.sum()),
                        **metrics(y[te], p)
                    )
                )
        scores = pd.DataFrame(records)
        scores.to_csv("results/validation.csv", index=False)
        cv = scores.groupby("model").loss.mean().sort_values()
        winner = cv.index[0]
        tr, te = split("2021-01-11", "2021-01-25")
        pred = predict(tr, te)
    summary = []
    for name, p in pred.items():
        summary.append(dict(model=name, cv=cv[name], **metrics(y[te], p)))
    pd.DataFrame(summary).to_csv("results/holdout.csv", index=False)
    p = pred[winner]
    obs = y[te]
    bins = pd.DataFrame(dict(p=p, y=obs))
    bins["band"] = pd.qcut(bins.p, 10, duplicates="drop")
    cal = (
        bins.groupby("band", observed=True)
        .agg(
            n=("p", "size"), pred=("p", "mean"), rate=("y", "mean"), orders=("y", "sum")
        )
        .to_dict("records")
    )
    # Paired test loss differences resampled by pseudo-user, preserving repeat sessions.
    loss = lambda a: -(obs * np.log(a) + (1 - obs) * np.log1p(-a))
    ids = c.uid[te].to_numpy()
    rng = np.random.default_rng(229)

    def compare(name):
        g = (
            pd.DataFrame(dict(uid=ids, delta=loss(p) - loss(pred[name])))
            .groupby("uid")
            .delta.agg(["sum", "size"])
            .to_numpy()
        )
        idx = rng.integers(len(g), size=(2000, len(g)))
        vals = g[:, 0][idx].sum(axis=1) / g[:, 1][idx].sum(axis=1)
        return [
            float(np.mean(loss(p) - loss(pred[name]))),
            *np.quantile(vals, [0.025, 0.975]),
        ]

    unseen = ~c.uid[te].isin(c.uid[tr]).to_numpy()
    return dict(
        rows=summary,
        folds=records,
        train=int(tr.sum()),
        n=int(te.sum()),
        yes=int(obs.sum()),
        users=len(set(ids)),
        winner=winner,
        cal=cal,
        unseen=int(unseen.sum()),
        unseenLoss=log_loss(obs[unseen], p[unseen]),
        ci={k: compare(k) for k in pred if k != winner},
    )
