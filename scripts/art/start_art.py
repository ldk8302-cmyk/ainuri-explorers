"""첫 화면 그림: python3 -I scripts/art/start_art.py <받은 그림 폴더> → public/art/start/
- st-tall · st-wide: webp 로 줄이기
- st-hero: 누리(지도 · 반짝이) · 강아지 · 로봇으로 나누어 따로 움직이게 하고, 남은 흰 조각을 지워요"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
SRC, OUT = Path(sys.argv[1]), Path(__file__).resolve().parents[2] / "public/art/start"
OUT.mkdir(parents=True, exist_ok=True)
Image.open(SRC / "st-tall.png").convert("RGB").resize((1080, 1920), Image.LANCZOS).save(OUT / "st-tall.webp", quality=84, method=6)
Image.open(SRC / "st-wide.png").convert("RGB").resize((1920, 1080), Image.LANCZOS).save(OUT / "st-wide.webp", quality=84, method=6)

# 홈 배경: 가로 그림에서 섬이 없는 가운데 하늘만 잘라, 별길이 안 보이게 부드럽게
W0 = Image.open(OUT / "st-wide.webp").convert("RGB").crop((655, 0, 1165, 1080)).filter(ImageFilter.GaussianBlur(9)).resize((765, 1620), Image.LANCZOS)
W0.save(OUT / "home-sky.webp", quality=86, method=6)

im = Image.open(SRC / "st-hero.png").convert("RGBA"); W = im.width
flat = Image.new("RGBA", im.size, "white"); flat.alpha_composite(im); rgb = np.asarray(flat)[..., :3].astype(int)
m = np.asarray(im)[..., 3] > 110
# 지도 아래와 로봇 머리 · 팔 옆: 바탕에 이어진 밝은 크림빛 번짐을 지워요
cut = Image.new("L", im.size); dr = ImageDraw.Draw(cut)
dr.polygon([(1293, 964), (1301, 1000), (1310, 1050), (1313, 1098), (1480, 1098), (1505, 1046), (1480, 1037), (1440, 1020), (1400, 1004), (1370, 993), (1340, 981), (1310, 969)], fill=255)
dr.polygon([(1440, 1050), (1500, 1046), (1640, 1050), (1640, 1090), (1600, 1096), (1560, 1103), (1535, 1117), (1515, 1135), (1495, 1160), (1440, 1160)], fill=255)
cut = np.asarray(cut) > 0
m &= ~(cut & (rgb[..., 0] - rgb[..., 2] < 95))          # 금빛 반짝이만 남겨요
arm = np.zeros_like(m); arm[1330:1440, 1740:1880] = True
pale = rgb.min(2) > 222; bg = nd.binary_propagation(nd.binary_erosion(pale & arm, iterations=9), mask=pale & arm)
m &= ~nd.binary_dilation(bg, iterations=2)
m = m | (nd.binary_fill_holes(m) & (np.asarray(im)[..., 3] < 110) & (lambda L: np.isin(L[0], [i + 1 for i, s in enumerate(nd.sum(np.ones_like(m), L[0], range(1, L[1] + 1))) if s < 400]))(nd.label(~m)))
lab, n = nd.label(m); sz = nd.sum(m, lab, range(1, n + 1)); big = np.argsort(sz)[::-1][:3] + 1
objs = nd.find_objects(lab); print("큰 덩어리", [(int(sz[b - 1]), [(s.start, s.stop) for s in objs[b - 1]]) for b in big])
ctr = {int(b): objs[b - 1] for b in big}; nuri = int(big[0]); rest = sorted([int(b) for b in big[1:]], key=lambda b: ctr[b][1].start)
parts = {"nuri": lab == nuri, "puppy": lab == rest[0], "robot": lab == rest[1]}
for i in range(1, n + 1):  # 반짝이는 누리 그림에(색이 있는 것만)
    if i in ctr or sz[i - 1] < 40: continue
    k = lab == i; c = rgb[k].mean(0)
    if c[0] - c[2] > 45: parts["nuri"] |= k
for name, k in parts.items():
    ys, xs = np.where(k); y0, y1, x0, x1 = max(ys.min() - 6, 0), ys.max() + 7, max(xs.min() - 6, 0), min(xs.max() + 7, W)
    kk, c = k[y0:y1, x0:x1], rgb[y0:y1, x0:x1]
    core = nd.binary_erosion(kk, iterations=2); core = core if name != "nuri" else core | (kk & (c.min(2) < 200))
    idx = nd.distance_transform_edt(~core, return_distances=False, return_indices=True)
    col = np.where(core[..., None], c, c[idx[0], idx[1]]).astype("uint8")
    al = np.asarray(Image.fromarray((nd.binary_erosion(kk) * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(1)))
    s = Image.fromarray(np.dstack([col, al])); t = 900 if name == "nuri" else 460; s.thumbnail((t, t), Image.LANCZOS)
    s.save(OUT / f"st-{name}.webp", quality=88, method=6); print(name, s.size)
