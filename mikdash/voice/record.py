# מקליט דוגמאות קול לאתר המקדש עם BlueTTS (MIT). רץ רק ב-GitHub Actions
import subprocess, sys, numpy as np, soundfile as sf
from pathlib import Path
from huggingface_hub import snapshot_download
from blue_onnx import BlueTTS

out = Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
m = snapshot_download('notmax123/BlueV3-onnx', allow_patterns=['onnx/*', 'voices/*', 'frontend/*'], local_dir='bluev3')
TEXT = ['שלום! אני כהן במקדש. בואו איתי.',
        'עוד לפני עלות השחר תורמים את הדשן. זכיתי בעבודה!',
        'אני מקדש ידיי ורגליי, לוקח מחתת כסף, ועולה לראש המזבח, בלי נר בידי, רק לאור המערכה.']
for v in ['daniel', 'michael', 'noa']:
    t, parts = BlueTTS(onnx_dir=f'{m}/onnx', style_json=f'{m}/voices/{v}.json'), []
    for s in TEXT:
        a, sr = t.synthesize(s, lang='he'); parts += [np.asarray(a).squeeze(), np.zeros(int(sr * .35), dtype='float32')]
    sf.write('t.wav', np.concatenate(parts), sr)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 't.wav', '-af', 'loudnorm=I=-17:TP=-1.5', '-ar', '44100', '-ac', '1', '-b:a', '96k', str(out / f'{v}.mp3')], check=True)
    print(v, round(sum(map(len, parts)) / sr, 1), 'sec', flush=True)
