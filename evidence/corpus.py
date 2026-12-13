"""Reproduce the BSPS dashboard aggregates using Python 3.10 or newer.
Run from the BSPS project root:
python corpus.py --raw Coding/bsps_youtube_komentar.csv --quarterly Coding/output/T5_tren_kuartal.csv --out aggregate

Filters follow section A of sentimen_bsps_lengkap_4.ipynb.
Sentiment counts come from its published tables, not keyword matching.
No raw comment or account data is written.
"""
import csv
import re
import unicodedata
from collections import Counter, defaultdict
from pathlib import Path
from hashlib import sha256
from argparse import ArgumentParser
from datetime import datetime

HERE = Path(__file__).resolve().parent
SOURCE = HERE.parent / 'Coding'
OFFTOPIC = re.compile('welsh\\s*pony|welshpony|novice supreme|horseshow|horse show|\\bhindu\\b|mandir|mahalaya|\\bbaps\\b|swaminaray|darshan|super league|psim|psbs|sepak ?bola|\\bliga\\b|bitcoin|kripto|crypto|saham|motor listrik|deposito|\\bbpr\\b|single salary|gaji pns|tunjangan kinerja|psikotes|\\bsoal\\b|\\btiu\\b|\\bskd\\b|\\bskb\\b|\\bcpns\\b|kedinasan|\\bsnbt\\b|wawancara kerja|rekrutmen mitra|pendamping desa|ayam petelur|sensus ekonomi|regsosek|e-sppt|\\bpbb\\b|insentif|guru honorer|debat capres|galon|uang receh|recehan|trading|forex|\\bjudi\\b', re.I)
STYLED = re.compile('[\\U0001D400-\\U0001D7FF]')
JB = re.compile('\\b[a-z]{2,}\\s?\\d?[48]d\\b|\\b\\w*168\\b|\\b\\w*88\\b(?!\\s*juta)', re.I)
JK = re.compile('\\bgacor\\b|\\bmaxwin\\b|max win|\\bscatter\\b|slot|\\brtp\\b|pragmatic|mahjong|olympus|\\bzeus\\b|rungkad|jp paus|pecah perkalian|gates of|\\bwd\\b|\\bdepo\\b|\\bpgsoft\\b|situs|gampang menang|pasti jp', re.I)
PROMO = re.compile('https?://|www\\.|wa\\.me|t\\.me|bit\\.ly|youtu\\.?be|chat admin|admin wa|\\bpromo\\b|\\bdiskon\\b|cashback|free ongkir|ready stok|order via|\\b08\\d{8,}\\b|\\b\\+?62\\d{9,}\\b', re.I)
NONLAT = re.compile('[\\u0600-\\u06FF\\u0900-\\u097F\\u0980-\\u09FF\\u0A80-\\u0AFF\\u0B80-\\u0BFF\\u0E00-\\u0E7F\\u4E00-\\u9FFF]')
IDS_KUAT = re.compile('\\b(yang|yg|dan|atau|saya|sy|aku|kamu|kita|kami|mereka|tidak|tdk|tak|nggak|ngga|gak|gk|ga|enggak|engga|bukan|belum|jangan|ini|itu|untuk|utk|dengan|dgn|ada|juga|sudah|udah|sdh|akan|bisa|mau|ingin|mana|apa|bagaimana|gimana|kenapa|mengapa|siapa|sama|sesama|pun|saja|aja|semoga|smoga|smg|semangat|smangat|smgt|smngt|mantap|mantab|mantabs|mantep|keren|bagus|hebat|baik|salut|wahh|wah|wkwk|wkwkwk|joss|josss|gokil|asik|asiik|kuy|lanjut|hadir|nyimak|nonton|ikut|rumah|rmh|bantuan|bansos|warga|desa|kelurahan|kecamatan|pemerintah|pusat|renovasi|bedah|huni|layak|program|bantu|membantu|terbantu|subsidi|kpr|riba|pak|bu|ibu|bapak|kak|kakak|mbak|mas|abang|bang|bunda|adik|om|tante|tim|sahabat|sobat|kawan|teman|kenal|sukses|sehat|lancar|berkah|rezeki|rejeki|rizki|maju|beres|terus|tetap|selalu|makin|semakin|nih|deh|dong|kok|sih|kan|loh|lho|nah|yuk|emang|memang|biar|agar|supaya|karena|kalau|kalo|kl|bila|jika|sedang|rakyat|masyarakat|negeri|negara|merakyat)\\b', re.I)
IDS_ISLAM = re.compile('\\b(alhamdulillah|alhmdllh|subhanallah|masyaallah|mashaallah|mashallah|barakallah|insyaallah|aamiin|amiin|amin|assalamualaikum|walaikumsalam|bismillah)\\b', re.I)
FW_EN = re.compile('\\b(the|this|that|these|those|a|an|it|its|is|are|was|were|be|been|being|have|has|had|will|would|could|should|may|might|do|does|did|get|got|make|made|keep|stay|go|come|see|know|think|done|understand|achieve|requires|faith|belief|determination|dedication|remember|possible|believe|miss|wish|your|our|their|his|her|my|we|they|he|she|you|i|and|or|but|for|with|by|from|of|in|on|at|to|good|nice|great|awesome|beautiful|wonderful|excellent|amazing|fantastic|incredible|outstanding|brilliant|superb|splendid|magnificent|strong|happy|lovely|perfect|special|new|big|full|best|interesting|gift|work|working|host|math|hard|easy|time|life|world|job|second|love|heart|hope|dream|feel|need|want|bless|luck|god|pray|prayer|friend|friends|dear|brother|sister|sir|everyone|buddy|hello|hi|hey|morning|evening|night|day|safe|healthy|well|alive|watch|watching|subscribe|support|enjoy|share|sharing|upload|uploads|very|much|many|more|most|some|any|all|every|always|just|also|even|still|too|so|then|now|again|here|there|where|when|what|who|how|why|please|thank|thanks|welcome|greetings|wow|omg|lmao|lol|yay|haha|hehe|like|liker|video|channel|content|canada|poland|india|pakistan|turkey|nigeria|ghana|success|happiness|peace|joy|rhythm|beats|don|doesn|won|isn|aren|weren|haven|hadn|couldn|wouldn|shouldn|comments|comment|went|going)\\b', re.I)
FW_OTHER = re.compile('\\b(que|voce|você|meu|minha|amor|lugar|lindo|obrigad|muito|irmao|irmão|trabalho|excelente|parabens|parab[eé]ns|canal|noite|boa|pelo|seu|para|com|khu|tuy[eệ]t|v[oờ]i|y[eê]n|t[iĩ]nh|hai|nhi|vui|chia|zabardast|zabardust|bahut|accha|acha|bahot|bohot|zindabad|shukria|shukriya|hola|gracias|muy|bien|bueno|amigo|hermano|salamat|maganda|kumusta|pilipinas)\\b', re.I)
BOT_YT = re.compile('\\b(big\\s+li[kc]e[rs]?\\b|new\\s+gift\\b|full\\s+support\\b|math\\s+host\\b|good\\s+working\\b)', re.I)

