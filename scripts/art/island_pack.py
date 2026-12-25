"""수정 · 배낭 · 용암 · 별빛 섬 그림 넣기: python3 -I scripts/art/island_pack.py <섬: crystal …> <그림 폴더: art-src/quest/<섬>> [확인용 그림 폴더]
배경은 900px, 네 칸 그림은 칸마다 오려서 420px webp로(compass_pack.py 와 같은 방법). 곳마다 따로 와도 돼요: 있는 그림만 넣고, 한 곳의 그림이 다 있을 때만 목록에 적어요."""
import json, re, sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
ROOT = Path(__file__).resolve().parents[2]
ISLE = {"crystal": {
  "star": ("sk-hill sk-space", {"sk-star": "star-sad star-sleepy star-point star", "sk-moon": "moon-new moon-half moon-gib moon-full", "sk-sol": "sol-sun sol-earth sol-moon sol-saturn"}),
  "eco": ("ec-dirty ec-clean ec-ice", {"ec-bear": "polar-worry polar-bottle polar-sprout polar", "ec-bins": "bin-paper bin-plastic bin-glass bin-can", "ec-save": "tap-on tap-off lamp-on lamp-off"}),
  "cave": ("pz-cave pz-door", {"pz-bat": "bat-think bat-hang bat-lamp bat", "pz-gem": "cry-pink cry-yellow cry-blue cry-purple"}),
  "library": ("lb-hall lb-attic", {"lb-mouse": "mouse-worry mouse-listen mouse-books mouse", "lb-book": "book-red book-blank book-pop book-page"}),
  "world": ("wd-field wd-plaza", {"wd-goose": "goose-worry goose-wave goose-mail goose", "wd-pals": "pal-panda pal-roo pal-lion pal-moose", "wd-food": "fd-sushi fd-pasta fd-taco fd-baguette"}),
  "wise": ("ws-gate ws-hall", {"ws-king": "wise-sad wise-think wise-point wise", "ws-lamp": "wlamp-off wlamp-on wkey wscroll"})},
 "backpack": {
  "school": ("sc-road sc-class sc-lunch", {"sc-duck": "duck-worry duck-hand duck-walk duck", "sc-things": "sc-pencil sc-note sc-shoes sc-bottle"}),
  "market": ("mk-street mk-shop", {"mk-rac": "rac-think rac-give rac-bag rac", "mk-things": "mk-pig mk-wallet mk-basket mk-tag"}),
  "smart": ("sm-town sm-room", {"sm-ham": "ham-screen ham-wow ham-no ham", "sm-things": "sm-tablet sm-phone sm-lock sm-shield"}),
  "body": ("bd-field bd-wash", {"bd-roo": "roo-stop roo-strong roo-jump roo", "bd-hands": "hand-1 hand-2 hand-3 hand-4"}),
  "robot": ("rb-hall rb-yard", {"rb-bolt": "bolt-dizzy bolt-march bolt-fix bolt", "rb-parts": "rb-power rb-arm rb-bug rb-gift"}),
  "grad": ("gr-gate gr-hall", {"gr-elep": "elep-worry elep-stamp elep-dip elep", "gr-things": "gr-cap gr-dip gr-flower gr-medal"})},
 "lava": {
  "tales": ("tl-wood tl-fire", {"tl-badg": "badg-sad badg-tell badg-listen badg", "tl-glove": "mit-1 mit-2 mit-3 mit-4", "tl-seed": "seed-1 seed-2 seed-3 seed-4"}),
  "detect": ("dt-room dt-yard", {"dt-otter": "otter-look otter-think otter-point otter", "dt-pals": "cat-wh cat-wg cat-bh cat-bg", "dt-clues": "jar-full jar-empty redhat scale"}),
  "mine": ("mn-gate mn-cave", {"mn-mole": "mole-wow mole-push mole-gold mole", "mn-gold": "gold goldbag cart lantern"}),
  "lab": ("la-room la-yard", {"la-frog": "frog-oops frog-look frog-bottle frog", "la-ice": "ice-1 ice-2 ice-3 ice-4", "la-things": "magnet nail block rduck"}),
  "talk": ("en-plaza en-cafe", {"en-parr": "parr-hi parr-talk parr-listen parr", "en-act": "act-sleep act-eat act-run act-read"}),
  "lava": ("lv-gate lv-cold lv-warm", {"lv-drag": "drag-cold drag-puff drag-fire drag", "lv-ember": "em-red em-yellow em-blue em-pink"})},
 "starlight": {
  "honor": ("ho-yard ho-room", {"ho-crane": "crane-bow crane-gift crane-tell crane", "ho-family": "fam-gpa fam-gma fam-mom fam-dad", "ho-things": "tea bojagi feast ho-letter"}),
  "space": ("sp-base sp-mars", {"sp-monk": "monk-float monk-point monk", "sp-parts": "rk-nose rk-body rk-fin rk-fire", "sp-plan": "pn-mars pn-jup pn-nep comet"}),
  "observ": ("ob-hill ob-dome", {"ob-gira": "gira-sleep gira-look gira-count gira", "ob-things": "onestar starbag starjar shoot"}),
  "ship": ("cs-ship cs-home", {"cs-alien": "alien-sad alien-hm alien-press alien", "cs-things": "srock fuel satel ufo"}),
  "harbor": ("ha-port ha-deck", {"ha-seal": "seal-look seal-ask seal-talk seal", "ha-things": "passport suitcase ticket camera"}),
  "final": ("fi-gate fi-dark fi-light", {"fi-uni": "uni-worry uni-bow uni-touch uni", "fi-star": "bs-miss bs-full trophy firework"})}}
