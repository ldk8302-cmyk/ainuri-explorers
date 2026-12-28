# 🎙️ 학습방 목소리(구글 Text-to-Speech · ko-KR-Chirp3-HD-Sulafat) → public/voice/st/
#   python3 scripts/voice/google_tts.py need.json      need.json = {"열쇠(voiceHash)": "글"}
# - 쓴 글자 수를 google_usage.json 에 적고, 한도(limit)에 닿으면 멈춰요(사용자가 정한 수예요. 마음대로 올리지 않아요)
# - 실제 친구 이름 같은 개인정보는 보내지 않아요. 이미 만든 글은 다시 보내지 않아요(FORCE=1 이면 다시)
# - 열쇠는 환경의 네트워크 비밀(texttospeech.googleapis.com)이 붙여 줘요
# - LEDA=1 FORCE=1: 책 안의 보기 · 칭찬 · 안내(책을 읽어 주는 목소리 Leda) → public/voice/ko/ · chirp_ko.json 에도 적어요. 책의 설명 · 질문은 chirp_ko.py 로 만들어요
import base64, glob, json, os, sys, threading, time, urllib.request, urllib.error
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor
R = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, R); LEDA = bool(os.environ.get("LEDA")); DST = os.path.join(R, "../../public/voice", "ko" if LEDA else "st"); USE = os.path.join(R, os.environ.get("USAGE", "google_usage.json"))   # 여러 창에서 함께 만들 때는 창마다 한도를 나눠 따로 적어요(탐험지도: google_usage_map.json)
VOICE, RATE = ("ko-KR-Chirp3-HD-Leda", .9) if LEDA else ("ko-KR-Chirp3-HD-Sulafat", float(os.environ.get("RATE", "1.0"))); lock = threading.Lock(); U = json.load(open(USE)); RAW = os.environ["RAW"]; os.makedirs(RAW, exist_ok=True); os.makedirs(DST, exist_ok=True)
last = [0.0]

def others():
    """다른 작업에서 따로 적은 사용량(google_usage*.json 가운데 내 것 말고)도 더해요: 한도는 모두 합친 수예요"""
    return sum(json.load(open(f))["used"] for f in glob.glob(os.path.join(R, "google_usage*.json")) if os.path.basename(f) != os.path.basename(USE))

def book(n):
    """보내기 전에 먼저 적어요(실패해도 센 채로 둬요: 넘치는 것보다 나아요)"""
    with lock:
        if U["used"] + n > U["limit"] or U["used"] + others() + n > 900000: return False   # 창마다 정한 몫 · 모두 합쳐 90만(사용자가 정한 수)
        U["used"] += n; json.dump(U, open(USE + ".tmp", "w"), indent=1); os.replace(USE + ".tmp", USE); w = max(0, last[0] + float(os.environ.get("PACE", ".32")) - time.time()); last[0] = time.time() + w
    time.sleep(w); return True

def back(n):
    """너무 많이 보내서 돌려보낸 것(429)은 읽지 않은 글이라 빼요"""
    with lock: U["used"] -= n; json.dump(U, open(USE + ".tmp", "w"), indent=1); os.replace(USE + ".tmp", USE)

def fetch(a):
    import numpy as np
    from say_ko import read
    h, t = a; f = os.path.join(RAW, h + ".wav"); x = read(t)
    if os.path.exists(f) and not os.environ.get("FORCE"): return h, "ok"
    for k in range(7):
        if not book(len(x)): return h, "한도"
        b = json.dumps({"input": {"text": x}, "voice": {"languageCode": "ko-KR", "name": VOICE}, "audioConfig": {"audioEncoding": "LINEAR16", "sampleRateHertz": 24000, "speakingRate": RATE}}).encode()
        try: r = json.load(urllib.request.urlopen(urllib.request.Request("https://texttospeech.googleapis.com/v1/text:synthesize", b, {"content-type": "application/json"}), timeout=60))
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 503): back(len(x)) if e.code == 429 else None; time.sleep(float(e.headers.get("retry-after") or 15 * (k + 1))); continue
            return h, f"{e.code} {e.read()[:200]!r}"
        except Exception as e: time.sleep(3); continue
        w = base64.b64decode(r["audioContent"]); q = np.frombuffer(w[44:len(w) - len(w) % 2], "<i2")
        if not len(q) or np.abs(q.astype(int)).max() < 3300: x = read(t) + ("." if k % 2 == 0 else ""); continue # 한 글자 낱말은 가끔 소리 없는 파일이 와요 → 다시(키우면 잡음만 커져요)
        open(f + ".t", "wb").write(w); os.replace(f + ".t", f); return h, "ok"
    return h, "실패"

def make(h):
    import subprocess, numpy as np, soundfile as sf
    from level import GOAL, limit, loud
    from polish import SR
    y, sr = sf.read(os.path.join(RAW, h + ".wav"), dtype="float32")
    if sr != SR: import librosa; y = librosa.resample(y, orig_sr=sr, target_sr=SR)
    k = np.where(np.abs(y) > max(.004, np.abs(y).max() * .012))[0]
    if not len(k): return h, "빈 소리"
    y = np.concatenate([np.zeros(int(.04 * SR), np.float32), y[max(0, k[0] - int(.03 * SR)):k[-1] + int(.09 * SR)], np.zeros(int(.1 * SR), np.float32)]); g = GOAL - loud(y)
    for _ in range(14):   # 아주 짧은 낱말은 여러 번 맞춰야 크기가 같아져요
        z = limit(y * 10 ** (g / 20)); d = GOAL - loud(z)
        if abs(d) < .4: break
        g += d
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ac", "1", "-ar", str(SR), "-i", "-", "-c:a", "libmp3lame", "-b:a", "48k", os.path.join(DST, h + ".mp3")], input=z.astype(np.float32).tobytes(), check=True); return h, "ok"

if __name__ == "__main__":
    M = json.load(open(sys.argv[1])); I = os.path.join(DST, "index.json"); have = set(json.load(open(I))) if os.path.exists(I) else set(); L = [(h, t) for h, t in M.items() if h not in have or os.environ.get("FORCE")]; t0 = time.time(); bad = {}
    with ThreadPoolExecutor(8) as net, ProcessPoolExecutor(3) as cpu:
        for i in range(0, len(L), 400):
            ok = []
            for h, r in net.map(fetch, L[i:i + 400]): (ok.append(h) if r == "ok" else bad.__setitem__(h, r))
            for h, r in cpu.map(make, ok, chunksize=8): (have.add(h) if r == "ok" else bad.__setitem__(h, r))
            json.dump(sorted(have), open(I, "w"), separators=(",", ":")); print(i + 400, "/", len(L), "쓴 글자", U["used"], "안 된 것", len(bad), round(time.time() - t0), "초", flush=True)
            if any(r == "한도" for r in bad.values()): print("⛔ 한도", U["limit"], "에 닿아 멈춰요"); break
    if LEDA:   # 어떤 목소리로 만들었는지 적고, 낱말 시간표에서는 빼요(책 글이 아니라서 쓰지 않아요)
        from say_ko import read
        D, T = os.path.join(R, "chirp_ko.json"), os.path.join(DST, "../tm.json"); d, t = json.load(open(D)), json.load(open(T))
        for h, x in L:
            if h not in bad: d[h] = f"{VOICE}@{RATE} {read(x)}"; t.pop(h, None)
        json.dump(d, open(D, "w"), ensure_ascii=False, indent=0, sort_keys=True); json.dump(t, open(T, "w"), separators=(",", ":"))
    print("끝", len(have), {M[h]: r for h, r in list(bad.items())[:20]})