def confident_foreign_v3(text):
    xl  = text.lower().strip()
    raw = text.strip()

    # 0. Pola bot YouTube → buang langsung
    if BOT_YT.search(xl):
        return True

    # 1. Aksara non-Latin dominan → buang
    nl  = len(NONLAT.findall(raw))
    lat = len(re.findall(r"[A-Za-z]", raw))
    if nl >= 3 and nl >= lat:
        return True

    # 2. Kata kuat Indonesia → simpan tanpa cek lanjut
    if IDS_KUAT.search(xl):
        return False

    # 3. Vietnamese: kepadatan diakritik Latin Extended
    viet_c = len(re.findall(r"[\u00C0-\u024F\u0300-\u036F]", raw))
    alpha  = len(re.findall(r"[A-Za-z\u00C0-\u024F]", raw))
    if alpha >= 6 and (viet_c / alpha) > 0.22:
        return True

    # 4. Kata khas bahasa lain → buang
    if FW_OTHER.search(xl):
        return True

    # 5. Analisis proporsi kata Inggris
    words = re.findall(r"[a-zA-Z]{2,}", xl)
    if not words:
        return len(re.sub(r"[^a-zA-Z]", "", raw)) >= 2

    n_en      = sum(1 for w in words if FW_EN.search(w))
    ratio     = n_en / len(words)
    has_islam = bool(IDS_ISLAM.search(xl))

    # Ekspresi Islam → threshold lebih ketat (banyak non-Indonesia pakai)
    threshold = 0.65 if has_islam else 0.50

    if ratio >= threshold and n_en >= 2:
        return True
    if 1 <= len(words) <= 4 and n_en == len(words) and not has_islam:
        return True

    return False

def is_quiz(t):
    c=t.strip().lower()
    if len(c)>6: return False
    return bool(re.fullmatch(r"[a-e][\.\)]?\s*\d{0,3}\s*%?",c)) or bool(re.fullmatch(r"\d{1,4}([.,]\d+)?\s*%?",c))

TEXT_FILTER = re.compile(r"\b(galon|uang receh|recehan|saham|crypto|bitcoin|trading|forex)\b",re.I)

def filtered(rows):
    seen=set()
    removed=Counter()
    kept=[]
    for r in rows:
        t=r['teks']
        key=r['penulis'],t
        if OFFTOPIC.search(r['judul_video']) or TEXT_FILTER.search(t):
            removed['topic']+=1
        elif STYLED.search(t) or JB.search(t) or JK.search(t) or PROMO.search(t):
            removed['spam']+=1
        elif confident_foreign_v3(t):
            removed['language']+=1
        elif is_quiz(t):
            removed['quiz']+=1
        elif len(re.sub(r"[^A-Za-z\u00C0-\u024F]","",t))<2:
            removed['symbols']+=1
        elif key in seen:
            removed['duplicates']+=1
        else:
            seen.add(key)
            kept.append(r)
    print('Excluded from analysis:', dict(removed))
    assert removed==Counter(topic=3488,spam=36,language=1088,quiz=1,symbols=215,duplicates=60)
    return kept

