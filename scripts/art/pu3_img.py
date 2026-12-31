# 🟢 「푸동이와 초록 단추」(pu3) 그림 다듬기 — 받은 원본 PNG(1280×960) → 고치고 색을 맑게 해서 public/art/tales/pu3/*.webp
#   python3 scripts/art/pu3_img.py <원본 폴더> [나갈 폴더] [그림 이름…]      준비: pip install pillow numpy opencv-python-headless
# 새로 뽑지 않고 코드로 고친 것: 빈 벤치에 푸언니와 우산꽃(19c·19d·20b·20c) · 지붕 속 낙서(24·24c) · 사람 발자국 → 동그란 발자국(16b)
#   우산 색(04b) · 구슬 속 아기(18) · 단추(08·22e·11) · 여동생 잠옷 색(10c) · 파란 미끄럼틀 지붕(21c) · 누런 색과 노란 살빛(WB · MILD · skin)
#   · 푸언니의 번진 눈(19) · 옛 창밖 풍경(16c·16d). 받은 원본 PNG 89장은 배포하지 않고 커밋 78f33f8e 에 남아 있어요
# 09 · 09c 는 다시 그린 그림(원본은 커밋 442d4bcd)이라 색을 건드리지 않아요 · 추억 속의 아이들을 반투명하게 만드는 일은 이 다음에 pu3_observer.py
import os, sys
import cv2, numpy as np
from PIL import Image, ImageDraw
from functools import lru_cache
from multiprocessing import Pool
SRC = sys.argv[1] if len(sys.argv) > 1 else "."
load = lru_cache(None)(lambda k: np.asarray(Image.open(os.path.join(SRC, f"pu3-p{k}.png")).convert("RGB"), np.float32) / 255)

# ── 색(OKLab) ──
M = np.array([[.4122214708, .5363325363, .0514459929], [.2119034982, .6806995451, .1073969566], [.0883024619, .2817188376, .6299787005]])
K = np.array([[.2104542553, .7936177850, -.0040720468], [1.9779984951, -2.4285922050, .4505937099], [.0259040371, .7827717662, -.8086757660]])
lin = lambda c: np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
enc = lambda c: np.where((c := np.clip(c, 0, 1)) <= .0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - .055)
lab = lambda x: np.cbrt(np.maximum(lin(x) @ M.T, 0)) @ K.T
rgb = lambda L: enc(((L @ np.linalg.inv(K).T) ** 3) @ np.linalg.inv(M).T).astype(np.float32)
H, W = 960, 1280
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)

def poly(*pts, soft=2.0):
    m = np.zeros((H, W), np.uint8); cv2.fillPoly(m, [np.array(pts, np.int32)], 255)
    return cv2.GaussianBlur(m.astype(np.float32) / 255, (0, 0), soft)
def disc(cx, cy, rx, ry=None, ang=0, soft=2.0):
    m = np.zeros((H, W), np.uint8); cv2.ellipse(m, (int(cx), int(cy)), (int(rx), int(ry or rx)), ang, 0, 360, 255, -1)
    return cv2.GaussianBlur(m.astype(np.float32) / 255, (0, 0), soft)
mix = lambda a, b, m: a * (1 - m[..., None]) + b * m[..., None]

def white(x, k, wall):
    """누런 빛을 받은 흰 벽(wall=[x0,y0,x1,y1])이 흰색에 가까워지게 k(0~1)만큼 되돌려요(사진기의 화이트밸런스)"""
    x0, y0, x1, y1 = wall; w = np.median(lin(x[y0:y1, x0:x1]).reshape(-1, 3), 0); return enc(lin(x) * (w.max() / w) ** k).astype(np.float32)
def light(x, k):
    """어두운 곳은 두고 가운데 밝기만 살짝 올려요"""
    L = lab(x); l = L[..., 0]; L[..., 0] = l + k * np.sin(np.pi * np.clip(l, 0, 1)); return rgb(L)
def clear(x, k):
    """연한 색에 낀 누런 기운만 덜어요(진한 노랑 = 푸언니 · 미끄럼틀은 그대로)"""
    L = lab(x); l, a, b = L[..., 0], L[..., 1], L[..., 2]; c = np.hypot(a, b)
    ref = np.clip(np.percentile(b[l > np.percentile(l, 60)], 35), 0, .06); soft = np.exp(-(c / .11) ** 2)
    L[..., 2] = b - ref * k * (.25 + .75 * soft) * np.clip(l / .75, 0, 1); return rgb(L)

