# 🎭 그림책 인물 대사를 연기 지시와 함께 녹음해요(Gemini TTS) — 지문은 그대로 Leda(chirp_ko.py), 영어는 그대로 F1
#   BOOK=pu3 python3 -B scripts/voice/gemini_cast.py make <books.json> <대사폴더> [인물,인물…] [벌 수]   — 줄마다 여러 벌(koNNN_t1.wav …). 이미 있는 것은 건너뛰어요
#   하루 한도(모델마다 100번)를 넘는 양은 BATCH=1 을 붙여 묶음으로 맡기고, 나온 이름으로 fetch <이름>
#   BOOK=pu3 python3 -B scripts/voice/gemini_cast.py pick <books.json> <대사폴더> <고른폴더> [인물…]   — 줄마다 가장 좋은 한 벌을 골라요(글자 · 끝 억양 · 높낮이 · 같은 목소리)
#   BOOK=pu python3 -B scripts/voice/gemini_cast.py join <books.json> <고른폴더> public/voice   — 설명은 그대로 두고 대사만 바꿔 넣어요 → level.py --check(새 책은 chirp_ko.py join TALK=고른폴더)
# 푸언니(pu)는 예전 목소리 그대로 두고, 나머지는 넣을 때 억양 폭을 절반으로 줄여요(calm · pip install praat-parselmouth). 이미 줄인 녹음을 다시 줄이지 않게 늘 고른폴더의 원본에서 넣어요
# VOICE 는 사용자가 견본을 듣고 고른 목소리라 바꾸지 않아요. 돈이 드는 목소리: 쓴 돈은 gemini_tts.py 가 기록하고 한도에서 멈춰요
import importlib, json, os, re, sys
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
from gemini_tts import batch, fetch, say, usage
NAME = " 이름의 첫소리 '푸'는 입술을 터뜨려 거센소리로 또렷하게 말해요('부'가 아니에요)."  # 푸언니 · 푸동이가 "부언니"로 들리지 않게
REAL = "진짜 아이가 그 순간에 말하듯이 자연스럽게. "
WHO = {  # 인물: (목소리, 인물 설명)
    "chaebin": ("Zephyr", "여섯 살 한국 여자아이. 높고 맑고 앳된 어린아이 목소리로, " + REAL),
    "chaeeun": ("Achernar", "다섯 살 한국 여자아이, 장난꾸러기 여동생. 아주 높고 앳되고 통통 튀는 어린아이 목소리로, " + REAL),
    "pu": ("Despina", "작고 포근한 곰 인형 친구, 다정한 언니 같은 아이. 달콤하고 밝고 귀여운 목소리로 과장 없이 자연스럽게. "),
    "mongi": ("Autonoe", "여섯 살 한국 남자아이. 맑고 앳되고 다정한 어린아이 목소리로, " + REAL),
    "mama": ("Callirrhoe", "서른 살쯤 된 다정한 한국 엄마. 부드럽고 맑고 따뜻한 목소리로, 집에서 아이에게 말하듯 자연스럽게. "),
    "papa": ("Iapetus", "서른 살쯤 된 다정한 한국 아빠. 밝고 산뜻하고 장난기 있는 목소리로 자연스럽게. "),
    "baby": ("Zephyr", "세 살 한국 여자 아기. 아주 작고 높고 혀 짧은 듯 앳된 아기 목소리로, " + REAL),  # 꼬마 채빈 = 채빈이와 같은 목소리
    # 푸언니 1 · 2권에만 나오는 인물(사용자가 견본을 보고 추천대로 정함)
    "kongi": ("Laomedeia", "일곱 살 한국 남자아이, 푸언니의 장난꾸러기 친구. 씩씩하고 통통 튀는 앳된 어린아이 목소리로 자연스럽게. "),  # 콩이 · 이불 유령
    "grandpa": ("Algenib", "마음씨 좋은 한국 할아버지. 낮고 푸근하고 살짝 쉰 목소리로 자연스럽게. "),  # 할아버지 · 그림자 대장
    "grandma": ("Gacrux", "다정한 한국 할머니. 부드럽고 느긋하고 정이 많은 나이 든 목소리로 자연스럽게. "),  # 할머니 · 부엉이 할머니
    "mom": ("Sulafat", "푸언니의 엄마 곰. 포근하고 넉넉하고 사랑이 많은 한국 엄마 목소리로 자연스럽게. "),
    "dad": ("Algieba", "푸언니의 아빠 곰. 굵고 따뜻하고 든든한 한국 아빠 목소리로 자연스럽게. "),
    "baker": ("Sadachbia", "빵집 아저씨 곰. 유쾌하고 넉살 좋은 한국 아저씨 목소리로 자연스럽게. "),
    "apple": ("Aoede", "작고 동글동글한 사과 친구. 아주 작고 새침하고 귀여운 어린아이 목소리로 자연스럽게. "),  # 사과푸
    # 파랑새반 책(사용자가 맡겨서 견본 129벌을 재어 고름 · 한 책에서 목소리가 겹치지 않게)
    "hayul": ("Kore", "여섯 살 한국 여자아이. 높고 맑고 앳된 어린아이 목소리로, 똑똑하고 또랑또랑하게, " + REAL),  # 하율
    "somin": ("Laomedeia", "여섯 살 한국 여자아이. 높고 맑고 앳된 어린아이 목소리로, 시원시원하고 자신 있게, " + REAL),  # 소민
    "jia": ("Despina", "여섯 살 한국 여자아이. 높고 맑고 앳된 어린아이 목소리로, 차분하고 다정하게, " + REAL),  # 지아
    "roun": ("Puck", "여섯 살 한국 남자아이. 높고 맑고 앳된 어린아이 목소리로, 씩씩하고 신나게, " + REAL),  # 로운
    "siwoo": ("Autonoe", "여섯 살 한국 남자아이. 높고 맑고 앳된 어린아이 목소리로, 수줍고 순하게, " + REAL),  # 시우
    "juhwan": ("Umbriel", "여섯 살 한국 남자아이. 높고 맑고 앳된 어린아이 목소리로, 시크하고 능청스럽게, " + REAL),  # 주환
    "gyeol": ("Autonoe", "여섯 살 한국 남자아이. 높고 맑고 앳된 어린아이 목소리로, 겁이 많지만 다정하게, " + REAL),  # 결이
    "saebom": ("Aoede", "여섯 살 한국 여자아이. 높고 맑고 앳된 어린아이 목소리로, 씩씩하고 장난스럽게, " + REAL),  # 새봄
    "divemom": ("Erinome", "서른 살쯤 된 한국 엄마. 바다를 좋아하는 밝고 활기차고 따뜻한 목소리로 자연스럽게. "),  # 바다 엄마
    "somi": ("Erinome", "이십 대 한국 어린이집 선생님. 상냥하고 밝고 부드러운 목소리로 자연스럽게. "),  # 소미 선생님
    "hyangkyung": ("Vindemiatrix", "삼십 대 한국 어린이집 선생님. 쾌활하고 따뜻하고 힘을 주는 목소리로 자연스럽게. "),  # 향경 선생님
    "bteacher": ("Erinome", "삼십 대 초반 한국 발레 선생님. 밝고 또렷하고 우아하고 격려하는 어른 목소리로 자연스럽게. "),  # 발레 선생님
    "harin": ("Aoede", "네 살 한국 여자아이. 아주 작고 높고 혀 짧은 듯 앳된 아기 같은 목소리로 자연스럽게. "),  # 하린
    "yunsik": ("Puck", "네 살 한국 남자아이. 아주 작고 높고 혀 짧은 듯 앳된 아기 같은 목소리로 자연스럽게. "),  # 윤식
    "santa": ("Algenib", "예순 살 넘은 한국 산타 할아버지. 배에서 울리는 깊고 둥글고 넉넉하고 따뜻한 목소리로 자연스럽게. "),  # 산타 할아버지
    "book": ("Charon", "오래된 마법 책 속 이야기꾼 할아버지. 깊고 차분하고 조금 신비한 목소리로 천천히. "),  # 공룡 책
    "tiger": ("Algieba", "덩치는 크지만 순하고 수줍은 호랑이. 깊고 부드러운 한국 아저씨 목소리로 자연스럽게. "),  # 호랑이
    "sloth": ("Enceladus", "잠이 덜 깬 나무늘보. 낮고 느리고 졸린 한국 아저씨 목소리로 아주 천천히. "),  # 나무늘보
    "elephant": ("Achird", "다섯 살 아기 코끼리. 둥글고 살짝 콧소리가 나는 순한 남자아이 목소리로 자연스럽게. "),  # 코끼리
    "monkey": ("Fenrir", "장난꾸러기 아기 원숭이. 빠르고 가볍고 까부는 높은 목소리로 재미있게. "),  # 원숭이
    "parrot": ("Zephyr", "말하는 앵무새. 높고 날카롭고 익살맞은 목소리로 재미있게. "),  # 앵무새
    "frog": ("Sadachbia", "통통 튀는 아기 개구리. 살짝 걸걸하고 능청스러운 목소리로 재미있게. "),  # 개구리
}
LOW = {"chaebin": 270, "chaeeun": 290, "pu": 270, "mongi": 240, "baby": 330, "kongi": 240, "apple": 270, **dict.fromkeys("hayul somin jia saebom".split(), 270), **dict.fromkeys("roun siwoo juhwan gyeol elephant".split(), 240), "harin": 290, "yunsik": 290}  # 이보다 낮으면 덜 골라요(Hz)
def style(book):
    """{줄 또는 (줄, 토막): (끝 억양, 마음, 연기 지시)} — 3권만 끝 억양을 <책>_act.py 에 따로 적었어요"""
    S = importlib.import_module(book + "_style").STYLE
    if all(isinstance(v, tuple) for v in S.values()): return S
    A = importlib.import_module(book + "_act").ACT; return {n: (*A.get(n, ("v", "속삭")), v) for n, v in S.items()}
