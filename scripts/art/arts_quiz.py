"""70단계 예체능 그림 넣기: 받은 PNG(in-* · mood-* · pose-* · face-*) → public/art/arts/*.webp
쓰는 법: python3 scripts/art/arts_quiz.py <PNG가 든 폴더> [폴더 …]
- 악기 · 표정: 투명한 바깥을 잘라 내고 줄여요. 몸동작: 크기와 자리가 서로 맞도록 1024칸 그대로 줄여요.
- 몸동작은 팔 사이에 남은 흰 배경을 지우고, 옷 색 다섯 가지(-0 … -4)와 그림자(-s)를 만들어요.
"""
import colorsys, glob, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd

OUT = os.path.join(os.path.dirname(__file__), "../../public/art/arts")
# 옷 색: 분홍(그대로) · 파랑 · 초록 · 노랑 · 보라 → (색상, 채도 곱, 밝기 곱)
CLO = [None, (208 / 360, 1.0, 1.0), (135 / 360, .85, .92), (46 / 360, 1.35, 1.02), (262 / 360, .85, .98)]


def save(im, name, size, q=86):
    im.thumbnail((size, size), Image.LANCZOS)
    im.save(os.path.join(OUT, name + ".webp"), quality=q, method=6, alpha_quality=92)


def crop(im):
    a = np.asarray(im)[..., 3]; ys, xs = np.where(a > 24)
    x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    s = max(x1 - x0, y1 - y0) + 12; cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
    o = Image.new("RGBA", (s, s)); o.paste(im.crop((x0, y0, x1, y1)), ((s - (x1 - x0)) // 2, (s - (y1 - y0)) // 2)); return o


def holes(A):
    """둘러싸여 남은 흰 배경(눈 · 신발은 빼고)을 지워요"""
    w = (A[..., :3].min(-1) >= 249) & (A[..., 3] > 200); L, n = nd.label(w)
    for i, s in enumerate(nd.find_objects(L), 1):
        m = L[s] == i; area = m.sum(); y = s[0].start
        if area > 220 and s[0].stop < 830 and (y > 440 or area > 500):
            A[s][..., 3][m] = 0
    return A


def shirt(A):
    rgb = A[..., :3] / 255.; mx, mn = rgb.max(-1), rgb.min(-1); d = np.maximum(mx - mn, 1e-6); s = d / np.maximum(mx, 1e-6)
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]; h = ((g - b) / d) % 6 * 60
    core = (mx == r) & ((h < 13) | (h > 340)) & (s > .36) & (mx > .7) & (A[..., 3] > 60)
    L, n = nd.label(nd.binary_opening(core, iterations=2)); keep = np.zeros(core.shape, bool)
    for i, sl in enumerate(nd.find_objects(L), 1):
        m = L[sl] == i
        if m.sum() > 2200 and s[sl][m].mean() > .42: keep[sl] |= m
    near = nd.binary_dilation(keep, iterations=7)
    return near & (mx == r) & ((h < 17) | (h > 335)) & (s > .22) & (A[..., 3] > 0)


def tint(A, m, c):
    o = A.copy(); px = A[m][:, :3] / 255.; mx, mn = px.max(-1), px.min(-1); s = np.clip((mx - mn) / np.maximum(mx, 1e-6) * c[1], 0, 1); v = np.clip(mx * c[2], 0, 1)
    k = c[0] * 6; i = int(k); f = k - i; p, q, t = v * (1 - s), v * (1 - s * f), v * (1 - s * (1 - f))
    o[m, :3] = np.stack([(v, t, p), (q, v, p), (p, v, t), (p, q, v), (t, p, v), (v, p, q)][i % 6], -1) * 255; return o


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for f in sorted(x for d in sys.argv[1:] for x in glob.glob(d + "/**/*.png", recursive=True)):
        n = os.path.basename(f)[:-4]
        if "__MACOSX" in f or n == "kid-ref": continue
        im = Image.open(f)
        if n.startswith("mood-"): save(im.convert("RGB"), n, 480, 80)
        elif n.startswith("in-"): save(crop(im.convert("RGBA")), n, 300)
        elif n.startswith("face-"): save(crop(im.convert("RGBA")), n, 300)
        elif n.startswith("pose-"):
            A = holes(np.array(im.convert("RGBA"))); m = shirt(A)
            for i, c in enumerate(CLO): save(Image.fromarray(tint(A, m, c) if c else A), f"{n}-{i}", 360, 82)
            S = A.copy(); S[..., :3] = (128, 118, 152); save(Image.fromarray(S), n + "-s", 360, 70)
