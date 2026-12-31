# בודק את כל ההקלטות. מה שנשמע רחוק מהטקסט עולה לראש הרשימה ב-check.html
import json, sys, time
from pathlib import Path
from listen import hear, score

V, out = Path(sys.argv[2]), Path(sys.argv[3])
texts, ipa = json.load(open(sys.argv[1], encoding='utf-8')), json.load(open(V / 'ipa.json', encoding='utf-8'))
was = json.load(open(V / 'check.json', encoding='utf-8')) if (V / 'check.json').exists() else {}
t0, res = time.time(), {}
for k, t in texts.items():
    f = V / 'f' / f'{k}.mp3'
    if k in was and was[k][2] == ipa.get(k): h = was[k][1]
    elif not f.exists() or time.time() - t0 > 9000: continue  # מה שלא הספיק ייבדק בריצה הבאה
    else: h = hear(f)
    res[k] = [score(t, h), h, ipa.get(k)]
    if len(res) % 100 == 0: print(len(res), round(time.time() - t0), 'sec', flush=True)
out.mkdir(exist_ok=True); json.dump(res, open(out / 'check.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0); print('checked', len(res), 'of', len(texts))
