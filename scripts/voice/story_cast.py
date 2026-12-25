# 🎭 그림책 낭독(연기) — 지문은 엄마 목소리, 대사는 등장인물마다 다른 목소리로. 누가 · 어떤 마음인지는 대본(pu_cast.py)에 적어요
# 목소리: Qwen3-TTS 1.7B(Apache 2.0 — 만든 소리를 자유롭게 쓸 수 있어요). CustomVoice 의 기본 목소리 Sohee(한국어 지문) + VoiceDesign 으로 설명만 보고 새로 만든 목소리
#   준비: pip install qwen-tts faster-whisper librosa pedalboard · huggingface 의 Qwen/Qwen3-TTS-12Hz-1.7B-{CustomVoice,VoiceDesign,Base} 를 MODELS 폴더의 cv · vd · base 로
#   1) 줄 목록 lines.json = [[한국어, 영어], …](첫 줄은 제목)
#   2) python3 story_cast.py make lines.json 저장폴더 ko narr   (ko talk · en narr · en talk 도) — 이미 만든 토막은 건너뛰어요
#   3) python3 story_cast.py join lines.json 저장폴더 public/voice hashes.json — 토막을 이어 mp3 · 낱말 시간표(tm.json) · index.json 까지
# 토막마다 다시 들어 보고(글자 맞음) 기준 목소리와 비교해(누구 목소리인지 · 높이) 가장 잘 된 것을 골라요
import difflib, json, os, re, sys, zlib
import numpy as np, soundfile as sf, librosa
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
from pu_cast import CAST, NARR, NARR_EN, VOICE
ALL, TAG = (), {}
if os.environ.get("BOOK", "pu") != "pu":  # 🐦 BOOK=ocean|dino|jungle|santa: 파랑새반 책(대본 blue_cast.py)
    from blue_cast import ALL, CASTS, TAG, VOICE
    CAST = CASTS[os.environ["BOOK"]]
CALM = int(os.environ.get("CALM", "0"))  # 🍃 절제한 낭독: 1 = 조금 차분하게 · 2 = 더 담담하게(높낮이와 연기를 줄여요). 높낮이 폭이 좁은 녹음을 골라요
if CALM:
    NARR = ("아이에게 그림책을 읽어 주는 다정한 엄마. 차분하고 부드러운 목소리로, 높낮이를 크게 바꾸지 않고, 과장된 연기 없이 편안하게 말하듯이 읽어요." if CALM == 1 else
            "아이에게 조용히 그림책을 읽어 주는 다정한 엄마. 잔잔하고 담담한 목소리로, 고르고 일정한 높이로, 연기하지 않고 편안하게 읽어요.")
RANGE = {0: 99, 1: 8, 2: 6}[CALM]
def mild(m):
    """마음 설명에서 센 말을 덜어요"""
    if CALM == 2: return ""
    m = re.sub(r"'[^']*'[을를은는]? ?", "", m)
    for a, b in (("소리쳐요", "말해요"), ("외쳐요", "말해요"), ("우스꽝스럽게", "재미있게"), ("웃기게", "재미있게"), ("깜짝 놀라", "살짝 놀라"), ("깜짝", "살짝")): m = m.replace(a, b)
    m = re.sub(r"(아주아주|아주|너무|크게|크고|힘껏|온 힘을 다해|길고|길게|신나게 신나게|시끄럽게|깔깔|껄껄) ?", "", m).strip(" ,"); return m
MODELS, TH, SR = os.environ.get("MODELS", "."), int(os.environ.get("THREADS", "2")), 24000
LANG = {"ko": "Korean", "en": "English"}
norm = lambda s: re.sub(r"[^0-9a-z가-힣]", "", s.lower())
NAMES = {"Pu Unni": "푸언니", "Chae-eun": "채은", "Chaebin": "채빈", "Kongi": "콩이", "Mongi": "몽이", "Apple Pu": "애플 푸", "Gyeol": "결", "Saebom": "새봄", "Juhwan": "주환", "Hayul": "하율",
         "Somin": "소민", "Jia": "지아", "Roun": "로운", "Siwoo": "시우", "Harin": "하린", "Yunsik": "윤식", "Hyangkyung": "향경", "Somi": "소미", "Yi Sun-sin": "이순신"}  # 영어 문장 속 이름은 우리말 소리로