WORDS=set("""rumah bedah semoga selalu sukses semangat lancar sangat program alhamdulillah sehat
swadaya membantu masyarakat berkah bsps bermanfaat banyak perjuangan bantuan warga
rakyat daerah layak kpr tukang juta beli hadir tolong membutuhkan terima subsidi
bersyukur bangun desa cicil harga huni gaji lokasi tanah waktu mampu tim bagus
kerja tetap kegiatan berjalan baik sendiri pupr pemerintah bahan renovasi biaya
dana penerima pembangunan daftar renovasi anggaran uang miskin material sasaran""".split())
PAIRS=set("""bedah rumah|sukses selalu|rumah swadaya|program bedah|semoga lancar|sehat selalu|luar biasa|sangat membantu|team bsps|membantu masyarakat|terima kasih|semoga berkah|semangat terus|rumah subsidi|layak huni|berjalan lancar|kurang mampu|sangat bermanfaat|beli rumah|punya rumah|tepat sasaran|bantuan rumah|program bsps|bantuan bedah|salah sasaran|tidak layak|bahan bangunan|biaya tambahan|bantuan pemerintah|orang dalam|pilih kasih""".split('|'))
def clean(t):
    t = re.sub(r'https?://\S+|@\S+', ' ', unicodedata.normalize('NFKC',t).casefold())
    return ' '.join(re.findall(r'[a-z0-9]+',t))

def read(path):
    with path.open(encoding='utf-8-sig',newline='') as f:
        return list(csv.DictReader(f))

def write(path, rows):
    with path.open('w',encoding='utf-8',newline='') as f:
        w=csv.DictWriter(f,fieldnames=list(rows[0]),lineterminator='\n')
        w.writeheader()
        w.writerows(rows)

def main(raw,quarterly,out):
    data=read(raw)
    assert len(data)==len({x['komentar_id'] for x in data if x['komentar_id']})==14368
    assert len({x['video_id'] for x in data})==335
    data=filtered(data)
    assert len(data)==9480
    print('Videos retained:',len({r['video_id'] for r in data}))
    print('Dates:', min(r['tanggal'] for r in data), max(r['tanggal'] for r in data))
    freq=Counter()
    yearly=Counter()
    periods_kept=Counter()
    for row in data:
        dt=datetime.fromisoformat(row['tanggal'].replace('Z','+00:00'))
        periods_kept[f'{dt.year}Q{(dt.month-1)//3+1}']+=1
        yearly[dt.year]+=1
        body=clean(row['teks'])
        tokens=body.split()
        freq.update(WORDS.intersection(tokens))
        freq.update(PAIRS.intersection(a+' '+b for a,b in zip(tokens,tokens[1:])))
    labels=defaultdict(Counter)
    periods=set()
    for row in read(quarterly):
        assert row['q'] not in periods
        periods.add(row['q'])
        assert periods_kept[row['q']]==int(row['total'])
        v={k:int(row[k]) for k in ('positif','netral','negatif')}
        assert sum(v.values())==int(row['total'])
        labels[int(row['q'][:4])].update(v)
    # The notebook's T5 excludes quarters with <40 labels. Only 2022Q1
    # is absent. Reconcile with T1 and cell A5's independent 2022 count.
    totals=Counter(positif=4845,netral=1658,negatif=2977)
    expected={f'{y}Q{q}' for y in range(2022,2027) for q in range(1,3 if y==2026 else 5)}
    assert periods==expected-{'2022Q1'}
    missing=totals.copy()
    for q in labels.values():
        missing.subtract(q)
    assert min(missing.values())>=0 and sum(missing.values())==23
    labels[2022].update(missing)
    assert sum(labels[2022].values())==810
    years=[]
    for y,n in sorted(yearly.items()):
        g=labels[y]
        m=sum(g.values())
        assert m==n
        years.append(dict(year=str(y),total=m,positive=g['positif'],neutral=g['netral'],negative=g['negatif']))
    assert sum(x['total'] for x in years)==len(data)
    distribution=[dict(sentiment=k,comments=sum(x[k] for x in years),pct=round(100*sum(x[k] for x in years)/len(data),2))
                  for k in ['positive','neutral','negative']]
    terms=[dict(term=t,tokens=len(t.split()),comments=n,corpus=len(data),pct=round(n*100/len(data),2))
           for t,n in sorted(freq.items(),key=lambda a:(-a[1],a[0])) if n>=5]
    out.mkdir(exist_ok=True,parents=True)
    for name,records in [('sentiment',distribution),('yearly',years),('terms',terms)]:
        write(out/(name+'.csv'),records)
    print('Source SHA-256:',sha256(raw.read_bytes()).hexdigest())
    print(len(data),'comments,',len(terms),'terms')
if __name__=='__main__':
    p=ArgumentParser()
    p.add_argument('--raw',type=Path,default=SOURCE/'bsps_youtube_komentar.csv')
    p.add_argument('--quarterly',type=Path,default=SOURCE/'output/T5_tren_kuartal.csv')
    p.add_argument('--out',type=Path,default=HERE)
    a=p.parse_args()
    main(a.raw,a.quarterly,a.out)
