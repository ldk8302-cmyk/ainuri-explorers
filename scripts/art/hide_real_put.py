"""받은 진짜 숨은그림(art-src/hide/hide-NN.png) → public/art/hide/real-NN.webp.  python3 scripts/art/hide_real_put.py 01 [02 …]
물건 자리는 그림을 크게 보고 하나씩 찾아 src/data/hideReal.ts 에 적어요(잘 안 보이거나 모양이 틀린 물건은 적지 않아요)."""
import os, sys
from PIL import Image
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
for n in sys.argv[1:]:
    im = Image.open(f"{R}/art-src/hide/hide-{n}.png").convert("RGB"); assert im.width == im.height, f"{n}: 정사각형이 아니에요 {im.size}"
    o = f"{R}/public/art/hide/real-{n}.webp"; im.resize((1280, 1280), Image.LANCZOS).save(o, quality=80, method=6); print(n, im.size, os.path.getsize(o)//1024, "KB")