def parts(i, ko, en, l):
    """한 줄 → [(누구, 읽을 글, 연기)] · i 는 0부터(제목은 -1)"""
    who, feel, mood = CAST.get(i, ("", "", "책 제목을 소개하듯 설레고 포근하게" if i < 0 else "퀴즈를 내듯 궁금하고 다정하게 물어보며")); t = ko if l == "ko" else en
    if not t: return []
    tag = re.match(r'([^:"“]{1,12}): ["“].*["”]$', ko)
    if tag:  # "하율: “…”" — 이름표는 읽지 않고, 그 친구 목소리로만
        w = TAG[tag[1]]; x = re.sub(r"[\"“”]", "", t.split(":", 1)[1]).strip(); return [(w, x, feel)]
    if who and l == "en" and not re.search(r"[\"“]", t) and re.fullmatch(r"['\"“].*['\"”]", ko): return [(who.split(",")[0], t, feel.split("|")[0])]  # 마음속 말(영어에는 따옴표가 없어요)
    ps = re.split(r"[\"“”]", t) if re.search(r"[\"“]", t) else re.split(r"(?<!\w)'|'(?!\w)", t) if l == "ko" else [t]
    q = t[0] in "\"“"; ws, fs = who.split(","), feel.split("|"); out, k = [], 0
    if not who: return [("narr", t, mood)]
    for n, x in enumerate(ps):
        x = x.strip()
        if not norm(x): continue
        if n % 2: out.append((ws[min(k, len(ws) - 1)], x, fs[min(k, len(fs) - 1)])); k += 1
        else: out.append(("narr", x, mood))
    assert k == len(ws) or l == "en" or k >= 1, (i, t)
    return out

def speak(x, l):
    x = re.sub("[\U0001F000-\U0001FAFF\u2600-\u27BF\u2B00-\u2BFF\uFE0F]", "", x).strip()
    x = x.replace("……", "...").replace("…", "...").replace("‘", "").replace("’", "'" if l == "en" else "")
    if l == "en":
        x = re.sub(r"\bT\. rex\b", "T-rex", x); x = re.sub(r"\b[A-Z]{3,}\b", lambda m: m.group().capitalize(), x); x = re.sub(r"([A-Za-z])\1{2,}", r"\1\1", x)
        if os.environ.get("NAMES", "1") == "1":
            for a, b in NAMES.items(): x = re.sub(rf"\b{a}(?![a-z])", b, x)
    return re.sub(r"'(?!\w)|(?<!\w)'", "", x)

def tidy(y, sr):
    y = librosa.resample(np.asarray(y, np.float32), orig_sr=sr, target_sr=SR) if sr != SR else np.asarray(y, np.float32)
    e = librosa.feature.rms(y=y, frame_length=1024, hop_length=256)[0]; k = np.where(e > e.max() * .025)[0]
    return y[max(0, k[0] * 256 - 1000):k[-1] * 256 + 2600].copy()

