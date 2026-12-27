"""🤿 스키 고글 · 물안경 · 스쿠버 마스크 · 오리발 · 잠수복 넣기(scuba.md 로 만든 초록 배경 그림)
python3 scripts/art/scuba_add.py art-src/scuba → public/art/items/it-shop-*.webp · public/art/wear/*.webp · 자리 값 출력
숨대롱은 받은 그림의 대롱 질감을 휘어서 얼굴 옆에 달고, 끝에 무는 고무를 붙여요."""
import os, sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from outfit_add import cut, K
D = sys.argv[1]; SH = Image.open(D + '/sheet-goggles.png').convert('RGB'); T = '/tmp/_cell.png'
BROWN = np.array([92, 58, 40.])
def cell(x, y):
    """한 칸(512) 그대로 투명 그림으로"""
    SH.crop((x, y, x + 512, y + 512)).save(T); im, bb = cut(T); c = Image.new('RGBA', (512, 512)); c.paste(im, bb[:2]); return c
def lens(c, col, a):
    """빈 렌즈 구멍에 비치는 색과 빛 무늬"""
    A = np.asarray(c.getchannel('A')) / 255; lab, n = nd.label(A < .5); out = lab[0, 0]; L = np.zeros((512, 512, 4))
    yy, xx = np.mgrid[0:512, 0:512]
    for i in range(1, n + 1):
        m = lab == i
        if i == out or m.sum() < 900: continue
        ys, xs = np.where(m); m = nd.binary_dilation(m, iterations=3); h = ys.max() - ys.min(); t = (yy - ys.min()) / h
        rgb = np.array(col[0]) * (1 - t.clip(0, 1))[..., None] + np.array(col[1]) * t.clip(0, 1)[..., None]
        d = (xx - xs.min()) + (yy - ys.min()) * .75; w = xs.max() - xs.min()
        s = np.clip(np.minimum(d - w * .28, w * .40 - d) / 3, 0, 1) + np.clip(np.minimum(d - w * .45, w * .49 - d) / 3, 0, 1)
        al = a + s * (.34 - a * .2); rgb = rgb * (1 - s[..., None] * .85) + 255 * s[..., None] * .85
        L[m] = np.dstack([rgb, al * 255])[m]
    g = Image.fromarray(L.clip(0, 255).astype(np.uint8), 'RGBA'); g.alpha_composite(c); return g
def snorkel(c):
    """대롱을 아래로 짧게 이어 뺨 옆에서 고리처럼 휘고, 끝에 무는 고무를 달아요(입에는 물지 않아요)"""
    Z = 2; a = np.asarray(c.convert('RGB')).astype(float); tex = a[110:276, 451:496]  # 곧은 대롱 부분
    P = np.array([(473, 335), (474, 385), (471, 424), (448, 447), (420, 436), (408, 412)], float)
    # 부드러운 곡선(캣멀롬)
    q = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]]); pts = []
    for i in range(1, len(q) - 2):
        for t in np.linspace(0, 1, 60, endpoint=False):
            pts.append(.5 * ((2 * q[i]) + (q[i + 1] - q[i - 1]) * t + (2 * q[i - 1] - 5 * q[i] + 4 * q[i + 1] - q[i + 2]) * t ** 2 + (3 * q[i] - q[i - 1] - 3 * q[i + 1] + q[i + 2]) * t ** 3))
    pts = np.array(pts); s = np.r_[0, np.cumsum(np.hypot(*np.diff(pts, axis=0).T))]; tan = np.gradient(pts, axis=0); tan /= np.hypot(*tan.T)[:, None]
    from scipy.spatial import cKDTree
    yy, xx = np.mgrid[0:512 * Z, 0:512 * Z] / Z; d, k = cKDTree(pts).query(np.stack([xx, yy], -1).reshape(-1, 2)); k = k.reshape(xx.shape)
    v = np.stack([xx, yy], -1) - pts[k]; u = v[..., 0] * -tan[k][..., 1] + v[..., 1] * tan[k][..., 0]; along = s[k] + (v * tan[k]).sum(-1)
    w = 20 - 5 * np.clip((s[k] - 60) / 60, 0, 1)  # 입 쪽으로 조금 가늘게
    # 휘는 곳은 주름 대롱
    rib = np.clip((s[k] - 58) / 8, 0, 1) * np.clip((s[-1] - 18 - s[k]) / 8, 0, 1); ph = np.cos(along * 2 * np.pi / 12); w = w + rib * ph * 1.6
    U = (-u / w * .5 + .5) * 44; V = np.abs((along % 320) - 160)  # 질감을 접어서 되풀이
    col = np.stack([nd.map_coordinates(tex[..., i], [V.clip(0, 165), U.clip(0, 44)], order=1) for i in range(3)], -1)
    col *= (1 + rib * ph * .11)[..., None]; e = np.clip((np.abs(u) - w + 3.2) / 1.6, 0, 1)[..., None]; col = col * (1 - e) + BROWN * e
    al = np.clip((w - np.abs(u)) * Z + .5, 0, 1) * ((along >= 0) & (along <= s[-1]))
    tube = Image.fromarray(np.dstack([col, al * 255]).clip(0, 255).astype(np.uint8), 'RGBA')
    # 무는 고무(옆모습): 대롱 끝의 둥근 받침 + 이로 무는 작은 혀. 오리발 발주머니의 남색 고무 질감이에요
    rub = np.asarray(SH).astype(float)[722:786, 652:732]
    base = np.stack([nd.map_coordinates(rub[..., i], [np.abs(yy % 126 - 63), np.abs(xx % 156 - 78)], order=1) for i in range(3)], -1)
    t = tan[-1]; X = (xx - pts[-1][0]) * t[0] + (yy - pts[-1][1]) * t[1]; Y = -(xx - pts[-1][0]) * t[1] + (yy - pts[-1][1]) * t[0]
    def part(cx, rx, ry, p):
        x, y = X - cx, Y; f = ((np.abs(x) / rx) ** p + (np.abs(y) / ry) ** p) ** (1 / p); dd = (1 - f) * min(rx, ry)
        n = -(xx - xx.mean()) * 0 + (-y / ry) * .5 + (x / rx) * .3; c2 = base * (1.12 + .32 * n)[..., None] + 30 * np.clip(n, 0, 1)[..., None]
        e = np.clip((2.8 - dd) / 1.4, 0, 1)[..., None]; c2 = c2 * (1 - e) + np.array([40, 32, 52]) * e
        return Image.fromarray(np.dstack([c2, np.clip(dd * Z + .5, 0, 1) * 255]).clip(0, 255).astype(np.uint8), 'RGBA')
    mp = part(17, 11, 11, 3); mp.alpha_composite(part(4, 8.5, 25, 2.6))
    r = Image.new('RGBA', (512 * Z, 512 * Z)); r.alpha_composite(tube); r.alpha_composite(mp); r = r.resize((512, 512), Image.LANCZOS); return r
