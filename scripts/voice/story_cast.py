# 🎭 그림책 한국어 낭독 — 지문은 밝고 담백한 목소리, 대사는 등장인물마다 다른 목소리로(아이들은 여섯 살 목소리). 누가 말하는지는 대본(pu_cast.py · blue_cast.py)에 적어요
# 목소리: Qwen3-TTS 1.7B(Apache 2.0 — 만든 소리를 자유롭게 쓸 수 있어요). VoiceDesign 이 설명만 보고 목소리를 한 번 만들고(cast/), Base 가 그 목소리 그대로 모든 줄을 읽어요. 실제 사람 목소리는 쓰지 않아요
#   준비: pip install qwen-tts faster-whisper librosa pedalboard · huggingface 의 Qwen/Qwen3-TTS-12Hz-1.7B-{VoiceDesign,Base} 를 MODELS 폴더의 vd · base 로
#   1) 줄 목록 lines.json = [[한국어, 영어], …](첫 줄은 제목) · BOOK=pu|pu2|pu3|ocean|dino|jungle|santa
#   2) python3 story_cast.py cast [이름,이름…] — 목소리 정하기(높이가 알맞은 것). 이미 있는 목소리는 그대로 둬요
#   3) python3 story_cast.py make lines.json 저장폴더 0/2 (다른 창에서 1/2) — 이미 만든 토막은 건너뛰어요
#   4) python3 story_cast.py join lines.json 저장폴더 public/voice hashes.json — 토막을 이어 mp3 · 낱말 시간표(tm.json) · index.json 까지
# 토막마다 다시 들어 보고(글자 맞음) 기준 목소리와 비교해(누구 목소리인지 · 높이) 가장 잘 된 것을 골라요. 영어는 기존 목소리(story_en.py)예요
import difflib, json, os, re, sys, zlib
import numpy as np, soundfile as sf, librosa
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
from pu_cast import CAST
from voices import VOICES
ALL, TAG = (), {}
if os.environ.get("BOOK") == "pu2": from pu2_cast import CAST  # 🔵 푸언니 2편(목소리는 1편과 같아요)
elif os.environ.get("BOOK") == "pu3": from pu3_cast import CAST  # 🟢 푸언니 3편(아빠 papa 만 새 목소리)
elif os.environ.get("BOOK") == "ballet": from ballet_cast import CAST  # 🩰 손잡고, 하나 둘 셋!(여럿이 함께 말하면 "chaebin+jia")
elif os.environ.get("BOOK", "pu") != "pu":  # 🐦 BOOK=ocean|dino|jungle|santa: 파랑새반 책(대본 blue_cast.py)
    from blue_cast import ALL, CASTS, TAG
    CAST = CASTS[os.environ["BOOK"]]
MODELS, TH, SR = os.environ.get("MODELS", "."), int(os.environ.get("THREADS", "2")), 24000
REFS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "cast")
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

def group(who): return ALL if who == "all" else tuple(who.split("+"))  # 함께 말하는 사람들

def speak(x, l):
    x = re.sub("[\U0001F000-\U0001FAFF\u2600-\u27BF\u2B00-\u2BFF\uFE0F]", "", x).strip()
    x = x.replace("……", "...").replace("…", "...").replace("‘", "").replace("’", "'" if l == "en" else "")
    if l == "en":
        x = re.sub(r"\bT\. rex\b", "T-rex", x); x = re.sub(r"\b[A-Z]{3,}\b", lambda m: m.group().capitalize(), x); x = re.sub(r"([A-Za-z])\1{2,}", r"\1\1", x)
        if os.environ.get("NAMES", "1") == "1":
            for a, b in NAMES.items(): x = re.sub(rf"\b{a}(?![a-z])", b, x)
    if l == "ko": x = re.sub(r"(?<=[가-힣])'(?=[가-힣])", "", x)  # '이따가'는 → 이따가는(따옴표에서 말이 끊기지 않게)
    return re.sub(r"'(?!\w)|(?<!\w)'", "", x)

