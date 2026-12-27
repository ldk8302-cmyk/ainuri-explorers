# 🎬 푸언니 1편 애니메이션 — 책 그림에서 캐릭터를 오려 기준판 6장을 만들어요(캐릭터 시트를 부탁할 때 함께 올려요)
#   python3 scripts/story/pu_film_refs.py <폴더>
import os, sys
from PIL import Image
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "public", "art")
P = lambda n, *box: ("tales/pu/pu-p" + n, box); C = lambda n: ("chars/ch-" + n, ())
BOARDS = {  # 이름: 그림 조각들(책 쪽, 왼쪽 · 위 · 오른쪽 · 아래)
 "C1_언니": [P("19c", 285, 200, 560, 870), P("01b", 140, 50, 735, 640), P("18b", 225, 215, 580, 880), P("11c", 110, 50, 640, 560)],
 "C2_동생": [P("19c", 715, 385, 985, 860), P("08c", 390, 10, 920, 570), P("05b", 660, 490, 960, 850), P("16b", 300, 60, 900, 600)],
 "C3_푸언니": [C("pu-basic"), P("18b", 650, 480, 890, 880), P("18", 660, 430, 930, 870), P("07b", 720, 480, 850, 740)],
 "C4_엄마아빠": [P("05c", 1040, 380, 1230, 850), P("19", 220, 250, 720, 880), P("09", 800, 40, 1130, 560), P("07", 640, 230, 960, 880)],
 "C5_친구들": [C("p-kongi"), C("p-mongi"), C("p-apple")],
 "C6_마을곰": [P("06", 330, 240, 760, 900), P("06", 830, 200, 1090, 860), P("06", 940, 600, 1100, 880), P("17b", 180, 340, 600, 880)],
}
def main(out):
    os.makedirs(out, exist_ok=True); H, G = 900, 40
    for name, xs in BOARDS.items():
        ims = []
        for f, box in xs:
            im = Image.open(os.path.join(ROOT, f + ".webp")).convert("RGBA")
            im = im.crop(box or im.getchannel("A").getbbox()); ims.append(im.resize((round(im.width * H / im.height), H), Image.LANCZOS))
        b = Image.new("RGB", (sum(i.width for i in ims) + G * (len(ims) + 1), H + 2 * G), "white"); x = G
        for i in ims: b.paste(i, (x, G), i); x += i.width + G
        b.save(os.path.join(out, name + ".jpg"), quality=92)
if __name__ == "__main__": main(sys.argv[1])
