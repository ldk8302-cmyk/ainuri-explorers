"""새싹 섬 다섯 곳 그림 넣기: python3 -I scripts/art/sprout_pack.py <그림 폴더(하위 폴더도 찾아요)>
배경은 900px, 네 칸 그림은 칸마다 오려서 420px webp로. 덜 오려진 흰 바탕(끈 사이 · 발밑 · 별 테두리)도 지워요."""
import json, re, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageEnhance
from scipy import ndimage as nd
ROOT = Path(__file__).resolve().parents[2]
D = {p.name: p for p in Path(sys.argv[1]).rglob("*.png")}
DIR = {"rb": "rainbow", "ym": "yum", "se": "sea", "sf": "safe", "ca": "castle"}
BG = {"rb-gray": "gray", "rb-color": "color", "rb-hill": "rainhill", "ym-forest": "forest", "ym-kitchen": "kitchen", "ym-party": "feast", "se-beach": "beach", "se-under": "under", "se-dirty": "dirty",
      "sf-street": "street", "sf-play": "play", "sf-parade": "parade", "ca-gate": "gate", "ca-hall": "hall", "ca-tower": "tower"}
SH = {"rb-cat": "cat-sad cat cat-paint cat-look", "rb-cloud": "cloud-grumpy cloud-guilty cloud-cry cloud", "rb-paint": "paint-red paint-yellow paint-blue paint-white",
      "ym-bear": "bear-sad bear bear-tooth bear-brush", "ym-germ": "germ-a germ-b germ-c germ-d", "ym-dish": "bibim soup grill fruit",
      "se-turtle": "turtle-sad turtle bturtle-sad bturtle", "se-friends": "octopus crab whale starfish", "se-hide": "coral shell weed rock", "se-trash": "bottle can bag glass",
      "sf-dog": "dog-sad dog-stop dog-go dog", "sf-light": "light-off light-red light-yellow light-green", "sf-gear": "helmet vest pads exting",
      "ca-king": "king-sleep king-up king-wow king", "ca-key": "key-cir key-tri key-sq key-star", "ca-star": "shard-off shard bigstar-off bigstar"}
HOLES = {"helmet", "pads", "exting", "bag", "weed", "coral", "dog-go", "dog", "dog-sad", "dog-stop", "vest"}
FRINGE = {"shard": 205, "bigstar": 205, "king-sleep": 247, "king-up": 247, "king-wow": 247, "king": 247}
art = {}
def out(k): p = ROOT / "public/art/quest" / DIR[k[:2]]; p.mkdir(parents=True, exist_ok=True); return p
for f, nm in BG.items():
    m = Image.open(D[f + ".png"]).convert("RGB")
    if nm == "dirty": m = ImageEnhance.Brightness(m).enhance(1.35)  # 아이들이 무섭지 않게 조금 밝게
    m.resize((900, 1200), Image.LANCZOS).save(out(f) / f"{nm}.webp", quality=82, method=6); art[nm] = DIR[f[:2]]
for f, ns in SH.items():
    a = np.array(Image.open(D[f + ".png"]).convert("RGBA")); H, W = a.shape[:2]; ns = ns.split()
    m = a[..., 3] > 40; L, n = nd.label(nd.binary_dilation(m, iterations=4)); r = range(1, n + 1); cs = nd.center_of_mass(m, L, r); sz = nd.sum(m, L, r); q = np.zeros(n + 1, int)
    for i, ((y, x), s) in enumerate(zip(cs, sz), 1): q[i] = 1 + (x > W / 2) + 2 * (y > H / 2) if s > 60 else 0
    Q = q[L]
    for j, nm in enumerate(ns, 1):
        b = a.copy(); b[Q != j, 3] = 0; lo = b[..., :3].min(2); on = b[..., 3] > 0
        if nm in HOLES:
            l, k = nd.label((lo >= 250) & on); z = nd.sum(on, l, range(1, k + 1)); big = np.isin(l, [i for i, v in enumerate(z, 1) if v > 350]); b[nd.binary_dilation(big, iterations=3) & (lo > 215), 3] = 0
        if nm in FRINGE:
            w = (lo > FRINGE[nm]) & on; l, _ = nd.label(w | ~on); edge = l == l[0, 0]; g = nd.binary_dilation(edge & w, iterations=1) & on; b[edge & w, 3] = 0; b[g & (lo > FRINGE[nm] - 25), 3] = 90
            l, k = nd.label(b[..., 3] > 40); z = nd.sum(b[..., 3] > 40, l, range(1, k + 1)); b[np.isin(l, [i for i, v in enumerate(z, 1) if v < 40]), 3] = 0
        ys, xs = np.where(b[..., 3] > 40); c = Image.fromarray(b[ys.min():ys.max() + 1, xs.min():xs.max() + 1]); c.thumbnail((420, 420), Image.LANCZOS); c.save(out(f) / f"{nm}.webp", quality=88, method=6); art[nm] = DIR[f[:2]]
p = ROOT / "src/data/questArt.ts"; s = p.read_text(encoding="utf-8").split("\n/** 🌱")[0].rstrip()
p.write_text(s + "\n/** 🌱 새싹 섬 다섯 곳 그림: 이름 → 폴더(public/art/quest/<폴더>/<이름>.webp) — scripts/art/sprout_pack.py 가 만들어요 */\nexport const QUEST_ART: Record<string, string> = " + json.dumps(art, separators=(", ", ": ")) + ";\n", encoding="utf-8")
print(len(art))
