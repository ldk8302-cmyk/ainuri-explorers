"""🎩 모자 쓴 모습(hats-worn.md 로 만든 초록 배경 그림) 넣기
python3 scripts/art/hats_add.py art-src/hats → public/art/wear/t_*.webp · 새 모자와 공룡은 상점 그림도 · WEAR_ASP 와 HAT_FIT 값 출력
HAT_FIT 은 너비(W, 눈으로 맞춘 값)와 아치 꼭대기(이마 y=ARCH)로 정해요"""
import glob, os, sys
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from outfit_add import cut
KEEP_SHOP = {"t_cap", "t_magic", "t_straw", "t_grad", "t_beanie", "t_fire", "t_santa", "t_party"}
ARCH = 32
W = {"t_beanie": 61, "t_bearb": 63, "t_beret": 68, "t_bucket": 66, "t_cap": 62, "t_fire": 66, "t_flap": 68, "t_grad": 84, "t_gray": 62, "t_magic": 74, "t_party": 58, "t_pilot": 66, "t_rainb": 63, "t_santa": 78, "t_straw": 92, "t_wizard": 92}
fit = {}
asp = {}
for f in sorted(glob.glob(sys.argv[1] + "/t_*.png")):
    n = os.path.basename(f)[:-4]; im, _ = cut(f); a = np.asarray(im)[..., 3] > 128; h, w = a.shape
    if n != "t_dino":
        c = np.flatnonzero(a[:, w // 2 if n not in ("t_santa",) else int(w * .39)]); y0 = c.max()
        fit[n] = (round(float(ARCH + (h - y0) * W[n] / w), 1), W[n])
    asp[n] = round(w / h, 3)
    im.resize((384, round(384 * h / w)), Image.LANCZOS).save(f"public/art/wear/{n}.webp", "WEBP", quality=90, method=6)
    if n not in KEEP_SHOP:
        s = 344 / max(im.size); t = im.resize((round(w * s), round(h * s)), Image.LANCZOS)
        c = Image.new("RGBA", (384, 384)); c.paste(t, ((384 - t.width) // 2, (384 - t.height) // 2)); c.save(f"public/art/items/it-shop-{n}.webp", "WEBP", quality=90, method=6)
print(", ".join(f'"{k}": {v}' for k, v in asp.items()))
print(fit)
# 고깔 · 공룡 · 산타 옆자리(HAT_DX)는 눈으로 맞춰 avatar.ts 에 적었어요
import process; process.write_list()
