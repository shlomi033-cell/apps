# מאזין אוטומטי: מודל תמלול שומע כל הקלטה וכותב מה נשמע. מה שרחוק מהטקסט עולה לראש הרשימה ב-check.html
import json, re, subprocess, sys, time
from difflib import SequenceMatcher
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel

V, out = Path(sys.argv[2]), Path(sys.argv[3])
texts, ipa = json.load(open(sys.argv[1], encoding='utf-8')), json.load(open(V / 'ipa.json', encoding='utf-8'))
was = json.load(open(V / 'check.json', encoding='utf-8')) if (V / 'check.json').exists() else {}
m, t0, res = WhisperModel('ivrit-ai/whisper-large-v3-turbo-ct2', device='cpu', compute_type='int8', cpu_threads=4), time.time(), {}
bare = lambda s: re.sub('[^א-ת]', '', s).translate({ord(a): b for a, b in {'ו': '', 'י': '', 'א': '', 'ה': '', 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ'}.items()})
pcm = lambda f: np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', str(f), '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True, check=True).stdout, dtype=np.float32)  # בלי PyAV, שמשתנה בין גרסאות
for k, t in texts.items():
    f = V / 'f' / f'{k}.mp3'
    if k in was and was[k][2] == ipa.get(k): res[k] = was[k]; continue
    if not f.exists() or time.time() - t0 > 9000: continue  # מה שלא הספיק ייבדק בריצה הבאה
    h = ' '.join(s.text.strip() for s in m.transcribe(pcm(f), language='he', beam_size=1, condition_on_previous_text=False)[0])
    res[k] = [round(SequenceMatcher(None, bare(t), bare(h)).ratio(), 2), h, ipa.get(k)]
    if len(res) % 100 == 0: print(len(res), round(time.time() - t0), 'sec', flush=True)
out.mkdir(exist_ok=True); json.dump(res, open(out / 'check.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0); print('checked', len(res), 'of', len(texts))