def lines(book, path):
    """[(줄 번호, 토막 번호, 인물, 대사)…] — path 는 BOOKS_OUT 으로 뽑은 책 글(json). 연기 지시가 있는 대사만(아기 울음처럼 지시가 없는 줄은 지금 녹음 그대로)"""
    import chirp_ko; S = style(book)
    L = [(i - 1, j, w, x) for i, p in enumerate(chirp_ko.book_parts(book, json.load(open(path))[book]["lines"])) for j, (w, x) in enumerate(p) if w not in ("narr", "pu") and ((i - 1, j) in S or i - 1 in S)]  # 푸언니(pu)는 예전 목소리(story_cast.py) 그대로예요
    import story_cast as c  # 여럿이 함께 말하는 줄(all · chaebin+jia)은 한 사람씩 따로 녹음하고(토막 이름 "0+roun") 고를 때 겹쳐요
    return [(n, j if len(g) < 2 else f"{j}+{q}", q, x) for n, j, w, x in L for g in [c.group(w)] for q in g]
CALM, YOUNG = .5, 1.1  # 🤫 억양 폭은 절반으로, 아이들 음색은 조금 더 어리게(사용자가 견본을 듣고 고름: 감정이 과하고 어른 같다고 해서 고쳤어요)
KIDS = set("chaebin chaeeun baby mongi kongi apple hayul somin jia roun siwoo juhwan gyeol saebom harin yunsik elephant monkey parrot frog".split())
EASE = {("ocean", 4): (.7, 1.1), ("jungle", 107): (.5, 1.0)}  # 그대로 누르면 발음이 흐려지는 줄: (억양 폭, 음색)
puff = lambda x, st: [t for w, t in zip(x.split(), st) if re.match(r"\W*푸", w)]  # 푸언니 · 푸동이 … 낱말이 시작되는 시각
def calm(y, who, sr, keep=(), how=None):
    """높낮이의 폭만 줄여요(가운데 높이 · 빠르기 · 길이는 그대로라 낱말 시각이 바뀌지 않아요). 숨소리 · 자음은 원래 소리 그대로 둬요 — 함께 누르면 흐려져요.
    keep: "푸"로 시작하는 낱말의 시각(puff). 우리말 "푸"와 "부"는 첫소리 높이로도 구별돼서, 첫 글자만 원래 소리 · 높이를 남겨요(안 그러면 "부언니"로 들려요)"""
    import numpy as np, parselmouth; from parselmouth.praat import call
    width, young = how or (CALM, YOUNG); s = parselmouth.Sound(y.astype("float64"), sr); f = s.to_pitch_ac(pitch_floor=75, pitch_ceiling=900).selected_array["frequency"]; f = f[f > 0]
    if len(f) < 5: return y
    m = float(np.median(f)); lo, hi = max(75, m * .45), min(900, m * 2.4); src, k, first = s, width, []
    if len(keep):
        M = call(s, "To Manipulation", .005, lo, hi); P = call(M, "Extract pitch tier"); N = call("Create PitchTier", "n", 0, len(y) / sr); k = 1.0
        q = [(call(P, "Get time from index", i), call(P, "Get value at index", i)) for i in range(1, call(P, "Get number of points") + 1)]
        for t0 in keep:
            on0 = next((t for t, *_ in q if t > t0 - .04), t0); first.append((min(t0, on0) - .15, on0)); q = [(t, h, max((w[0] if w else 0), float(np.interp(t, [on0 - .02, on0, on0 + .12, on0 + .22], [0, 1, 1, 0])))) for t, h, *w in q]
        for t, h, w in q: call(N, "Add point", t, m * (h / m) ** (width + (1 - width) * w))
        call([M, N], "Replace pitch tier"); src = call(M, "Get resynthesis (overlap-add)")
    z = call(src, "Change gender", lo, hi, young if who in KIDS else 1.0, 0.0, k, 1.0).values[0].astype(np.float32); z = np.pad(z, (0, max(0, len(y) - len(z))))[:len(y)]
    p = s.to_pitch_ac(time_step=.004, pitch_floor=max(75, m * .5), pitch_ceiling=900); v = p.selected_array["frequency"] > 0; v = v & np.r_[[False] * 3, v[:-3]]  # 울림이 시작되고 12ms 까지는 원래 소리
    on = np.interp(np.arange(len(y)) / sr, p.xs(), v.astype(float)); k = int(.008 * sr); on = np.convolve(on, np.ones(k) / k, "same")
    for a, b in first: on *= np.interp(np.arange(len(y)) / sr, [a - .02, a, b + .09, b + .12], [1, 0, 0, 1])  # "푸" 한 글자는 원래 소리
    r = np.sqrt(((y * on) ** 2).mean() / max(1e-12, ((z * on) ** 2).mean())); return (y * (1 - on) + z * r * on).astype(np.float32)
