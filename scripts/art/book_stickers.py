"""📖 이야기책 친구 스티커: 책 캐릭터 그림(public/art/chars)에 하얀 칼선 · 옅은 그림자를 둘러 스티커로
python3 scripts/art/book_stickers.py → public/art/stickers/a*.webp"""
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd
L = {"a1": "chestnut", "a2": "poop", "a3": "millstone", "a4": "strawmat", "a5": "jige", "a6": "softturtle", "a7": "wolf", "a8": "giant", "a9": "pattiger", "a10": "bigsnake", "a11": "dragonking", "a12": "spirit", "a13": "dwarf", "a14": "hen"}
for sid, c in L.items():
    im = Image.open(f"public/art/chars/ch-{c}.webp").convert("RGBA"); a = np.asarray(im).copy()
    # 하얀 배경 · 옅은 바닥 그림자 걷어 내기(가장자리와 이어진 밝은 곳만)
    if a[2:6, 2:6, 3].min() > 200:
        lt = a[..., :3].min(2) > 176; lab, _ = nd.label(lt); e = set(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]]) - {0}
        bg = nd.binary_dilation(np.isin(lab, list(e)), iterations=1); a[..., 3] = np.where(bg, 0, a[..., 3])
    # 발밑의 옅은 바닥 그림자(거의 하얀 크림색)는 칼선에 녹아들게: 그대로 두면 하얀 테두리 안이라 자연스러워요
    m = a[..., 3] > 90; lab, n = nd.label(m); sz = nd.sum(m, lab, range(1, n + 1)); m = np.isin(lab, [i + 1 for i, s in enumerate(sz) if s > 60])
    ys, xs = np.nonzero(m); im = Image.fromarray(np.dstack([a[..., :3], np.where(nd.binary_dilation(m, iterations=2), a[..., 3], 0)])).crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))
    K = 4; s = 212 * K / max(im.size); im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    N = 256 * K; base = Image.new("RGBA", (N, N)); base.paste(im, ((N - im.width) // 2, (N - im.height) // 2))
    al = np.asarray(base)[..., 3] > 100
    d = nd.distance_transform_edt(~al); out = nd.binary_fill_holes(d < 11 * K); r = nd.distance_transform_edt(out); out = nd.distance_transform_edt(~(r > 6 * K)) < 6 * K  # 모서리를 둥글게
    out |= d < 7 * K
    edge = Image.fromarray((out * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(K * .7))
    sh = Image.fromarray((np.asarray(edge) * .28).astype("uint8")).filter(ImageFilter.GaussianBlur(3 * K))
    c0 = Image.new("RGBA", (N, N), (120, 90, 110, 0)); c0.putalpha(sh.transform((N, N), Image.AFFINE, (1, 0, 0, 0, 1, -2 * K)))
    w = Image.new("RGBA", (N, N), (255, 255, 255, 0)); w.putalpha(edge)
    r = Image.alpha_composite(Image.alpha_composite(c0, w), base)
    r.resize((256, 256), Image.LANCZOS).save(f"public/art/stickers/{sid}.webp", "WEBP", quality=90, method=6)
