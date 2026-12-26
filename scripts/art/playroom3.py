"""놀이방 색칠 밑그림(장면 16 · 동물 25) · 강아지 달리기 5장 → public/art/playroom/*.webp

받은 원본(1024 PNG)은 docs/art/playroom-src/ 에 그대로 두어요(앱에 배포되지 않아요).
쓰는 법: python3 -I scripts/art/playroom3.py
 - 색칠: 검은 선만 남긴 투명 그림. FIX 는 끊긴 선 잇기(색이 옆 칸으로 새지 않게, 1024 좌표의 부드러운 곡선)
 - 강아지: 파란 바탕을 빼고 다섯 장의 코 위치와 발바닥 높이를 맞춰요(크기는 바꾸지 않아요)
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

SRC, OUT = Path("docs/art/playroom-src"), Path("public/art/playroom")
FIX = {
    "princess": [[(241, 606), (246, 611), (259, 604)], [(160, 748), (190, 752), (213, 744)], [(840, 747), (853, 751), (868, 749)]],
    "treehouse": [[(209, 767), (221, 779), (239, 783)], [(155, 819), (166, 824), (177, 821)]],
    "whale": [[(70, 773), (36, 779), (-8, 777)], [(127, 893), (60, 897), (-8, 890)], [(954, 769), (990, 773), (1032, 766)], [(929, 861), (980, 864), (1032, 856)], [(903, 911), (970, 914), (1032, 906)]],
    "puppyball": [[(26, 790), (12, 800), (-8, 806)], [(40, 898), (18, 906), (-8, 916)], [(982, 764), (1004, 774), (1032, 780)], [(845, 933), (930, 962), (1032, 966)]],
    "dinoegg": [[(123, 843), (200, 925), (560, 930)], [(560, 930), (930, 935), (955, 818)]],
    "a-lion": [[(722, 864), (765, 849), (816, 861)], [(848, 917), (859, 921), (872, 917)], [(870, 917), (890, 922), (906, 912)]],
    "a-bear": [[(221, 731), (221, 738), (222, 746)]],
}
# 햇살이 해와 떨어진 그림: 햇살끼리 이어서 한 칸으로 칠해지게 (해 가운데 x, y, 해 반지름, 햇살 끝까지)
SUN = {"a-bunny": (191, 200, 88, 142), "a-cat": (166, 176, 78, 126), "a-chick": (187, 183, 87, 139), "a-hen": (201, 207, 96, 164), "a-snake": (191, 200, 88, 142)}
RING = {"spacepark": (564, 283, 14)}  # 그네 왼쪽 줄이 로켓 날개에 걸리게
W = 8  # 선 굵기


def curve(p, n=60):
    (a, b, c) = p
    return [((1 - t) ** 2 * a[0] + 2 * t * (1 - t) * b[0] + t * t * c[0], (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * b[1] + t * t * c[1]) for t in np.linspace(0, 1, n)]


def sunlink(a, x, y, r0, r1):
    """햇살 하나하나의 두 끝을 찾아, 이웃한 햇살 끝끼리 잇는 선들을 돌려줘요"""
    yy, xx = np.mgrid[:1024, :1024]
    R = np.hypot(xx - x, yy - y)
    ink = (a < 130) & (R > r0 + 7) & (R < r1)
    todo, rays = set(zip(*np.nonzero(ink))), []
    while todo:
        st = [todo.pop()]
        c = list(st)
        while st:
            v, u = st.pop()
            for q in ((v + i, u + j) for i in (-1, 0, 1) for j in (-1, 0, 1)):
                if q in todo:
                    todo.remove(q)
                    st.append(q)
                    c.append(q)
        if len(c) < 150:
            continue
        P = np.array([(u - x, v - y) for v, u in c], float)
        m = P.mean(0)
        side = m[0] * P[:, 1] - m[1] * P[:, 0]  # 햇살 가운데를 기준으로 왼쪽/오른쪽
        rad = np.hypot(P[:, 0], P[:, 1])
        e = [P[k][np.argmin(rad[k])] * (1 + 3 / rad[k].min()) for k in (side < 0, side > 0)]
        rays.append((np.arctan2(m[1], m[0]), e))
    rays.sort(key=lambda t: t[0])
    out = []
    for i in range(len(rays)):
        p, q = rays[i][1][1], rays[(i + 1) % len(rays)][1][0]
        out.append([(x + p[0], y + p[1]), (x + (p[0] + q[0]) * 0.49, y + (p[1] + q[1]) * 0.49), (x + q[0], y + q[1])])
    return out


def color(f):
    n = f.stem[4:]
    im = Image.open(f).convert("L")
    sun = sunlink(np.array(im), *SUN[n]) if n in SUN else []
    fix = FIX.get(n, []) + sun
    if fix or n in RING:
        big = im.resize((4096, 4096), Image.LANCZOS)
        d = ImageDraw.Draw(big)
        for p in fix:
            r = 12 if p in sun else W * 2
            for x, y in curve(p, 400):
                d.ellipse((x * 4 - r, y * 4 - r, x * 4 + r, y * 4 + r), fill=8)
        if n in RING:
            x, y, q = (v * 4 for v in RING[n])
            d.ellipse((x - q, y - q, x + q, y + q), fill=255, outline=8, width=W * 4)
        im = big.resize((1024, 1024), Image.LANCZOS)
    a = np.array(im).astype(float)
    al = np.clip((235 - a) / 190, 0, 1) * 255  # 종이 얼룩은 지우고 선은 또렷하게
    o = np.zeros((1024, 1024, 4), "uint8")
    o[..., :3] = (43, 33, 40)
    o[..., 3] = al
    Image.fromarray(o).save(OUT / f"{f.stem}.webp", lossless=True, method=6)


# 이름: (코끝 x, 발바닥 y, 땅에서 뜬 높이)
DOG = {"run1": (917, 781, 45), "run2": (902, 829, 0), "run3": (910, 759, 22), "jump": (836, 883, 0), "oops": (842, 870, 0)}


def dog(k):
    nx, by, up = DOG[k]
    d = np.array(Image.open(SRC / f"dog-{k}.png").convert("RGB")).astype(float)
    m = np.maximum(d[..., 0], d[..., 1])
    al = 1 - np.clip((d[..., 2] - m) / 70, 0, 1)
    d[..., 2] = np.minimum(d[..., 2], m)
    im = Image.fromarray(np.dstack([d, al * 255]).astype("uint8"))
    im.putalpha(im.getchannel("A").filter(ImageFilter.GaussianBlur(0.6)))
    c = Image.new("RGBA", (1000, 800))
    c.paste(im, (925 - nx, 792 - up - by))
    c.resize((640, 512), Image.LANCZOS).save(OUT / f"dog-{k}.webp", quality=88, method=6)


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    for f in sorted(SRC.glob("col-*.png")):
        color(f)
    for k in DOG:
        dog(k)
