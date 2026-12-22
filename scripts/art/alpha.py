# 투명 배경(PNG 알파)으로 만든 그림을 앱에 넣을 크기로 다듬어요(37단계).
#   python3 scripts/art/alpha.py <원본 폴더>
# - it-*.png → public/art/items/<이름>.webp (384px) · em-*.png → public/art/emoji/<코드>.webp (256px)
#   nu-*.png → public/art/nuri/<이름>.webp (384px) · sc-*.png(배경 장면) → public/art/scenes/<이름>.webp (768px, 자르지 않아요)
# - 투명한 둘레는 잘라 내고 6% 여백을 둬요. 쨍한 초록(크로마키 남은 것)은 어두운 색으로 눌러요.
# - 투명이 아닌 그림(초록 배경)은 초록을 지워요. 끝나면 process.py 처럼 painted-list.ts 를 다시 써요.
import os, re, sys, glob
import numpy as np
from PIL import Image
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
PUB = os.path.join(ROOT, "public", "art")

def tidy(im):
    a = np.asarray(im.convert("RGBA")).astype(float)
    r, g, b, al = a[..., 0], a[..., 1], a[..., 2], a[..., 3]
    if al.min() > 250:  # 투명이 없으면 초록 배경을 지워요
        gx = g - np.maximum(r, b)
        al = np.clip(1 - (gx - 40) / 80, 0, 1) * 255
    g = np.minimum(g, np.maximum(r, b) + 25)  # 초록 번짐 · 남은 초록
    out = Image.fromarray(np.dstack([r, g, b, al]).clip(0, 255).astype(np.uint8), "RGBA")
    bb = out.getchannel("A").point(lambda v: 255 if v > 20 else 0).getbbox()
    out = out.crop(bb); w, h = out.size; s = max(w, h); pad = int(s * 0.06)
    c = Image.new("RGBA", (s + 2 * pad, s + 2 * pad), (0, 0, 0, 0)); c.paste(out, (pad + (s - w) // 2, pad + (s - h) // 2))
    return c

def main(src):
    n = 0
    for f in sorted(glob.glob(os.path.join(src, "**", "*.*"), recursive=True)):
        k, ext = os.path.splitext(os.path.basename(f))
        if ext.lower() not in (".png", ".webp", ".jpg", ".jpeg"): continue
        im = Image.open(f)
        if k.startswith("sc-"):
            d = os.path.join(PUB, "scenes"); os.makedirs(d, exist_ok=True)
            im.convert("RGB").resize((768, 768), Image.LANCZOS).save(os.path.join(d, k + ".webp"), "WEBP", quality=80, method=6)
        elif k.startswith("st-"):  # 스티커(39단계)
            d = os.path.join(PUB, "stickers"); os.makedirs(d, exist_ok=True)
            tidy(im).resize((256, 256), Image.LANCZOS).save(os.path.join(d, k[3:] + ".webp"), "WEBP", quality=85, method=6)
        elif k.startswith(("it-", "nu-", "em-")):
            d = os.path.join(PUB, {"it": "items", "nu": "nuri", "em": "emoji"}[k[:2]]); os.makedirs(d, exist_ok=True)
            px = 256 if k.startswith("em-") else 384
            tidy(im).resize((px, px), Image.LANCZOS).save(os.path.join(d, (k[3:] if k.startswith("em-") else k) + ".webp"), "WEBP", quality=85, method=6)
        else: continue
        n += 1
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import process
    process.write_list()
    print(f"{n}장 다듬었어요")

if __name__ == "__main__":
    main(sys.argv[1])
