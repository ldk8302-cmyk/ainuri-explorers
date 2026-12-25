"""모험 「동물 농장」 그림 넣기: python3 -I scripts/art/farm_pack.py <그림 폴더(하위 폴더도 찾아요)>
배경은 900px, 네 칸 그림은 이어진 덩어리마다 가까운 칸으로 나눠 오려서 420px webp로 저장하고 src/data/questArt.ts 를 고쳐요."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "public/art/quest/farm"; OUT.mkdir(parents=True, exist_ok=True)
D = {p.name: p for p in Path(sys.argv[1]).rglob("fm-*.png")}
fam = lambda m, b: [m + "-sad", m, b + "-sad", b]
SHEET = {"hen": fam("hen", "chick"), "cow": fam("cow", "calf"), "sheep": fam("sheep", "lamb"), "pig": fam("pig", "piglet"),
         "nuri": ["nuri-listen", "nuri-look", "nuri", "nuri-joy"], "print": ["print-hen", "print-cow", "print-dog", "print-duck"],
         "hide": ["hay", "bush", "crate", "basket"], "food": ["corn", "grass", "carrot", "milk"]}
names = []
for k in ("yard", "path", "hill", "dusk", "party"):
    m = Image.open(D[f"fm-{k}.png"]).convert("RGB"); m.resize((900, 1200), Image.LANCZOS).save(OUT / f"{k}.webp", quality=84, method=6); names.append(k)
for k, ns in SHEET.items():
    a = np.array(Image.open(D[f"fm-{k}.png"]).convert("RGBA")); H, W = a.shape[:2]
    if k == "cow":  # 다리 사이에 남은 새하얀 바탕
        white = (a[..., :3].min(2) >= 250) & (a[..., 3] > 0); L, n = nd.label(white)
        for i, sz in enumerate(nd.sum(white, L, range(1, n + 1)), 1):
            y, x = nd.center_of_mass(L == i) if sz > 500 else (0, 0)
            if sz > 500 and .4 < y / H * 2 and x < W * .5 and y > H * .2: a[nd.binary_dilation(L == i, iterations=3) & (a[..., :3].min(2) > 225), 3] = 0
    if k == "hen":  # 우는 병아리 밑의 하얀 그림자
        q = np.zeros((H, W), bool); q[int(H * .895):int(H * .96), :W // 2] = True
        c = a[..., :3].astype(int); q &= (c.max(2) - c.min(2) < 60) & (c.min(2) > 120)
        a[nd.binary_dilation(q, iterations=2) & (c.max(2) - c.min(2) < 75) & (c.min(2) > 105) & (np.arange(H)[:, None] > H * .89) & (np.arange(W)[None] < W // 2), 3] = 0
    m = a[..., 3] > 40; L, n = nd.label(nd.binary_dilation(m, iterations=4)); cs = nd.center_of_mass(m, L, range(1, n + 1)); sz = nd.sum(m, L, range(1, n + 1))
    quad = np.zeros(n + 1, int)
    for i, ((y, x), s) in enumerate(zip(cs, sz), 1): quad[i] = 1 + (x > W / 2) + 2 * (y > H / 2) if s > 60 else 0
    Q = quad[L]
    for j, nm in enumerate(ns, 1):
        b = a.copy(); b[(Q != j), 3] = 0; ys, xs = np.where(b[..., 3] > 40); c = Image.fromarray(b[ys.min():ys.max() + 1, xs.min():xs.max() + 1]); c.thumbnail((420, 420), Image.LANCZOS)
        c.save(OUT / f"{nm}.webp", quality=88, method=6); names.append(nm)
(ROOT / "src/data/questArt.ts").write_text("/** 🐮 새로 그린 농장 그림(public/art/quest/farm/<이름>.webp) 목록 — scripts/art/farm_pack.py 가 만들어요 */\nexport const FARM_ART: string[] = " + str(names).replace("'", '"') + ";\n", encoding="utf-8")
print(len(names), sum(p.stat().st_size for p in OUT.glob("*.webp")) // 1024, "KB")
