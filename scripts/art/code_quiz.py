"""코딩 퀴즈 그림 자르기: python3 -I scripts/art/code_quiz.py <받은 그림 폴더>
- cs-*.png(이야기 2×2) → public/art/code/cs-<이름>-<1~4>.webp (흰 틈을 빼고 정사각형)
- cr-*.png(로봇 2×2) → public/art/code/cr-<동작>.webp (바깥 흰 바탕만 지운 투명 그림, 크기 · 발 높이를 맞춰요)"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd
SRC, OUT = Path(sys.argv[1]), Path(__file__).resolve().parents[2] / "public/art/code"
OUT.mkdir(parents=True, exist_ok=True)

def spans(line):
    """안쪽(흰 틈이 아닌) 구간 두 개"""
    n = len(line); mid = n // 2; w = np.where(line[mid - 30:mid + 30])[0] + mid - 30
    a, b = w.min(), w.max() + 1; lo = 0; hi = n
    while line[lo]: lo += 1
    while line[hi - 1]: hi -= 1
    return (lo, a), (b, hi)

for f in sorted(SRC.glob("cs-*.png")):
    im = Image.open(f).convert("RGB"); w = np.asarray(im).min(2) > 243
    # 바깥 둘레와 가운데 틈: 거의 모두 흰 줄
    xs, ys = spans(w.mean(0) > 0.97), spans(w.mean(1) > 0.97)
    for i in range(4):
        (x0, x1), (y0, y1) = xs[i % 2], ys[i // 2]; m = 7; s = min(x1 - x0, y1 - y0) - 2 * m
        cx, cy = (x0 + x1) // 2, (y0 + y1) // 2; x, y = cx - s // 2, cy - s // 2
        im.crop((x, y, x + s, y + s)).resize((440, 440), Image.LANCZOS).save(OUT / f"{f.stem}-{i + 1}.webp", quality=86, method=6)
    print(f.stem, xs, ys)

NAMES = {"cr-walk": "D U L R", "cr-act1": "jump sit wave dance", "cr-act2": "sleep cheer wow dizzy"}
for k, ns in NAMES.items():
    im = Image.open(SRC / (k + ".png")).convert("RGB"); a = np.asarray(im).astype(int); near = a.min(2) > 236
    lab, _ = nd.label(near); out = lab == lab[0, 0]          # 바깥과 이어진 흰 바탕
    # 다리 · 팔 사이에 갇힌 바탕(색이 바탕과 똑같이 새하얀 덩어리)도 지워요
    pl, pn = nd.label(a.min(2) >= 252); ps = nd.sum(a.min(2) >= 252, pl, range(1, pn + 1))
    for i, z in enumerate(ps):
        if z > 60 and i + 1 != pl[0, 0] and not (out & (pl == i + 1)).any(): print('갇힌 바탕', k, int(z), [q.start for q in nd.find_objects((pl == i + 1).astype(int))[0]]); out |= nd.binary_dilation(pl == i + 1, iterations=3) & near
    fig, n = nd.label(~out); sz = nd.sum(~out, fig, range(1, n + 1)); keep = np.isin(fig, [i + 1 for i, s in enumerate(sz) if s > 5000])
    fig, n = nd.label(keep); assert n == 4, (k, n)
    box = sorted(nd.find_objects(fig), key=lambda b: (b[0].start + b[0].stop > 1024, b[1].start)); print(k, [(b[1].stop - b[1].start, b[0].stop - b[0].start) for b in box])
    for name, b in zip(ns.split(), box):
        y0, y1, x0, x1 = b[0].start, b[0].stop, b[1].start, b[1].stop
        hole = np.asarray(im.crop((x0 - 4, y0 - 4, x1 + 4, y1 + 4))).astype(float); m = keep[y0 - 4:y1 + 4, x0 - 4:x1 + 4]
        al = np.asarray(Image.fromarray((nd.binary_erosion(m) * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(0.8)))
        # 가장자리에 남은 흰빛은 가까운 안쪽 색으로
        core = nd.binary_erosion(m, iterations=2); idx = nd.distance_transform_edt(~core, return_distances=False, return_indices=True)
        rgb = np.where(core[..., None], hole, hole[idx[0], idx[1]]).astype("uint8")
        s = Image.fromarray(np.dstack([rgb, al])); c = Image.new("RGBA", (500, 500)); c.paste(s, ((500 - s.width) // 2, 496 - s.height))
        c.resize((384, 384), Image.LANCZOS).save(OUT / f"cr-{name}.webp", quality=90, method=6)