def skin(x, k=.6, keep=()):
    """푸언니처럼 노래진 살빛만 살구빛(맑은 그림의 색상각 60°)으로 돌려요. 더 진한 노랑인 푸언니 · 미끄럼틀은 그대로"""
    for e in keep: k = k * (1 - disc(*e, soft=8))  # 푸언니가 있는 자리는 빼요
    L = lab(x); B = cv2.GaussianBlur(L.astype(np.float32), (0, 0), 5); h = np.degrees(np.arctan2(B[..., 2], B[..., 1])); c = np.hypot(B[..., 1], B[..., 2]); up = lambda v, a, b: np.clip((v - a) / (b - a), 0, 1)
    w = np.maximum(up(-h, -80, -76), up(-c, -.144, -.136)) * up(h, 58, 64) * up(-h, -90, -86) * up(c, .097, .115) * up(B[..., 0], .55, .68) * up(-c, -.165, -.152); w = cv2.GaussianBlur(w.astype(np.float32), (0, 0), 3) * k
    H0 = np.degrees(np.arctan2(L[..., 2], L[..., 1])); C0 = np.hypot(L[..., 1], L[..., 2]) * (1 - .14 * w); H1 = np.radians(H0 - w * np.clip(H0 - 58, 0, 30)); L[..., 1] = C0 * np.cos(H1); L[..., 2] = C0 * np.sin(H1); return rgb(L)
def city(x, *pts):
    """16·17쪽 창밖을 앞 그림(16b)과 같은 서울 밤 풍경으로"""
    return mix(x, load("16b") * np.float32([.85, .78, .58]), poly(*pts, soft=1.5))

# ── 고치기 ──
@lru_cache(None)
def pu19():
    """19쪽 푸언니의 번진 두 눈을 또렷한 동그란 눈으로"""
    x = load("19").copy()
    for cx, cy, sx in ((970, 611, 972), (1003.5, 617.5, 1004)):
        q = cv2.inpaint((x * 255).astype(np.uint8), (disc(sx, cy - .5, 9, 9, soft=.1) > .5).astype(np.uint8), 4, cv2.INPAINT_TELEA).astype(np.float32) / 255; x = mix(x, q, disc(sx, cy, 9, 9, soft=1.2))
        d = np.hypot((xx - cx) / 3.7, (yy - cy) / 5.6); x = mix(x, np.float32([.23, .11, .05]) * np.ones_like(x), np.clip((1.12 - d) / .26, 0, 1)); g = np.hypot(xx - cx - .9, yy - cy + 2.2); x = mix(x, np.ones_like(x), np.clip(1.9 - g, 0, 1) * .95)
    return x
@lru_cache(None)
def pu_bench():
    """19쪽의 푸언니 + 우산꽃만 오려요: 같은 자리에서 그린 19c 와 다른 곳 = 푸언니와 우산꽃"""
    a, b = load("19"), load("19c"); d = cv2.GaussianBlur(np.abs(a - b).max(2), (0, 0), 1.5)
    keep = poly((770, 480), (850, 370), (960, 310), (1080, 335), (1215, 445), (1215, 480), (1140, 520), (1130, 640), (1095, 760), (905, 760), (905, 540), (780, 520), soft=1) > .5
    m = ((d > .06) & keep).astype(np.uint8); m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((13, 13), np.uint8)); m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((9, 9), np.uint8))
    out = np.zeros_like(m)
    for c in cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0]:
        if cv2.contourArea(c) > 1500: cv2.drawContours(out, [c], -1, 1, -1)
    return cv2.GaussianBlur(cv2.erode(out, np.ones((3, 3), np.uint8)).astype(np.float32), (0, 0), 1.2)
def sit(x, s=1.0, dx=0.0, dy=0.0):
    A = np.float32([[s, 0, dx], [0, s, dy]]); f = lambda v: cv2.warpAffine(v, A, (W, H), flags=cv2.INTER_AREA if s < 1 else cv2.INTER_LINEAR)
    return mix(x, f(pu19()), f(pu_bench()))
