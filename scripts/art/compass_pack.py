"""나침반 섬 여섯 곳 그림 넣기: python3 -I scripts/art/compass_pack.py <그림 폴더(하위 폴더도 찾아요)> [확인용 그림 폴더]
배경은 900px, 네 칸 그림은 칸마다 오려서 420px webp로(sprout_pack.py 와 같은 방법). 초록 보석은 파란 보석의 색을 바꿔서 만들고, 시계탑의 빈 시계판에는 시계를 그려 넣어요."""
import json, math, re, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
ROOT = Path(__file__).resolve().parents[2]
D = {p.name: p for p in Path(sys.argv[1]).rglob("*.png")}
DBG = Path(sys.argv[2]) if len(sys.argv) > 2 else None
DIR = {"ht": "heart", "ck": "clock", "tw": "town", "fr": "season", "ms": "museum", "cp": "compass"}
BG = "ht-wilt ht-bloom ht-tree ck-day ck-night ck-room tw-street tw-bakery tw-clinic fr-spring fr-summer fr-autumn fr-winter ms-hall ms-yard cp-gate cp-maze cp-hall".split()
SH = {"ht-rabbit": "rabbit-sad rabbit-angry rabbit-shy rabbit", "ht-hedge": "hedge-sad hedge-angry hedge-wow hedge", "ht-faces": "flower-joy flower-sad flower-angry flower-scared",
      "ck-owl": "owl-sleepy owl-worry owl-gear owl", "ck-parts": "gear spring-coil pendulum bell", "ck-sky": "sky-morning sky-noon sky-evening sky-night",
      "tw-mail": "mail-worry mail-run mail-look mail", "tw-place1": "pl-hosp pl-fire pl-post pl-bread", "tw-place2": "pl-police pl-lib pl-hair pl-school", "tw-jobs": "job-doc job-fire job-baker job-police",
      "fr-deer": "deer-sad deer-look deer-walk deer", "fr-butter": "bug-egg larva pupa butterfly", "fr-leaf": "maple ginkgo acorn pinecone",
      "ms-tiger": "tiger-wow tiger-bow tiger-dance tiger", "ms-treasure": "ko-vase ko-fan ko-mask -", "ms-food": "fd-tteok fd-song fd-sik fd-yak", "ms-play": "pl-yut pl-kite pl-top pl-jegi",
      "cp-fox": "fox-dizzy fox-map fox-point fox", "cp-things": "comp-off comp map-torn map-full", "cp-gems": "gem-red gem-yellow gem-blue gem-purple"}
# 속에 남은 흰 바탕(구멍)은 지워요. 진짜 흰색인 그림만 빼요(두 번째 인자를 주면 지울 곳을 분홍으로 칠해 보여 줘요)
KEEP = {"job-doc", "pl-jegi"}
art = {}
def out(k): p = ROOT / "public/art/quest" / DIR[k[:2]]; p.mkdir(parents=True, exist_ok=True); return p
def face(m):
    """빈 시계판(원본 1536×2048 자리)에 열 시 십 분 시계를 그려요"""
    z = 4; c = Image.new("RGBA", (200 * z, 200 * z)); d = ImageDraw.Draw(c); o = 100 * z
    at = lambda deg, r: (o + math.sin(math.radians(deg)) * r * z, o - math.cos(math.radians(deg)) * r * z)
    for i in range(12): d.line([at(i * 30, 46 if i % 3 else 41), at(i * 30, 54)], fill=(122, 82, 48, 255), width=(4 if i % 3 else 7) * z)
    for deg, r, w, col in ((60, 40, 6, (74, 98, 150, 255)), (305, 27, 9, (176, 66, 54, 255))): d.line([(o, o), at(deg, r)], fill=col, width=w * z); x, y = at(deg, r); d.ellipse([x - w * z / 2, y - w * z / 2, x + w * z / 2, y + w * z / 2], fill=col)
    d.ellipse([o - 7 * z, o - 7 * z, o + 7 * z, o + 7 * z], fill=(90, 60, 36, 255))
    return c.resize((200, 200), Image.LANCZOS)
for f in BG:
    m = Image.open(D[f + ".png"]).convert("RGB")
    if f in ("ck-day", "ck-night"):
        a = np.array(m)[600:1000, 600:940].astype(int); w = (a.min(2) > 165); l, n = nd.label(w); s = nd.sum(w, l, range(1, n + 1)); cy, cx = nd.center_of_mass(l == 1 + int(np.argmax(s))); c = face(m)
        m.paste(c, (round(600 + cx - 100), round(600 + cy - 100)), c)
    m.resize((900, 1200), Image.LANCZOS).save(out(f) / f"{f}.webp", quality=82, method=6); art[f] = DIR[f[:2]]
def save(b, f, nm):
    ys, xs = np.where(b[..., 3] > 40); c = Image.fromarray(b[ys.min():ys.max() + 1, xs.min():xs.max() + 1]); c.thumbnail((420, 420), Image.LANCZOS); c.save(out(f) / f"{nm}.webp", quality=88, method=6); art[nm] = DIR[f[:2]]
for f, ns in SH.items():
    a = np.array(Image.open(D[f + ".png"]).convert("RGBa").resize((1200, 1200), Image.LANCZOS).convert("RGBA")); H, W = a.shape[:2]
    m = a[..., 3] > 40; L, n = nd.label(nd.binary_dilation(m, iterations=4)); r = range(1, n + 1); cs = nd.center_of_mass(m, L, r); sz = nd.sum(m, L, r); q = np.zeros(n + 1, int)
    for i, ((y, x), s) in enumerate(zip(cs, sz), 1): q[i] = 1 + (x > W / 2) + 2 * (y > H / 2) if s > 20 else 0
    Q = q[L]
    for j, nm in enumerate(ns.split(), 1):
        if nm == "-": continue  # 장구는 가운데가 잘록한 예체능 그림(arts/in-janggu)을 써요
        b = a.copy(); b[Q != j, 3] = 0; lo = b[..., :3].min(2); on = b[..., 3] > 0
        l, k = nd.label((lo >= 250) & on); z = np.bincount(l.ravel()); z[0] = 0; big = (z > 90)[l]
        if DBG and big.any():
            g = b.copy(); g[big] = (255, 0, 200, 255); ys, xs = np.where(b[..., 3] > 40); DBG.mkdir(exist_ok=True); Image.fromarray(g[ys.min():ys.max() + 1, xs.min():xs.max() + 1]).save(DBG / f"{nm}.png")
        if big.any() and nm not in KEEP: b[nd.binary_dilation(big, iterations=2) & (lo > 215), 3] = 0
        save(b, f, nm)
        if nm == "gem-blue":
            h = np.array(Image.fromarray(b[..., :3]).convert("HSV")); bl = (h[..., 0] > 115) & (h[..., 0] < 190); h[..., 0] = np.where(bl, 98, h[..., 0]); h[..., 2] = np.where(bl & (h[..., 1] > 40), h[..., 2] * .88, h[..., 2]); h[..., 1] = np.where(bl, h[..., 1] * .85, h[..., 1]); g = b.copy(); g[..., :3] = np.array(Image.fromarray(h, "HSV").convert("RGB")); save(g, f, "gem-green")
p = ROOT / "src/data/questArt.ts"; s = p.read_text(encoding="utf-8")
m = re.search(r"QUEST_ART: Record<string, string> = (\{.*?\});", s, re.S); old = json.loads(m[1]); old.update(art)
p.write_text(s.replace(m[1], json.dumps(old, separators=(", ", ": "))), encoding="utf-8")
print(len(art), len(old))
