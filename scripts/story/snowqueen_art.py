# 🎨 눈의 여왕 그림 프롬프트(뮤즈용) → docs/art/prompts/snowqueen.md
#   python3 -B scripts/story/snowqueen_art.py
# ✅ 점검: 영화와 닮지 않게 — 여왕은 금발 땋은 머리 · 파란 드레스 · 손에서 나오는 마법이 아니고, 게르다는 빨간 땋은 머리가 아니에요. 말하는 눈사람도 없어요
#   옷이 이어지게: 게르다는 10쪽 중간 그림부터 겨울 외투 · 카이는 2쪽부터 겨울옷 · 18쪽에는 둘 다 처음 옷
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from snowqueen import PAGES, TITLE, TITLE_EN
from rapunzel_art import STYLE, RULE
C = {
 "G": "Gerda (a kind girl of about 8, straight dark-brown hair in a chin-length bob with a yellow headband, brown eyes, rosy cheeks, pumpkin-orange dress with a white collar)",
 "H": "Gerda in winter clothes (a kind girl of about 8, straight dark-brown hair in a chin-length bob, brown eyes, thick teal-green wool coat with cream fuzzy trim, matching round cream hat, bright red shoes)",
 "K": "Kai (a boy of about 8, curly light-brown hair, gray eyes, freckles, white shirt, moss-green shorts with suspenders, brown shoes)",
 "L": "Kai in winter clothes (a boy of about 8, curly light-brown hair, gray eyes, freckles, moss-green sweater, gray knit cap, brown pants, brown boots)",
 "Q": "the Snow Queen (a tall, calm grown-up woman, long straight silver-gray hair worn loose, pale skin, tall white fuzzy hat, long white coat with plum-purple embroidery and a big white fuzzy collar, quiet and mysterious but not scary)",
 "A": "Grandma (a small round old woman, white hair in a low bun, round glasses, lavender dress, cream shawl)",
 "F": "the garden woman (a cheerful old woman, gray curly hair, big straw hat with ONE painted red rose on it, sky-blue dress, white apron)",
 "B": "the robber girl (a bold girl of about 10, wild curly black hair, brown skin, red scarf, patched purple vest, brown pants and boots)",
 "D": "the reindeer (a real-looking gentle brown reindeer with branching antlers, a cream chest and a black nose, no harness, no clothes)",
 "O": "the crow (a small friendly black crow with bright eyes, no clothes)",
 "N": "the old woman of the north (a warm old woman, gray braids, dark-red wool dress, thick brown vest)",
 "P": "the young prince (a boy of about 10, short dark hair, light brown skin, cream pajamas with gold trim, small simple gold circlet)",
 "R": "the young princess (a girl of about 10, long black wavy hair, brown skin, rose-pink nightgown, small simple gold circlet)",
}
V = "a big glittering white-and-pale-blue ice palace with tall icicle towers"
CHARS = [("ch-gerda", "게르다(처음 옷)", "G", "smiling, one hand waving"), ("ch-gerda2", "게르다(겨울 외투 · 빨간 신발)", "H", "brave smile, hands on the coat"),
 ("ch-kai", "카이(처음 옷)", "K", "smiling, holding one red rose"), ("ch-kai2", "카이(겨울옷)", "L", "standing, looking a little cold and serious"),
 ("ch-snowqueen", "눈의 여왕", "Q", "standing tall with hands folded"), ("ch-kgrandma", "할머니", "A", "smiling, holding her shawl"), ("ch-gardenwoman", "꽃밭 할머니", "F", "smiling, holding a small watering can"),
 ("ch-robbergirl", "산적 소녀", "B", "hands on hips, big grin"), ("ch-reindeer", "순록", "D", "standing, side view with the head turned to us"), ("ch-crow", "까마귀", "O", "standing, head tilted"),
 ("ch-northwoman", "북쪽 할머니", "N", "smiling, holding a bowl of soup"), ("ch-yprince", "어린 왕자", "P", "smiling kindly"), ("ch-yprincess", "어린 공주", "R", "smiling kindly")]