say_as = lambda S, n, j: S.get((n, j)) or S[n]
name = lambda n, j: f"ko{n:03d}" + ("" if j == 1 else f"_{j}")
def make(path, out, who, takes):
    book = os.environ["BOOK"]; T, only = style(book), [int(v) for v in os.environ.get("ONLY", "").split(",") if v]; os.makedirs(out, exist_ok=True)
    def S(n, j, w, x, t):  # 홀수 벌은 이름을 또렷하게 · 여섯 번째 벌부터는 더 앳되게(여러 가지로 뽑아 그중에서 골라요)
        return WHO[w][1] + say_as(T, n, j)[2] + (NAME if "푸" in x and t % 2 else "") + (" 처음부터 끝까지 어린아이처럼 높고 앳된 목소리를 지켜요." if t > 5 and w in LOW else "")
    J = [(WHO[w][0], S(n, j, w, x, t), x, os.path.abspath(f"{out}/{name(n, j)}_t{t}.wav")) for t in range(1, takes + 1) for n, j, w, x in lines(book, path) if w in who and (not only or n in only)]
    J = [q for q in J if not os.path.exists(q[3])]; print("새로", len(J), "벌", flush=True)
    if os.environ.get("BATCH"): return print(batch(J)) if J else None
    with ThreadPoolExecutor(4) as e: R = list(e.map(lambda q: say(*q), J))
    print("못 만든 것", [q[3] for q, r in zip(J, R) if not r], usage(), flush=True)
