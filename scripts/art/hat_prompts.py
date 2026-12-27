"""🎩 모자 쓴 모습 다시 9 + 새 모자 8 프롬프트 → docs/art/prompts/hats-worn.md
앞은 높고 옆 · 뒤는 낮은 아치 모양이라 머리 뒤까지 푹 쓴 느낌이 나요. python3 scripts/art/hat_prompts.py"""
A = '''Draw ONE hat as it looks while it is being WORN by the child in the attached guide "fit-guide.png", but draw ONLY the hat. The head, face and hair are NOT drawn.
STYLE: hand-painted children's picture-book art, gouache with coloured-pencil texture, warm brown outline, soft light from the upper left.
VIEW: straight from the FRONT at eye level, camera level with the eyes, upright and centred, not tilted and not turned.
FIT (most important): follow the BLUE shape in the guide, never the red crossed-out one. The hat is pulled down deeply over a big round head. The crown is tall, round and roomy, clearly wider than the head. The lower edge is NOT a straight horizontal line: it is a smooth upside-down U arch. It is HIGHEST at the middle of the forehead, just above the eyebrows, and curves DOWN on both sides until it reaches the tops of the ears. The left and right lower ends are the lowest points of the hat, and they wrap around towards the back of the head.
OPENING: the space under the arch, where the forehead and face will be, is empty and filled with plain background green. Do not draw the inside lining or the back rim across this space.
'''
Z = '''BACKGROUND: one flat, pure green (#00FF00) everywhere, including under the arch and inside every gap. No shadow, no glow, no gradient. The hat itself contains no bright green.
IMAGE: square 1:1, 1024x1024. The hat fills about 80% of the width, the whole hat is visible with a clear margin on all four sides. No person, no head, no face, no hair, no mannequin, no text, no letters, no numbers, no logo, no watermark.'''
BRIM = "The front of the brim rises over the forehead, and the brim dips lower at both sides beside the ears, so it wraps around the head like a real worn hat."
OLD = [
 ("t_cap", "야구모자", "파란 모자 · 노란 별", "The sky-blue baseball cap with the cream-yellow star. The rounded crown is deep and full. The short curved visor sits at the front of the forehead and bends downwards at its two sides, foreshortened because it points at the viewer. Beside the visor, the blue cap fabric continues down to the tops of the ears."),
 ("t_magic", "마술 모자", "검은 높은 모자 · 빨간 리본", "The black top hat with the red satin ribbon and bow. The tall crown is as wide as the head at its base. " + BRIM),
 ("t_straw", "밀짚모자", "챙 넓은 밀짚모자 · 빨간 리본", "The woven straw sun hat with the red ribbon and bow. Deep round crown, wide soft wavy brim. " + BRIM + " The front brim is lifted, so it does not cover the eyebrows."),
 ("t_grad", "졸업 모자", "검은 사각모 · 금색 술", "The black graduation cap with the golden tassel. A deep black skull-cap part hugs the whole top of the head and reaches down to the tops of the ears with the arched lower edge. The flat square board lies on top, seen slightly from below as a wide, thin diamond. The golden tassel hangs at the RIGHT side of the picture, outside the face area."),
 ("t_beanie", "털모자", "빨간 털모자 · 하얀 방울", "The red knitted winter hat with the big cream pom-pom. Thick folded ribbed cuff that follows the arch and covers the tops of the ears at both sides. Plump, soft crown."),
 ("t_fire", "소방관 헬멧", "빨간 헬멧 · 불꽃 방패", "The red firefighter helmet with the golden flame shield on the front. Deep rounded shell with a raised ridge in the middle. " + BRIM + " No chin strap."),
 ("t_santa", "산타 모자", "빨간 모자 · 하얀 털", "The red Santa hat with the thick fluffy white fur band. The fur band follows the arch and covers the tops of the ears at both sides. The full red cone rises, then flops over to the RIGHT side of the picture, and its white pom-pom hangs outside the head beside the right ear, never in front of the face."),
 ("t_party", "고깔모자", "줄무늬 고깔 · 노란 술", "The pastel striped party cone hat with small stars, hearts and the yellow tassel on top. It is a LARGE cone, its base about three quarters as wide as the head, with a curved lower edge that wraps around the round top of the head: higher in the middle and lower at both sides. A pink scalloped trim runs along the edge. No strings."),
]
NEW = [
 ("t_gray", "포근 비니", "기본 90P", "회색 골지 비니, 단정한 기본 모양", "A simple cosy ribbed beanie in warm light grey, no pom-pom, with a wide folded cuff and one tiny plain mustard-yellow fabric tab on the cuff. The crown is slightly slouchy and round."),
 ("t_bearb", "곰돌이 비니", "기본 110P", "연갈색 비니, 동그란 곰 귀 둘", "A fluffy light-brown knitted beanie with two round teddy-bear ears on top, cream inside the ears, and a thick folded cuff. No face on the hat."),
 ("t_bucket", "벙거지 모자", "기본 100P", "데님 벙거지, 하얀 꽃 하나", "A soft denim-blue bucket hat with visible stitching and one small white daisy patch at the front. Deep crown, short soft brim that slopes down. " + BRIM),
 ("t_beret", "화가 베레모", "기본 110P", "빨강 베레모, 옆으로 볼록", "A burgundy-red wool beret, very round and puffy, wider than the head, the soft top leaning to the RIGHT side of the picture, with a tiny stem on top and a narrow band that follows the arch and hugs the head."),
 ("t_rainb", "무지개 비니", "특별 130P", "무지개 줄무늬, 큰 하얀 방울", "A chunky knitted beanie with soft pastel stripes in coral, orange, yellow, sky blue and lilac (no green stripe), a cream folded cuff and one very big fluffy white pom-pom."),
 ("t_flap", "귀달이 털모자", "특별 150P", "갈색 모자, 하얀 털 귀덮개", "A warm winter trapper hat in chestnut brown with thick cream fur. A fur panel stands up at the front of the forehead. Two long furry ear flaps hang down at both sides and cover the ears completely, ending at cheek height, outside the face."),
 ("t_pilot", "비행사 모자", "전설 230P", "갈색 가죽 모자, 금색 고글", "A brown leather aviator cap with cream fleece edges. Large round brass goggles with sky-blue shiny lenses rest on the crown, well above the forehead. Rounded leather ear flaps cover the ears at both sides, outside the face. No strap under the chin."),
 ("t_wizard", "별빛 마법사 모자", "전설 260P", "남색 뾰족모자, 금색 별과 달", "A tall deep-navy wizard hat with a soft crooked point bending to the RIGHT, scattered golden stars and one golden crescent moon, a purple ribbon with a star-shaped golden buckle, and a wide soft brim. " + BRIM + " An original design, not from any film or book."),
]
DINO = '''Draw ONE plush dinosaur hood-helmet as it looks while it is being WORN by the child in the attached guide "hood-guide.png", but draw ONLY the hood. The child's head, face, hair and body are NOT drawn.
STYLE: hand-painted children's picture-book art, gouache with coloured-pencil texture, warm brown outline, soft light from the upper left.
VIEW: straight from the FRONT at eye level, upright, centred and symmetrical, not tilted and not turned.
FIT (most important): like the BLUE shape on the left of the guide and like the space helmet on the right of the guide. The hood covers the WHOLE head: the top, both sides, the ears, the back and under the chin. It is one big round puffy shape, only a little wider than the head on each side, ending in a soft rolled collar below the chin.
OPENING: in the middle there is one large round face hole, a little wider than tall, about 55% of the hood's width. The whole face from above the eyebrows to the chin will show through it. The hole is completely empty and filled with plain background green: no lining, no glass, no child's face. A thick soft cream rim runs all the way around the hole.
DESIGN: use the dinosaur hat in the attached sheet "now-shop.png" only for the colours and character. Plush dark OLIVE green (not bright green).
HOOD: the face hole is the dinosaur's wide-open mouth. The dinosaur's own face sits ABOVE the hole, on the forehead part: two big shiny black friendly eyes, two small nostrils on a short rounded snout, pink cheeks. A row of small soft rounded cream teeth hangs from the top edge of the hole, and two or three smaller ones stand on the bottom edge; they are short and stay near the rim. A row of rounded cream-yellow spikes runs along the top of the head. Cute and cuddly, not scary.
'''
o = ["# 🎩 모자: 쓴 모습 다시 9장 + 새 모자 8장", "",
 "- **왜**: 지금 모자는 아랫선이 일자라 머리에 얹힌 것처럼 보여요. 새 그림은 **앞은 높고 양옆(뒤)은 귀까지 내려오는 아치 모양**이라 푹 눌러쓴 느낌이 나요.",
 "- 한 장에 하나씩, **정사각형 1:1**, 초록 배경.",
 "- 함께 올릴 그림(`docs/art/prompts/hat-ref/`): 공룡 모자만 `hood-guide.png`, 나머지는 모두 `fit-guide.png`(파란 모양처럼, 빨간 ✗ 모양은 안 돼요). 다시 그리는 9장은 `now-shop.png`(색 · 무늬 참고)도 함께.",
 "- 다 되면 저장소 `art-src/hats/` 에 **적힌 파일 이름 그대로** 올려 주세요.",
 "- 우주 헬멧 · 토끼 · 고양이 · 루돌프 머리띠는 지금도 잘 맞아서 그대로 둬요. 상점 그림도 그대로예요.", "",
 "**받은 그림 확인**: ① 아랫선이 아치인가요(가운데가 높고 양 끝이 가장 낮게)? ② 아치 아래가 비어서 초록인가요(안감 · 뒤쪽 챙 없음)? ③ 똑바로 정면인가요? ④ 얼굴 · 머리카락 · 글자가 없나요?", "",
 "# 1. 쓴 모습 다시 그리기 9장", ""]
