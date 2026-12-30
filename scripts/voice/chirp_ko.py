# 🎙️ 모든 책의 한국어 설명(지문 · 제목 · 퀴즈 질문) — Google Cloud Text-to-Speech「Chirp 3: HD」Leda
# 인물 대사는 story_cast.py 로 만든 지금 목소리를 녹음에서 그대로 잘라 써요(대사만 있는 줄은 파일을 건드리지 않아요). 영어는 story_en.py 그대로예요
# 대본(CAST)이 없는 책(신데렐라 · 흥부와 놀부 등 12권)은 처음부터 한 목소리로 읽던 책이라 대사까지 Leda 가 읽어요
# 퀴즈 보기는 학습방 · 카드와 녹음을 같이 써서 바꾸지 않아요(바꾸면 그쪽 목소리가 섞여요)
#   준비: pip install requests scipy librosa soundfile faster-whisper · 키는 .env 의 GOOGLE_TTS_API_KEY(저장소에 올리지 않아요)
#   1) BOOKS_OUT=/tmp/books.json npx vitest run tests/unit/voice.test.ts
#   2) python3 -B scripts/voice/chirp_ko.py make /tmp/books.json 토막폴더        — 문장 토막을 여러 개씩 동시에. 이미 만든 토막은 건너뛰어요
#   3) python3 -B scripts/voice/chirp_ko.py hear /tmp/books.json 토막폴더 0/4   — 힌트 없이 다시 들어 보고 낱말 시각을 재요(1/4, 2/4 … 는 다른 창에서)
#   4) python3 -B scripts/voice/chirp_ko.py join /tmp/books.json 토막폴더 public/voice [원본폴더]
#      ✨ 새 책은 TALK=대사폴더 LINES=lines.json 을 붙이면 story_cast.py make 의 대사 토막을 바로 이어요(대사를 mp3 로 두 번 줄이지 않아 더 또렷해요 · story_cast.py join 은 건너뛰어요)
#   5) level.py 로 소리 크기 확인(CLAUDE.md)
# chirp_ko.json = 이미 앱에 넣은 줄(해시 → 만든 글 · 목소리 · 빠르기). 그대로인 줄은 다음에 건너뛰고, 글이나 목소리가 바뀐 줄만 다시 만들어요
# 대사가 바뀐 줄은 먼저 story_cast.py 로 그 줄을 새로 녹음하고 chirp_ko.json 에서 그 해시를 지운 뒤 돌려요
import base64, hashlib, json, os, re, sys, threading, time
from concurrent.futures import ThreadPoolExecutor
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); sys.dont_write_bytecode = True
from polish import SR, load, save, sound
VOICE, RATE, WORKERS = "ko-KR-Chirp3-HD-Leda", 0.9, int(os.environ.get("WORKERS", "4")); GAP = float(os.environ.get("GAP", "2.9"))
SOFT = {"자장자장, 자장자장.": 5, "자장자장, 우리 푸동이.": 5}  # 🌙 아주 작게 부르는 자장노래는 지문보다 5dB 작게(「푸동이와 초록 단추」 15 · 16쪽)
DONE = os.path.join(HERE, "chirp_ko.json"); W = SR // 100
norm = lambda s: re.sub(r"[^0-9a-z가-힣]", "", s.lower())

def book_parts(k, rows):
    """story_cast.py 의 대본 그대로 [(누구, 글)…]"""
    import story_cast as c
    if k in ("pu", "pu2", "pu3"): import importlib; c.CAST, c.ALL, c.TAG = importlib.import_module(k + "_cast").CAST, (), {}  # 푸언니 책은 저마다 자기 대본(<책>_cast.py)
    elif k == "ballet": import ballet_cast; c.CAST, c.ALL, c.TAG = ballet_cast.CAST, (), {}
    else:
        import blue_cast
        if k not in blue_cast.CASTS: return [[("narr", c.speak(ko, "ko"))] for ko, _, _ in rows]
        c.CAST, c.ALL, c.TAG = blue_cast.CASTS[k], blue_cast.ALL, blue_cast.TAG
    return [[(w, x if w != "narr" else c.speak(x, "ko")) for w, x, _ in c.parts(n - 1, ko, en, "ko")] for n, (ko, _, en) in enumerate(rows)]

