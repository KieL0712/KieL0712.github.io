"""Run with python -m unittest discover -s tests -v from the repository root."""

from pathlib import Path
import unittest
import json
import pandas as pd
import numpy as np
from src.decision import decompose

data = json.loads(
    Path("data.js").read_text().removeprefix("window.STORE=").rstrip(";\n")
)
D = pd.DataFrame(data["daily"][1], columns=data["daily"][0])


class Storebook(unittest.TestCase):
    def test_daily(self):
        pd.testing.assert_frame_equal(
            D, pd.read_csv("results/daily.csv"), check_dtype=False
        )
        self.assertEqual(len(D), 56 * 3 * 5)
        self.assertFalse(D.duplicated(["d", "dev", "channel"]).any())
        self.assertEqual(D.sessions.sum(), 229956)
        self.assertEqual(D.revenue.sum(), 221843)
        self.assertEqual(D.orders.sum(), 3235)

    def test_funnels(self):
        for keys in [
            ["sessions", "views", "view_cart", "view_cart_checkout", "full_path"],
            ["sessions", "checkouts", "payment", "converted"],
            ["orders", "converted", "full_path"],
        ]:
            self.assertTrue((np.diff(D[keys], axis=1) <= 0).all())
        self.assertEqual(D.converted.sum() - D.full_path.sum(), 772)

    def test_coverage(self):
        q = pd.read_csv("results/quality.csv")
        self.assertEqual(q.events.sum(), 4295584)
        self.assertEqual(q.raw_revenue.sum(), 362165)
        self.assertEqual(q.identified_orders.sum(), data["audit"]["allOrders"])
        self.assertEqual(q[q.d.isin(D.d)].missing_positive_id.sum(), 0)
        self.assertEqual(
            q.query("d>='2020-11-21' & d<='2020-11-24'").cart_events.sum(), 0
        )

    def test_shapley(self):
        dates = sorted(D.d.unique())
        v = np.array(
            [
                D.loc[
                    D.d.isin(k), ["sessions", "checkouts", "converted", "revenue"]
                ].sum()
                for k in [dates[-28:-14], dates[-14:]]
            ]
        )
        np.testing.assert_equal(data["decision"]["periods"], v)
        np.testing.assert_allclose(
            decompose(v), [r["delta"] for r in data["decision"]["drivers"]]
        )
        self.assertAlmostEqual(sum(decompose(v)), 19346)
        np.testing.assert_allclose(decompose(v[::-1]), -decompose(v))

    def test_customer_scope(self):
        c = data["customers"]
        self.assertEqual([len(x) for x in c["cohorts"]], list(range(8, 0, -1)))
        self.assertEqual(sum(x[0] for x in c["cohorts"]), data["audit"]["users"])
        self.assertEqual(sum(x["n"] for x in c["segments"]), c["buyers"])
        self.assertEqual(sum(x["total"] for x in c["segments"]), D.revenue.sum())
        self.assertEqual(sum(x["again"] for x in c["segments"]), c["repeat"])

    def test_model(self):
        m = data["model"]
        self.assertEqual(m["winner"], min(m["rows"], key=lambda r: r["cv"])["model"])
        self.assertEqual(sum(c["n"] for c in m["cal"]), m["n"])
        self.assertEqual(sum(c["orders"] for c in m["cal"]), m["yes"])
        self.assertEqual(m["n"], 2268)
        self.assertLess(m["ci"]["Base rate"][2], 0)
        self.assertTrue(m["ci"]["Boosting"][1] < 0 < m["ci"]["Boosting"][2])

    def test_pairs(self):
        d = data["discovery"]
        self.assertEqual(len(d["pairs"]), 8)
        for r in d["pairs"]:
            self.assertLess(r["holm"], 0.05)
            self.assertAlmostEqual(
                r["lift"], r["both"] * d["pairN"] / r["na"] / r["nb"]
            )
            self.assertLessEqual(r["both"], min(r["na"], r["nb"]))

    def test_experiment(self):
        grid = data["decision"]["grid"]
        self.assertEqual(grid[2]["per_arm"], 4336)
        self.assertTrue(np.all(np.diff([x["per_arm"] for x in grid]) < 0))

    def test_no_user_data(self):
        for path in Path("results").glob("*.csv"):
            self.assertTrue(
                set(pd.read_csv(path, nrows=0).columns).isdisjoint(
                    {"uid", "sid", "tx", "eid", "url", "paramtx"}
                )
            )
