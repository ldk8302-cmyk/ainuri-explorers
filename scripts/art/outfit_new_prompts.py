"""👕 새 모양 옷 20벌 프롬프트: python3 scripts/art/outfit_new_prompts.py → docs/art/prompts/outfits-new.md + outfit-base/*.png
바탕 그림(지금 앱에서 입고 있는 옷 + 팔 + 손)을 함께 올리고 '옷만' 바꾸게 해요. 바탕은 캐릭터 좌표를 1024px 로 옮긴 것(1단위 = 10.25px)이라, 받은 그림도 같은 자리에 그대로 얹을 수 있어요."""
import json, os, re
from PIL import Image
D = 'docs/art/prompts/'; K = 10.25
FIT = json.loads(re.search(r'WORN_FIT[^=]*= (\{.*?\});', open('src/art/shopPics.ts').read(), re.S)[1])
# 바탕: 이름 → (옷, 한국어 설명, 영어로 소매 · 아랫단)
B = {
  'short': ('o_tee', '반팔 + 반바지', 'bare forearms showing below short sleeves'),
  'long': ('o_sport', '긴팔 + 긴바지(남색 체육복)', 'long sleeves ending at the wrists, only the hands showing'),
  'skirt': ('o_heart', '반팔 원피스', 'bare arms showing below short sleeves, hands resting in front of the skirt sides'),
}
SHORT = 'The shorts end at exactly the same height as in the reference, with two separate leg openings.'
LONG = 'The trousers end at exactly the same height as the trousers in the reference, with two separate legs and a small gap between them.'
# (파일, 한글 이름, 바탕, 한국어 요약, 영어 옷 설명, 아랫단)
N = [
 ('over', '멜빵바지', 'short', '크림색 줄무늬 반팔 티 + 청 멜빵 반바지, 노란 단추', 'Soft blue denim dungaree shorts over a cream T-shirt with thin coral stripes. Two denim straps go over the shoulders and fasten on the bib with two round yellow buttons. One small pocket in the middle of the bib. The striped short sleeves and round neckline of the T-shirt stay visible. ', SHORT),
 ('sailor', '세일러복', 'short', '하얀 반팔 + 남색 세일러 깃 + 빨간 리본, 남색 반바지', 'A white short-sleeved sailor top with a wide navy sailor collar lying flat on the shoulders, two thin white lines along the collar edge, and one small red ribbon bow at the centre of the chest. Navy shorts. ', SHORT),
 ('swim', '물놀이 옷', 'short', '하늘·노랑 래시가드 + 파도 무늬 반바지', 'A smooth, slightly stretchy swim shirt: sky blue body, sunny yellow short sleeves, one small orange starfish on the chest. Turquoise swim shorts with a simple white wave line near the hem. ', SHORT),
 ('denim', '청재킷', 'long', '하늘색 청재킷 + 하얀 티 + 베이지 긴바지', 'A light blue denim jacket worn open over a plain white T-shirt, with a small turned-down collar, two chest pockets with brass buttons and folded cuffs. Beige cotton trousers. ', LONG),
 ('raincoat', '노란 비옷', 'long', '노란 비옷(모자는 등 뒤로), 둥근 단추 셋, 남색 긴바지', 'A bright yellow raincoat with a soft shine, buttoned at the front with three large round buttons and with two flap pockets. Its hem is at the hips. The hood is DOWN, folded softly behind the neck and only peeking out on both sides of the neckline. Navy trousers. ', LONG),
 ('puffer', '포근 패딩', 'long', '하늘색 패딩 + 크림색 털 깃, 회색 긴바지', 'A light, gently padded sky blue winter jacket with four soft horizontal quilted sections, a front zip and a low cream fleece collar. Keep it only slightly puffy, so the shoulders and arms are no wider than in the reference by more than a little. Warm grey trousers. ', LONG),
 ('pajama', '달님 잠옷', 'long', '연보라 잠옷, 노란 달·별 무늬, 하얀 깃', 'Matching lavender pyjamas: a button-front top with a small rounded collar with white piping, one chest pocket, and trousers of the same fabric. A sparse, even pattern of small yellow crescent moons and stars. ', LONG),
 ('knit', '눈꽃 스웨터', 'long', '빨강 니트 + 하얀 눈꽃 띠, 짙은 회색 긴바지', 'A cosy red knitted sweater with a round ribbed neckline, ribbed cuffs and hem, and one white band of simple snowflakes across the chest that continues at the same height on both sleeves. Charcoal trousers. ', LONG),
 ('chef', '요리사 옷', 'long', '하얀 요리사 윗옷(단추 두 줄) + 빨간 목수건 + 체크 바지', 'A white double-breasted chef jacket with two rows of round buttons and a small red neckerchief tied low at the neckline. A short cream apron around the waist. Trousers in a fine grey-and-white check. No hat. ', LONG),
 ('doctor', '의사 가운', 'long', '하얀 가운 + 하늘색 윗옷, 청진기, 하늘색 바지', 'A clean white doctor coat worn open over a light blue V-neck top, with two pockets. The coat hem is just below the hips. A simple grey stethoscope hangs around the collar and lies flat on the chest. Light blue trousers. ', LONG),
 ('police', '경찰관 옷', 'long', '하늘색 셔츠 + 남색 넥타이 + 금빛 별 배지, 남색 바지', 'A friendly, invented police uniform: light blue long-sleeved shirt with a collar, short navy tie, navy shoulder tabs, one plain golden star badge on the chest, navy belt with a simple square buckle. Navy trousers. No real emblem, no weapon, no equipment. ', LONG),
 ('pilot', '비행기 조종사 옷', 'long', '남색 재킷 + 금단추 + 금빛 소매 줄, 하얀 셔츠', 'An airline pilot uniform: navy jacket with four gold buttons, white shirt collar and a short black-brown tie, two gold stripes around each cuff, one small plain golden wing pin on the chest. Navy trousers. ', LONG),
 ('dobok', '태권도복', 'long', '하얀 도복 + 노란 띠', 'A white taekwondo uniform: V-neck jacket with a plain white collar, slightly loose sleeves ending at the wrists, and a yellow belt tied in a neat knot at the centre of the waist with two short ends hanging down. White trousers. Use soft cream-grey shading so the white fabric reads clearly. ', LONG),
 ('knight', '꼬마 기사 옷', 'long', '은빛 갑옷 소매 + 파란 겉옷(금빛 별), 갈색 허리띠', 'A gentle storybook knight costume: soft silver-grey sleeves with rounded shoulder plates, a royal blue sleeveless tunic with one golden star on the chest and gold trim, and a brown belt with a round buckle. Light grey trousers. The bare hands stay fully visible, no gauntlets. No sword, no shield, no helmet. ', LONG),
 ('pirate', '꼬마 해적 옷', 'long', '빨강·하양 줄무늬 셔츠 + 남색 조끼 + 노란 허리천', 'A playful storybook pirate costume: long-sleeved shirt with red and white stripes, open navy waistcoat with gold buttons, mustard yellow sash tied at the waist, brown trousers. No skull, no weapon, no hat. ', LONG),
 ('dinosuit', '공룡 옷', 'long', '청록색 공룡 옷(한 벌) + 크림색 배 + 주황 등뿔은 어깨 뒤로 살짝', 'A soft fleece one-piece dinosaur costume in deep teal with a large cream oval tummy patch with three curved lines. The hood is DOWN behind the neck, with two small rounded orange spikes peeking out above the shoulders. Wrists and ankles have ribbed cuffs. The bare hands stay fully visible, no claws. ', LONG),
 ('trench', '꼬마 탐정 코트', 'long', '베이지 트렌치코트 + 허리띠, 갈색 바지', 'A beige trench coat with a turned-down collar, two rows of brown buttons, a belt tied at the waist and two slanted pockets. The coat hem is mid-thigh. Brown trousers show below it. ', LONG),
 ('hanboy', '도령 한복', 'long', '옥색 저고리 + 남색 배자(조끼) + 회보라 바지', 'A Korean boy hanbok: pale jade-blue jeogori jacket with a white collar strip crossing at the chest, a navy sleeveless vest over it with small gold embroidery along the edges, a short cloth tie at the chest, and loose grey-lavender baji trousers gathered at the ankles with ribbons. Sleeves are gently curved but end at the wrists. Accurate traditional Korean shape, not Chinese or Japanese. ', LONG),
 ('ballet', '발레복', 'skirt', '연분홍 발레 윗옷 + 겹겹이 튤 치마', 'A pale pink ballet dress: smooth bodice with short puffed sleeves of sheer tulle, one small satin bow at the centre of the waist, and a soft knee-length skirt of three layered tulle tiers. ', 'The skirt keeps the same width and ends at exactly the same height as in the reference.'),
 ('school', '체크 교복 원피스', 'skirt', '하얀 반팔 블라우스 + 남색 체크 점퍼스커트 + 빨간 리본', 'A navy-and-burgundy checked pinafore dress over a white blouse with short puffed sleeves and a rounded collar. One small red ribbon bow under the collar, two gold buttons on the bodice, and wide soft pleats in the skirt. ', 'The skirt keeps the same width and ends at exactly the same height as in the reference.'),
]
SK = 'The skirt keeps the same width and ends at exactly the same height as in the reference. Do not keep the hearts, lace trim or waist bow of the reference dress; draw only the details described here.'
# 🎀 치마 옷 7벌(서버 아이템 200칸을 꽉 채워요) → outfits-skirt.md
G = [
 ('strawdress', '딸기 원피스', 'skirt', '빨간 딸기 원피스 + 초록 잎 깃, 크림색 씨앗 무늬', 'A sweet strawberry dress: warm red with small, evenly spaced cream seed shapes, short puffed sleeves, a flat rounded collar made of soft leaf shapes in deep olive green, and a slightly rounded, full skirt with a narrow cream hem. ', SK),
 ('denimskirt', '데이지 멜빵치마', 'skirt', '하얀 퍼프 블라우스 + 하늘색 청 멜빵치마, 데이지 자수', 'A light blue denim pinafore skirt over a white blouse with short puffed sleeves and a small round collar. Two denim straps fasten on the bib with two round yellow buttons. Three small embroidered white daisies on the bib and a few daisies along the hem of the A-line skirt. ', SK),
 ('rainskirt', '무지개 샤랄라 치마', 'skirt', '하얀 반팔 티(노란 별) + 파스텔 무지개 튤 치마', 'A plain white short-sleeved T-shirt with one small yellow star on the chest, tucked into a fluffy tulle skirt. The skirt has five soft horizontal tiers in pastel rainbow order from top to bottom: pink, peach, butter yellow, sky blue, lavender. A simple satin waistband in pink. The tulle is opaque, not see-through. ', SK),
 ('bee', '꿀벌 원피스', 'skirt', '노랑 · 갈색 줄무늬 꿀벌 원피스, 하얀 깃', 'A cute honeybee dress: butter yellow with three wide, soft dark-brown horizontal bands around the bodice and skirt, short puffed yellow sleeves, a small white rounded collar, one tiny embroidered bee on the chest, and a full rounded skirt with a scalloped hem. No wings, no antennae. ', SK),
 ('mermaid', '바다 인어 치마', 'skirt', '크림색 윗옷(진주 · 불가사리) + 파란 물결 비늘 치마', 'An original sea-themed outfit, not from any film: a cream short-sleeved top with a row of tiny pearls along the neckline and one small coral starfish at the waist, and a flared knee-length skirt covered with neat rounded fish-scale shapes that fade from sky blue at the waist to deep blue-violet at the hem, with a soft pearly shine. A normal skirt with an open hem, not a fish tail. ', SK),
 ('coatdress', '겨울 코트 원피스', 'skirtlong', '분홍 긴팔 코트 원피스 + 크림색 털 깃 · 소매 · 밑단', 'A warm dusty-pink winter coat dress with long sleeves, a low fluffy cream collar lying flat on the shoulders, matching fluffy cream trim at the wrists and hem, two rows of three round cream buttons, and a flared skirt part. ', SK),
 ('magician', '꼬마 마법사 치마', 'skirtlong', '보라 긴팔 원피스 + 금빛 별 무늬, 어깨 짧은 망토', 'A friendly little magician dress, an original design: deep violet with long sleeves, a short plum capelet lying flat on the shoulders and closed with one round golden star button, a thin gold belt, and a full skirt scattered with small golden stars and two crescent moons. No hat, no wand, no broom. ', SK),
]
# 🦸 멋진 히어로 · 용사 옷 12벌 → outfits-hero.md (영화 · 만화 히어로를 따라 하지 않은 새 디자인. 이순신 장군은 역사 속 위인)
ORG = 'This is a brand-new original design. It must not look like any existing film, comic, game or toy hero, and must not use their colours, emblems or helmets. '
H = [
 ('general', '이순신 장군 갑옷', 'long', '붉은 두정갑(놋쇠 단추 줄) + 금빛 용 어깨 장식 + 남색 띠 · 300P 전설', 'The armour of a great Korean admiral of the Joseon dynasty (1590s), shown respectfully in a small child size. A deep red dujeonggap: a long, thick cloth armour coat that opens at the front and ends at mid-thigh, covered with neat, evenly spaced rows of small round brass studs. Dark navy trim along the collar, front edge and hem. A small golden dragon ornament lying flat on each shoulder. A wide navy cloth sash tied at the waist with a simple knot. Straight red sleeves with navy cuffs, and dark navy trousers. Accurate Korean Joseon armour, not Japanese samurai armour and not Chinese armour. No sword, no helmet, no bow. ', LONG),
 ('robosuit', '번쩍 로봇 슈트', 'long', '은빛 · 파랑 로봇 갑옷 + 주황 선, 가슴에 노란 육각 불빛 · 300P 전설', ORG + 'A shiny friendly robot-hero suit: smooth rounded silver-white armour plates over a cobalt blue body suit, thin orange lines between the plates, rounded shoulder caps, forearm plates and knee plates. A softly glowing yellow HEXAGON light in the middle of the chest (not a circle, not a triangle). No red-and-gold colouring. Wrist plates end before the hands, so both bare hands stay fully visible. No weapon, no helmet, no wings. ', LONG),
 ('moonhero', '달빛 히어로', 'long', '남보라 히어로 옷 + 은빛 초승달 표시 + 청록 허리띠, 어깨에 짧은 망토 · 300P 전설', ORG + 'A night-sky hero suit: midnight indigo body suit with softly quilted chest and shoulder panels, a silver CRESCENT MOON emblem with one small star on the chest, a turquoise belt with a plain round buckle, violet side panels and forearm bands. A very short violet capelet lies flat on the shoulders, ending above the elbows. No bat, no animal shape, no pointed ears, no black-and-yellow colouring. No mask, no weapon. ', LONG),
 ('bolthero', '번개 히어로', 'long', '청록 · 하양 히어로 옷 + 노란 번개 선, 파란 바지 · 280P 전설', ORG + 'A speedy lightning hero suit: bright turquoise-blue top with white side panels, one bold yellow zigzag stripe running diagonally from the left shoulder to the right side of the waist (a stripe, not a round badge), yellow piping on the sleeves, a white belt, and deep blue trousers with a small yellow zigzag at each ankle. No red suit. No mask, no cape. ', LONG),
 ('prince', '별나라 왕자 옷', 'long', '하얀 왕자 제복 + 금빛 술 어깨 장식 + 파란 어깨띠 · 260P 전설', 'An original storybook prince uniform: ivory-white jacket with a low stand collar, two rows of gold buttons, gold braid across the chest, small gold fringed shoulder pieces, and a royal blue sash crossing from one shoulder to the waist with one gold star pin. Navy trousers with a thin gold side stripe. No crown, no sword. ', LONG),
 ('hwarang', '꼬마 화랑 옷', 'long', '청록 비단 겉옷 + 자주 허리띠 + 금빛 구름 무늬 · 240P 전설', 'The outfit of a young Hwarang from the ancient Korean kingdom of Silla: a hip-length teal-blue silk jacket crossing at the chest with a cream collar strip, plum-purple trim along the edges, small golden cloud embroidery, a plum belt with small gold plates, and loose cream trousers gathered at the ankles. Accurate ancient Korean shape, not Chinese or Japanese. No weapon, no hat. ', LONG),
 ('ninja', '그림자 닌자 옷', 'long', '짙은 남색 닌자 옷 + 주황 허리띠 · 팔목 끈 · 200P 특별', ORG + 'A playful ninja costume in dark slate-navy: a crossover top with a charcoal collar strip, a bright orange cloth belt tied at the front with two short ends, wrapped cloth bands at the wrists and ankles, and slightly loose trousers. No mask, no weapon, no symbols. Keep the navy light enough that folds and outlines are easy to see. ', LONG),
 ('racer', '카레이서 옷', 'long', '빨강 · 하양 레이싱 슈트 + 체크 깃발 무늬 줄 · 200P 특별', 'A one-piece racing driver suit: bright red with white side panels, one black-brown and white chequered band across the chest that continues on both upper sleeves, a low stand collar with a small strap, a front zip and a white belt. Red trousers part with white side stripes. No sponsor logos, no letters, no numbers, no helmet. ', LONG),
 ('explorer', '정글 탐험가 옷', 'long', '베이지 탐험 조끼 + 올리브 셔츠 + 갈색 바지 · 150P 특별', 'A jungle explorer outfit: muted olive long-sleeved shirt, sand-beige vest with four buttoned pockets worn open, a small red neckerchief tied low at the neckline, a brown leather belt with a brass buckle, and brown trousers. No hat, no bag, no tools. ', LONG),
 ('rider', '멋쟁이 가죽 점퍼', 'long', '갈색 가죽 점퍼 + 하얀 티 + 진한 청바지 · 140P 특별', 'A cool warm-brown leather jacket with an off-centre silver zip worn open over a plain white T-shirt, a folded collar, two slanted zip pockets and ribbed cuffs and hem, with a soft leather shine. Dark blue jeans. ', LONG),
 ('baseball', '야구 선수 옷', 'short', '하양 · 파랑 야구복, 빨간 별 · 90P 기본', 'A short-sleeved baseball uniform: white button-front shirt with thin blue pinstripes, blue sleeve edges and one small red star on the chest, a blue belt, and white knee-length shorts with a blue side stripe. No letters, no numbers. ', SHORT),
 ('basket', '농구 선수 옷', 'short', '주황 · 남색 농구복 + 하얀 반팔 티 · 80P 기본', 'A basketball uniform worn over a white short-sleeved T-shirt: a sleeveless orange jersey with navy edges and one white star on the chest, and wide navy shorts with an orange side stripe. No letters, no numbers. ', SHORT),
]
B['skirtlong'] = (B['skirt'][0], '반팔 원피스(긴 소매로 바꿔 그려요)', 'long sleeves that cover the arms of the reference completely and end at the wrists, only the hands showing')
def prompt(b, en, hem):
    return f"""Edit the attached picture. It shows a small child character's outfit with both arms and hands, already placed for a dress-up game. The head, neck, legs and shoes are added later by the game, so they are missing on purpose.
CHANGE ONLY THE CLOTHES. Replace the outfit with the new outfit described below, as if the same child had simply changed clothes.

KEEP EXACTLY AS IN THE ATTACHED PICTURE (this is the most important part):
- Canvas size (square 1:1, 1024x1024), position, scale and camera angle. Do not zoom, move, re-centre or crop.
- Both hands: same place, same size, same shape, five short rounded fingers each, relaxed and pointing down, holding nothing. Never hidden by sleeves, pockets or fabric.
- Arm pose and arm thickness, shoulder height and shoulder slope, body width.
- The neckline: same height, same width and same open shape, because the game places a chin right above it. Collars and hoods stay below the top edge of the reference and never rise into the head area.
- Skin colour: flat warm peach #FED0AC with one soft shadow tone. Do not make the skin pinker, darker or shinier.

NEW OUTFIT: {en}{hem}

HOW IT SITS ON THE BODY: the clothes follow this small, chubby body closely and naturally, with {b}. Each sleeve wraps around its arm with a curved opening and a thin soft shadow on the skin right below the edge. The fabric rests on the shoulders and hangs down with only two or three simple folds. A soft contact shadow sits under the collar, under the arms and where the top overlaps the bottoms. Nothing floats, nothing looks pasted on, no gap between clothes and skin.

DRAWING STYLE: identical to the attached picture. Clean 2D children's game illustration, smooth colour areas with soft gradient shading, light from the upper left, even rounded outlines in dark brown (#5A4634) with the same thickness as the reference, never pure black. Warm, slightly soft colours, simple rounded details. No paper texture, no brush strokes, no 3D render, no photo look.

DO NOT DRAW: head, face, hair, neck, legs, feet, shoes, socks, hat, bag, wings, toys, mannequin, hanger, or any letters, numbers or logos.

BACKGROUND: one completely flat chroma green (#00FF00), also inside the neckline and between the arms and the body. No shadow on the ground, no glow, no border. Do not use this bright green in the clothes.

FINAL CHECK before you finish: exactly two hands with five fingers each; hands, shoulders and neckline line up with the attached picture; no head and no legs; background is pure flat green."""
SHOP = """Use the attached picture only as the design reference. Draw the SAME outfit by itself, as a neat shop picture: laid flat and seen from the front, top and bottoms arranged one above the other if there are two pieces, sleeves slightly spread to the sides. Keep every colour, pattern, button, pocket and trim exactly the same.
No arms, no hands, no body, no mannequin, no hanger, no letters or numbers.
Style: clean, warm children's picture-book illustration, soft shading with a very fine coloured-pencil grain, even dark brown outline, never pure black.
Square 1:1, 1024x1024. The whole outfit is centred with about 8% empty space on every side. Background is one completely flat chroma green (#00FF00), no shadow, no glow. Do not use this bright green in the clothes."""
HEAD_H = """# 🦸 멋진 히어로 · 용사 옷 12벌

> ✅ **12벌 그림을 모두 받아 앱에 준비해 두었어요**(원본: `docs/art/outfit-src/`).

> 지난 옷들과 **똑같은 방법**이에요. 지금 캐릭터가 입은 그림을 올리고 "옷만" 갈아입혀요.
> 영화 · 만화 히어로는 저작권이 있어서, **느낌만 살린 우리만의 히어로**로 새로 디자인했어요. 프롬프트에 영화나 만화 히어로 이름을 더 적지 말아 주세요.

1. **입은 그림**: 옷마다 적힌 바탕 그림 **1장만** 올리고 회색 상자를 통째로 붙여 넣어요 → `wr-o_….png`
   (1~10번은 [`base-long.png`](outfit-base/base-long.png) · 11~12번은 [`base-short.png`](outfit-base/base-short.png))
2. **상점 그림**: 1번에서 나온 그림을 올리고 맨 아래 **[상점 그림 프롬프트]**를 붙여 넣어요 → `it-shop-o_….png`
3. 옷마다 **새 대화**에서 시작하고, 다 되면 24장을 `public/art/outfits/`에 올려 주세요.

**확인**: 바탕과 같은 자리 · 손 두 개에 손가락 다섯 개씩(장갑이나 갑옷에 가려지지 않음) · 머리와 다리 없음 · 무기와 가면 없음 · 글자와 숫자 없음 · 2~4번은 아는 영화 히어로와 닮지 않음.

**어긋나면**
- 자리가 옮겨졌을 때: `Keep the new clothes, but put the hands, shoulders and neckline back in exactly the same position and size as in the first picture.`
- 손이 장갑이 됐을 때: `Show both bare hands in flat warm peach #FED0AC, exactly as in the first picture. No gloves.`
- 아는 히어로와 닮았을 때: `Make it a new original hero. Change the emblem and the colours so it does not resemble any existing character.`
"""
HEAD_G = """# 🎀 여자아이 치마 옷 7벌

> ✅ **7벌 모두 앱에 넣었어요**(원본: `docs/art/outfit-src/`).

> 지난 20벌과 **똑같은 방법**이에요. 지금 캐릭터가 입은 그림을 올리고 "옷만" 갈아입혀요.

1. **입은 그림**: [`base-skirt.png`](outfit-base/base-skirt.png) **1장만** 올리고(7벌 모두 같은 그림) 회색 상자를 통째로 붙여 넣어요 → `wr-o_….png`
2. **상점 그림**: 1번에서 나온 그림을 올리고 맨 아래 **[상점 그림 프롬프트]**를 붙여 넣어요 → `it-shop-o_….png`
3. 옷마다 **새 대화**에서 시작하고, 다 되면 14장을 `public/art/outfits/`에 올려 주세요.

**확인**: 바탕과 같은 자리 · 손 두 개에 손가락 다섯 개씩 · 머리와 다리 없음 · 바탕 옷의 하트 무늬가 남지 않음 · 6번과 7번은 소매가 손목까지 옴(맨팔이 보이면 안 돼요).

**어긋나면**: `Keep the new clothes, but put the hands, shoulders and neckline back in exactly the same position and size as in the first picture.`
"""
def main():
    os.makedirs(D + 'outfit-base', exist_ok=True)
    for n, (o, _, _) in B.items():
        if n == 'skirtlong': continue  # 그림은 base-skirt 와 같아요
        x, y, w, h = FIT[o]; im = Image.open(f'public/art/wear/wr-{"o_snavy" if o == "o_sport" else o}.webp').convert('RGBA').resize((round(w * K), round(h * K)), Image.LANCZOS)
        c = Image.new('RGBA', (1024, 1024), (0, 255, 0, 255)); c.alpha_composite(im, (round(512 + (x - 50) * K), round(730 + (y - 99.2) * K))); c.convert('RGB').save(f'{D}outfit-base/base-{n}.png')
    o = [f"""# 👕 새 모양 옷 {len(N)}벌 — 캐릭터가 진짜 입은 것처럼

> ✅ **20벌 모두 앱에 넣었어요.** 받은 원본은 `docs/art/outfit-src/`, 넣는 방법은 `scripts/art/outfit_add.py`. 옷을 더 만들 때도 똑같은 방법으로 해요.

> 목표: **캐릭터와 따로 놀지 않고 자연스럽게 입혀지는 옷.** 그래서 옷을 새로 상상해서 그리게 하지 않고, **지금 앱의 캐릭터가 입고 있는 그림을 올리고 "옷만" 갈아입혀요.** 손 · 팔 · 어깨 · 목 자리와 선 굵기 · 살색이 그대로 남아서 얼굴과 신발에 꼭 맞아요.

## 만드는 방법 (한 벌에 그림 2장)

1. **입은 그림**: 옷마다 적힌 **바탕 그림 1장만** 올리고, 회색 상자를 통째로 복사해 붙여 넣어요. → `wr-o_….png`
2. **상점 그림**: 1번에서 나온 그림을 올리고, 맨 아래 **[상점 그림 프롬프트]**를 붙여 넣어요(모든 옷이 같아요). → `it-shop-o_….png`
3. 옷마다 **새 대화**에서 시작해 주세요. 이어서 하면 앞 옷의 색이 섞여요.

| 바탕 그림 | 언제 |
|---|---|
""" + '\n'.join(f'| [`base-{n}.png`](outfit-base/base-{n}.png) | {v[1]} |' for n, v in B.items() if n != 'skirtlong') + """

## 받은 그림 확인

- [ ] 바탕 그림과 **겹쳐 놓은 듯 같은 자리**예요(손 · 어깨 · 목둘레). 커지거나 옮겨지지 않았어요.
- [ ] 손이 두 개, 손가락이 다섯 개씩이고 옷에 가려지지 않았어요.
- [ ] 머리 · 목 · 다리 · 신발이 없고, 목둘레 안쪽도 초록이에요.
- [ ] 살색이 바탕 그림과 같아요(더 분홍빛이거나 어둡지 않아요).
- [ ] 정사각형이고, 글자 · 로고가 없어요.

**어긋나면 이어서 이렇게 말해요**
- 자리가 옮겨졌을 때: `Keep the new clothes, but put the hands, shoulders and neckline back in exactly the same position and size as in the first picture.`
- 머리나 다리가 생겼을 때: `Remove the head, neck, legs and shoes. Fill those areas with flat #00FF00 green.`
- 옷이 붙인 것처럼 보일 때: `Make the clothes wrap around the arms and shoulders: curved sleeve openings, a thin soft shadow on the skin below each edge, same outline thickness as the first picture.`

## 옷 프롬프트
"""]
    each = lambda L: [one(i, *x) for i, x in enumerate(L, 1)]
    def one(i, id, ko, b, sm, en, hem):
        f = 'skirt' if b == 'skirtlong' else b
        return (f"### {i}. {ko} — `wr-o_{id}.png` · `it-shop-o_{id}.png`\n\n- 요약: {sm}\n- 함께 올릴 그림: [`base-{f}.png`](outfit-base/base-{f}.png) ({B[b][1]})\n\n```text\n{prompt(B[b][2], en, hem)}\n```\n")
    shop = (f"## [상점 그림 프롬프트] — 모든 옷에 똑같이\n\n- 함께 올릴 그림: 방금 만든 `wr-o_….png`\n\n```text\n{SHOP}\n```\n")
    open(D + 'outfits-new.md', 'w').write('\n'.join(o + each(N) + [shop]))
    open(D + 'outfits-hero.md', 'w').write('\n'.join([HEAD_H] + each(H) + [shop]))
    open(D + 'outfits-skirt.md', 'w').write('\n'.join([HEAD_G] + each(G) + [shop]))
if __name__ == '__main__': main()
