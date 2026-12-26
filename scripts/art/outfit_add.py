"""👕 받은 새 모양 옷(outfits-new.md 로 만든 wr-o_*.png · it-shop-o_*.png, 초록 배경) 넣기
python3 scripts/art/outfit_add.py <png 폴더> → public/art/wear · public/art/items · 자리 값(WORN_FIT) 출력
바탕 그림과 같은 자리에 그려져 있어서(1단위 = 10.25px) 손을 찾지 않고 그대로 옮겨요."""
import glob, os, sys
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
K = 10.25
def cut(f):
    a = np.asarray(Image.open(f).convert('RGB')).astype(float); r, g, b = a[..., 0], a[..., 1], a[..., 2]; m = np.maximum(r, b)
    al = np.clip(1 - (g - m - 60) / 150, 0, 1)
    # 비치는 천 · 가장자리: 섞인 초록을 빼서 원래 색으로 되돌려요(옷 안쪽의 초록 잎은 그대로)
    q = np.maximum(al, .05)[..., None]; c = np.where((al < 1)[..., None], (a - (1 - q) * np.array([0, 255, 0])) / q, a); lim = np.maximum(c[..., 0], c[..., 2]); near = al < 1
    for _ in range(4): p = np.pad(near, 1); near = p[1:-1, 1:-1] | p[:-2, 1:-1] | p[2:, 1:-1] | p[1:-1, :-2] | p[1:-1, 2:]
    c[..., 1] = np.where((al < 1) | (near & (g > m + 12)), np.minimum(c[..., 1], lim * .86), c[..., 1])
    im = Image.fromarray(np.dstack([c, al * 255]).clip(0, 255).astype(np.uint8), 'RGBA'); bb = im.getchannel('A').point(lambda v: 255 if v > 25 else 0).getbbox(); return im.crop(bb), bb
if __name__ == '__main__':
    for f in sorted(glob.glob(sys.argv[1] + '/*.png')):
        n = os.path.basename(f)[:-4]; im, (x0, y0, x1, y1) = cut(f)
        if n.startswith('wr-'):
            print(f'"{n[3:]}": {[round(v, 2) for v in ((x0 - 512) / K + 50, (y0 - 730) / K + 99.2, (x1 - x0) / K, (y1 - y0) / K)]},')
            s = 520 / max(im.size); im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS).save(f'public/art/wear/{n}.webp', 'WEBP', quality=88, method=6)
        else:
            s = 344 / max(im.size); im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS); c = Image.new('RGBA', (384, 384)); c.paste(im, ((384 - im.width) // 2, (384 - im.height) // 2)); c.save(f'public/art/items/{n}.webp', 'WEBP', quality=88, method=6)
    import process; process.write_list()
