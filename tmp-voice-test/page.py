# 푸언니 1권 첫 쪽(5문장)을 Chirp 3: HD 로 읽고 지금 앱 녹음과 비교(테스트용, 이 폴더에만 저장)
#   python3 -B tmp-voice-test/page.py   · 준비: pip install scipy requests · 키는 .env 의 GOOGLE_TTS_API_KEY · RATE=0.9
import base64, os, re, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np, requests
OUT = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(OUT, ".."); sys.path.insert(0, os.path.join(ROOT, "scripts", "voice"))
from polish import SR, load, save, sound
from level import GOAL, limit, loud
RATE = float(os.environ.get("RATE", "0.9")); GAP = np.zeros(int(SR * .6), np.float32)
LINES = ["잠잘 시간이에요.", '채빈이가 고운 목소리로 노래를 불렀어요. "자장자장, 푸언니."', '동생 채은이가 엉덩이춤을 추며 말했어요. "나도! 나도 푸언니 안을래!"',
         '채빈이가 고개를 저었어요. "안 돼. 푸언니는 내 거야."', "채은이의 입이 삐죽 나왔어요."]
KEY = re.search(r"^GOOGLE_TTS_API_KEY=(.+)$", open(os.path.join(ROOT, ".env")).read(), re.M)[1].strip()

def key(t):
    h = 0x811c9dc5
    for c in t.lower(): h = (h ^ ord(c)) * 0x01000193 & 0xffffffff
    return f"{h:08x}"
def old(t): return load(os.path.join(ROOT, "public/voice/ko", key(t) + ".mp3"))

def chirp(name, i, t):
    r = requests.post("https://texttospeech.googleapis.com/v1/text:synthesize", headers={"X-Goog-Api-Key": KEY}, timeout=60,
        json={"input": {"text": t}, "voice": {"languageCode": "ko-KR", "name": "ko-KR-Chirp3-HD-" + name}, "audioConfig": {"audioEncoding": "LINEAR16", "sampleRateHertz": SR, "speakingRate": RATE}})
    if not r.ok: sys.exit(f"HTTP {r.status_code}: {r.text[:300]}")
    p = os.path.join(os.environ.get("TMP_WAV", "/tmp"), f"{name}{i}.wav"); open(p, "wb").write(base64.b64decode(r.json()["audioContent"])); return load(p)

def join(name, ys):
    ys = [y[max(0, int((sound(y)[0] - .05) * SR)):int((sound(y)[1] + .12) * SR)] for y in ys]
    x = np.concatenate([z for y in ys for z in (y, GAP)][:-1]); y, g = x, GOAL - loud(x)
    for _ in range(4):
        y = limit(x * 10 ** (g / 20)); d = GOAL - loud(y)
        if abs(d) < .3: break
        g += d
    p = os.path.join(OUT, name + ".mp3"); save(y, p)
    print(name + ".mp3", f"{len(y) / SR:.1f}초(말 {sum(map(len, ys)) / SR:.1f}초)", f"{loud(load(p)):.1f} LUFS", f"{os.path.getsize(p) / 1024:.0f}KB")

if __name__ == "__main__":
    join("pu1_now", [old(t) for t in LINES])
    with ThreadPoolExecutor(5) as ex:
        for n in ("Aoede", "Leda"): join("pu1_" + n.lower(), list(ex.map(lambda a: chirp(n, *a), enumerate(LINES))))