def look(a):
    """한 벌을 들어 보고 재요: (글자 맞음 0~1, 높이 Hz, 폭 반음, 끝 반음, 목 길이 dF Hz, 길이 초, 들린 글)"""
    import librosa, numpy as np, parselmouth, soundfile as sf; from difflib import SequenceMatcher; from faster_whisper import WhisperModel; from story_act import tune
    global ASR; ASR = globals().get("ASR") or WhisperModel(os.environ.get("FW_MODEL", "medium"), device="cpu", compute_type="int8", cpu_threads=1)
    p, x = a; y, sr = sf.read(p, dtype="float32"); g = tune(y) or (0, 0, 0); n = lambda t: re.sub(r"[^가-힣]", "", t).replace("푸", "부").replace("퓨", "부")
    h = "".join(s.text for s in ASR.transcribe(librosa.resample(y, orig_sr=sr, target_sr=16000), language="ko", beam_size=2, temperature=0)[0])
    f = parselmouth.Sound(y.astype("float64"), sr).to_formant_burg(max_number_of_formants=5, maximum_formant=7000); t = np.arange(.05, len(y) / sr - .05, .02)
    v = np.array([[f.get_value_at_time(k, u) for k in (1, 2, 3, 4)] for u in t]); v = v[~np.isnan(v).any(1)]; d = float(np.mean(np.median(v, 0) / [.5, 1.5, 2.5, 3.5])) if len(v) else 0
    k = np.where(np.abs(y) > np.abs(y).max() * .03)[0]; return SequenceMatcher(None, n(x), n(h)).ratio(), g[0], g[1], g[2], d, (k[-1] - k[0]) / sr, h.strip()
