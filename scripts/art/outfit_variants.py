"""👕 새 옷 만들기: 이미 그린 옷 그림(입은 모습 wr-o_* · 상점 그림 it-shop-o_*)의 음영과 선을 살린 채 색 · 무늬 · 가슴 그림만 바꿔요.
저장소 맨 위에서: python3 scripts/art/outfit_variants.py [확인용 그림 경로]
새 옷 = V 에 한 줄 더하기 → src/data/items.ts 에 아이템, src/art/shopPics.ts 의 BASE_OF 에 바탕 옷 적기 → process.write_list()"""
import math, sys
import numpy as np
from PIL import Image
W, I, S = 'public/art/wear/wr-o_%s.webp', 'public/art/items/it-shop-o_%s.webp', 'public/art/stickers/%s.webp'
hexc = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], float)
def hsv(a):
    mx, mn = a.max(-1), a.min(-1); d = np.maximum(mx - mn, 1e-6); r, g, b = a[..., 0], a[..., 1], a[..., 2]
    h = np.where(mx == r, (g - b) / d % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60
    return h, np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0), mx / 255
def blur(m, n=1):
    for _ in range(n):
        p = np.pad(m, 1, mode='edge'); m = (p[:-2, 1:-1] + p[2:, 1:-1] + p[1:-1, :-2] + p[1:-1, 2:] + 2 * p[1:-1, 1:-1]) / 6
    return m
# 바탕마다 바꿀 곳: (색상 가운데, 벌어짐, 최소 채도)
SHIRT = {'tee': (38, 34, .36), 'hood': (90, 48, .09), 'sport': (95, 48, .08), 'ball': (208, 22, .3), 'flower': (42, 18, .47), 'heart': (356, 24, .43), 'fire': (6, 15, .5), 'bear': (24, 12, .42), 'hanbok': (350, 27, .19)}
SHORTS = (218, 28, .3)
def mask(a, spec):
    h, s, v = hsv(a); c, w, ms = spec; d = np.abs((h - c + 180) % 360 - 180)
    return blur(np.clip((w + 5 - d) / 5, 0, 1) * np.clip((s - ms + .06) / .06, 0, 1))
def fill(col, a, m, g=1.0):
    """col(색 또는 무늬 그림)에 원래 그림의 밝고 어두움을 얹어요"""
    L = a @ np.array([.3, .59, .11]); core = m > .9; ref = np.percentile(L[core], 62); k = np.clip(L / ref, .12, 1.22) ** g
    lit = np.where(k[..., None] <= 1, col * k[..., None], col + (255 - col) * np.clip(k[..., None] - 1, 0, 1) * .8)
    return a * (1 - m[..., None]) + lit * m[..., None]
def pat(spec, shape, bb):
    """무늬: '#색' · ('stripe', [색…], 줄 수) · ('dot', 바탕, 점) · ('check', 바탕, 줄) · ('star', 바탕, 별)"""
    H, Wd = shape; x0, y0, x1, y1 = bb; yy, xx = np.mgrid[0:H, 0:Wd]; w = x1 - x0; h = y1 - y0
    u, v = (xx - x0) / w, (yy - y0) / w
    if isinstance(spec, str): return np.broadcast_to(hexc(spec), (H, Wd, 3)).copy()
    k = spec[0]
    if k == 'stripe':
        C = np.array([hexc(c) for c in spec[1]]); n = spec[2]; t = (v + .035 * np.cos((u - .5) * math.pi * 1.3) ) * w / h * n; i = np.floor(t).astype(int); f = t - i; e = n / h * 1.2
        q = np.clip((f - (1 - e)) / e, 0, 1)[..., None]; return C[i % len(C)] * (1 - q) + C[(i + 1) % len(C)] * q
    base = np.broadcast_to(hexc(spec[1]), (H, Wd, 3)).copy(); c2 = hexc(spec[2])
    if k == 'check':
        n = 11; a = lambda t: np.clip((.27 - np.abs((t * n) % 1 - .5)) / .04, 0, 1); b = lambda t: np.clip((.045 - np.abs((t * n + .5) % 1 - .5)) / .03, 0, 1)
        q = (a(u) * .45 + a(v) * .45)[..., None]; base = base * (1 - q) + c2 * q; z = np.maximum(b(u), b(v))[..., None] * .55; return base * (1 - z) + 255 * z
    n = 9 if k == 'dot' else 7; r = np.floor(v * n); px = (u * n + .5 * (r % 2)) % 1 - .5; py = (v * n) % 1 - .5; d = np.hypot(px, py); e = n / w * 1.1
    if k == 'dot': q = np.clip((.2 - d) / e, 0, 1)
    else: th = np.arctan2(px, -py) % (2 * math.pi / 5) - math.pi / 5; q = np.clip((.27 * math.cos(math.pi * .4) / np.cos((math.pi * .4) - (math.pi / 5 - np.abs(th))) .clip(.2) - d) / e, 0, 1)
    return base * (1 - q[..., None]) + c2 * q[..., None]