def make(lines, out, l, kind):
    import torch
    from faster_whisper import WhisperModel
    from qwen_tts import Qwen3TTSModel as Q
    torch.set_num_threads(TH); load = lambda p: Q.from_pretrained(os.path.join(MODELS, p), device_map="cpu", dtype=torch.bfloat16)
    base = load("base"); enc = base.model
    asr = WhisperModel(os.environ.get("FW_MODEL", "/root/.cache/fw-small"), device="cpu", compute_type="int8", cpu_threads=TH)
    m = load("cv" if (l, kind) == ("ko", "narr") else "vd"); ref = {}
    enc.talker = None  # 목소리 비교기만 남겨 메모리를 아껴요
    def emb(y): e = enc.extract_speaker_embedding(audio=y, sr=SR).float().numpy(); return e / np.linalg.norm(e)
    def pitch(y):
        f = librosa.yin(y, fmin=70, fmax=700, sr=SR); r = librosa.feature.rms(y=y, frame_length=2048, hop_length=512)[0]; n = min(len(f), len(r)); return float(np.median(f[:n][r[:n] > r[:n].max() * .2]))
    def width(y):
        """목소리 높낮이 폭(반음)"""
        f = librosa.yin(y, fmin=80, fmax=600, sr=SR); r = librosa.feature.rms(y=y, frame_length=2048, hop_length=512)[0]; n = min(len(f), len(r)); v = 12 * np.log2(f[:n][r[:n] > r[:n].max() * .2]); return float(np.percentile(v, 90) - np.percentile(v, 10))
    kw = dict(temperature=.6, subtalker_temperature=.7) if CALM else {}
    def say(who, x, mood):
        if CALM: mood = mild(mood)
        kw["max_new_tokens"] = int(12.5 * (len(norm(x)) * (.45 if l == "ko" else .16) + 3))  # 말이 끝없이 이어지지 않게(1초 = 12.5)
        if who == "narr" and l == "ko": return m.generate_custom_voice(text=x, language="Korean", speaker="Sohee", instruct=NARR + (f" {mood}." if mood else ""), **kw)
        d = NARR_EN if who == "narr" else VOICE[who].format("Korean" if l == "ko" else "American") + (" Speaks in a natural, relaxed everyday tone with small pitch changes, not theatrical, not exaggerated." if CALM == 1 else " Speaks calmly and quietly in a plain, even, everyday tone, almost no acting." if CALM else "")
        return m.generate_voice_design(text=x, language=LANG[l], instruct=d + (f" {mood}." if mood else ""), **kw)
    todo, seen = [], set()
    for n, (ko, en) in enumerate(lines):
        t = ko if l == "ko" else en
        if t in seen: continue  # 똑같은 문장은 녹음 파일도 하나예요
        seen.add(t)
        for j, (who, x, mood) in enumerate(parts(n - 1, ko, en, l)):
            if (who == "narr") == (kind == "narr"): todo += [(f"{l}{n - 1:03d}_{j}" + (f"+{w}" if who == "all" else ""), w, speak(x, l), mood) for w in (ALL if who == "all" else (who,))]  # 다 같이 = 세 아이 목소리를 겹쳐요
    only = os.environ.get("ONLY"); todo = [t for t in todo if not only or t[0] in only.split(",")]
    for name, who, x, mood in todo:
        p = os.path.join(out, name + ".wav"); rp = os.path.join(out, f"ref-{l}-{who}.wav")
        if who not in ref and os.path.exists(rp): y = sf.read(rp, dtype="float32")[0]; ref[who] = (emb(y), pitch(y))
        if os.path.exists(p): continue
        best = None; want = norm(x); s0 = int(os.environ.get("SEED", "7"))
        for seed in range(s0, s0 + int(os.environ.get("TAKES", "4"))):
            torch.manual_seed(seed * 1000 + zlib.crc32(name.encode()) % 997); w, sr = say(who, x, mood); y = tidy(w[0], sr)
            h = "".join(s.text for s in asr.transcribe(librosa.resample(y, orig_sr=SR, target_sr=16000), language=l, beam_size=3)[0])
            for a, b in NAMES.items() if l == "en" else []: want = want.replace(norm(b), norm(a))
            hh = norm(h)
            if l == "ko": want, hh = re.sub("푸언니", "언니", want), re.sub("[푸후부투토포]언니", "언니", hh)  # '푸'는 받아 적는 프로그램이 자주 헷갈려요
            q = difflib.SequenceMatcher(None, want, hh, autojunk=False).ratio(); per = len(y) / SR / max(4, len(want)); slow = .5 if l == "ko" else .2
            e, f = emb(y), pitch(y); sim, dp = (float(e @ ref[who][0]), abs(12 * np.log2(f / ref[who][1]))) if who in ref else (1, 0)
            sc = q - max(0, .965 - sim) * 8 - max(0, dp - 3) * .04 - max(0, per - slow) * 2 - (max(0, width(y) - RANGE) * .03 if CALM else 0)
            if best is None or sc > best[0]: best = (sc, y, h, q, sim, dp, per, e, f)
            if sc >= (.8 if who == "baby" or (l == "en" and re.search("[가-힣]", x)) else .9): break
        sc, y, h, q, sim, dp, per, e, f = best; sf.write(p, y, SR)
        if who not in ref: ref[who] = (e, f); sf.write(rp, y, SR)
        json.dump([who, x, round(sc, 2), round(q, 2), round(sim, 3), round(dp, 1), round(per, 2), h], open(p[:-4] + ".json", "w"), ensure_ascii=False)
        print(name, who, round(sc, 2), "글자", round(q, 2), "목소리", round(sim, 3), "높이차", round(dp, 1), x, "→", h, flush=True)
    print("끝", l, kind, flush=True)

def starts(asr, text, y, l):
    """낱말마다 시작 시각(ms) — 녹음을 다시 들어 원래 글의 어절에 맞춰요. 못 찾은 어절은 앞뒤 사이를 나눠 채워요"""
    seg, _ = asr.transcribe(librosa.resample(y, orig_sr=SR, target_sr=16000), language=l, word_timestamps=True, beam_size=5, initial_prompt=text)
    heard, at = "", []
    for s in seg:
        for w in s.words or []:
            c = norm(w.word)
            for i, ch in enumerate(c): heard += ch; at.append(w.start + (w.end - w.start) * i / max(1, len(c)))
    toks = text.split(); ours, owner = "", []
    for i, t in enumerate(toks):
        for ch in norm(t): ours += ch; owner.append(i)
    st = [None] * len(toks); st[0] = .04
    for a, b, n in difflib.SequenceMatcher(None, ours, heard, autojunk=False).get_matching_blocks():
        for k in range(n):
            i = owner[a + k]
            if st[i] is None and (a + k == 0 or owner[a + k - 1] != i or k == 0): st[i] = at[b + k]
    size = np.cumsum([0] + [len(norm(t)) + 1 for t in toks]); dur = len(y) / SR; known = [i for i, v in enumerate(st) if v is not None]
    for i in range(len(st)):
        if st[i] is None:
            p = max(k for k in known if k < i); q = min((k for k in known if k > i), default=None); a, b, e = size[p], size[q] if q else size[-1], st[q] if q else dur
            st[i] = st[p] + (e - st[p]) * (size[i] - a) / (b - a)
    for i in range(1, len(st)): st[i] = max(st[i], st[i - 1] + .08)
    return [min(v, dur - .05) for v in st]

