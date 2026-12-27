"""👟👜 새 신발 7 · 가방 7 프롬프트: python3 scripts/art/shoebag_prompts.py → docs/art/prompts/shoes-bags.md + docs/art/ref/shoes-bags/*.png
신발은 정면 한 켤레 그림 한 장을 상점과 입은 모습에 같이 써요. 가방은 손에 드는 모양(손잡이가 맨 위 가운데)."""
import os
from PIL import Image
R = 'docs/art/ref/shoes-bags/'
REF = {'shoe': ('ref-shoes', 'public/art/wear/s_white.webp'), 'pump': ('ref-pumps', 'public/art/wear/s_pink.webp'), 'boot': ('ref-boots', 'public/art/wear/s_boot.webp'), 'bag': ('ref-bag', 'public/art/items/it-shop-b_bag.webp')}
# (파일, 이름, 참고 그림, 한국어 요약, 영어, 등급)
SH = [
 ('s_dino', '공룡 운동화', 'shoe', '초록 말고 청록색 운동화, 발끝에 공룡 얼굴, 등에 주황 뿔', 'Chunky toddler sneakers in deep teal. Each toe cap is a friendly smiling dinosaur face with two round eyes and two tiny white teeth. A row of three small rounded orange spikes runs up the middle where the laces would be. Cream rubber sole.', '기본 100P'),
 ('s_light', '번쩍번쩍 운동화', 'shoe', '파랑 운동화, 노란 번개, 밑창에서 노란빛', 'Sporty royal blue sneakers with two wide white hook-and-loop straps, one yellow lightning bolt on the outer side of each shoe, and a thick translucent sole softly glowing warm yellow.', '특별 150P'),
 ('s_soccer', '축구화', 'shoe', '빨강 · 하양 축구화, 하얀 끈', 'Junior football boots in bright red with two clean white side stripes that curve (not three parallel stripes), white laces tied in a small neat bow, and short rounded white studs just visible under the sole.', '기본 90P'),
 ('s_ballet', '발레 슈즈', 'pump', '연분홍 새틴, 발등에서 엇갈린 리본', 'Soft pale pink satin ballet slippers with round toes. Two satin ribbons cross once over the instep and finish in a small flat bow at the top of each shoe. Thin beige sole.', '기본 100P'),
 ('s_glass', '반짝 유리 구두', 'pump', '투명한 하늘빛 유리 구두, 앞코에 작은 별', 'Low-heeled rounded glass shoes in clear icy sky blue, OPAQUE enough to cut out cleanly, with soft white highlights and one tiny golden star on each toe. An original design, not from any film.', '전설 240P'),
 ('s_fur', '포근 털부츠', 'boot', '갈색 스웨이드 + 크림색 털, 방울 끈', 'Short warm-brown suede winter boots with a thick fluffy cream fur cuff at the top and two small cream pom-poms on a cord at the front of each boot. Flat rounded toe.', '기본 110P'),
 ('s_rocket', '로켓 부츠', 'boot', '은빛 · 남보라 부츠, 별 단추, 옆에 작은 날개', 'Heroic silver-white boots with midnight-indigo toe caps, one round golden star button at the front, a turquoise stripe around the top, and a small rounded silver fin on the outer side of each boot. Original design, no logos.', '전설 260P'),
]
BG = [
 ('b_star', '별 토트백', 'bag', '하늘색 천 가방, 큰 노란 별', 'A soft sky-blue canvas tote bag with two short cream handles joined together at the top centre, one big smiling yellow star sewn on the front and cream stitching.', '기본 80P'),
 ('b_lunch', '소풍 바구니', 'bag', '갈색 등나무 바구니, 빨강 체크 천', 'A small honey-brown wicker picnic basket with one arched handle at the top centre. A red-and-white checked cloth peeks out, with one red apple and one sandwich just visible.', '기본 100P'),
 ('b_berry', '딸기 가방', 'bag', '빨간 딸기 모양 가방', 'A plump strawberry-shaped handbag in soft red with cream seed stitches, a deep olive leaf-shaped flap, one round golden button and a short arched olive handle at the top centre.', '기본 100P'),
 ('b_bear', '곰돌이 가방', 'bag', '크림색 복슬 곰 얼굴 가방(기존 캐릭터 아님)', 'A fluffy cream teddy-bear-head handbag with two small round ears, simple dark-brown eyes, a tiny brown nose and rosy cheeks, and a short caramel handle at the top centre. An original bear, not any existing character.', '특별 130P'),
 ('b_doctor', '의사 선생님 가방', 'bag', '하얀 왕진 가방, 빨간 하트', 'A rounded white doctor bag with sky-blue trim, one red HEART (no cross symbol) on the front, two small silver clasps and one short sky-blue handle at the top centre.', '기본 100P'),
 ('b_explorer', '탐험가 가방', 'bag', '갈색 가죽 가방, 나침반, 말아 둔 지도', 'A sturdy brown leather explorer satchel carried by one short top handle, with two buckled straps, a small brass compass hanging on one side and one rolled cream map sticking out of the top. The compass has no letters or numbers.', '특별 150P'),
 ('b_moon', '달빛 보석 가방', 'bag', '남보라 초승달 가방, 금빛 테두리와 보석', 'An elegant midnight-violet handbag shaped like a plump crescent moon, with a thin gold edge, five small twinkling gems, one golden star clasp and a short gold chain handle that forms a clear arch at the top centre.', '전설 240P'),
]
COM = """Use the attached picture ONLY as the reference for drawing style, viewing angle, outline and size. Draw a NEW item, do not copy its design.
STYLE: hand-painted children's picture-book art, gouache with coloured-pencil texture, warm brown outline, soft light from the upper left."""
END = """BACKGROUND: one flat, pure green (#00FF00) everywhere, including inside every opening and under the handle. No shadow on the ground, no glow on the background, no gradient. The item itself contains no bright green.
IMAGE: square 1:1, 1024x1024. The whole item is visible with a clear margin on all four sides. No person, no hands, no feet, no text, no letters, no numbers, no brand logo, no watermark."""
SHOE = """VIEW: one pair of shoes, seen straight from the FRONT at eye level, toes pointing at the viewer, exactly like the attached picture. The two shoes stand side by side and upright, same size, mirror images of each other, with a small green gap between them. The pair fills about 85% of the width. The shoes are empty (no legs, no socks)."""
BAG = """VIEW: exactly one bag, seen from the front and very slightly from the side, like the attached picture. It is a hand-held bag: the handle is at the very top centre with a clear opening under it, because the game places the child's hand there. The bag fills about 80% of the image."""
def run():
    os.makedirs(R, exist_ok=True)
    for n, f in REF.values():
        im = Image.open(f).convert('RGBA'); s = 860 / max(im.size); im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
        c = Image.new('RGB', (1024, 1024), (0, 255, 0)); c.paste(im, ((1024 - im.width) // 2, (1024 - im.height) // 2), im); c.save(R + n + '.png', optimize=True)
    o = ['# 👟👜 새 신발 7 · 가방 7', '', '- 한 장에 하나씩, **정사각형 1:1**, 초록 배경으로 만들어요. 신발은 이 한 장을 상점과 신은 모습에 같이 써요.', '- 함께 올릴 그림은 `docs/art/ref/shoes-bags/` 에 있어요.', '- 다 되면 저장소 `art-src/items/` 에 **적힌 파일 이름 그대로** 올려 주세요.', '- 받은 그림 확인: 신발은 두 짝이 정면 · 같은 크기인지, 가방은 손잡이가 맨 위 가운데인지, 글자 · 로고 · 바닥 그림자가 없는지.', '']
    for t, L, V in (('👟 신발', SH, SHOE), ('👜 가방', BG, BAG)):
        o += [f'# {t}', '']
        for f, n, r, ko, en, gr in L:
            o += [f'## {n} — `{f}.png`', '', f'- 요약: {ko} · {gr}', f'- 함께 올릴 그림: `{REF[r][0]}.png`', '', '```text', COM, V, 'ITEM: ' + en, END, '```', '']
    open('docs/art/prompts/shoes-bags.md', 'w').write('\n'.join(o))
if __name__ == '__main__': run()
