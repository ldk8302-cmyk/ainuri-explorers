"""👟👜 새 신발 · 가방 넣기(shoes-bags.md 로 만든 초록 배경 그림)
python3 scripts/art/shoebag_add.py art-src/items → public/art/items/it-shop-*.webp · 신발은 public/art/wear/s_*.webp 도 · WEAR_ASP 값 출력"""
import glob, os, sys
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from outfit_add import cut
for f in sorted(glob.glob(sys.argv[1] + '/[sb]_*.png')):
    n = os.path.basename(f)[:-4]; im, _ = cut(f)
    if n[0] == 's':
        print(f'"{n}": {im.width / im.height:.3f},', end=' ')
        im.resize((384, round(384 * im.height / im.width)), Image.LANCZOS).save(f'public/art/wear/{n}.webp', 'WEBP', quality=90, method=6)
    s = 344 / max(im.size); t = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    c = Image.new('RGBA', (384, 384)); c.paste(t, ((384 - t.width) // 2, (384 - t.height) // 2)); c.save(f'public/art/items/it-shop-{n}.webp', 'WEBP', quality=90, method=6)
import process; process.write_list()