def burst(p):
    """첫소리가 터진 뒤 목소리가 떨리기까지(ms) — 'ㅍ'은 60 넘게, 'ㅂ'은 짧아요"""
    import numpy as np, parselmouth, soundfile as sf
    y, sr = sf.read(p, dtype="float32"); w = sr // 200; e = np.sqrt((y[:len(y) // w * w].reshape(-1, w) ** 2).mean(1)); a = np.argmax(e > e.max() * .02) * .005
    t = parselmouth.Sound(y.astype("float64"), sr).to_pitch_ac(time_step=.002, pitch_floor=150, pitch_ceiling=800, voicing_threshold=.5); v = [u for u, f in zip(t.xs(), t.selected_array["frequency"]) if f > 0 and u > a - .02]
    return (v[0] - a) * 1000 if v else 0
def chorus(G, to, who):
    """다 같이 말하는 줄: 사람마다 여러 벌 가운데 말 빠르기와 쉬는 자리가 가장 잘 맞는 벌끼리 골라 겹쳐요"""
    import itertools, librosa, numpy as np, soundfile as sf; from chirp_ko import trim; from polish import SR; from story_cast import level, together
    Y = [[trim(calm(librosa.resample(y, orig_sr=r, target_sr=SR) if r != SR else y, w, SR)) for y, r in (sf.read(p, dtype="float32") for p in g)] for g, w in zip(G, who)]
    def shape(y): e = librosa.feature.rms(y=y)[0]; e = np.interp(np.linspace(0, 1, 200), np.linspace(0, 1, len(e)), e); e = np.sqrt(e / e.max()); return (e - e.mean()) / e.std()
    E = [[shape(y) for y in g] for g in Y]; top = None
    for c in itertools.product(*[range(len(g)) for g in Y]):
        t = [len(Y[i][k]) for i, k in enumerate(c)]; q = np.mean([(E[i][c[i]] * E[j][c[j]]).mean() for i in range(len(c)) for j in range(i)]) - np.std(np.log(t))
        if top is None or q > top[0]: top = (q, c)
    sf.write(to, together([level(Y[i][k], "") for i, k in enumerate(top[1])]), SR); print("다 같이", os.path.basename(to), "사람", len(G), f"맞음 {top[0]:.2f}")
# 받아쓰기가 소리 나는 대로 · 숫자로 적어도 맞는 말로 봐요(결이야 → 겨리야, 세 개 → 3개)
SAME = [v.split("=") for v in "결이=겨리 뿔이=뿌리 새봄=세범 떼=때 뀌었=꼈 우아=우와 랄라=라라 어떻게=어떡해 맞혔=맞췄 맞혀=맞춰 쭈욱=쭉 365=삼백육십오 60=육십 7=일곱 3=세 1등=일등 푸=부 퓨=부".split()]
def same(x, h):
    from difflib import SequenceMatcher
    def n(t):
        for a, b in SAME: t = t.replace(a, b)
        return re.sub(r"[^가-힣]", "", t)
    return SequenceMatcher(None, n(x), n(h)).ratio()