NAME = {k: f for f, _, k, _ in CHARS}
A = [
 [("창가 장미 옆에 앉은 카이와 게르다", "GK", 3, "Sunny summer day. Two small old houses stand so close that their roofs almost touch. {G} and {K} sit side by side on a wooden balcony between the two attic windows, next to a wooden box full of red roses.", "2명 · 집 2채 · 빨간 장미"),
  ("장미를 보며 노래하는 두 친구", "GK", 2, "Close, happy view on the balcony. {G} and {K} hold hands and sing beside many blooming red roses.", "2명")],
 [("난롯가에서 이야기를 듣는 두 아이", "AGL", 3, "Snowy winter evening in a cozy room. {A} sits in an armchair by the fire and tells a story. {G} and {L} (without his cap) sit on the rug and listen. Snow falls outside the window.", "3명"),
  ("창밖의 커다란 눈송이를 보는 게르다", "G", 2, "Night. {G} stands at a frosty window and looks out with bright wide eyes. Outside, one very big beautiful snowflake sparkles in the dark blue sky among small ones.", "1명 · 큰 눈송이 1개")],
 [("하늘에서 깨진 이상한 거울", "", 3, "High in a cloudy evening sky, a big old round mirror with a dark twisted frame breaks into many tiny shining pieces, which float away on the wind like glitter. Far below is a small snowy town. No people, no monsters.", "사람 없음 · 거울 1개"),
  ("눈을 비비는 카이", "LG", 2, "Snowy balcony in the daytime. {L} rubs one eye with his hand, saying ouch. Two tiny glittering specks float near him. {G} in a brown winter cape leans toward him, worried. No blood, not hurt badly.", "2명 · 다친 곳 없음")],
 [("장미를 보고 찡그린 카이", "LG", 2, "Snowy winter day. Inside a cozy room; through the window behind them we see ONLY white snow, bare trees and snowy roofs (no green leaves outside). {L} crosses his arms and frowns at a pot of red roses. {G} stands beside him, surprised.", "2명 · 창밖은 하얀 눈(초록 나무 없음)"),
  ("썰매를 들고 나가는 카이, 혼자 남은 게르다", "LG", 3, "Snowy doorway. {L} walks away outside, pulling a small wooden sled by a rope. In front, {G} stands at the open door and looks at him sadly, one hand on her chest.", "2명 · 작은 썰매 1개")],
 [("커다란 하얀 썰매에 자기 썰매를 묶은 카이", "LQ", 3, "Snowy town square. A big elegant white sleigh pulled by one white horse rushes along. {Q} sits in it, seen from behind. {L} rides his small wooden sled tied with a rope behind the big sleigh, holding on tight.", "2명 · 큰 썰매 1대 · 작은 썰매 1대"),
  ("망토를 펼치는 눈의 여왕", "QL", 2, "Night, snowy field with soft falling snow. {Q} sits in her white sleigh and opens her long white cloak to {L}, who stands next to the sleigh and looks up at her. Quiet and mysterious, not scary.", "2명")],
 [("빨간 신발을 신는 게르다", "G", 3, "Spring morning at the front door with green buds and small flowers. {G} sits on the step and puts on a pair of bright red shoes with a determined smile. A small bag is beside her.", "1명 · 빨간 신발 1켤레"),
  ("작은 배를 타고 흘러가는 게르다", "G", 2, "Sunny spring river. {G}, wearing bright red shoes, sits alone in a small wooden boat floating down a gentle river between green banks with willow trees.", "1명 · 배 1척")],
 [("꽃밭 집에서 게르다를 맞는 할머니", "FG", 3, "A little cottage with colorful windows in a huge flower garden by the river. {F} opens her arms to welcome {G}, who wears bright red shoes. There are NO roses in the garden.", "2명 · 꽃밭에 장미 없음"),
  ("버찌를 먹으며 노는 게르다", "G", 2, "In the sunny flower garden, {G}, wearing bright red shoes, sits on the grass and happily eats red cherries from a bowl. Tulips, sunflowers and daisies all around, NO roses. Two butterflies.", "1명 · 장미 없음")],
 [("모자의 장미를 보고 놀란 게르다", "FG", 2, "Close view in the garden. {G} points at the ONE painted red rose on the straw hat of {F}, her mouth open: she remembers something!", "2명 · 모자에 장미 1송이"),
  ("꽃들에게 묻는 게르다", "G", 3, "{G}, wearing bright red shoes, bends down and talks to tall colorful flowers that lean gently in the wind. The flowers have NO faces. The garden gate is open behind her.", "1명 · 꽃에 얼굴 없음")],
 [("까마귀를 만난 게르다", "GO", 2, "Autumn path with orange leaves. {G}, wearing bright red shoes and a brown cape, crouches down to talk with {O}, who stands on a tree stump. A castle is far away.", "1명 · 까마귀 1마리"),
  ("성 안을 살금살금 걷는 게르다와 까마귀", "GO", 3, "Night inside a grand castle hall with moonlight from tall windows. {G}, wearing bright red shoes and a brown cape, tiptoes up a wide staircase with one finger on her lips. {O} hops beside her.", "1명 · 까마귀 1마리")],
 [("게르다를 안아 주는 어린 왕자와 공주", "PRG", 3, "Warm candle-lit castle room. {P} and {R} hug {G}, who wears bright red shoes. Everyone looks kind and moved.", "3명"),
  ("마차에서 손을 흔드는 게르다", "HPR", 2, "Snowy morning in front of the castle. {H} waves from the window of a small golden coach pulled by one brown horse. {P} and {R}, wrapped in warm cloaks, wave back.", "3명 · 게르다는 초록 외투")],
 [("게르다의 손을 잡은 산적 소녀", "BH", 3, "Snowy deep forest. A golden coach has stopped. {B} grins and grabs the hand of {H}, who looks surprised. Two funny grown-up robbers with fuzzy hats stand far behind. No weapons.", "아이 2명 + 뒤에 어른 2명 · 무기 없음"),
  ("이야기를 듣고 눈물이 고인 산적 소녀", "BH", 2, "Night in a cozy hideout with a small fire. {H} and {B} sit close together on straw under a blanket. {H} is talking; {B} has wet eyes.", "2명")],
 [("비둘기의 말을 듣는 두 소녀", "HB", 2, "Inside the hideout. A white-gray pigeon sits on a wooden beam and coos. {H} and {B} look up at it with wide eyes.", "2명 · 비둘기 1마리"),
  ("순록을 풀어 주는 산적 소녀", "BHD", 3, "Snowy dawn outside the hideout. {B} unties the rope of {D} and pats its neck. {H} hugs {B} from the side to say thank you.", "2명 · 순록 1마리")],
 [("오로라 아래를 달리는 순록과 게르다", "HD", 2, "Wide snowy land at night under beautiful green northern lights. {H} rides on the back of {D}, which runs fast through the snow.", "1명 · 순록 1마리"),
  ("따뜻한 수프를 받은 게르다", "NHD", 3, "Inside a small warm wooden hut with a stove. {N} gives a bowl of hot soup to {H}. {D} puts its head in through the open door.", "2명 · 순록 1마리")],
 [("얼음 성과 눈송이 병사들", "H", 2, "{H} stands small in front, seen from behind at an angle. Ahead is "+V+". A wall of big spinning snowflakes blocks the way. Exciting, not scary.", "1명 · 눈송이에 얼굴 없음"),
  ("노래로 길을 여는 게르다", "H", 3, "{H} sings with eyes closed and hands together. Her white breath turns into a soft golden light, and the big snowflakes move apart to make a path to "+V+".", "1명 · 부드러운 금빛")],
 [("얼음 퍼즐을 맞추는 카이", "L", 3, "Inside a huge quiet ice hall with pale blue light. {L} sits alone on the frozen floor and puts flat ice pieces together like a puzzle. His cheeks and hands are a little blue from the cold. No letters on the ice.", "1명 · 얼음에 글자 없음"),
  ("집이 기억나지 않는 카이", "L", 2, "Close view of {L} holding one ice piece and looking at it with a lost, puzzled face. The unfinished ice puzzle lies in front of him.", "1명")],
 [("카이를 꼭 안은 게르다", "HL", 2, "In the ice hall, {H} runs to {L} and hugs him tightly. He sits still and looks surprised.", "2명"),
  ("따뜻한 눈물에 녹는 마음", "HL", 3, "Close view. A warm shining tear of {H} falls on the chest of {L}, where a soft golden glow spreads. His cheeks turn pink again and he looks at her with a beginning smile.", "2명")],
 [("춤추는 얼음 조각들", "LH", 2, "In the ice hall, sparkling ice pieces float in the air around {L} and {H} and form ONE big snowflake shape. {L} laughs with happy tears.", "2명 · 큰 눈꽃 모양 1개 · 글자 없음"),
  ("집으로 보내 주는 눈의 여왕", "QHLD", 3, "At the open gate of the ice palace, morning light. {Q} smiles a little and points the way out. {H} and {L} sit together on the back of {D}, ready to go home.", "3명 · 순록 1마리")],
 [("봄이 온 집에 돌아온 두 친구", "GKA", 3, "Sunny spring day at the old houses with the roofs that almost touch. {G}, wearing bright red shoes, and {K} run hand in hand to the front door. {A} opens the door with joy. Red roses bloom in the window box.", "3명 · 겨울옷이 아니라 처음 옷"),
  ("할머니 품에 안긴 두 아이", "GKA", 2, "Happy ending. On the balcony full of red roses, {A} hugs {G} and {K} tightly, one in each arm. Golden evening light, everyone smiling.", "3명")],
]
REF = "https://ldk8302-cmyk.github.io/ainuri-explorers/art/tales/rapunzel/rapunzel-p08.webp"
def main():
    assert len(A) == len(PAGES)
    o = [f"# ❄️ 「{TITLE}」({TITLE_EN}) 그림 프롬프트 (뮤즈용)", "",
         "안데르센의 1844년 원작을 새로 쓴 책이에요. **영화 속 모습과 닮지 않게** 머리색 · 옷 · 성을 새로 정했어요. 뮤즈가 금발 땋은 머리나 파란 드레스, 눈사람을 그리면 다시 그려 달라고 해 주세요.", "", "## 만드는 순서",
         f"1. **캐릭터 {len(CHARS)}장**을 먼저 만들어요. 그림체 참고로 「라푼젤」 그림 `rapunzel-p08`을 함께 올려 주세요.",
         "2. **⭐ 장면 18장**(`snowqueen-p01` ~ `p18`)을 만들어요. 그림체 참고 1장과 그 장면에 나오는 캐릭터 그림을 함께 올려 주세요.",
         "3. **중간 그림 18장**(`p01b` ~ `p18b`)도 만들어요. 같은 쪽의 ⭐ 그림도 함께 올리면 장소와 옷이 똑같이 나와요.",
         "4. 크기는 모두 **정사각형 1024×1024**예요(줄이지 말고 그대로 올려 주세요). 머리나 발이 잘리거나, 글자가 있거나, 사람 수가 다르면 다시 그려 달라고 해 주세요.",
         "5. 게르다의 옷: 1~10쪽 ⭐는 주황 원피스, **10쪽 중간 그림부터 17쪽까지는 초록 겨울 외투**, 18쪽은 다시 주황 원피스예요. 빨간 신발은 6쪽부터 끝까지 신어요.", "",
         "그림체 참고: " + REF, "", f"## 1. 캐릭터 {len(CHARS)}장"]
    for f, ko, k, act in CHARS:
        more = {"H": " + `ch-gerda.png`(얼굴이 똑같게)", "L": " + `ch-kai.png`(얼굴이 똑같게)"}.get(k, "")
        o += ["", f"### `{f}.png` — {ko}", "- 함께 올릴 그림: 그림체 참고 1장" + more, "```", STYLE + "One full-body character, centered, plain white background: " + C[k] + ", " + act + "." + RULE, "```"]
    o += ["", "## 2. 장면"]
    for i, (pg, two) in enumerate(zip(PAGES, A), 1):
        assert sum(x[2] for x in two) == len(pg), i
        at = 0
        for j, (ko, who, n, en, chk) in enumerate(two):
            L = pg[at:at + n]; at += n
            assert all("{%s}" % w in en for w in who), (i, j, who)
            assert all(w in who for w in C if "{%s}" % w in en), (i, j)
            txt = en
            for w in C:  # 첫 번째만 자세히, 두 번째부터는 이름만
                a = "{%s}" % w
                if a in txt: x, y = txt.split(a, 1); txt = x + C[w] + y.replace(a, C[w].split(" (")[0].replace(" in winter clothes", ""))
            o += ["", f"### {'⭐ ' if not j else ''}`snowqueen-p{i:02d}{'b' if j else ''}.png` — {ko}", "- 이 그림에서 읽는 글: " + " / ".join(k for k, _ in L),
                  "- 함께 올릴 그림: 그림체 참고 1장" + "".join(f" + `{NAME[w]}.png`" for w in who) + (f" + `snowqueen-p{i:02d}.png`" if j else ""), "- 확인: " + chk, "```", STYLE + re.sub(r"(?<=\. )[a-z]", lambda m: m.group().upper(), txt[0].upper() + txt[1:]) + RULE, "```"]
    p = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "docs", "art", "prompts", "snowqueen.md")
    open(p, "w").write("\n".join(o) + "\n"); print("그림", len(CHARS) + sum(map(len, A)), "장")
if __name__ == "__main__": main()