def tidy(y, sr):
    y = librosa.resample(np.asarray(y, np.float32), orig_sr=sr, target_sr=SR) if sr != SR else np.asarray(y, np.float32)
    e = librosa.feature.rms(y=y, frame_length=1024, hop_length=256)[0]; k = np.where(e > e.max() * .025)[0]
    return y[max(0, k[0] * 256 - 1000):k[-1] * 256 + 2600].copy()

def pitch(y):
    """(높이 Hz, 높낮이 폭 반음)"""
    f = librosa.yin(y, fmin=75, fmax=650, sr=SR); r = librosa.feature.rms(y=y, frame_length=2048, hop_length=512)[0]; n = min(len(f), len(r)); v = f[:n][r[:n] > r[:n].max() * .2]
    return float(np.median(v)), float(12 * np.log2(np.percentile(v, 90) / np.percentile(v, 10)))

def listen(asr, y, x):
    h = "".join(s.text for s in asr.transcribe(librosa.resample(y, orig_sr=SR, target_sr=16000), language="ko", beam_size=3)[0])
    a, b = re.sub("푸언니", "언니", norm(x)), re.sub("[푸후부투토포]언니", "언니", norm(h)); return difflib.SequenceMatcher(None, a, b, autojunk=False).ratio(), h  # '푸'는 받아 적는 프로그램이 자주 헷갈려요

def tools(model):
    import torch
    from faster_whisper import WhisperModel
    from qwen_tts import Qwen3TTSModel as Q
    torch.set_num_threads(TH)
    return torch, WhisperModel(os.environ.get("FW_MODEL", "/root/.cache/fw-small"), device="cpu", compute_type="int8", cpu_threads=TH), Q.from_pretrained(os.path.join(MODELS, model), device_map="cpu", dtype=torch.bfloat16)

def opts(x): return dict(temperature=.7, subtalker_temperature=.7, max_new_tokens=int(12.5 * (len(norm(x)) * .4 + 3)))  # 말이 끝없이 이어지지 않게(1초 = 12.5)

def cast(names):
    """목소리 정하기: 설명대로 여러 번 만들어 보고 높이 · 또렷함이 알맞은 것을 cast/ 에"""
    names = [w for w in names if not os.path.exists(os.path.join(REFS, w + ".ogg"))]
    if not names: return
    torch, asr, m = tools("vd")
    for w in names:
        d, x, lo, hi = VOICES[w]; best = None
        for k in range(int(os.environ.get("TAKES", "5"))):
            torch.manual_seed(int(os.environ.get("SEED", "1")) * 100 + k + zlib.crc32(w.encode()) % 997); a, sr = m.generate_voice_design(text=x, language="Korean", instruct=d, **opts(x)); y = tidy(a[0], sr)
            (f, wd), (q, h) = pitch(y), listen(asr, y, x); sc = q - max(0, lo - f, f - hi) / 60 - max(0, wd - 10) * .02; print(w, k, round(sc, 2), int(f), "Hz 폭", round(wd, 1), h, flush=True)
            if best is None or sc > best[0]: best = (sc, y, f)
            if sc >= .92: break
        sf.write(os.path.join(REFS, w + ".ogg"), best[1], SR); print("정함", w, round(best[0], 2), int(best[2]), flush=True)