def pick(path, out, dst, who):
    """줄마다 가장 좋은 한 벌 → dst/koNNN_1.wav · json [인물, 글, 점수, 고른 벌, 글자, 높이, 폭, 끝, 들린 글]. 잰 값은 out/look.json 에 남겨 두고 다시 써요"""
    import shutil, statistics as st; from concurrent.futures import ProcessPoolExecutor
    book = os.environ["BOOK"]; T = style(book); os.makedirs(dst, exist_ok=True); from story_act import WANT
    m = os.path.join(out, "look.json"); M = json.load(open(m)) if os.path.exists(m) else {}
    X = {f"{name(n, j)}_t{t}": ((n, j), w, x) for n, j, w, x in lines(book, path) if w in who for t in range(1, 17) if os.path.exists(f"{out}/{name(n, j)}_t{t}.wav")}
    N = [k for k in X if k not in M]
    with ProcessPoolExecutor(int(os.environ.get("JOBS", "4"))) as e:  # 한 사람이 메모리 2.3GB쯤 써요. 멈춰도 이어 할 수 있게 조금씩 남겨 둬요
        for i in range(0, len(N), 60): M.update(zip(N[i:i + 60], e.map(look, [(f"{out}/{k}.wav", X[k][2]) for k in N[i:i + 60]]))); json.dump(M, open(m, "w"), ensure_ascii=False)
    mid = {w: (st.median(M[k][4] for k in X if X[k][1] == w), st.median(M[k][1] for k in X if X[k][1] == w)) for w in {v[1] for v in X.values()}}; best = {}
    for k, (n, w, x) in X.items():
        q, f0, wide, end, d, sec, h = M[k]; q = max(q, same(x, h)); way, mood, _ = say_as(T, *n); lo = WANT[mood][0]; per = sec / max(3, len(re.sub(r"[^가-힣]", "", x)))
        bad = {"글자": (1 - q) * 1.5, "끝": (max(0, end - 1) if way == "v" else max(0, 2 - end) if way == "^" else 0) * .05, "폭": max(0, lo - wide) * .03, "목소리": abs(d / mid[w][0] - 1) * 1.2, "빠르기": max(0, per - .45) * 1.5 + max(0, .1 - per) * 4,
               "높이": (max(0, 1 - f0 / mid[w][1]) if mood in ("외침", "놀람", "신남") else 0) * .6}
        if w in LOW: bad["앳됨"] = max(0, 1 - f0 / LOW[w]) * .8  # 차분한 줄이 어른처럼 낮아지지 않게(아이 · 푸언니)
        if "푸" in x: bad["이름"] = .06 * (h.count("푸") < x.count("푸")) + (.2 * (burst(f"{out}/{k}.wav") < 50) if x[0] == "푸" else 0)  # 이름이 또렷한 벌을 먼저
        sc = 1 - sum(bad.values())
        if n not in best or sc > best[n][0]: best[n] = (sc, k, bad)
    both = {}
    for n in [n for n in best if "+" in str(n[1])]: both.setdefault((n[0], int(str(n[1]).split("+")[0])), []).append(n)
    for (a, j), g in sorted(both.items()): chorus([[f"{out}/{k}.wav" for k in X if X[k][0] == n and M[k][0] > max(M[q][0] for q in X if X[q][0] == n) - .12] for n in g], f"{dst}/ko{a:03d}_{j}.wav", [n[1].split("+")[1] for n in g])
    for n, (sc, k, bad) in sorted(best.items(), key=lambda v: (v[0][0], str(v[0][1]))):
        _, w, x = X[k]; q, f0, wide, end, *_, h = M[k]; to = f"{dst}/ko{n[0]:03d}_{n[1]}"; shutil.copy(f"{out}/{k}.wav", to + ".wav"); json.dump([w, x, round(sc, 2), k.split('_t')[1], round(q, 2), round(f0), round(wide, 1), round(end, 1), h], open(to + ".json", "w"), ensure_ascii=False)
        print(f"{n[0]:3d} {w:8s}{say_as(T, *n)[:2]} 점수 {sc:.2f} {k.split('_t')[1]} 글자 {q:.2f} 높이 {f0:.0f} 폭 {wide:.1f} 끝 {end:+.1f}", x, "→", h, {a: round(b, 2) for a, b in bad.items() if b > .06})