def clone(x, src, dst, r, soft=4):
    """src 자리의 무늬를 dst 자리로 옮겨 덮어요(색은 둘레에 맞춰요)"""
    p = (x * 255).astype(np.uint8); (sx, sy), (dx, dy), (rx, ry) = src, dst, r; m = np.zeros((2 * ry, 2 * rx), np.uint8); cv2.ellipse(m, (rx, ry), (rx - 2, ry - 2), 0, 0, 360, 255, -1)
    return cv2.seamlessClone(p[sy - ry:sy + ry, sx - rx:sx + rx].copy(), p.copy(), m, (dx, dy), cv2.NORMAL_CLONE).astype(np.float32) / 255
def button(x, cx, cy, r, tilt=0, shade=1.0, sx=1.0):
    """24e 의 또렷한 초록 단추(가운데 642,775 · 반지름 66)를 작게 달아요"""
    k = r / 66; A = cv2.getRotationMatrix2D((642, 775), tilt, k); A[0] *= 1; A[0, 2] += cx - 642; A[1, 2] += cy - 775
    b = cv2.warpAffine(cv2.GaussianBlur(load("24e"), (0, 0), max(.01, .45 / k)), A, (W, H), flags=cv2.INTER_LINEAR); sh = disc(cx + r * .1, cy + r * .16, r * 1.04, soft=r * .12 + .6) * .35
    return mix(x * (1 - sh[..., None]), np.clip(b * shade, 0, 1), disc(cx, cy, r, soft=.8))
def hue(x, m, h, cmul=1.0, dl=0.0):
    L = lab(x); c = np.hypot(L[..., 1], L[..., 2]) * cmul; T = L.copy(); T[..., 0] += dl; T[..., 1] = c * np.cos(np.radians(h)); T[..., 2] = c * np.sin(np.radians(h)); return mix(x, rgb(T), m)

def f04b(x):  # 접은 우산도 비 올 때 편 우산(04d)처럼 노란색으로
    return hue(x, poly((828, 468), (846, 463), (858, 476), (876, 507), (934, 566), (993, 632), (984, 640), (912, 588), (866, 530), (832, 497), soft=1.2), 84, 1.5, .10)
def f08(x): return button(x, 338, 791, 25, -8)
def f10c(x):  # 하얘진 여동생 잠옷을 다시 노란색으로
    L = lab(x); c = np.hypot(L[..., 1], L[..., 2])
    m = poly((0, 800), (0, 770), (75, 690), (130, 580), (165, 535), (225, 535), (300, 560), (395, 590), (420, 640), (475, 655), (480, 600), (540, 530), (580, 545), (618, 600), (620, 650), (590, 672), (470, 690), (300, 725), (180, 742), (70, 790), (0, 860), soft=2)
    m = m * np.clip((.045 - c) / .02, 0, 1) * np.clip((L[..., 0] - .45) / .2, 0, 1); T = L.copy(); T[..., 1] -= .006; T[..., 2] += .075; T[..., 0] -= .012
    return mix(x, rgb(T), cv2.GaussianBlur(m, (0, 0), 1))
def f11(x):  # 단추를 이미 잃어버린 뒤라 가슴에 단추가 없어요
    n = cv2.GaussianBlur(np.random.default_rng(3).normal(0, .10, (H, W)).astype(np.float32), (0, 0), .8)[..., None]; return mix(x, np.clip(np.median(x[592:622, 965:985].reshape(-1, 3), 0) * 1.03 + n, 0, 1), poly((1016, 566), (1032, 565), (1040, 572), (1042, 586), (1034, 594), (1022, 590), soft=1.6))
def f16b(x):  # 사람 발자국을 푸언니의 동그란 발자국으로
    for cx, cy, r in ((120, 670, 16), (126, 702, 20), (128, 752, 25), (232, 800, 32), (347, 836, 36), (462, 894, 40), (598, 945, 42)):
        p = (x * 255).astype(np.uint8); m = (disc(cx, cy, r * 1.25, r * .95, 15, soft=.1) > .5).astype(np.uint8) * 255; q = cv2.inpaint(p, m, 5, cv2.INPAINT_TELEA).astype(np.float32) / 255
        n = np.random.default_rng(int(cx)).normal(0, .03, (H, W)).astype(np.float32); q = q + cv2.GaussianBlur(n, (0, 0), .8)[..., None]
        x = mix(x, np.clip(q, 0, 1), cv2.GaussianBlur(m.astype(np.float32) / 255, (0, 0), 2))
        d = np.hypot((xx - cx) / (r * .9), (yy - cy) / (r * .52)); g = np.exp(-(d / 1.35) ** 2) * .55; core = np.clip((1.02 - d) / .22, 0, 1) * .8
        x = mix(mix(x, np.float32([1, .93, .66]) * np.ones_like(x), g), np.clip(np.float32([1, .86, .42]) + (n * 1.5)[..., None], 0, 1), core)
    return x