def dino():
    return ["## 공룡 모자 — `t_dino.png` ⭐ 우주 헬멧처럼 머리 전체를 감싸요", "", "- 요약: 올리브색 공룡 인형 헬멧, 공룡이 입을 벌린 자리로 얼굴이 쏙", "- 함께 올릴 그림: `hood-guide.png` · `now-shop.png`(색 참고)", "- 확인: 가운데 얼굴 구멍이 비어서 초록인지, 턱 아래까지 이어져 있는지", "", "```text", DINO + Z.replace("including under the arch and inside every gap", "including inside the face hole"), "```", ""]
for i, n, s, p in OLD:
    if i == "t_fire": o += dino()
    o += [f"## {n} — `{i}.png`", "", f"- 요약: {s}", "- 함께 올릴 그림: `fit-guide.png` · `now-shop.png`", "", "```text", A + 'DESIGN: use the attached sheet "now-shop.png" only for the colours, materials and decorations of this one hat. Its angle and lower edge are wrong, so do not copy them.\nHAT: ' + p, Z, "```", ""]
o += ["# 2. 새 모자 8장", ""]
for i, n, pr, s, p in NEW:
    o += [f"## {n} — `{i}.png`", "", f"- 요약: {s} · {pr}", "- 함께 올릴 그림: `fit-guide.png` · `now-shop.png`(그림체만)", "", "```text", A + 'DESIGN: a NEW hat. Use the attached sheet "now-shop.png" only for the painting style.\nHAT: ' + p, Z, "```", ""]
open("docs/art/prompts/hats-worn.md", "w").write("\n".join(o)); print(len(OLD), len(NEW))