def todo(path):
    """새로 만들 줄: 해시 → (글, 토막들). 대사만 있는 줄과 이미 넣은 줄은 빼요"""
    B, out, done = json.load(open(path)), {}, json.load(open(DONE)) if os.path.exists(DONE) else {}
    for k, b in B.items():
        for (t, h, _), ps in list(zip(b["lines"], book_parts(k, b["lines"]))) + [((t, h, ""), [("narr", t)]) for t, h in b["ask"]]:
            if any(w == "narr" for w, _ in ps) and done.get(h) != recipe(ps): out.setdefault(h, (t, ps))
    return out

def recipe(ps): return f"{VOICE}@{RATE} " + " | ".join(x if w == "narr" else f"[{w}]" for w, x in ps)
def piece(d, x): return os.path.join(d, hashlib.sha1(f"{VOICE}@{RATE}:{x}".encode()).hexdigest()[:16])
def texts(T): return list(dict.fromkeys(x for _, ps in T.values() for w, x in ps if w == "narr"))

def make(path, d):
    import requests
    key = os.environ.get("GOOGLE_TTS_API_KEY") or re.search(r"^GOOGLE_TTS_API_KEY=(.+)$", open(os.path.join(HERE, "..", "..", ".env")).read(), re.M)[1].strip().strip("\"'")
    os.makedirs(d, exist_ok=True); X = texts(todo(path)); new = [x for x in X if not os.path.exists(piece(d, x) + ".wav")]; stop, lock, last = threading.Event(), threading.Lock(), [0.0]
    def turn():  # 1분에 20개 남짓만 받아 줘서 고르게 보내요(GAP 초에 하나)
        with lock: time.sleep(max(0, last[0] + GAP - time.time())); last[0] = time.time()
    print("토막", len(X), "· 건너뜀", len(X) - len(new), "· 새로", len(new), "· 글자", sum(map(len, new)), flush=True)
    def one(x):
        for n in range(12):
            if stop.is_set(): return
            turn(); r = requests.post("https://texttospeech.googleapis.com/v1/text:synthesize", headers={"X-Goog-Api-Key": key}, timeout=60,
                json={"input": {"text": x}, "voice": {"languageCode": "ko-KR", "name": VOICE}, "audioConfig": {"audioEncoding": "LINEAR16", "sampleRateHertz": SR, "speakingRate": RATE}})
            if r.ok:
                p = piece(d, x) + ".wav"; open(p + ".part", "wb").write(base64.b64decode(r.json()["audioContent"])); os.replace(p + ".part", p); return
            if r.status_code != 429 and r.status_code < 500: break
            time.sleep(10)  # 잠깐 많이 보내면 막혀요 → 쉬었다가 다시
        stop.set(); raise SystemExit(f"HTTP {r.status_code}: {r.text[:300]}")
    with ThreadPoolExecutor(WORKERS) as ex: list(ex.map(one, new))
    print("끝", len(new), flush=True)

def trim(y): a, b = sound(y); return y[max(0, int((a - .03) * SR)):int((b + .08) * SR)].copy()

def hear(path, d, part):
    """토막마다: 힌트 없이 받아 적은 글 · 맞은 정도 · 낱말 시작 시각"""
    from faster_whisper import WhisperModel
    import story_cast as c
    me, of = map(int, part.split("/")); asr = WhisperModel(os.environ.get("FW_MODEL", "small"), device="cpu", compute_type="int8", cpu_threads=1)
    for x in texts(todo(path))[me::of]:
        p = piece(d, x)
        if os.path.exists(p + ".json"): continue
        y = trim(load(p + ".wav")); q, h = c.listen(asr, y, x); json.dump([x, round(q, 2), h, [round(float(v), 3) for v in c.starts(asr, x, y, "ko")]], open(p + ".json", "w"), ensure_ascii=False)
    print("끝", part, flush=True)

