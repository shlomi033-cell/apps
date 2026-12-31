# האוזן של המערכת: מודל תמלול שומע הקלטה, וציון אומר כמה מה שנשמע קרוב לטקסט
import re, subprocess
from difflib import SequenceMatcher
import numpy as np

NUMS = set('אחת אחד שתיים שתי שניים שני שנים שתים שלוש שלושה ארבע ארבעה חמש חמישה חמישים שש שישה שישים שבע שבעה שבעים שמונה שמונים תשע תשעה תשעים עשר עשרה עשרים שלושים ארבעים מאה מאות מאתיים אלף אלפים'.split())
SAME = str.maketrans({'א': '', 'ע': '', 'ו': '', 'י': '', 'ק': 'כ', 'ח': 'כ', 'ך': 'כ', 'ט': 'ת', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ'})  # אותיות שנשמעות אותו דבר

LETTERS = {'קוף יוד גימל': 'קיג', 'קוף יוד חית': 'קיח', 'קוף נון': 'קנ', 'יוד דלת': 'יד', 'כף הא': 'כה', 'כף אלף': 'כא', 'כף דלת': 'כד', 'טית וו': 'טו', 'אלף בתשרי': 'א בתשרי', 'פרק אלף': 'פרק א', 'השם': 'ה'}  # התמלול מקצר אותיות

def sound(s, nums):
    w = re.sub(r'[^א-ת\d ]', '', s).split()
    if nums: w = [x for x in w if not re.search(r'\d', x) and x not in NUMS and x[1:] not in NUMS]
    return re.sub('ה$', '', ''.join(w).translate(SAME))

def score(text, heard):  # התמלול כותב מספרים בספרות, ואז משווים רק את שאר המילים
    n, short = bool(re.search(r'\d', heard)), text
    for a, b in LETTERS.items(): short = short.replace(a, b)
    b = sound(heard, n)
    return max(1.0 if a == b else round(min(.99, SequenceMatcher(None, a, b).ratio()), 2) for a in {sound(text, n), sound(short, n)})

_m = None
def hear(f):
    global _m
    if _m is None:
        from faster_whisper import WhisperModel
        _m = WhisperModel('ivrit-ai/whisper-large-v3-turbo-ct2', device='cpu', compute_type='int8', cpu_threads=4)
    pcm = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', str(f), '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True, check=True).stdout, dtype=np.float32)
    return ' '.join(s.text.strip() for s in _m.transcribe(pcm, language='he', beam_size=1, condition_on_previous_text=False)[0])