def make(lines, out, part):
    torch, asr, m = tools("base"); me, of = map(int, part.split("/")); ref = {}
    def emb(y): e = m.model.extract_speaker_embedding(audio=y, sr=SR).float().numpy(); return e / np.linalg.norm(e)
    todo, seen = [], set()
    for n, (ko, en) in enumerate(lines):
        if ko in seen: continue  # 똑같은 문장은 녹음 파일도 하나예요
        seen.add(ko)
        for j, (who, x, _) in enumerate(parts(n - 1, ko, en, "ko")): todo += [(f"ko{n - 1:03d}_{j}" + (f"+{w}" if len(group(who)) > 1 else ""), w, speak(x, "ko")) for w in group(who)]  # 다 같이 = 세 아이 목소리를 겹쳐요
    only = os.environ.get("ONLY"); todo = [t for t in todo if (not only or t[0] in only.split(",")) and os.environ.get("WHO", "") in ("", "narr" if t[1] == "narr" else "talk")][me::of]  # WHO=narr|talk 로 나눠 돌릴 수도 있어요
    for name, who, x in todo:
        p = os.path.join(out, name)
        if os.path.exists(p + ".json"): continue
        if who not in ref: y = sf.read(os.path.join(REFS, who + ".ogg"), dtype="float32")[0]; ref[who] = (m.create_voice_clone_prompt(ref_audio=(y, SR), ref_text=VOICES[who][1]), emb(y), pitch(y)[0])
        pr, e0, f0 = ref[who]; best = None; s0 = int(os.environ.get("SEED", "7"))
        for seed in range(s0, s0 + int(os.environ.get("TAKES", "4"))):
            torch.manual_seed(seed * 1000 + zlib.crc32(name.encode()) % 997); a, sr = m.generate_voice_clone(text=x, language="Korean", voice_clone_prompt=pr, **opts(x)); y = tidy(a[0], sr)
            (f, wd), (q, h) = pitch(y), listen(asr, y, x); sim, dp, per = float(emb(y) @ e0), 12 * np.log2(f / f0), len(y) / SR / max(4, len(norm(x)))
            sc = q - max(0, .95 - sim) * 6 - max(0, abs(dp) - 3) * .05 - max(0, per - .45) * 2 - max(0, wd - 11) * .015
            if best is None or sc > best[0]: best = (sc, y, h, q, sim, dp, per, wd)
            if sc >= float(os.environ.get("GOOD", ".88")): break  # 다시 뽑을 때는 GOOD=.97 처럼 높여요
        sc, y, h, q, sim, dp, per, wd = best; sf.write(p + ".wav", y, SR)
        json.dump([who, x, round(sc, 2), round(q, 2), round(sim, 3), round(dp, 1), round(per, 2), h], open(p + ".json", "w"), ensure_ascii=False)
        print(name, who, round(sc, 2), "글자", round(q, 2), "목소리", round(sim, 3), "높이차", round(dp, 1), "폭", round(wd, 1), x, "→", h, flush=True)
    print("끝", part, flush=True)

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
    for l in ("ko",):  # 영어는 기존 녹음 그대로
        d = os.path.join(dst, "ko") if l == "ko" else dst; new = set()
        for n, row in enumerate(lines):
            t = row[l == "en"]; h = hashes[l][t]
            if not t or h in new: continue
            if os.environ.get("LINES") and str(n - 1) not in os.environ["LINES"].split(","): continue  # LINES=26,63: 그 줄만 다시 이어요
            ps = parts(n - 1, *row, l); out, tm, pos = [np.zeros(int(.05 * SR), np.float32)], [], .05
            for j, (who, x, _) in enumerate(ps):
                y = together([level(sf.read(os.path.join(src, k + ".wav"), dtype="float32")[0], who) for k in ([f"{l}{n - 1:03d}_{j}+{w}" for w in group(who)] if len(group(who)) > 1 else [f"{l}{n - 1:03d}_{j}"])])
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
    if sys.argv[1] == "cast": cast(sys.argv[2].split(",")); sys.exit()
    lines = json.load(open(sys.argv[2]))
    if sys.argv[1] == "make": os.makedirs(sys.argv[3], exist_ok=True); make(lines, sys.argv[3], sys.argv[4])
    elif sys.argv[1] == "join": join(lines, sys.argv[3], sys.argv[4], json.load(open(sys.argv[5])))
    elif sys.argv[1] == "list":
        for n, (ko, en) in enumerate(lines): print(f"ko{n - 1:03d}", " | ".join(f"[{w}] {speak(x, 'ko')}" for w, x, _ in parts(n - 1, ko, en, "ko")))