def shop(im, n):
    im = im.crop(im.getchannel('A').point(lambda v: 255 if v > 25 else 0).getbbox()); s = 344 / max(im.size); t = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    c = Image.new('RGBA', (384, 384)); c.paste(t, ((384 - t.width) // 2, (384 - t.height) // 2)); c.save(f'public/art/items/it-shop-{n}.webp', 'WEBP', quality=90, method=6)
def wear(im, n):
    x0, y0, x1, y1 = im.getchannel('A').point(lambda v: 255 if v > 25 else 0).getbbox(); im.crop((x0, y0, x1, y1)).save(f'public/art/wear/{n}.webp', 'WEBP', quality=90, method=6); u = 8.57
    print(f'  {n}: [{50 + (x0 - 256) / u:.2f}, {46 + (y0 - 331) / u:.2f}, {(x1 - x0) / u:.2f}, {(y1 - y0) / u:.2f}],')
for n, x, y, col in [('a_ski', 0, 0, ((255, 170, 90), (250, 120, 170))), ('a_swim', 512, 0, ((120, 200, 255), (90, 160, 245))), ('a_scuba', 0, 512, ((150, 225, 255), (110, 195, 235)))]:
    c = cell(x, y); W = lens(c, col, .26); G = lens(c, col, .62)
    if n == 'a_scuba':
        e = np.asarray(W).copy(); e[:, 440:, 3] = 0; e[:, :62, 3] = 0; wear(Image.fromarray(e), 'a_scubain')  # 헬멧 속: 마스크만
        r = snorkel(c); o = []
        for g in (W, G): b = r.copy(); front = np.asarray(b).copy(); base = Image.new('RGBA', (512, 512)); base.alpha_composite(b); base.alpha_composite(g); o.append(base)
        W, G = o
    e = np.asarray(W).copy(); e[:, :23, 3] = 0; e[:, (498 if n == 'a_scuba' else 489):, 3] = 0; W = Image.fromarray(e)  # 끈은 머리 옆선까지만
    wear(W, n); shop(G, n)
f = cell(512, 512); shop(f, 's_fins'); b = f.crop(f.getchannel('A').point(lambda v: 255 if v > 25 else 0).getbbox()); b.resize((384, round(384 * b.height / b.width)), Image.LANCZOS).save('public/art/wear/s_fins.webp', 'WEBP', quality=90, method=6); print(f'  "s_fins": {b.width / b.height:.3f}')
# 잠수복: 입은 그림 + 손만 지운 상점 그림
im, (x0, y0, x1, y1) = cut(D + '/wr-o_scuba.png'); s = 520 / max(im.size)
im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS).save('public/art/wear/wr-o_scuba.webp', 'WEBP', quality=88, method=6)
print('  "o_scuba":', [round(v, 2) for v in ((x0 - 512) / K + 50, (y0 - 730) / K + 99.2, (x1 - x0) / K, (y1 - y0) / K)])
a = np.asarray(im).copy(); yy, xx = np.mgrid[0:a.shape[0], 0:a.shape[1]]; X = xx + x0; Y = yy + y0
for l, r, p, q in [(236, 345, (270, 684), (333, 703)), (683, 792, (692, 703), (756, 684))]:  # 소매 끝 선 아래의 손
    ln = p[1] + (X - p[0]) * (q[1] - p[1]) / (q[0] - p[0]); a[(X > l) & (X < r) & (Y > ln), 3] = 0
shop(Image.fromarray(a), 'o_scuba'); os.remove(T)
import process; process.write_list()