def level(y, who):
    """사람마다 소리 크기를 같게"""
    e = librosa.feature.rms(y=y)[0]; y = y * (.085 if who == "narr" else .095) / np.sqrt((e[e > e.max() * .1] ** 2).mean()); return y * min(1, .95 / np.abs(y).max())

def together(ys):
    """여러 목소리를 겹쳐 다 같이 말하는 소리로(길이를 가운데 사람에게 맞춰요)"""
    if len(ys) == 1: return ys[0]
    m = sorted(len(y) for y in ys)[len(ys) // 2]; out = np.zeros(int(m * 1.1) + 2000, np.float32)
    for i, y in enumerate(ys):
        y = librosa.effects.time_stretch(y, rate=float(np.clip(len(y) / m, .8, 1.3))); k = i * 500; y = y[:len(out) - k]; out[k:k + len(y)] += y * .7
    return out * min(1, .95 / np.abs(out).max())

def join(lines, src, dst, hashes):
    """hashes = {"ko": {글: 해시}, "en": {글: 해시}}"""
    from faster_whisper import WhisperModel
    from polish import save, warm
    asr = WhisperModel(os.environ.get("FW_MODEL", "/root/.cache/fw-small"), device="cpu", compute_type="int8", cpu_threads=4)
    TM = json.load(open(os.path.join(dst, "tm.json")))
    for l in ("ko", "en"):
        d = os.path.join(dst, "ko") if l == "ko" else dst; new = set()
        for n, row in enumerate(lines):
            t = row[l == "en"]; h = hashes[l][t]
            if not t or h in new: continue
            ps = parts(n - 1, *row, l); out, tm, pos = [np.zeros(int(.05 * SR), np.float32)], [], .05
            for j, (who, x, _) in enumerate(ps):
                y = together([level(sf.read(os.path.join(src, k + ".wav"), dtype="float32")[0], who) for k in ([f"{l}{n - 1:03d}_{j}+{w}" for w in ALL] if who == "all" else [f"{l}{n - 1:03d}_{j}"])])
                f = int(.02 * SR); y[:f // 2] *= np.linspace(0, 1, f // 2); y[-f:] *= np.linspace(1, 0, f)
                tm += [pos + v for v in starts(asr, x, y, l)]; gap = 0 if j == len(ps) - 1 else .22 if who == "narr" else .4  # 지문 → 대사는 바로, 대사 → 지문은 한 숨 쉬고
                out += [y, np.zeros(int(gap * SR), np.float32)]; pos += len(y) / SR + gap
            if len(ps) == 1 and len(tm) < len(t.split()): tm = [round(.01 * k, 3) for k in range(len(t.split()) - len(tm))] + tm  # 이름표("하율:")는 소리 없이 지나가요
            assert len(tm) == len(t.split()), (t, len(tm))
            y = warm(np.concatenate(out + [np.zeros(int(.12 * SR), np.float32)])); y = y[:int((pos + .15) * SR)]; f = int(.03 * SR); y[-f:] *= np.linspace(1, 0, f)
            save(y, os.path.join(d, h + ".mp3")); TM[h] = [round(v * 1000) for v in tm]; new.add(h)
        p = os.path.join(d, "index.json"); json.dump(sorted(set(json.load(open(p))) | new), open(p, "w"), separators=(",", ":")); print("이음", l, len(new), flush=True)
    json.dump(TM, open(os.path.join(dst, "tm.json"), "w"), separators=(",", ":"))

if __name__ == "__main__":
    lines = json.load(open(sys.argv[2])); os.makedirs(sys.argv[3], exist_ok=True)
    if sys.argv[1] == "make": make(lines, sys.argv[3], sys.argv[4], sys.argv[5])
    elif sys.argv[1] == "join": join(lines, sys.argv[3], sys.argv[4], json.load(open(sys.argv[5])))
    elif sys.argv[1] == "list":
        for l in ("ko", "en"):
            for n, (ko, en) in enumerate(lines):
                print(f"{l}{n - 1:03d}", " | ".join(f"[{w}] {speak(x, l)} ({m})" for w, x, m in parts(n - 1, ko, en, l)))