def bbox(m): y, x = np.nonzero(m > .6); return np.percentile(x, .5), np.percentile(y, .5), np.percentile(x, 99.5), np.percentile(y, 99.5)
def rotate(a, lo, hi, dh, ks=1, kv=1):
    h, s, v = hsv(a); m = blur(((h >= lo) & (h <= hi) & (s > .03)).astype(float))
    H = ((h + dh) % 360) / 60; ss = np.clip(s * ks, 0, 1); vv = np.clip(v * kv, 0, 1) * 255; i = np.floor(H).astype(int) % 6; f = H - np.floor(H); p, q, t = vv * (1 - ss), vv * (1 - ss * f), vv * (1 - ss * (1 - f))
    o = np.stack([np.choose(i, [vv, q, p, p, t, vv]), np.choose(i, [t, vv, vv, q, p, p]), np.choose(i, [p, p, t, vv, vv, q])], -1)
    return a * (1 - m[..., None]) + o * m[..., None]
# 가슴 그림 자리(그림 너비·높이 기준 x, y, 크기): 입은 모습 / 상점
CHEST = {'tee': ((.5, .37, .30), (.5, .47, .34)), 'hood': ((.5, .565, .155), (.5, .745, .2))}
KEEP = {'k8', 'k10', 'k3'}  # 몸이 하얀 그림은 테두리를 벗기면 몸까지 지워져서 그대로 둬요
# id: (바탕, 윗옷 색·무늬, 반바지 색, 가슴 스티커) · 'rot' 은 색 돌리기(lo, hi, 각도, 채도, 밝기)
V = {
  'stripe': ('tee', ('stripe', ['#ffffff', '#4a6fb5'], 13), '#d9534f', ''), 'rbow': ('tee', ('stripe', ['#ff8f8f', '#ffc07a', '#ffe68a', '#a5dfa8', '#93cdf5', '#c3aef0'], 12), '#5b78b8', ''),
  'check': ('tee', ('check', '#f7a6a0', '#c93a3a'), '#4a4f73', ''), 'dotty': ('tee', ('dot', '#a9dcf5', '#ffffff'), '#f3a4bd', ''),
  'koro': ('tee', '#a8e2cf', '#8a6bb8', 'r1'), 'puu': ('tee', '#ffc4d6', '#7f9bd1', 'y1'), 'lion': ('tee', '#ffb765', '#6b5136', 'k5'), 'whale': ('tee', '#9fd4f7', '#35588f', 'k8'),
  'berry': ('tee', '#fff1ee', '#e8697f', 'f1'), 'rocket': ('tee', '#3d4d86', '#e0c79a', 's1'), 'uni': ('tee', '#d9c6f7', '#f29cc0', 'k7'), 'train': ('tee', '#ffe08a', '#4a7f6b', 'c5'),
  'hpink': ('hood', '#ffb3c9', '#8d7fc4', 'k3'), 'hsky': ('hood', '#a6d6f5', '#5673b3', 'k6'), 'hnight': ('hood', ('star', '#3f4a86', '#ffe28a'), '#8fa6d9', ''), 'hlemon': ('hood', '#ffe07d', '#5d7a55', 'k10'),
  'bpink': ('bear', '#f7b3c6', '#7b6bb0', ''), 'bgray': ('bear', '#b9bfcc', '#4c5f8f', ''),
  'spink': ('sport', '#f590b0', '', ''), 'snavy': ('sport', '#43599c', '', ''), 'sorange': ('sport', '#f79a4b', '', ''),
  'bred': ('ball', '#e4534f', '', ''), 'bgreen': ('ball', '#3f9b6d', '', ''),
  'fsky': ('flower', '#a4d5f3', '', ''), 'flav': ('flower', '#cfb9f0', '', ''), 'fwhite': ('flower', '#fff6e8', '', ''),
  'hmint': ('heart', '#7fcdb6', '', ''), 'hblue': ('heart', '#5f86cf', '', ''),
  'gmint': ('ice', ('rot', 170, 300, -42, .8, 1)), 'gnight': ('ice', ('rot', 170, 300, 20, 1.45, .8)),
  'fpink': ('fairy', ('rot', 52, 200, 200, 1.05, 1.03)), 'fblue': ('fairy', ('rot', 52, 200, 66, 1.2, 1.03)),
  'hanblue': ('hanbok', '#7ea6e0', '', ''), 'rescue': ('fire', '#f58a2c', '', ''),
}
def peel(im):
    """스티커 바깥의 흰 테두리를 벗겨요(바깥에서부터 이어진 흰 곳만 — 그림 속 흰색은 그대로)"""
    a = np.asarray(im).astype(float); al = a[..., 3]; white = (a[..., :3].min(-1) > 226) & (a[..., :3].max(-1) - a[..., :3].min(-1) < 22); out = al < 60; near = out.copy()
    for _ in range(14):
        p = np.pad(near, 1); near2 = near | ((p[:-2, 1:-1] | p[2:, 1:-1] | p[1:-1, :-2] | p[1:-1, 2:]) & (white | (al < 250)))
        if (near2 == near).all(): break
        near = near2
    a[..., 3] = al * (1 - blur(near.astype(float))) * ~near; return Image.fromarray(a.astype(np.uint8), 'RGBA')
