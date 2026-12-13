"""Run from the GEMASTIK project root: python insights/validation.py
Requires pandas, openpyxl, numpy, scikit-learn. Results are screening metrics.
"""
from pathlib import Path
import numpy as np
import pandas as pd
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.model_selection import GroupKFold
from sklearn.metrics import average_precision_score
from threadpoolctl import threadpool_limits

out = Path(__file__).resolve().parent
path = next((out.parent/'data').glob('*4g.xlsx'))
df = pd.read_excel(path, header=None, skiprows=2, usecols=[0, 7, 8, 9, 10])
df.columns = ['id', 'province', 'area', 'settled', 'coverage']
df = df.dropna(subset=['id']).reset_index(drop=True)
assert df.id.is_unique and df.notna().all().all()
assert df.area.gt(0).all() and df.settled.ge(0).all()
assert df.coverage.between(-.0001,1.0001).all()
assert len(df)==81827 and df.province.nunique()==34
df['prefix']=df.id.str.split('%').str[0]
print('Cross-province prefixes:',(df.groupby('prefix').province.nunique()>1).sum())
# Use only geography. No measured cellular signal, location IDs or place names.
X = np.column_stack([np.log1p(df.area),np.log1p(df.settled),df.settled/df.area])
y = df.coverage.lt(.9).to_numpy(dtype=int)
pred = np.full(len(y),np.nan)
folds = np.zeros(len(y),int)
with threadpool_limits(limits=1):
    for i, (train,test) in enumerate(GroupKFold(5).split(X,y,df.province),1):
        assert set(df.province[train]).isdisjoint(df.province[test])
        train=train[~df.prefix.iloc[train].isin(df.prefix.iloc[test]).to_numpy()]
        model=HistGradientBoostingClassifier(max_iter=100,max_leaf_nodes=15,
            min_samples_leaf=50,learning_rate=.07,early_stopping=False,random_state=42)
        model.fit(X[train],y[train])
        pred[test]=model.predict_proba(X[test])[:,1]
        folds[test]=i
assert np.isfinite(pred).all() and folds.min()==1
records=[]
for name, part in df.groupby('province'):
    ix=part.index.to_numpy()
    assert len(set(folds[ix]))==1
    base=y[ix]
    # Allocate the same share to each province. Stable ID ties are independent of y.
    for pct in (5,10,20,30):
        n=int(np.ceil(len(ix)*pct/100))
        def hits(scores):
            order=np.lexsort((part.id.to_numpy(),-scores))
            return int(base[order[:n]].sum())
        records.append(dict(province=name,fold=folds[ix[0]],budget_pct=pct,
            records=len(ix),low=int(base.sum()),checked=n,
            model=hits(pred[ix]),area=hits(part.area.to_numpy()),
            expected_random=n*base.mean(),
            average_precision=average_precision_score(base,pred[ix]) if base.any() else None))
res=pd.DataFrame(records)
assert (res.groupby('budget_pct').records.sum()==len(df)).all()
res.round(6).to_csv(out/'validation.csv',index=False)
print(res.groupby('budget_pct')[['records','low','checked','model','area','expected_random']].sum())
for p,group in res.groupby('budget_pct'):
    print(p,'better / tied / worse:',(group.model>group.area).sum(),(group.model==group.area).sum(),(group.model<group.area).sum())
