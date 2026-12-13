"""Accounting decomposition, user-cluster uncertainty, and prospective test sizing."""

import itertools
import numpy as np
import pandas as pd
from scipy.stats import norm


def decompose(x):
    # Matrix per period: sessions, checkout sessions, converted sessions, revenue.
    v = x.astype(float).copy()
    v[..., 1:] = x[..., 1:] / x[..., :-1]
    out = np.zeros_like(v[..., 0, :])
    for perm in itertools.permutations(range(4)):
        z = v[..., 0, :].copy()
        for i in perm:
            prev = z.prod(axis=-1)
            z[..., i] = v[..., 1, i]
            out[..., i] += z.prod(axis=-1) - prev
    out /= 24
    assert np.allclose(out.sum(axis=-1), x[..., 1, 3] - x[..., 0, 3])
    return out


def decision(db):
    # Compress identical user vectors before drawing multinomial cluster samples.
    a = db.sql(
        """select uid,(d>=date '2021-01-11')::int period,count(*) s,count(ck) c,count(buy) b,sum(rev) r
      from sess where d>=date '2020-12-28' group by 1,2 order by 1,2"""
    ).df()
    A = (
        a.pivot(index="uid", columns="period", values=["s", "c", "b", "r"])
        .fillna(0)
        .to_numpy()
        .reshape(-1, 4, 2)
        .transpose(0, 2, 1)
    )
    vectors, weights = np.unique(A.reshape(-1, 8), axis=0, return_counts=True)
    rng = np.random.default_rng(658)
    draws = (rng.multinomial(len(A), weights / len(A), size=2000) @ vectors).reshape(
        -1, 2, 4
    )
    point = A.sum(axis=0)
    effects = decompose(point)
    low, high = np.quantile(decompose(draws), [0.025, 0.975], axis=0)
    factors = [
        "Sessions",
        "Checkout reach",
        "Checkout completion",
        "Value per converted session",
    ]
    drivers = [
        dict(name=n, delta=x, lo=l, hi=h)
        for n, x, l, h in zip(factors, effects, low, high)
    ]
    pd.DataFrame(drivers).to_csv("results/drivers.csv", index=False)
    cohort = (
        db.sql("""with trial as (select * from sess where ck is not null
       qualify row_number() over(partition by uid order by ck,sid)=1)
       select count(*) users,count(buy) buyers,sum(rev) revenue from trial""")
        .df()
        .iloc[0]
        .to_dict()
    )
    p = cohort["buyers"] / cohort["users"]
    grid = []
    for pp in range(1, 9):
        q = p + pp / 100
        mid = (p + q) / 2
        per_arm = int(
            np.ceil(
                (
                    (
                        norm.ppf(0.975) * np.sqrt(2 * mid * (1 - mid))
                        + norm.ppf(0.8) * np.sqrt(p * (1 - p) + q * (1 - q))
                    )
                    / (q - p)
                )
                ** 2
            )
        )
        grid.append(
            dict(
                pp=pp,
                per_arm=per_arm,
                extra=cohort["users"] * (q - p),
                value=cohort["revenue"] / p * (q - p),
            )
        )
    pd.DataFrame(grid).to_csv("results/planning.csv", index=False)
    return dict(periods=point.tolist(), drivers=drivers, trial=cohort, grid=grid)