# 파란 것에서 초록 것을 만들어요(원래 그림 → 새 이름)
GREEN = {"cry-blue": "cry-green"}
# 노란 불씨에서 하얀 불씨를 만들어요
WHITE = {"em-yellow": "em-white"}
# 속에 남은 흰 바탕(구멍)은 지워요. 진짜 흰색인 그림만 빼요(확인용 폴더를 주면 지울 곳을 분홍으로 칠해 보여 줘요)
KEEP = {"book-blank", "book-page", "fd-sushi", "fd-pasta", "fd-taco", "fd-baguette", "polar-worry", "polar-bottle", "polar-sprout", "polar"} | set("cat-wh frog-oops frog-bottle frog ice-1 ice-2 ice-3 ice-4 crane-bow crane-gift crane-tell crane ho-letter monk-float monk-point monk rk-nose rk-body seal-look seal-ask seal-talk seal ticket passport uni-worry uni-bow uni-touch uni act-sleep act-read hand-1 hand-2 hand-3 hand-4 elep-worry mit-1 mit-2 mit-3 mit-4 seed-1 seed-2 seed-3 seed-4".split())
D = {p.stem: p for e in ("*.png", "*.webp") for p in Path(sys.argv[2]).rglob(e)}
DBG = Path(sys.argv[3]) if len(sys.argv) > 3 else None
def crop(b): ys, xs = np.where(b[..., 3] > 40); return Image.fromarray(b[ys.min():ys.max() + 1, xs.min():xs.max() + 1])
# 진짜 크기 차이가 느껴지게 작게 넣는 행성(목성이 가장 커요)
SMALL = {"pn-mars": .6, "pn-nep": .8}
def save(b, o, nm):
    c = crop(b); c.thumbnail((420, 420), Image.LANCZOS)
    if nm in SMALL: f = Image.new("RGBA", tuple(round(v / SMALL[nm]) for v in c.size)); f.paste(c, ((f.width - c.width) // 2, (f.height - c.height) // 2)); c = f; c.thumbnail((420, 420), Image.LANCZOS)
    c.save(o / f"{nm}.webp", quality=88, method=6)
def green(b):
    h = np.array(Image.fromarray(b[..., :3]).convert("HSV")); bl = (h[..., 0] > 115) & (h[..., 0] < 190)
    h[..., 0] = np.where(bl, 98, h[..., 0]); h[..., 2] = np.where(bl & (h[..., 1] > 40), h[..., 2] * .88, h[..., 2]); h[..., 1] = np.where(bl, h[..., 1] * .85, h[..., 1])
    g = b.copy(); g[..., :3] = np.array(Image.fromarray(h, "HSV").convert("RGB")); return g
def white(b):
    g = b.copy(); y = np.array(Image.fromarray(b[..., :3]).convert("L")).astype(float)
    dark = np.clip((y - 70) / 90, 0, 1)[..., None] # 눈 · 입 · 테두리는 그대로, 밝은 불꽃만 하얗게
    pale = np.stack([205 + y * .19, 208 + y * .18, 222 + y * .13], -1); g[..., :3] = np.clip(b[..., :3] * (1 - dark) + pale * dark, 0, 255).astype("uint8"); return g
art = {}
for d, (bgs, sheets) in ISLE[sys.argv[1]].items():
    need = bgs.split() + list(sheets); miss = [f for f in need if f not in D]
    if miss: print("아직 없음", d, miss); continue
    o = ROOT / "public/art/quest" / d; o.mkdir(parents=True, exist_ok=True)
    for f in bgs.split(): Image.open(D[f]).convert("RGB").resize((900, 1200), Image.LANCZOS).save(o / f"{f}.webp", quality=82, method=6); art[f] = d
    for f, ns in sheets.items():
        a = np.array(Image.open(D[f]).convert("RGBa").resize((1200, 1200), Image.LANCZOS).convert("RGBA")); H, W = a.shape[:2]
        if a[..., 3].min() > 250: # 바탕이 투명하지 않은 그림: 가장자리와 이어진 흰색만 지워요
            l, _ = nd.label(a[..., :3].min(2) > 246); edge = set(np.concatenate([l[0], l[-1], l[:, 0], l[:, -1]])) - {0}; a[np.isin(l, list(edge)), 3] = 0
        m = a[..., 3] > 40; L, n = nd.label(nd.binary_dilation(m, iterations=4)); r = range(1, n + 1); q = np.zeros(n + 1, int)
        for i, ((y, x), s) in enumerate(zip(nd.center_of_mass(m, L, r), nd.sum(m, L, r)), 1): q[i] = 1 + (x > W / 2) + 2 * (y > H / 2) if s > 20 else 0
        Q = q[L]
        for j, nm in enumerate(ns.split(), 1):
            ys, xs = np.where(Q == j); w = np.s_[ys.min():ys.max() + 1, xs.min():xs.max() + 1]; b = a[w].copy(); b[Q[w] != j, 3] = 0; lo = b[..., :3].min(2); l, k = nd.label((lo >= 250) & (b[..., 3] > 0)); z = np.bincount(l.ravel()); z[0] = 0; big = (z > 90)[l]
            if DBG and big.any(): g = b.copy(); g[big] = (255, 0, 200, 255); DBG.mkdir(exist_ok=True); crop(g).save(DBG / f"{nm}.png")
            if big.any() and nm not in KEEP: b[nd.binary_dilation(big, iterations=2) & (lo > 215), 3] = 0
            save(b, o, nm); art[nm] = d
            if nm in WHITE: save(white(b), o, WHITE[nm]); art[WHITE[nm]] = d
            if nm in GREEN: save(green(b), o, GREEN[nm]); art[GREEN[nm]] = d
p = ROOT / "src/data/questArt.ts"; s = p.read_text(encoding="utf-8"); m = re.search(r"QUEST_ART: Record<string, string> = (\{.*?\});", s, re.S); old = json.loads(m[1]); old.update(art)
p.write_text(s.replace(m[1], json.dumps(old, separators=(", ", ": "))), encoding="utf-8"); print(len(art), len(old))
