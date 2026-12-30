# מקליט את כל הדיבור באתר המקדש בקולו של מיכאל, עם BlueTTS (MIT). רץ ב-GitHub Actions.
# python record.py <texts.json> <תיקיית הקיים> <פלט>. מוקלט רק מה שחדש או שהגייתו השתנתה.
import json, re, subprocess, sys
from pathlib import Path
import numpy as np, soundfile as sf
from huggingface_hub import snapshot_download
from blue_onnx import BlueTTS

HERE = Path(__file__).parent
texts, old, out = json.load(open(sys.argv[1], encoding='utf-8')), Path(sys.argv[2]), Path(sys.argv[3])
(out / 'f').mkdir(parents=True, exist_ok=True)
m = snapshot_download('notmax123/BlueV3-onnx', allow_patterns=['onnx/*', 'voices/michael.json', 'frontend/*'], local_dir='bluev3')
tts = BlueTTS(onnx_dir=f'{m}/onnx', style_json=f'{m}/voices/michael.json')
g2p = next(v for v in vars(tts.tts).values() if hasattr(v, 'phonemize'))  # המרת טקסט להגייה
fix = json.load(open(HERE / 'fix.json', encoding='utf-8'))  # [ביטוי בטקסט, הגייה שגויה, הגייה נכונה]
was = json.load(open(old / 'ipa.json', encoding='utf-8')) if (old / 'ipa.json').exists() else {}
ipa, n, total = {}, 0, 0
for k, t in texts.items():
    p = g2p.phonemize(t, 'he')
    for rx, a, b in fix:
        if re.search(rx, t): p = p.replace(a, b)
    ipa[k] = p
    if was.get(k) == p and (old / 'f' / f'{k}.mp3').exists(): continue
    a, sr = tts.synthesize(p, lang='he', text_is_phonemes=True, silence_duration=.32)
    if len(a) < sr * .15 or not np.isfinite(a).all(): raise SystemExit(f'empty audio: {t}')
    sf.write('t.wav', a, sr)
    g = min(6, max(-6, -18 - 20 * np.log10(np.sqrt(np.mean(a ** 2)) + 1e-6)))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 't.wav', '-af', f'volume={g:.1f}dB,alimiter=limit=0.9', '-ar', '32000', '-ac', '1', '-b:a', '56k', str(out / 'f' / f'{k}.mp3')], check=True)
    n += 1; total += len(a) / sr
    if n % 100 == 0: print(n, round(total), 'sec', flush=True)
json.dump(ipa, open(out / 'ipa.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('recorded', n, 'of', len(texts), round(total / 60, 1), 'min')
