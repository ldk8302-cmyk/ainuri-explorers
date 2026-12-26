# 🎨 팥죽 할멈과 호랑이 그림 프롬프트(뮤즈용) → docs/art/prompts/patjuk.md
#   python3 -B scripts/story/patjuk_art.py
# ✅ 점검: 배경 · 옷 · 부엌은 옛 조선 시골 모습(기모노 · 기와 궁궐 · 서양 난로 금지). 호랑이는 만화 · 시리얼 · 영화 속 호랑이와 닮지 않게(옷 · 스카프 없음)
#   숨은 친구들은 숨은 자리에 있어야 해요: 알밤=아궁이 · 자라=물항아리 · 개똥=항아리 앞 바닥 · 맷돌=부엌문 위 · 멍석=마당 · 지게=담 옆
#   🐯 호랑이는 덩치 크고 무서운 척하지만 어리숙하고 우스꽝스럽게(아기처럼 작아도, 진짜 맹수처럼 그려도 안 돼요). 다시 그린 프롬프트는 patjuk_tiger.py
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patjuk import PAGES, TITLE, TITLE_EN
from rapunzel_art import STYLE, RULE
K = "patjuk"
BASE = STYLE
STYLE = BASE + "Setting: an old Korean mountain village long ago (Korean folk tale, Joseon era), NOT Japanese or Chinese. "
C = {
 "G": "the old woman (a small, round, kind Korean grandmother, silver-gray hair in a low bun with a wooden hairpin, rosy cheeks, traditional Korean hanbok: mustard-yellow jacket, long soft-blue skirt, white apron, straw shoes)",
 "T": "the tiger (a HUGE grown-up storybook tiger, more than twice as tall as a person, with a giant head, wide shoulders, a big heavy belly and thin funny back legs, orange fur with bold black stripes and a white chest; he tries hard to look scary but he is really a clumsy fool: very thick black eyebrows, small yellow eyes a little too close together, a big round nose, long droopy whiskers, a huge mouth with ONE long crooked fang sticking out, messy fur on top of his head, a long striped tail, no clothes)",
 "B": "the chestnut (one small shiny brown chestnut, as big as a fist, with a cute smiling face and tiny arms and legs)",
 "J": "the turtle (a small olive-green soft-shelled turtle with a smooth flat round shell, a pointed little nose and a cheeky smile, no clothes)",
 "P": "the poop (a small soft brown swirl of dog poop, as big as a bowl, with a cute laughing face and tiny legs, clean and funny, not disgusting)",
 "M": "the grinding stone (two thick round gray stones stacked on top of each other with one wooden handle on top, with a strong calm face and short sturdy legs)",
 "S": "the straw mat (a large thin golden straw mat, half rolled up, with a sleepy smiling face and small straw arms and legs)",
 "R": "the wooden carrier (a traditional Korean A-frame back carrier called a jige: two long wooden poles, close together at the top and wide apart at the bottom, two short branches sticking out to the front, straw shoulder straps, with a cheerful face in the middle and the two pole ends as its legs)",
}
V = "an old Korean farm kitchen with an earthen floor, clay walls, a low clay stove with an open fire hole and ONE big black iron pot on top, and ONE big brown clay water jar"
Y = "a small Korean straw-roofed cottage with clay walls, paper-covered wooden doors and a low stone wall around the yard"
CHARS = [("ch-patgranny", "팥죽 할머니", "G", "smiling warmly, holding a wooden ladle"), ("ch-pattiger", "호랑이", "T", "standing on his back legs, both front paws raised to scare us, but looking silly"),
 ("ch-chestnut", "알밤", "B", "standing with hands on hips, brave smile"), ("ch-softturtle", "자라", "J", "standing on four legs, head up"), ("ch-poop", "개똥", "P", "giggling"),
 ("ch-millstone", "맷돌", "M", "standing firmly"), ("ch-strawmat", "멍석", "S", "standing, one hand waving"), ("ch-jige", "지게", "R", "standing tall, ready to help")]