def join(path, best, dst):
    """고른 대사를 책 녹음에 넣어요: 설명(Leda)은 지금 녹음에서 그대로 잘라 쓰고 대사 토막만 바꿔요 → dst/ko/<해시>.mp3 · tm.json. 새로 만드는 설명이 없어 돈이 들지 않아요"""
    import subprocess, numpy as np, chirp_ko as ck, story_cast as c; from faster_whisper import WhisperModel; from level import GOAL, limit, loud; from polish import SR, load, warm
    book = os.environ["BOOK"]; rows = json.load(open(path))[book]["lines"]; tp = os.path.join(dst, "tm.json"); TM = json.load(open(tp)); even = lambda y: y * 10 ** ((-20 - loud(y)) / 20)
    asr = WhisperModel(os.environ.get("FW_MODEL", "small"), device="cpu", compute_type="int8", cpu_threads=4); out = {}
    for i, ((t, h, *_), ps) in enumerate(zip(rows, ck.book_parts(book, rows))):
        f = {j: f"{best}/ko{i - 1:03d}_{j}.wav" for j, (w, _) in enumerate(ps) if w not in ("narr", "pu") and os.path.exists(f"{best}/ko{i - 1:03d}_{j}.wav")}
        if not f: continue
        old = ck.cut(load(f"{dst}/ko/{h}.mp3"), TM[h], ps); z, tm, pos = [np.zeros(int(.05 * SR), np.float32)], [], .05
        for j, (w, x) in enumerate(ps):
            y, st = old[j] if j not in f else (lambda y: (y, c.starts(asr, c.speak(x, "ko"), y, "ko")))(ck.trim(warm(load(f[j]))))
            if j in f and len(c.group(w)) < 2: y = calm(y, w, SR, puff(x, st), EASE.get((book, i - 1)))
            y = even(y).astype(np.float32); n = ck.W; y[:n] *= np.linspace(0, 1, n); y[-n:] *= np.linspace(1, 0, n); gap = .12 if j == len(ps) - 1 else .3 if w == "narr" else .4
            tm += [pos + v for v in st]; z += [y, np.zeros(int(gap * SR), np.float32)]; pos += len(y) / SR + gap
        if len(ps) == 1: tm = [round(.01 * k, 3) for k in range(len(t.split()) - len(tm))] + tm  # 이름표("하율:")는 소리 없이 지나가요
        assert len(tm) == len(t.split()), (t, len(tm)); x = np.concatenate(z).astype(np.float32); y, g = x, GOAL - loud(x)
        for _ in range(4):
            y = limit(x * 10 ** (g / 20)); e = GOAL - loud(y)
            if abs(e) < .3: break
            g += e
        ms = [max(0, round(v * 1000)) for v in tm]
        for k in range(1, len(ms)): ms[k] = max(ms[k], ms[k - 1] + 1)
        out[h] = (y, ms)
    for h, (y, ms) in out.items():  # 모두 잘 되었을 때만 넣어요. 설명을 두 번 줄이는 셈이라 조금 더 좋은 음질(-q:a 3)로 담아요
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ac", "1", "-ar", str(SR), "-i", "-", "-c:a", "libmp3lame", "-q:a", "3", f"{dst}/ko/{h}.mp3"], input=y.astype(np.float32).tobytes(), check=True); TM[h] = ms
    json.dump(TM, open(tp, "w"), separators=(",", ":")); print("넣음", len(out), flush=True)
if __name__ == "__main__":
    a = sys.argv[1:]
    if a[0] == "make": make(a[1], a[2], a[3].split(",") if len(a) > 3 else list(WHO), int(a[4]) if len(a) > 4 else 4)
    if a[0] == "fetch": print(fetch(a[1]), usage())
    if a[0] == "pick": pick(a[1], a[2], a[3], a[4].split(",") if len(a) > 4 else list(WHO))
    if a[0] == "join": join(*a[1:4])