def f16c(x): return hand(city(x, (0, 0), (176, 0), (186, 60), (190, 120), (184, 180), (180, 236), (0, 246)), (668, 270), (690, 180), (770, 120), (850, 125), (940, 170), (1020, 240), (1025, 280), (1000, 305), (930, 290), (850, 265), (760, 290), (690, 305))
def f16d(x): return hand(hand(city(x, (0, 0), (190, 0), (196, 70), (188, 150), (184, 236), (0, 246)), (678, 270), (690, 200), (760, 135), (850, 125), (930, 165), (1000, 215), (1030, 260), (1010, 290), (930, 285), (850, 280), (760, 290), (690, 305)), (915, 795), (930, 755), (980, 740), (985, 720), (980, 690), (1010, 655), (1100, 640), (1200, 625), (1280, 600), (1280, 700), (1250, 770), (1180, 830), (1080, 850), (980, 835), (920, 810))
def hand(x, *pts):  # 푸언니와 똑같이 노란 엄마 손을 살구빛으로
    L = lab(x); h = np.degrees(np.arctan2(L[..., 2], L[..., 1])); return hue(x, cv2.GaussianBlur((poly(*pts, soft=1) * np.clip((h - 58) / 8, 0, 1)).astype(np.float32), (0, 0), 1), 68, 1.0, .0)
def f18(x):  # 첫 구슬: 걸음마 하는 아기를 18b 와 같은 아기로
    A = np.float32([[.55, 0, 214 - .55 * 738], [0, .55, 186 - .55 * 478]]); s = cv2.warpAffine(load("18b"), A, (W, H), flags=cv2.INTER_AREA); s = np.clip(s ** 1.25 * np.float32([1, .80, .46]), 0, 1)
    d = np.hypot(xx - 214, yy - 184) / 138; s = s * (1 - .35 * np.clip((d - .55) / .4, 0, 1) ** 2)[..., None]; return mix(x, s, np.clip((.93 - d) / .1, 0, 1))
def f19(x): return pu19().copy()
def f20c(x): return sit(x, .89, 899 - .89 * 847, 648 - .89 * 625)
def f21c(x):  # 파란 놀이 기구를 앞뒤 그림처럼 청록색으로
    L = lab(x); h = np.degrees(np.arctan2(L[..., 2], L[..., 1])) % 360; c = np.hypot(L[..., 1], L[..., 2])
    a = np.maximum.reduce([poly((180, 245), (225, 150), (330, 120), (400, 130), (505, 235), (500, 262), (300, 215), (190, 268)), poly((205, 210), (490, 210), (490, 262), (205, 265)), poly((185, 340), (490, 330), (490, 540), (190, 540)), poly((140, 540), (290, 540), (270, 770), (140, 770)), poly((0, 370), (190, 360), (190, 420), (0, 420))])
    m = a * np.clip((h - 205) / 10, 0, 1) * np.clip((268 - h) / 10, 0, 1) * np.clip((c - .035) / .03, 0, 1); return hue(x, cv2.GaussianBlur(m, (0, 0), .8), 184, .95)
def f22e(x): return button(x, 513, 663, 11)
def f24(x): return clone(x, (425, 178), (342, 200), (28, 26))
def f24c(x): return clone(x, (366, 270), (314, 279), (27, 21))
FIX = {k[1:]: v for k, v in globals().items() if k[0] == "f" and k[1:3].isdigit()} | {k: sit for k in ("19c", "19d", "20b")}

# ── 색 맑게 ── (노랗지 않은 그림은 손대지 않아요)
WB = {"08b": (.48, (400, 60, 560, 110)), "08c": (.5, (1030, 60, 1250, 220)), "16c": (.55, (330, 60, 560, 200)), "16d": (.55, (330, 60, 560, 200)), "17c": (.42, (720, 40, 860, 200)), "17d": (.36, (300, 330, 500, 420))}
MILD = "01b 01c 02b 03b 03 05b 06b 06d 11b 11c 11 18f 18 19 19c 19d 20b 20c 20d 20 21b 21 22b 22c 22 23 23b 23d".split()

