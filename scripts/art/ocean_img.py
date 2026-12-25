# 🌊 「바다야, 안녕!」 그림 넣기 — 이 책은 그림을 자르거나 색을 바꾸지 않아요
#   python3 scripts/art/ocean_img.py <받은 그림 폴더> [책 이름: ocean(기본) · dino · pu]
# - 파일 이름: 00.png(표지) · 01.png … 24.png · 05b.png(중간 그림) — ocean-p05b.png 처럼 써도 돼요
# - 정사각형이 아니면 자르지 않고, 그림 가장자리 색(바다색)으로 모자란 쪽을 채워요
# - 1024px · WebP 품질 90(섬세한 그림이라 화질을 지켜요) → public/art/tales/ocean/ocean-pNN.webp
# - 캐릭터(ch-o-….png)는 기존 캐릭터와 같게(초록 배경 지우기 · 384px)는 scripts/art/process.py 로 넣어요
# - 끝나면 src/art/painted-list.ts 를 새로 써요
import os, re, sys
import numpy as np
from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
BOOK = sys.argv[2] if len(sys.argv) > 2 else "ocean"  # 🦖 「공룡 박사 주환이」는 dino
OUT = os.path.join(ROOT, "public", "art", "tales", BOOK)
SIZE, Q = 1024, 90
WIDE = (1280, 960)  # 🏮 「푸언니 마을」(pu)은 4:3 그림 그대로(채우지도 자르지도 않아요 · 책 화면의 그림 칸도 4:3)
NAME = re.compile(r"^(?:(?:ocean|dino|pu)-p)?(\d\d)([b-z]?)\.(png|jpe?g|webp)$", re.I)

def edge_color(im, side):
    """채울 쪽 가장자리 2%의 가운데 색(그림과 어울리는 바다색)"""
    a = np.asarray(im.convert("RGB")).astype(np.float32); h, w, _ = a.shape; t = max(2, int(min(h, w) * 0.02))
    strip = {"top": a[:t], "bottom": a[-t:], "left": a[:, :t], "right": a[:, -t:]}[side]
    return tuple(int(x) for x in np.median(strip.reshape(-1, 3), axis=0))

def square(im):
    w, h = im.size
    if w == h: return im
    s = max(w, h); im = im.convert("RGB")
    if w > h:  # 위아래를 채워요(위는 위쪽 색, 아래는 아래쪽 색)
        out = Image.new("RGB", (s, s)); top = (s - h) // 2
        out.paste(Image.new("RGB", (s, top), edge_color(im, "top")), (0, 0))
        out.paste(Image.new("RGB", (s, s - h - top), edge_color(im, "bottom")), (0, top + h))
        out.paste(im, (0, top))
    else:
        out = Image.new("RGB", (s, s)); left = (s - w) // 2
        out.paste(Image.new("RGB", (left, s), edge_color(im, "left")), (0, 0))
        out.paste(Image.new("RGB", (s - w - left, s), edge_color(im, "right")), (left + w, 0))
        out.paste(im, (left, 0))
    return out

def main(src):
    os.makedirs(OUT, exist_ok=True); done, skip = [], []
    for f in sorted(os.listdir(src)):
        m = NAME.match(f)
        if not m: skip.append(f); continue
        p, c = m.group(1), m.group(2).lower()
        if not (0 <= int(p) <= 24): skip.append(f); continue
        im = Image.open(os.path.join(src, f)); im.load()
        if im.mode in ("RGBA", "LA", "P"): im = im.convert("RGB")
        if BOOK == "pu":
            if abs(im.size[0] / im.size[1] - 4 / 3) > 0.01: skip.append(f + "(4:3이 아니에요)"); continue
            sq = im.resize(WIDE, Image.LANCZOS)
        else:
            sq = square(im)
            if sq.size[0] != SIZE: sq = sq.resize((SIZE, SIZE), Image.LANCZOS)
        dst = os.path.join(OUT, f"{BOOK}-p{p}{c}.webp")
        sq.save(dst, "WEBP", quality=Q, method=6)
        done.append((f, im.size, os.path.getsize(dst) // 1024))
    for f, sz, kb in done: print(f"  {f}  {sz[0]}×{sz[1]} → {kb}KB")
    if skip: print("이름이 맞지 않아 건너뛴 파일:", ", ".join(skip))
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import process; process.write_list()

if __name__ == "__main__":
    main(sys.argv[1])