NAME = {k: f for f, _, k, _ in CHARS}
A = [
 [("봄 밭에 팥을 심는 할머니", "G", 3, "Sunny spring morning in the mountains with pink azaleas. {G} crouches in a small field and pulls weeds with a small Korean hand hoe; tiny green bean sprouts grow in neat rows. Behind her is "+Y+".", "1명 · 초가집"),
  ("새싹을 쓰다듬으며 웃는 할머니", "G", 2, "Close, warm view. {G} smiles and gently touches one little green bean sprout. Small drops of sweat on her forehead.", "1명")],
 [("밭에 나타난 호랑이", "TG", 3, "In the spring bean field. {T} stands on four legs at the edge of the field with his mouth open in a loud roar. {G} jumps in surprise and drops her small hand hoe.", "할머니 1명 · 호랑이 1마리"),
  ("꾀를 떠올린 할머니", "GT", 2, "{G} raises one finger with a clever smile and talks to {T}, who sits in front of her and tilts his head. The green bean sprouts are between them.", "할머니 1명 · 호랑이 1마리")],
 [("침을 삼키는 호랑이", "TG", 3, "{T} sits in the field, looks up dreamily, licks his lips and holds his belly with both paws. {G} stands beside him and talks. No thought bubbles.", "할머니 1명 · 호랑이 1마리"),
  ("산으로 돌아가는 호랑이", "T", 2, "Orange sunset. {T}, seen from behind, walks happily up a mountain path with his long tail swinging. The small straw-roofed cottage is far below.", "호랑이 1마리")],
 [("가을에 팥을 거둔 할머니", "G", 3, "Bright autumn day with red and yellow leaves. {G} kneels in the yard of "+Y+" and pours shiny dark-red beans into ONE big round basket.", "1명 · 바구니 1개 · 붉은 팥"),
  ("산을 보며 걱정하는 할머니", "G", 2, "Late autumn evening. {G} stands by the low stone wall, one hand on her cheek, and looks worriedly at the dark mountain. The basket of red beans is at her feet.", "1명")],
 [("가마솥에 팥죽을 쑤는 할머니", "G", 3, "Snowy winter evening inside "+V+". {G} stirs thick dark-red bean porridge with small white rice balls in the iron pot with a long wooden ladle. Warm steam rises.", "1명 · 솥 1개 · 항아리 1개"),
  ("눈물을 닦는 할머니", "G", 2, "In the same kitchen. {G} sits by the fire and wipes her tears with her apron. Snow falls outside the small window.", "1명")],
 [("울고 있는 할머니에게 온 알밤", "BG", 3, "In "+V+". {B} rolls in over the door step and looks up at {G}, who sits by the fire with wet eyes and looks down in surprise.", "할머니 1명 · 알밤 1개"),
  ("팥죽을 먹고 아궁이에 숨는 알밤", "B", 2, "Close view of the clay stove. {B} jumps cheerfully into the warm gray ashes at the side of the fire hole and peeks out. ONE empty small wooden bowl is on the floor.", "알밤 1개 · 빈 그릇 1개")],
 [("엉금엉금 기어 온 자라", "JG", 3, "In "+V+". {J} crawls over the earthen floor toward {G}, who bends down and talks to it kindly.", "할머니 1명 · 자라 1마리"),
  ("물항아리에 숨은 자라", "J", 2, "Close view of the big brown clay water jar. {J} peeks over the edge with only its head and front feet above the water. A small splash.", "자라 1마리 · 항아리 1개")],
 [("질퍽질퍽 걸어온 개똥", "PG", 3, "At the kitchen door. {P} walks in with a big laugh. {G} covers her nose with one hand and laughs, too.", "할머니 1명 · 개똥 1개"),
  ("항아리 앞에 누운 개똥", "P", 2, "Low close view of the kitchen floor. {P} lies flat on the earthen floor in front of the big brown clay water jar and giggles with one hand over its mouth. ONE empty wooden bowl is far to the side.", "개똥 1개 · 항아리 앞")],
 [("쿵쿵 걸어온 맷돌", "MG", 4, "In "+V+". {M} stands in front of {G} and happily gulps red bean porridge from ONE wooden bowl. {G} holds a ladle and smiles.", "할머니 1명 · 맷돌 1개(돌 두 겹)"),
  ("부엌문 위에 올라간 맷돌", "M", 1, "Low view looking up at the kitchen door from inside. {M} sits on a thick wooden beam above the open door and looks down, waiting quietly.", "맷돌 1개 · 문 바로 위")],
 [("팥죽을 먹는 멍석과 지게", "SRG", 3, "Snowy evening on the wooden porch of "+Y+". {S} and {R} sit side by side and blow on hot bowls of red bean porridge. {G} stands beside them and smiles.", "할머니 1명 · 멍석 1개 · 지게 1개"),
  ("마당에 누운 멍석과 담 옆의 지게", "SR", 2, "Moonlit yard with a little snow, in front of the kitchen door. {S} is spread out completely flat on the ground, only its two eyes open. {R} stands very still by the low stone wall.", "멍석 1개 · 지게 1개")],
 [("눈 속을 걸어온 호랑이", "T", 3, "Quiet dark-blue winter night with a big full moon. {T} walks through deep snow toward "+Y+", grinning. Paw prints behind him. The windows glow warm yellow. ", "호랑이 1마리 · 보름달"),
  ("부엌을 가리키는 할머니", "GT", 2, "Night at the cottage door. {G} stands bravely and points to the kitchen with a clever smile. {T} shivers with cold, snow on his head.", "할머니 1명 · 호랑이 1마리")],
 [("아궁이 앞에서 불을 쬐는 호랑이", "T", 2, "In "+V+". {T} crouches in front of the fire hole, warms his front paws and blows on the fire with puffed cheeks.", "호랑이 1마리"),
  ("코에 부딪힌 알밤", "BT", 3, "Funny action view. {B} pops out of the fire hole with tiny sparks and bumps the nose of {T}, who falls back with wide eyes and holds up his paws. No fire on the tiger, not hurt badly.", "호랑이 1마리 · 알밤 1개 · 불붙지 않음")],
 [("앞발을 물린 호랑이", "TJ", 3, "In the kitchen. {T} pulls his paw out of the big brown clay water jar; {J} hangs on to the paw with its mouth. Water splashes. The nose of the tiger is a little red. Funny, no blood.", "호랑이 1마리 · 자라 1마리"),
  ("펄쩍 뛰는 호랑이와 킥킥 웃는 자라", "TJ", 2, "{T} jumps high with all four paws in the air. {J} looks out of the big brown clay water jar and giggles.", "호랑이 1마리 · 자라 1마리")],
 [("개똥을 밟고 엉덩방아 찧은 호랑이", "TP", 3, "Funny action view in the kitchen. {T} has slipped and sits on his bottom with his back paws up in the air. {P}, a little flattened under one back paw, laughs loudly.", "호랑이 1마리 · 개똥 1개"),
  ("코를 막고 달아나는 호랑이", "TP", 2, "{T} runs on his back legs toward the open kitchen door and holds his nose with one paw. {P} waves goodbye behind him.", "호랑이 1마리 · 개똥 1개")],
 [("맷돌에 쿵, 별이 빙글빙글", "TM", 2, "At the kitchen door. {M} has just bumped the head of {T} and stands next to him. The tiger has dizzy eyes, a small round bump on his head and little yellow stars turning around it. Funny, no blood.", "호랑이 1마리 · 맷돌 1개"),
  ("멍석에 둘둘 말린 호랑이", "TS", 3, "Snowy moonlit yard. {S} is rolled tightly around {T}, like a blanket roll; only his surprised head and his tail stick out. The smiling face of the mat is on the outside.", "호랑이 1마리 · 멍석 1개")],
 [("호랑이를 업고 달리는 지게", "RT", 2, "Night, snowy path to a river. {R} runs on its two pole legs with {T} rolled up in a golden straw mat on its back; only the tiger's head sticks out.", "지게 1개 · 멍석에 말린 호랑이"),
  ("강물에서 헤엄쳐 달아나는 호랑이", "TR", 3, "Early dawn at a wide river without ice. {T} swims away fast to the far side with splashing water and looks back with a sorry face. {R} stands on the snowy bank and waves. The empty golden straw mat lies beside it.", "호랑이 1마리(멍석에서 풀려남) · 지게 1개")],
 [("할머니 곁에 모인 친구들", "GBJPMSR", 3, "Snowy sunrise in the yard of "+Y+". {G} opens her arms wide with happy tears. Around her stand exactly six friends in a half circle: {B}, {J}, {P}, {M}, {S} and {R}.", "할머니 1명 + 친구 6개(알밤 · 자라 · 개똥 · 맷돌 · 멍석 · 지게)"),
  ("팥죽을 퍼 주는 할머니", "GBJ", 2, "In the warm kitchen. {G} smiles brightly and scoops red bean porridge from the iron pot into wooden bowls. {B} and {J} hold up their empty bowls.", "할머니 1명 · 알밤 · 자라")],
 [("따뜻한 방에서 함께 먹는 팥죽", "GBJPMSR", 3, "Cozy Korean room with a yellow paper floor and paper-covered doors, warm oil lamp. {G} and exactly six friends sit around ONE low round wooden table and eat red bean porridge: {B}, {J}, {P}, {M}, {S} and {R}. Everyone laughs.", "할머니 1명 + 친구 6개"),
  ("눈 내리는 밤, 창가의 할머니와 친구들", "GBJPMSR", 2, "Happy ending seen from outside. Soft snow falls on "+Y+". Through the wide open door we see {G} and exactly six friends sitting close together in golden light: {B}, {J}, {P}, {M}, {S} and {R}.", "할머니 1명 + 친구 6개 · 눈 쌓인 초가집")],
]
REF = "https://ldk8302-cmyk.github.io/ainuri-explorers/art/tales/rapunzel/rapunzel-p08.webp"
def main():
    assert len(A) == len(PAGES)
    n = len(CHARS)
    o = [f"# 🍲 「{TITLE}」({TITLE_EN}) 그림 프롬프트 (뮤즈용)", "",
         "입으로 전해 온 우리 옛이야기를 새로 쓴 책이에요. **옛날 우리나라 시골 모습**(초가집 · 한복 · 가마솥)으로 그려요. 뮤즈가 일본 · 중국 옷이나 집, 서양 벽난로를 그리면 다시 그려 달라고 해 주세요.", "", "## 만드는 순서",
         f"1. **캐릭터 {n}장**을 먼저 만들어요. 그림체 참고로 「라푼젤」 그림 `rapunzel-p08`을 함께 올려 주세요.",
         "2. **⭐ 장면 18장**(`patjuk-p01` ~ `p18`)을 만들어요. 그림체 참고 1장과 그 장면에 나오는 캐릭터 그림을 함께 올려 주세요.",
         "3. **중간 그림 18장**(`p01b` ~ `p18b`)도 만들어요. 같은 쪽의 ⭐ 그림도 함께 올리면 장소와 옷이 똑같이 나와요.",
         "4. 크기는 모두 **정사각형 1024×1024**예요(줄이지 말고 그대로 올려 주세요). 머리나 발이 잘리거나, 글자가 있거나, 수가 다르면 다시 그려 달라고 해 주세요.",
         "5. 부엌 장면(5~9쪽 · 12~14쪽)은 **5쪽 ⭐ 그림**도 함께 올리면 부엌이 똑같이 나와요.",
         "6. 올리는 곳: `public/art/tales/patjuk/`", "",
         "그림체 참고: " + REF, "", f"## 1. 캐릭터 {n}장"]
    for f, ko, k, act in CHARS:
        o += ["", f"### `{f}.png` — {ko}", "- 함께 올릴 그림: 그림체 참고 1장", "```", BASE + "One full-body character, centered, plain white background: " + C[k] + ", " + act + "." + RULE, "```"]
    o += ["", "## 2. 장면"]
    for i, (pg, two) in enumerate(zip(PAGES, A), 1):
        assert sum(x[2] for x in two) == len(pg), i
        at = 0
        for j, (ko, who, cnt, en, chk) in enumerate(two):
            L = pg[at:at + cnt]; at += cnt
            assert all("{%s}" % w in en for w in who) and all(w in who for w in C if "{%s}" % w in en), (i, j)
            txt = ("Dark snowy winter night outside: dark-blue sky, falling snow, no green leaves, no daylight. " if 6 <= i <= 15 else "") + en
            for w in C:  # 첫 번째만 자세히, 두 번째부터는 이름만
                a = "{%s}" % w
                if a in txt: x, y = txt.split(a, 1); txt = x + C[w] + y.replace(a, C[w].split(" (")[0])
            kit = " + `patjuk-p05.png`(부엌이 똑같게)" if i in (6, 7, 8, 9, 12, 13, 14) and not j or (i, j) == (17, 1) else ""
            o += ["", f"### {'⭐ ' if not j else ''}`{K}-p{i:02d}{'b' if j else ''}.png` — {ko}", "- 이 그림에서 읽는 글: " + " / ".join(k for k, _ in L),
                  "- 함께 올릴 그림: 그림체 참고 1장" + "".join(f" + `{NAME[w]}.png`" for w in who) + (f" + `{K}-p{i:02d}.png`" if j else "") + kit, "- 확인: " + chk, "```", STYLE + re.sub(r"(?<=\. )[a-z]", lambda m: m.group().upper(), txt[0].upper() + txt[1:]) + RULE, "```"]
    p = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "docs", "art", "prompts", K + ".md")
    open(p, "w").write("\n".join(o) + "\n"); print("그림", n + sum(map(len, A)), "장")
if __name__ == "__main__": main()
