# 입은 옷 그림(wr-o_*.png, 초록 배경) → public/art/wear/wr-o_*.webp + WORN_FIT 값
# 사용: python3 scripts/art/worn.py <png 폴더> public/art/wear <확인용 폴더>  (손 위치로 자동 맞춤, MAN 은 눈으로 잡은 손 자리)
import sys, glob, os, json
import numpy as np
from PIL import Image, ImageDraw
SRC, OUT, DBG = sys.argv[1], sys.argv[2], sys.argv[3]
HL, HR, HY = 28.4, 71.6, 99.2   # 캐릭터 손 자리
fits = {}
# 눈으로 확인한 손 가운데(1024px 기준) — 치마·우주복 색이 살색과 비슷해 자동으로 못 찾는 옷
MAN = {'astro': [(300,740),(730,740)], 'dress': [(232,660),(792,660)], 'fairy': [(290,746),(740,746)], 'gown': [(286,476),(736,476)], 'hanbok': [(290,730),(730,730)], 'heart': [(286,730),(736,730)], 'ice': [(270,496),(750,496)], 'star': [(276,526),(746,526)], 'flower': [(190,620),(836,620)], 'rain': [(156,880),(872,880)]}
os.makedirs(OUT, exist_ok=True); os.makedirs(DBG, exist_ok=True)
for f in sorted(glob.glob(SRC + '/wr-o_*.png')):
    oid = os.path.basename(f)[3:-4]
    a = np.asarray(Image.open(f).convert('RGB')).astype(float)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    gx = g - np.maximum(r, b)
    al = np.clip(1 - (gx - 110) / 90, 0, 1)
    # 가장자리 초록 번짐만 줄여요(옷의 짙은 초록은 그대로)
    edge = al < 0.98
    g2 = np.where(edge, np.minimum(g, np.maximum(r, b) + 10), g)
    rgba = np.dstack([r, g2, b, al * 255]).clip(0, 255).astype(np.uint8)
    # 살구색 손 찾기
    from scipy import ndimage
    sk = (np.abs(r - 254) < 12) & (np.abs(g - 208) < 18) & (np.abs(b - 172) < 18) & (al > 0.95)
    sk = ndimage.binary_opening(sk, iterations=1)
    lab, n = ndimage.label(sk)
    H, W = sk.shape
    hands = []
    for side in (0, 1):
        best = None
        for i in range(1, n + 1):
            yy, xx = np.nonzero(lab == i)
            if len(yy) < 150: continue
            cx = xx.mean()
            if (cx < W / 2) != (side == 0): continue
            if abs(cx - W / 2) < W * 0.06: continue   # 가운데(목) 제외
            if best is None or yy.max() > best[0]: best = (yy.max(), i)
        if best is None: print(oid, "NO HAND", side); best = (0, 0)
        m = lab == best[1]; yb = best[0]
        rows = m[max(0, yb - 45): yb + 1]
        hw = max((np.ptp(np.where(rw)[0]) + 1) if rw.any() else 0 for rw in rows)
        top = int(yb - 1.15 * hw)
        yy, xx = np.nonzero(m[top: yb + 1])
        hands.append((xx.mean(), yy.mean() + top, hw))
    if oid[2:] in MAN: hands = [(x, y, 0) for x, y in MAN[oid[2:]]]
    (xl, yl, wl), (xr, yr, wr) = hands
    k = (HR - HL) / (xr - xl)                  # 단위/px
    hy = (yl + yr) / 2
    x0 = 50 - ((xl + xr) / 2) * k; y0 = HY - hy * k
    img = Image.fromarray(rgba, 'RGBA')
    bb = img.getchannel('A').point(lambda v: 255 if v > 20 else 0).getbbox()
    crop = img.crop(bb)
    fx, fy, fw, fh = x0 + bb[0] * k, y0 + bb[1] * k, (bb[2] - bb[0]) * k, (bb[3] - bb[1]) * k
    s = 520 / max(crop.size)
    crop.resize((round(crop.width * s), round(crop.height * s)), Image.LANCZOS).save(f'{OUT}/wr-{oid}.webp', 'WEBP', quality=86, method=6)
    fits[oid] = [round(fx, 2), round(fy, 2), round(fw, 2), round(fh, 2)]
    # 확인용
    dbg = Image.new('RGB', (W, H), (255, 255, 255)); dbg.paste(img, (0, 0), img); d = ImageDraw.Draw(dbg)
    for x, y, w in hands: d.ellipse([x - 8, y - 8, x + 8, y + 8], outline=(255, 0, 0), width=4)
    dbg.resize((256, 256)).save(f'{DBG}/{oid}.png')
    print(oid, 'hands', [(round(x), round(y), w) for x, y, w in hands], 'asym', round(abs(yl - yr)), 'fit', fits[oid], 'top', round(fy, 1), 'bottom', round(fy + fh, 1))
json.dump(fits, open(DBG + '/fits.json', 'w'))
