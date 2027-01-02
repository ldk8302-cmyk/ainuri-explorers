"""🧸 네 친구 그림(art-src/friends/) 자르기 → public/art/friends/fr-<이름>.webp · rm-<방>.webp · st-<걸음>.webp · home-wide.webp
쓰는 법: (OpenCV가 있는) python scripts/art/friends_cut.py   (그림마다 알파 경계로 자르고, 한 장 안에서는 크기 비율을 그대로 둬요)
"""
import os, cv2, numpy as np
from PIL import Image
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../.."); S = R + "/art-src/friends/"; D = R + "/public/art/friends/"; os.makedirs(D, exist_ok=True)
SHEET = {
  "friend-big-1": ["big-hi", "big-jump", "big-point", "big-think", "big-read", "big-good"],
  "friend-big-2": ["big-go", "big-listen", "big-look", "big-run", "big-pencil", "big-gift"],
  "friend-little-1": ["little-hi", "little-yay", "little-point", "little-wow", "little-clap", "little-sit"],
  "friend-pu-1": ["pu-jump", "pu-point", "pu-think", "pu-read", "pu-clap", "pu-look"],
  "friend-apple-1": ["apple-hi", "apple-jump", "apple-point", "apple-think", "apple-read", "apple-gift"],
  "talk-pairs": ["pu-talk", "pu-listen", "pu-wow", "tiger-talk", "tiger-listen", "tiger-wow"]}
ROOMS = {"learn": (47, 205, 999, 905), "play": (1049, 150, 2001, 850), "book": (47, 1195, 999, 1895), "shop": (1049, 1225, 2001, 1900)}   # 머리와 발이 잘리지 않게, 아래 빈 띠는 빼고
STEPS = {"learn": ("step-cards", (135, 200, 985, 965)), "quiz": ("step-cards", (1085, 170, 1915, 960)), "story": ("rooms", (70, 1190, 920, 1890)), "box": ("step-cards", (1080, 1075, 1910, 1890))}
# 이야기 칸: 책을 타고 나는 그림은 푸언니 옷이 달라 다시 부탁했어요. 그때까지 언니와 동생이 책 읽는 그림을 써요
def paper(c):
    """덜 지워진 흰 종이 지우기: 팔과 머리 사이에 갇힌 것(큰 조각)과 가장자리에 이어진 것(머리카락 둘레 · 발밑)"""
    p = c[..., :3].astype(int); lo, hi = p.min(-1), p.max(-1); k = lambda t, d: (lo >= t) & (hi - lo < d) & (c[..., 3] > 0)
    n, lb, st, _ = cv2.connectedComponentsWithStats((k(236, 11)).astype(np.uint8), connectivity=4); c[..., 3][np.isin(lb, [i for i in range(1, n) if st[i][4] >= 70])] = 0
    n, lb = cv2.connectedComponents(((c[..., 3] < 30) | k(208, 26)).astype(np.uint8), connectivity=4); bg = np.unique(lb[c[..., 3] < 30]); m = np.isin(lb, bg[bg > 0]) & k(208, 26); c[..., 3][m] = 0
    return c
for f, names in SHEET.items():
    im = Image.open(S + f + ".png").convert("RGBA"); W, H = im.size; a = np.array(im)[..., 3]
    n, lb, st, _ = cv2.connectedComponentsWithStats((a > 40).astype(np.uint8), connectivity=8); big = sorted(range(1, n), key=lambda i: -st[i][4])[:6]
    cs = sorted(big, key=lambda i: (st[i][1] + st[i][3] / 2 > H / 2, st[i][0])); print(f, [int(st[i][4]) for i in big], "남은 조각", int(st[1:, 4].sum() - sum(st[i][4] for i in big)))
    for nm, i in zip(names, cs):
        x, y, w, h = st[i][:4]; m = cv2.dilate((lb == i).astype(np.uint8), np.ones((5, 5))) > 0; c = np.array(im); c[..., 3] = np.where(m, c[..., 3], 0); c[..., 3][c[..., 3] < 12] = 0
        if not nm.startswith(("tiger", "apple")): c = paper(c)
        o = Image.fromarray(c).crop((max(0, x - 2), max(0, y - 2), x + w + 2, y + h + 2)); o.save(D + f"fr-{nm}.webp", quality=90, method=6); print("  ", nm, o.size)
im = Image.open(S + "rooms.png").convert("RGB")
for k, b in ROOMS.items(): im.crop(b).resize((760, round(760 * (b[3] - b[1]) / (b[2] - b[0]))), Image.LANCZOS).save(D + f"rm-{k}.webp", quality=86, method=6)
for k, (f, b) in STEPS.items():
    o = Image.open(S + f + ".png").convert("RGB").crop(b).resize((520, round(520 * (b[3] - b[1]) / (b[2] - b[0]))), Image.LANCZOS); h, w = o.size[1], o.size[0]
    m = np.zeros((h, w), np.float32); cv2.rectangle(m, (14, 14), (w - 15, h - 15), 1, -1); m = cv2.GaussianBlur(m, (0, 0), 6)[..., None]; a = np.array(o).astype(np.float32); Image.fromarray((a * m + 255 * (1 - m)).astype(np.uint8)).save(D + f"st-{k}.webp", quality=86, method=6)   # 가장자리는 하얀 카드에 스며들게
Image.open(S + "home-wide.png").convert("RGB").resize((1600, 1000), Image.LANCZOS).save(D + "home-wide.webp", quality=84, method=6)