def make(id):
    b = V[id][0]; out = []
    for n, tpl in enumerate((W, I)):
        im = Image.open(tpl % b).convert('RGBA'); a = np.asarray(im).astype(float); rgb, al = a[..., :3], a[..., 3:]
        if V[id][1][0] == 'rot': rgb = rotate(rgb, *V[id][1][1:])
        else:
            _, top, short, pr = V[id]; m = mask(rgb, (46, 12, .42) if b == 'tee' and n == 0 else SHIRT[b]) * (al[..., 0] > 40); bb = bbox(m); src = rgb
            rgb = fill(pat(top, m.shape, bb), src, m, .8 if b in ('hood', 'sport') else 1)
            if short and n == 0: ms = mask(src, SHORTS) * (al[..., 0] > 40); rgb = fill(pat(short, m.shape, bb), rgb * 0 + src * 1, ms, .75) * ms[..., None] + rgb * (1 - ms[..., None])
            if pr:
                st = Image.open(S % pr).convert('RGBA'); st = st if pr in KEEP else peel(st); st = st.crop(st.getchannel('A').point(lambda v: 255 if v > 20 else 0).getbbox()); cx, cy, z = CHEST[b][n]; k = z * im.width / max(st.size); st = st.resize((round(st.width * k), round(st.height * k)), Image.LANCZOS)
                c = Image.fromarray(rgb.clip(0, 255).astype(np.uint8)); c.paste(st, (round(cx * im.width - st.width / 2), round(cy * im.height - st.height / 2)), st); rgb = np.asarray(c).astype(float)
        o = Image.fromarray(np.dstack([rgb, al]).clip(0, 255).astype(np.uint8), 'RGBA'); o.save(tpl % id, 'WEBP', quality=88, method=6); out.append(o)
    return out
if __name__ == '__main__':
    from concurrent.futures import ProcessPoolExecutor
    with ProcessPoolExecutor(4) as ex: R = list(zip(V, ex.map(make, V)))
    if len(sys.argv) > 1:
        sh = Image.new('RGB', (9 * 210, math.ceil(len(R) / 9) * 330), '#e4e2f0')
        for j, (i, (w, s)) in enumerate(R):
            x, y = j % 9 * 210, j // 9 * 330; w = w.copy(); s = s.copy(); w.thumbnail((190, 200)); s.thumbnail((120, 120)); sh.paste(w, (x + 10, y + 5), w); sh.paste(s, (x + 45, y + 205), s)
        sh.save(sys.argv[1])
