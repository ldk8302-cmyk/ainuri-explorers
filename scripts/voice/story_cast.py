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
MODELS, TH, SR = os.environ.get("MODELS", "."), int(os.environ.get("THREADS", "2")), 24000
LANG = {"ko": "Korean", "en": "English"}
norm = lambda s: re.sub(r"[^0-9a-z가-힣]", "", s.lower())
NAMES = {"Pu Unni": "푸언니", "Chae-eun": "채은", "Chaebin": "채빈", "Kongi": "콩이", "Mongi": "몽이", "Apple Pu": "애플 푸"}  # 영어 문장 속 이름은 우리말 소리로

def parts(i, ko, en, l):
    """한 줄 → [(누구, 읽을 글, 연기)] · i 는 0부터(제목은 -1)"""
    who, feel, mood = CAST.get(i, ("", "", "책 제목을 소개하듯 설레고 포근하게")); t = ko if l == "ko" else en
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
    x = x.replace("……", "...").replace("…", "...").replace("‘", "").replace("’", "'" if l == "en" else "")
    if l == "en":
        x = re.sub(r"\b[A-Z]{3,}\b", lambda m: m.group().capitalize(), x); x = re.sub(r"([A-Za-z])\1{2,}", r"\1\1", x)
        if os.environ.get("NAMES", "1") == "1":
            for a, b in NAMES.items(): x = x.replace(a, b)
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
    def say(who, x, mood):
        if who == "narr" and l == "ko": return m.generate_custom_voice(text=x, language="Korean", speaker="Sohee", instruct=NARR + (f" {mood}." if mood else ""))
        d = NARR_EN if who == "narr" else VOICE[who].format("Korean" if l == "ko" else "American")
        return m.generate_voice_design(text=x, language=LANG[l], instruct=d + (f" {mood}." if mood else ""))
    todo = []
    for n, (ko, en) in enumerate(lines):
        for j, (who, x, mood) in enumerate(parts(n - 1, ko, en, l)):
            if (who == "narr") == (kind == "narr"): todo.append((f"{l}{n - 1:03d}_{j}", who, speak(x, l), mood))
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
            sc = q - max(0, .965 - sim) * 8 - max(0, dp - 3) * .04 - max(0, per - slow) * 2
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

def join(lines, src, dst, hashes):
    """hashes = {"ko": {글: 해시}, "en": {글: 해시}}"""
    from faster_whisper import WhisperModel
    from polish import save, warm
    asr = WhisperModel(os.environ.get("FW_MODEL", "/root/.cache/fw-small"), device="cpu", compute_type="int8", cpu_threads=4)
    TM = json.load(open(os.path.join(dst, "tm.json")))
    for l in ("ko", "en"):
        d = os.path.join(dst, "ko") if l == "ko" else dst; new = set()
        for n, row in enumerate(lines):
            t = row[l == "en"]; h = hashes[l][t]; ps = parts(n - 1, *row, l); out, tm, pos = [np.zeros(int(.05 * SR), np.float32)], [], .05
            for j, (who, x, _) in enumerate(ps):
                y = sf.read(os.path.join(src, f"{l}{n - 1:03d}_{j}.wav"), dtype="float32")[0]
                e = librosa.feature.rms(y=y)[0]; y = y * (.085 if who == "narr" else .095) / np.sqrt((e[e > e.max() * .1] ** 2).mean()); y *= min(1, .95 / np.abs(y).max())  # 사람마다 소리 크기를 같게
                f = int(.02 * SR); y[:f // 2] *= np.linspace(0, 1, f // 2); y[-f:] *= np.linspace(1, 0, f)
                tm += [pos + v for v in starts(asr, x, y, l)]; gap = 0 if j == len(ps) - 1 else .22 if who == "narr" else .4  # 지문 → 대사는 바로, 대사 → 지문은 한 숨 쉬고
                out += [y, np.zeros(int(gap * SR), np.float32)]; pos += len(y) / SR + gap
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
