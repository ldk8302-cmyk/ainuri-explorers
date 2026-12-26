# 🐯 팥죽 할멈 호랑이를 크고 무섭게 다시 그리는 프롬프트 → docs/art/prompts/patjuk-tiger.md
#   python3 -B scripts/story/patjuk_tiger.py
#   겁주는 앞부분(2~11쪽)은 무섭게, 혼나는 뒷부분(12~16쪽)은 같은 큰 호랑이가 쩔쩔매요. 피 · 다친 상처는 없어요
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patjuk import PAGES
from patjuk_art import C, A, BASE, STYLE, RULE, V, Y
F = "round friendly faces with rosy cheeks"
assert F in BASE
SET = STYLE[len(BASE):]
BASE = BASE.replace(F, "a kind round face ONLY for the old woman and the little helpers; the tiger has a fierce, realistic wild face with NO rosy cheeks, NO big round eyes and NO cute smile")
STYLE = BASE.replace("the attached style reference picture", "the SECOND attached picture").replace("Only copy the STYLE of the reference, not its characters. ", "") + SET
BIG = "SIZE IS VERY IMPORTANT: the tiger is HUGE, a full-grown giant, never a cub and never chubby. "
SCARE = "The tiger is truly frightening and powerful, like the king of the mountain, but there is no blood and nobody is hurt. "
SAME = "It is the same huge, strong, grown tiger with fangs, only now surprised and in trouble; do not make him small, round or baby-like. No blood. "
NIGHT = "Dark snowy winter night outside: dark-blue sky, falling snow, small straw-roofed cottages far away, no tiled roofs, no daylight. "
X = [
 ("p02", "TG", 1, "Sunny spring bean field in front of "+Y+". {T} stands on four legs on the left and fills almost half of the picture. Standing on four legs, his shoulder is as high as the head of the old woman, and his head alone is as big as her whole upper body. He leans over her with his mouth wide open in a thundering roar, showing big white fangs; the bean leaves bend in the wind of his roar. {G} on the right looks tiny under him, leans back in fright and drops her small hand hoe.", "호랑이 어깨가 할머니 머리만큼 높음 · 송곳니 · 할머니가 작아 보임"),
 ("p02b", "GT", 1, "The same bean field. {T} sits upright like a big rock in front of her, twice as tall as she is, and looks down at her with narrow glowing eyes, mouth closed with two fangs showing. {G} stands small in front of him, looks far up at him and raises one finger with a brave, clever face. Green bean sprouts are between them.", "앉은 호랑이 키가 할머니의 두 배"),
 ("p03", "TG", 1, "The same bean field. {T} crouches low, bends his giant head down close to her and licks his big fangs with a long red tongue, with a greedy, dangerous grin and narrow eyes. {G} stands beside his head, no taller than his head and shoulders, and holds her hands together nervously. No thought bubbles.", "입맛 다시는 무서운 웃음 · 할머니가 작음"),
 ("p03b", "T", 1, "Orange sunset. {T}, seen from behind, walks slowly up a mountain path. His broad striped back fills the path from edge to edge, his long tail swings, and he looks back over his shoulder with one glowing amber eye. The small straw-roofed cottage is far below.", "길을 꽉 채운 큰 등 · 뒤돌아보는 눈"),
 ("p11", "T", 1, "Quiet dark-blue winter night with a big full moon. In front, {T} prowls low through deep snow toward "+Y+", his shoulders high, head low, amber eyes glowing in the dark, white breath coming from his nose, fangs showing. He is as long as the cottage is wide, and his long dark shadow falls on the snow. Very big paw prints are behind him. The windows glow warm yellow.", "집만큼 큰 호랑이 · 빛나는 눈 · 보름달"),
 ("p11b", "GT", 1, "Snowy night at the cottage door. {T} stands on four legs in front of the door; his back is as high as the edge of the straw roof, snow lies on his back, and he looks down at her with glowing eyes and fangs. {G} looks tiny in the doorway; she holds her apron tightly with one hand but bravely points to the kitchen with the other hand.", "호랑이 등이 지붕 끝만큼 높음 · 할머니는 떨지만 씩씩함"),
 ("p12", "T", 2, "Inside "+V+". {T} is squeezed into the small kitchen: his huge striped back almost touches the wooden roof beams and his body fills more than half of the room. He crouches in front of the fire hole, warms his giant front paws and blows on the fire. The red firelight shines on his fangs and stripes. The iron pot looks small next to him.", "부엌을 꽉 채운 호랑이 · 솥 1개 · 항아리 1개"),
 ("p12b", "BT", 2, "The same kitchen, funny action view. {B} shoots out of the fire hole with tiny sparks and hits the nose of {T}, who jerks his giant head back with wide eyes and an open mouth. The chestnut is tiny next to his huge nose. No fire on the tiger.", "작은 알밤 1개 · 코에 딱 · 불붙지 않음"),
 ("p13", "TJ", 2, "The same kitchen. {T} has one giant front paw inside the big brown clay water jar and roars in surprise. {J} is INSIDE the jar: only its head and front feet show above the edge of the jar, and it bites the tiger's paw with its mouth. Water splashes. The nose of the tiger is a little red.", "자라가 항아리 안에서 물고 있음 · 자라 1마리"),
 ("p13b", "TJ", 2, "The same kitchen. {T} leaps up with all four paws in the air and his back bumps the wooden roof beams, his fur standing up and his eyes wide. {J} looks out of the big brown clay water jar and giggles.", "펄쩍 뛰어 천장에 닿음 · 웃지 않고 놀란 얼굴"),
 ("p14", "TP", 2, "The same kitchen. {T} has slipped and crashed down on his bottom; his huge body fills the kitchen floor, his back paws are up in the air, his face is shocked and disgusted. {P}, a little flattened under one giant back paw, laughs loudly.", "창밖은 밤 · 개똥 1개 · 호랑이는 웃지 않음"),
 ("p14b", "TP", 2, "Seen from the snowy yard at night. {T} bursts out through the open kitchen door, so big that he nearly fills the whole doorway, and holds his nose with one giant paw, eyes squeezed. {P} waves goodbye behind him, tiny.", "문을 꽉 채운 호랑이 · 개똥 1개"),
 ("p15", "TM", 2, "Snowy yard in front of the kitchen door at night. {M} has just bumped the head of {T} and stands on the ground next to him, only as high as his knee. The huge tiger sways on his four legs with dizzy eyes, a small round bump on his head and little yellow stars turning around it. A big flat straw mat lies on the snow in front of him.", "큰 호랑이 1마리 · 작은 맷돌 1개 · 바닥에 멍석"),
 ("p15b", "TS", 2, "Snowy moonlit yard. {S} is rolled tightly around {T}, like one giant blanket roll, as long as the whole cottage; the huge tiger head sticks out at one end, shouting with fangs and worried eyes, and his long tail sticks out at the other end. The smiling face of the mat is on the outside.", "집만큼 긴 멍석말이 · 얼굴 1개 · 꼬리 1개"),
 ("p16", "RT", 2, "Night, snowy path to a river. {R} runs on its two pole legs, and on its back it carries {T}, rolled up in a golden straw mat. The roll is three times bigger than the carrier, funny and surprising; the giant tiger head sticks out at the top with a frightened face.", "지게보다 세 배 큰 호랑이 · 지게 다리 2개"),
 ("p16b", "TR", 2, "Early dawn at a wide river without ice. In the front of the picture {T} swims away fast with big waves around his giant shoulders, wet fur, ears down, and looks back with a sorry, scared face. {R} stands on the snowy bank behind and waves. The empty golden straw mat lies beside it. On the far side are three small straw-roofed cottages.", "물에서도 큰 호랑이 · 미안한 얼굴 · 지게 1개"),
]
NM = {"T": "ch-pattiger", "G": "ch-patgranny", "B": "ch-chestnut", "J": "ch-softturtle", "P": "ch-poop", "M": "ch-millstone", "S": "ch-strawmat", "R": "ch-jige"}
def main():
    o = ["# 🐯 「팥죽 할멈과 호랑이」 호랑이 다시 그리기 (17장)", "",
         "호랑이가 아기처럼 작고 귀여워서, **할머니보다 훨씬 크고 무서운 산호랑이**로 바꿔요. 뒤에서 혼날 때도 **똑같이 큰 호랑이**예요. 그래야 작은 친구들이 더 멋져 보여요.", "", "## 만드는 순서",
         "1. **호랑이 캐릭터 `ch-pattiger`**를 먼저 만들어요. 마음에 드는 모습이 나올 때까지 이 한 장을 다시 그리면 돼요.",
         "2. 그다음 장면 16장을 **순서대로** 만들어요. **첫 번째로 새 호랑이**, 두 번째로 지금 그림을 올려요. 지금 그림은 장소와 집만 참고해요.",
         "3. ⚠️ 호랑이가 또 작거나 통통하게 나오면 `The tiger is too small and cute. Make him much bigger and more frightening.`이라고 한 번 더 말해 주세요.",
         "4. 크기는 정사각형 1024×1024이고, **같은 이름으로** `public/art/tales/patjuk/`에 올려 주세요.", "", "## 1. 호랑이 캐릭터", "", "### `ch-pattiger.png` — 호랑이",
         "- 함께 올릴 그림: 그림체 참고로 지금 `patjuk-p01` 1장(옛 호랑이 그림은 올리지 마세요)", "- 확인: 어른 호랑이 · 큰 송곳니 · 매서운 눈 · 흰 배경 · 다리 4개", "```",
         BASE + "One full-body character, the whole body from ears to tail inside the picture, centered, plain white background: " + C["T"] + ", standing on four legs, seen a little from the side, head low, growling at us with bared fangs. No other people or objects." + RULE, "```", "", "## 2. 장면 16장"]
    for n, who, mood, en, chk in X:
        i = int(n[1:3]) - 1; b = n.endswith("b"); k = A[i][0][2]; L = PAGES[i][k:] if b else PAGES[i][:k]
        assert all("{%s}" % w in en for w in who)
        t = (NIGHT if i in (11, 12, 13) else "") + en
        for w in C:
            a = "{%s}" % w
            if a in t: x, y = t.split(a, 1); t = x + C[w] + y.replace(a, C[w].split(" (")[0])
        t = re.sub(r"(?<=\. )[a-z]", lambda m: m.group().upper(), t[0].upper() + t[1:])
        o += ["", f"### `patjuk-{n}.png` — {A[i][b][0]}", "- 이 그림에서 읽는 글: " + " / ".join(x for x, _ in L),
              "- 함께 올릴 그림: ① **새 `ch-pattiger`** ② 지금 `patjuk-" + n + "`" + "".join(f" {'③④'[j]} `{NM[w]}`" for j, w in enumerate(w for w in who if w != "T")), "- 확인: " + chk, "```",
              STYLE + "The FIRST attached picture shows the tiger: copy him exactly. The SECOND attached picture shows ONLY the place, the house and the colors; do NOT copy its small cute tiger. " + BIG + t + " " + (SCARE if mood == 1 else SAME).strip() + RULE, "```"]
    p = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "docs", "art", "prompts", "patjuk-tiger.md")
    open(p, "w").write("\n".join(o) + "\n"); print("호랑이 1장 + 장면", len(X), "장")
if __name__ == "__main__": main()
