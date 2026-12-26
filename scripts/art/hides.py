"""숨은 그림 찾기 자리(src/data/hides.ts)를 눈으로 확인: 자리마다 오려 낸 그림을 한 장으로 모아요.
  python3 scripts/art/hides.py 저장할이름.png"""
import re, sys, os, json
from PIL import Image, ImageDraw, ImageFont
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
rows = re.findall(r"^  (\w+): (\[\[.*\]\])", open(R + "/src/data/hides.ts").read(), re.M); c = 110
im = Image.new("RGB", (16*c+70, len(rows)*(c+2)), "white"); d = ImageDraw.Draw(im)
for r, (k, v) in enumerate(rows):
    a = Image.open(f"{R}/public/art/scenes/sc-hb-{k}.webp").convert("RGB"); w = a.width/100; d.text((2, r*(c+2)+50), k, fill="black")
    for i, (nm, x, y, q, *_) in enumerate(json.loads(v)):
        im.paste(a.crop(tuple(int(t*w) for t in (x-q, y-q, x+q, y+q))).resize((c-3, c-3)), (70+i*c, r*(c+2)))
im.save(sys.argv[1])