KEEP = {"01b": [(188, 460, 105, 145)], "03": [(640, 610, 135, 260)], "03b": [(502, 350, 100, 130)], "11b": [(785, 720, 80, 130)], "11c": [(310, 320, 230, 300)], "11": [(1005, 555, 75, 105)], "18f": [(700, 530, 100, 160)], "20d": [(815, 640, 135, 160)], "20": [(745, 640, 110, 165)],
        "21b": [(880, 620, 180, 460)], "21": [(655, 520, 135, 160), (630, 720, 150, 70)], "22b": [(620, 180, 300, 190), (150, 590, 160, 270), (1000, 740, 75, 90)], "22c": [(985, 565, 190, 170), (780, 710, 90, 80), (1080, 850, 90, 130)], "22": [(850, 630, 165, 190), (600, 700, 75, 90), (860, 870, 110, 100)], "23": [(860, 500, 125, 200)], "23b": [(755, 470, 95, 110)],
        "18": [(290, 220, 40, 50), (1010, 210, 85, 100), (1100, 670, 90, 90), (890, 210, 70, 90)], **{k: [(1000, 660, 95, 115)] for k in ("19", "19c", "19d", "20b")}, "20c": [(1036, 680, 85, 105)], "16c": [(480, 430, 230, 460)], "16d": [(420, 480, 330, 460)]}

def make(k):
    x = load(k).copy()
    if k in FIX: x = FIX[k](x)
    if k in WB: x = light(skin(white(x, *WB[k]), .5, KEEP.get(k, ())), .03)
    elif k in MILD: x = light(skin(clear(x, .8), keep=KEEP.get(k, ())), .025)
    im = Image.fromarray((np.clip(x, 0, 1) * 255 + .5).astype(np.uint8))
    return im
def one(a):
    k, out = a; make(k).resize(SIZE, Image.LANCZOS).save(os.path.join(out, f"pu3-p{k}.webp"), quality=86, method=6)
SIZE = (1280, 960)
def faces(out="public/art/chars"):
    """엄마 · 아빠 동그라미 얼굴(기준 그림 pu3-ref1에서) → ch-p3-mom · ch-p3-dad"""
    R = np.asarray(Image.open(os.path.join(SRC, "pu3-ref1.png")).convert("RGB")); R = cv2.copyMakeBorder(R, 60, 0, 0, 0, cv2.BORDER_REPLICATE)
    for n, cx, cy, r, bg in (("p3-mom", 212, 252, 130, (255, 226, 222)), ("p3-dad", 490, 206, 152, (214, 232, 250))):
        q = R[cy - r:cy + r, cx - r:cx + r].copy(); m = np.zeros((2 * r + 2, 2 * r + 2), np.uint8)
        for p in ((1, 1), (2 * r - 2, 1)): cv2.floodFill(q.copy(), m, p, 0, (9,) * 3, (9,) * 3, 4 | cv2.FLOODFILL_MASK_ONLY | (255 << 8))
        w = cv2.GaussianBlur(m[1:-1, 1:-1].astype(np.float32) / 255, (0, 0), 1)[..., None]; q = q * (1 - w + w * np.float32(bg) / 255)
        im = Image.fromarray(np.clip(q, 0, 255).astype(np.uint8)).resize((384, 384), Image.LANCZOS); al = Image.new("L", (1536, 1536)); ImageDraw.Draw(al).ellipse((8, 8, 1528, 1528), fill=255); im.putalpha(al.resize((384, 384), Image.LANCZOS)); im.save(os.path.join(out, f"ch-{n}.webp"), quality=90, method=6)

if __name__ == "__main__":
    out = sys.argv[2]; os.makedirs(out, exist_ok=True); ks = sys.argv[3:] or sorted(f[5:-4] for f in os.listdir(SRC) if f.startswith("pu3-p") and f.endswith(".png"))
    with Pool(4) as p: p.map(one, [(k, out) for k in ks], 1)
    print(len(ks), "장")
    if not sys.argv[3:]: faces()
