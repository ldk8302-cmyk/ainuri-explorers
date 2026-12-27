"""✂️ 한 장에 4개 그린 스티커 자르기(초록 배경 2x2) → public/art/stickers/<id>.webp (256px)
python3 scripts/art/sheet_stickers.py art-src/stickers · 이름은 docs/art/prompts/stickers-more.md 의 "자르면: st-…" 순서"""
import re, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
MD = open("docs/art/prompts/stickers-more.md").read()
for sheet, ids in re.findall(r"`(sheet\d+)\.png`\n\n\(자르면: (.+?)\)", MD):
    src = Image.open(f"{sys.argv[1]}/{sheet}.png").convert("RGB")
    if sheet == "sheet11":  # 뱀파이어 목걸이: 유명한 박쥐 영웅 무늬와 닮아서 민무늬 금단추로
        d = ImageDraw.Draw(src); d.ellipse((720, 303.5, 738, 321.5), fill=(240, 184, 62)); d.ellipse((723, 306, 731, 313), fill=(255, 226, 138))
    a = np.asarray(src).astype(float); H, W, _ = a.shape
    r, g, b = a[..., 0], a[..., 1], a[..., 2]; ex = g - np.maximum(r, b)
    pure = ex > 150; near = nd.binary_dilation(pure, iterations=3)
    al = np.where(near, np.clip(1 - ex / 235, 0, 1), 1.0); al[al < .08] = 0
    # 초록 물 빼기: 가장자리(하얀 칼선)는 하얗게
    e = near & (ex > 4); c = a.copy(); c[e] = 255
    lab, n = nd.label(al > .3)
    for i, sid in enumerate(x.strip()[3:] for x in ids.split("·")):
        qy, qx = i // 2, i % 2; ks = [k + 1 for k, (y, x) in enumerate(nd.center_of_mass(al > .3, lab, range(1, n + 1))) if int(y >= H / 2) == qy and int(x >= W / 2) == qx]
        m = nd.binary_dilation(np.isin(lab, ks), iterations=2); aa = np.where(m, al, 0); ys, xs = np.nonzero(aa > .1)
        im = Image.fromarray(np.dstack([c, aa * 255]).astype("uint8")).crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))
        s = 246 / max(im.size); im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
        o = Image.new("RGBA", (256, 256), (255, 255, 255, 0)); o.paste(im, ((256 - im.width) // 2, (256 - im.height) // 2)); o.save(f"public/art/stickers/{sid}.webp", "WEBP", quality=90, method=6)
        if min(xs.min() - qx * W // 2, ys.min() - qy * H // 2) < 2 or len([k for k in ks if (lab == k).sum() > 300]) != 1: print("확인:", sid)
