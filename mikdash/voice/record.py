# מקליט את כל הדיבור באתר המקדש בקולו של מיכאל, עם BlueTTS (MIT). רץ ב-GitHub Actions.
# python record.py <texts.json> <תיקיית הקיים> <פלט>. מוקלט רק מה שחדש או שהגייתו השתנתה.
import json, re, subprocess, sys, time
from pathlib import Path
import numpy as np, soundfile as sf
from huggingface_hub import snapshot_download
from blue_onnx import BlueTTS
from listen import hear, score

HERE = Path(__file__).parent
texts, old, out = json.load(open(sys.argv[1], encoding='utf-8')), Path(sys.argv[2]), Path(sys.argv[3])
(out / 'f').mkdir(parents=True, exist_ok=True)
m = snapshot_download('notmax123/BlueV3-onnx', allow_patterns=['onnx/*', 'voices/michael.json', 'frontend/*'], local_dir='bluev3')
tts = BlueTTS(onnx_dir=f'{m}/onnx', style_json=f'{m}/voices/michael.json')
g2p = next(v for v in vars(tts.tts).values() if hasattr(v, 'phonemize'))  # המרת טקסט להגייה
fix = json.load(open(HERE / 'fix.json', encoding='utf-8'))  # [ביטוי בטקסט, הגייה שגויה, הגייה נכונה]
was = json.load(open(old / 'ipa.json', encoding='utf-8')) if (old / 'ipa.json').exists() else {}
heard = json.load(open(old / 'check.json', encoding='utf-8')) if (old / 'check.json').exists() else {}
ipa, n, total, t0 = {}, 0, 0, time.time()

WORDS = {tuple(k.split()): v.split() for k, v in json.load(open(HERE / 'words.json', encoding='utf-8')).items()}  # [מילה או צירוף] ← הגייה קבועה
def words(t, p):  # מילון ההגייה: מחליף מילה שלמה, והצירוף הארוך קודם
    p = re.sub(r'</?he>', '', p).strip(); T, P = [re.sub('[^א-ת]', '', w) for w in t.split()], p.split()
    if len(T) != len(P): print('NOT ALIGNED', t); return p
    core = [re.match(r'^([^\w]*)(.*?)([^\w]*)$', q).groups() for q in P]
    for n, w in enumerate(T):  # ו החיבור לפני ב, ו, מ, פ או שווא נקראת u
        q = core[n][1]
        if w[:1] == 'ו' and q.startswith('ve'):
            if w[1:2] in 'במפ': q = 'u' + {'b': 'v', 'p': 'f'}.get(q[2], q[2]) + q[3:]
            elif re.match(r've(ts|t(?!s)|[^aeiouˈt])[^aeiouˈ]', q): q = 'u' + q[2:]
            core[n] = (core[n][0], q, core[n][2])
    n = 0
    while n < len(T):
        for L in (3, 2, 1):
            v = WORDS.get(tuple(T[n:n + L]))
            if v: core[n:n + L] = [(a, q, c) for (a, _, c), q in zip(core[n:n + L], v)]; n += L - 1; break
        n += 1
    return ' '.join(a + q + c for a, q, c in core)

def cut(p, m=115):  # המודל מאיץ קטעים ארוכים, לכן קוראים משפט אחר משפט. '|' מסמן נשימה
    p, o = re.sub(r'</?he>', '', p).strip(), []
    for s in re.split(r'(?<=[.!?])\s+', p):
        for q in ([s] if len(s) <= m * 1.4 else re.split(r'(?<=[,:;])\s+', s)):
            if o and len(o[-1]) + len(q) < (m if q is s else m * 1.2): o[-1] += ' ' + q
            else: o.append(q)
    return ' | '.join(o)

for k, t in texts.items():
    p = g2p.phonemize(t, 'he')
    for rx, a, b in fix:
        if re.search(rx, t): p = re.sub(a, b, p)
    ipa[k] = p = cut(words(t, p))
    few, picked = len(t.split()) <= 4, p + ' #'  # '#': כבר נבחר מכמה ניסיונות
    bad = k in heard and score(t, heard[k][1]) < 1
    if (old / 'f' / f'{k}.mp3').exists():
        if was.get(k) == picked: ipa[k] = picked; continue
        if was.get(k) == p and not bad: continue
    careful = few or bad or k in heard  # משפט שתוקן, קצר או חשוד: המודל בולע לפעמים אות, לכן שומעים כל ניסיון ובוחרים את הנכון
    T, bits, at = t.split(), [], 0
    aligned = len(T) == len(p.replace(' | ', ' ').split())
    for q in p.split(' | '):
        said = ' '.join(T[at:at + len(q.split())]) if aligned else None; at += len(q.split()); best = None
        for speed in ((1, .92, 1, .87, .92) if careful and said and time.time() - t0 < 5400 else (1,)):
            a, sr = tts.synthesize(f'<he>{q}</he>', lang='he', text_is_phonemes=True, speed=speed)
            if len(a) < sr * .1 or not np.isfinite(a).all(): raise SystemExit(f'empty audio: {t}')
            if not (careful and said): best = (1, a, ''); break
            sf.write('t.wav', a, sr); h = hear('t.wav'); s = score(said, h)
            if best is None or s > best[0]: best = (s, a, h)
            if s == 1: break
        if best[0] < 1: print('unsure', best[0], said, '>>', best[2], flush=True)
        bits += [best[1], np.zeros(int(sr * (.34 if q[-1] in '.!?' else .16)), dtype='float32')]
    if careful: ipa[k] = picked
    a = np.concatenate(bits[:-1]); sf.write('t.wav', a, sr)
    g = min(6, max(-6, -18 - 20 * np.log10(np.sqrt(np.mean(a ** 2)) + 1e-6)))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 't.wav', '-af', f'volume={g:.1f}dB,alimiter=limit=0.9', '-ar', '32000', '-ac', '1', '-b:a', '56k', str(out / 'f' / f'{k}.mp3')], check=True)
    n += 1; total += len(a) / sr
    if n % 100 == 0: print(n, round(total), 'sec', flush=True)
json.dump(ipa, open(out / 'ipa.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('recorded', n, 'of', len(texts), round(total / 60, 1), 'min')
