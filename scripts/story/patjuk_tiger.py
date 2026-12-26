# 🐯 팥죽 할멈 덩치 크고 무서운 척하지만 어리숙한 호랑이로 다시 그리는 프롬프트 → docs/art/prompts/patjuk-tiger.md
#   python3 -B scripts/story/patjuk_tiger.py
#   앞부분(2~11쪽)은 무서운 척하지만 허술하게, 뒷부분(12~16쪽)은 큰 덩치로 쩔쩔매며 우스꽝스럽게. 피 · 다친 상처는 없어요
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patjuk import PAGES
from patjuk_art import C, A, BASE, STYLE, RULE, V, Y
F = "round friendly faces with rosy cheeks"
assert F in BASE
SET = STYLE[len(BASE):]
BASE = BASE.replace(F, "a kind round face ONLY for the old woman and the little helpers; the tiger is drawn in the same picture book style but as a big funny villain, not a cute baby animal")
STYLE = BASE.replace("the attached style reference picture", "the SECOND attached picture").replace("Only copy the STYLE of the reference, not its characters. ", "") + SET
BIG = "SIZE IS VERY IMPORTANT: the tiger is HUGE, a grown-up giant, never a cub. STYLE IS VERY IMPORTANT: he is a funny picture book character drawn in exactly the same way as the old woman, NOT a realistic wild animal. "
SCARE = "He pretends to be very scary, but children can see at once that he is a silly, clumsy fool. Big, bossy and funny at the same time. "
SAME = "It is the same huge tiger, now in funny trouble: a big, exaggerated, comic face like in a slapstick comedy. No blood, not hurt badly. "
NIGHT = "Dark snowy winter night outside: dark-blue sky, falling snow, small straw-roofed cottages far away, no tiled roofs, no daylight. "
X = [
 ("p02", "TG", 1, "Sunny spring bean field in front of "+Y+". {T} stands on his back legs on the left, twice as tall as the old woman, both front paws raised high with the claws out, and roars with a gigantic open mouth. But a small yellow butterfly sits calmly on his nose, and his eyes cross to look at it. {G} on the right looks tiny under him, jumps in surprise and drops her small hand hoe. Her long skirt is soft sky-blue.", "할머니의 두 배 크기 · 코에 노란 나비 1마리 · 가운데로 몰린 눈 · 할머니 치마 하늘색"),
 ("p02b", "GT", 1, "The same bean field. {T} sits on the ground like a giant hill, still twice as tall as she is, and scratches his messy head with one claw; one eyebrow is up and one is down, his mouth hangs open, he does not understand. {G} stands small in front of him, looks up and raises one finger with a clever smile. Green bean sprouts are between them.", "머리를 긁적이는 어리둥절한 호랑이 · 꾀 많은 할머니"),
 ("p03", "TG", 1, "The same bean field. {T} sits and dreams of food: he rubs his giant belly with both paws, looks up at the sky with a foolish happy face, his long tongue hangs out at one side and big drops of drool fall. {G} stands beside him, only as high as his belly, and hides a small smile behind her hand. No thought bubbles.", "침 뚝뚝 · 큰 배 · 할머니는 배 높이"),
 ("p03b", "T", 1, "Orange sunset. {T}, seen from behind, struts up a mountain path like a proud boss, chest out, nose up in the air, tail swinging. Because he does not look at the road, he trips over a small stone and wobbles on one leg with his front paws waving. The small straw-roofed cottage is far below.", "으스대며 걷다 돌부리에 비틀 · 멀리 초가집"),
 ("p11", "T", 1, "Quiet dark-blue winter night with a big full moon. {T} sneaks on tiptoe through deep snow toward "+Y+", his front paws raised like claws and a very scary face, and his giant shadow on the snow looks like a monster. But a tall pile of snow sits on his head like a hat. He is almost as tall as the roof. Very big paw prints are behind him. The windows glow warm yellow.", "괴물 같은 큰 그림자 · 머리 위 눈 모자 · 보름달"),
 ("p11b", "GT", 1, "Snowy night at the cottage door. {T} bends down under the edge of the straw roof and tries to make a scary face, but he shivers all over with cold: his knees knock together, he hugs himself and a small icicle hangs from his big nose. {G} looks tiny in the doorway; she holds her apron with one hand and bravely points to the kitchen with the other hand.", "덜덜 떠는 큰 호랑이 · 코끝 고드름 1개 · 부엌을 가리키는 할머니"),
 ("p12", "T", 2, "Inside "+V+". {T} is squeezed into the small kitchen, his head bent under the wooden roof beams and his big bottom filling half of the room. He crouches in front of the fire hole, away from the pot, holds his giant paws to the fire, puffs his cheeks like two balloons and blows on the fire with a silly blissful smile and closed eyes.", "부엌을 꽉 채움 · 볼을 부풀려 후후 · 솥 1개 · 항아리 1개"),
 ("p12b", "BT", 2, "The same kitchen. {B} shoots out of the fire hole with tiny sparks and bonks right on the big round nose of {T}. His eyes cross to look at the chestnut, his mouth is a big O, his whiskers stand straight out and his nose is bright red. No fire on the tiger.", "코 위의 알밤 1개 · 가운데로 몰린 눈 · 빨간 코 · 불붙지 않음"),
 ("p13", "TJ", 2, "The same kitchen. {T} has one giant front paw inside the big brown clay water jar and howls with a wide crying mouth and two funny big tears. {J} is INSIDE the jar: only its head and front feet show above the edge, and it bites the tiger's paw with its mouth. Water splashes. The big nose of the tiger is still red.", "자라가 항아리 안에서 물고 있음 · 눈물 · 빨간 코"),
 ("p13b", "TJ", 2, "The same kitchen. {T} jumps straight up, away from the jar, all four paws spread out like a flying frog, all his fur standing up like a brush, his head bumping the wooden roof beam, eyes as round as plates. {J} looks out of the big brown clay water jar and giggles.", "털이 곤두선 채 펄쩍 · 동그란 눈 · 킥킥 웃는 자라"),
 ("p14", "TP", 2, "The same kitchen. {T} has slipped and sits on his big bottom with a bump, both back legs up in the air, one paw pinching his nose, his face twisted with disgust and his tongue out. {P}, a little flattened under one BACK paw, laughs loudly. One tiger with two front paws, two back paws and one tail.", "엉덩이로 앉음 · 뒷발 밑 개똥 1개 · 창밖은 밤"),
 ("p14b", "TP", 2, "Seen from the snowy yard at night. {T} is stuck for a moment in the small kitchen door because his belly is too big; he holds his nose with one paw, stretches the other paw out to the yard and pushes with a red puffed face. {P} waves goodbye behind him, tiny.", "문에 배가 낀 호랑이 · 개똥 1개"),
 ("p15", "TM", 2, "Snowy yard in front of the kitchen door at night. {M} has just bonked the head of {T} and stands on the ground next to him, only as high as his knee. The huge tiger wobbles on his thin back legs with swirly dizzy eyes, a foolish smile, tongue out, one round bump on his head and little yellow stars turning around it. A big flat straw mat lies on the snow in front of him.", "빙글빙글 눈 · 혹 1개 · 별 · 바닥에 멍석"),
 ("p15b", "TS", 2, "Snowy moonlit yard. {S} is rolled tightly around {T}, like one giant rice roll as long as the cottage; the huge tiger head sticks out at one end with teary begging eyes and a crying mouth, and his long tail sticks out at the other end. The smiling face of the mat is on the outside.", "김밥처럼 말린 호랑이 · 울상 1개 · 꼬리 1개"),
 ("p16", "RT", 2, "Night, snowy path to a river. {R} runs on its two pole legs and carries {T} on its back, rolled up in a golden straw mat. The roll is three times bigger than the carrier. The giant tiger head sticks out at the top: cheeks and whiskers blown back by the wind, eyes round with fright, mouth wide open, screaming.", "지게보다 세 배 큰 호랑이 · 바람에 밀린 볼 · 지게 다리 2개"),
 ("p16b", "TR", 2, "Early dawn at a wide river without ice. {T} swims away with a clumsy dog paddle in big splashes; his wet messy fur hangs over his eyes, a small fish sits on his head, and he looks back with a very sorry face and puts his two front paws together to say sorry. {R} stands on the snowy bank and waves. The empty golden straw mat lies beside it. On the far side are three small straw-roofed cottages.", "젖은 털 · 머리 위 물고기 1마리 · 비는 앞발 · 지게 1개"),
]
NM = {"T": "ch-pattiger", "G": "ch-patgranny", "B": "ch-chestnut", "J": "ch-softturtle", "P": "ch-poop", "M": "ch-millstone", "S": "ch-strawmat", "R": "ch-jige"}
def main():
    o = ["# 🐯 「팥죽 할멈과 호랑이」 호랑이 다시 그리기 (17장)", "",
         "**덩치는 아주 크고 무서운 척하지만, 알고 보면 어리숙하고 우스꽝스러운 호랑이**예요. 먼저 드린 두 호랑이(작고 귀여운 호랑이 · 진짜 맹수 같은 호랑이)는 쓰지 않아요.", "", "## 만드는 순서",
         "1. **호랑이 캐릭터 `ch-pattiger`**를 **이것만 먼저** 만들어요. 보시고 마음에 들 때까지 이 한 장만 다시 그려요. 장면은 그다음이에요.",
         "2. 그다음 장면 16장을 **순서대로** 만들어요. **첫 번째로 새 호랑이**, 두 번째로 지금 그림을 올려요. 지금 그림은 장소와 집만 참고해요.",
         "3. ⚠️ 진짜 동물처럼 나오면 `Too realistic. Make him a funny picture book character like the old woman.`, 작게 나오면 `Make him much bigger.`라고 말해 주세요.",
         "4. 크기는 정사각형 1024×1024이고, **같은 이름으로** `public/art/tales/patjuk/`에 올려 주세요.", "", "## 1. 호랑이 캐릭터", "", "### `ch-pattiger.png` — 호랑이",
         "- 함께 올릴 그림: 그림체 참고로 지금 `patjuk-p01` 1장(앞의 호랑이 그림들은 올리지 마세요)", "- 확인: 큰 덩치 · 짙은 눈썹 · 삐뚤어진 송곳니 1개 · 어리숙한 얼굴 · 흰 배경", "```",
         BASE + "One full-body character, the whole body from ears to tail inside the picture, centered, plain white background: " + C["T"] + ", standing on his thin back legs with both front paws raised and claws out, roaring to scare us, but he looks silly: his eyes are a little crossed and his big belly sticks out. A tiny brown chestnut lies next to his foot to show how huge he is. No other people or objects." + RULE, "```", "", "## 2. 장면 16장"]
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
              STYLE + "The FIRST attached picture shows the tiger: copy him exactly. The SECOND attached picture shows ONLY the place, the house and the colors; do NOT copy its tiger. " + BIG + t + " " + (SCARE if mood == 1 else SAME).strip() + RULE, "```"]
    p = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "docs", "art", "prompts", "patjuk-tiger.md")
    open(p, "w").write("\n".join(o) + "\n"); print("호랑이 1장 + 장면", len(X), "장")
if __name__ == "__main__": main()