def cut(y, tm, ps):
    """지금 녹음을 토막 경계(대사 앞뒤 쉼)에서 나눠요 → [(소리, 처음 낱말 시각들)] (story_cast.py 가 넣은 0.22~0.4초 쉼)"""
    e = np.sqrt((y[:len(y) // W * W].reshape(-1, W) ** 2).mean(1)); q = e < e.max() * .03; at, i = [], 0
    for _, x in ps[:-1]:
        i += len(x.split()); a, b = tm[i - 1] // 10 + 5, min(len(q), tm[i] // 10 + 40); best, k = (0, 0), 0
        for n in range(a, b):
            k = k + 1 if q[n] else 0
            if k > best[0]: best = (k, n)
        assert best[0] >= 12, ("쉼을 못 찾음", ps, tm, best); at.append((best[1] - best[0] // 2) * W)
    out, i = [], 0
    for (_, x), a, b in zip(ps, [0] + at, at + [len(y)]):
        n = len(x.split()); z = y[a:b]; s = max(0, int((sound(z)[0] - .03) * SR)); out.append((trim(z), [(v / 1000 - (a + s) / SR) for v in tm[i:i + n]])); i += n
    return out

def talks(T):
    """새 책: story_cast.py make 가 만든 대사 토막(ko<줄>_<토막>.wav)을 바로 읽어요 → {해시: {토막 번호: (소리, 낱말 시각들)}}"""
    from faster_whisper import WhisperModel
    from polish import warm
    import story_cast as c
    asr = WhisperModel(os.environ.get("FW_MODEL", "small"), device="cpu", compute_type="int8", cpu_threads=int(os.environ.get("THREADS", "2"))); at, out = {}, {}
    for i, (ko, _) in enumerate(json.load(open(os.environ["LINES"]))): at.setdefault(ko, i - 1)
    for h, (t, ps) in T.items():
        for j, (w, x) in enumerate(ps):
            if w != "narr": y = trim(warm(load(os.path.join(os.environ["TALK"], f"ko{at[t]:03d}_{j}.wav")))); out.setdefault(h, {})[j] = (y, c.starts(asr, c.speak(x, "ko"), y, "ko"))
    return out

def join(path, d, dst, src=None):
    from level import GOAL, limit, loud
    T = todo(path); src = src or dst; TMP = os.path.join(dst, "tm.json"); TM, OLD = json.load(open(TMP)), json.load(open(os.path.join(src, "tm.json")))
    done = json.load(open(DONE)) if os.path.exists(DONE) else {}; even = lambda y: y * 10 ** ((-20 - loud(y)) / 20)
    new = talks(T) if os.environ.get("TALK") else None
    def one(h):
        t, ps = T[h]; old = new.get(h) if new is not None else cut(load(os.path.join(src, "ko", h + ".mp3")), OLD[h], ps) if any(w != "narr" for w, _ in ps) else None
        out, tm, pos = [np.zeros(int(.05 * SR), np.float32)], [], .05
        for j, (w, x) in enumerate(ps):
            if w == "narr": y, st = trim(load(piece(d, x) + ".wav")), json.load(open(piece(d, x) + ".json"))[3]
            else: y, st = old[j]
            y = even(y) * 10 ** (-SOFT.get(x, 0) / 20); f = W; y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f); gap = .12 if j == len(ps) - 1 else .3 if w == "narr" else .4
            tm += [pos + v for v in st]; out += [y, np.zeros(int(gap * SR), np.float32)]; pos += len(y) / SR + gap
        while len(tm) < len(t.split()) and not norm(t.split()[len(tm)]): tm.append(min(tm[-1] + .3, pos - gap))  # 줄 끝의 그림 글자(⭐)는 소리 없이 지나가요
        assert len(tm) == len(t.split()), (t, len(tm)); x = np.concatenate(out).astype(np.float32); y, g = x, GOAL - loud(x)
        for _ in range(4):
            y = limit(x * 10 ** (g / 20)); e = GOAL - loud(y)
            if abs(e) < .3: break
            g += e
        ms = [max(0, round(v * 1000)) for v in tm]
        for i in range(1, len(ms)): ms[i] = max(ms[i], ms[i - 1] + 1)
        return h, y, ms
    with ThreadPoolExecutor(4) as ex: R = list(ex.map(one, T))  # 모두 잘 되었을 때만 넣어요
    for h, y, ms in R: save(y, os.path.join(dst, "ko", h + ".mp3")); TM[h] = ms; done[h] = recipe(T[h][1])
    p = os.path.join(dst, "ko", "index.json"); json.dump(sorted(set(json.load(open(p))) | set(T)), open(p, "w"), separators=(",", ":"))
    json.dump(TM, open(TMP, "w"), separators=(",", ":")); json.dump(done, open(DONE, "w"), ensure_ascii=False, indent=0, sort_keys=True); print("넣음", len(R), flush=True)

if __name__ == "__main__": {"make": make, "hear": hear, "join": join}[sys.argv[1]](*sys.argv[2:])
