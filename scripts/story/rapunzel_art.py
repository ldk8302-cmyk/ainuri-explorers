# 🎨 라푼젤 그림 프롬프트(뮤즈용) → docs/art/prompts/rapunzel.md
#   python3 -B scripts/story/rapunzel_art.py
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rapunzel import PAGES, TITLE, TITLE_EN
STYLE = ("Children's picture book illustration, square 1:1 (1024x1024). Match the drawing style of the attached style reference picture exactly: soft colored pencil and gouache texture, warm brown outlines, gentle warm light, expressive storybook faces whose feeling exactly fits the story moment. "
         "Only copy the STYLE of the reference, not its characters. ")
RULE = (" Keep all heads, hands and feet fully inside the frame with some space above the heads and below the feet. The top right corner is a natural part of the background. No text, no letters, no numbers, no speech bubbles, no borders, no logos. "
        "Original character designs only; do not copy any movie or cartoon character.")
C = {
 "R": "Rapunzel (a kind girl of about 16, warm copper-red hair in ONE very long thick braid tied with small green cloth strips, brown eyes, freckles, moss-green long dress with a cream apron, simple brown shoes)",
 "S": "Rapunzel (a kind girl of about 16, warm copper-red hair cut SHORT to her chin, brown eyes, freckles, moss-green long dress with a cream apron, simple brown shoes)",
 "W": "the witch (a tall old woman, gray hair in a round bun, long nose, dark teal dress, brown shawl with a leaf pattern, grumpy but not scary)",
 "P": "the prince (a friendly boy of about 17, short curly black hair, light brown skin, mustard-yellow tunic, dark blue cape, brown boots, NO crown)",
 "M": "Mom (a gentle woman, brown hair under a white kerchief, rose-pink dress)",
 "D": "Dad (a kind man, short brown beard, white shirt, brown vest, gray pants)",
}
T = "a tall round tower of pale gray stone with ivy, a brown pointed roof and only ONE small window at the very top, NO door and NO stairs"
CHARS = [("ch-rapunzel", "라푼젤(긴 머리)", "R", "smiling, holding the end of her long braid"), ("ch-rapunzel2", "라푼젤(짧은 머리)", "S", "smiling and singing, one hand on her chest"),
         ("ch-rwitch", "마녀", "W", "hands on hips"), ("ch-rprince", "왕자", "P", "waving kindly"), ("ch-rmom", "엄마", "M", "hands together, smiling"), ("ch-rdad", "아빠", "D", "holding a bunch of green lettuce")]
# 쪽마다: (한국어 요약, 나오는 사람, 읽는 줄 수, 영어 장면, 확인할 것), 둘째 줄은 중간 그림(b)
A = [
 [("창가에서 담 너머 채소밭을 보는 엄마 아빠 ⭐표지로도 써요", "MD", 3, "Daytime. Inside a small cozy cottage, {M} with a round pregnant belly and {D} stand at an open window, seen from behind at an angle so both smiling faces show. Outside is a high stone wall around a neat garden with rows of bright green lettuce.", "2명 · 담이 높음"),
  ("상추를 가리키는 엄마", "M", 2, "Close view of {M} with a round pregnant belly leaning on the window sill, pointing happily at bright green lettuce behind a high stone wall. A small crooked witch's house is far in the background.", "1명")],
 [("침대에 앉아 부탁하는 엄마", "MD", 2, "Evening in the cottage bedroom. {M} with a round pregnant belly sits in bed under a quilt, looking a little tired. {D} sits beside the bed and holds her hand kindly.", "2명"),
  ("밤에 상추를 뽑는 아빠와 뒤의 그림자", "D", 3, "Night with a big moon. {D} kneels in the garden beside the high stone wall, holding a handful of green lettuce, eyes wide. Behind him a large soft shadow of a tall woman with a bun falls on the wall. Playful, not scary.", "아빠 1명 · 그림자만")],
 [("화내는 마녀와 사과하는 아빠", "WD", 3, "Moonlit garden. {W} stands on the left pointing one finger. {D} stands on the right, bowing his head and holding the lettuce with both hands. They are both adults; the witch is a little taller.", "2명"),
  ("약속하는 장면", "WD", 2, "Closer view in the moonlit garden. {W} hands a bunch of lettuce back to {D}, who nods with a worried face.", "2명 · 상추 1다발")],
 [("아기를 안은 엄마 아빠, 문가의 마녀", "MDW", 3, "Morning in the cottage. {M} (no pregnant belly) holds a tiny newborn baby in a green blanket. {D} has his arm around her. {W} stands at the open door, her shawl blowing in the wind.", "어른 3명 + 아기 1명"),
  ("아기에게 속삭이는 엄마 아빠", "MD", 2, "Close, tender view. {M} and {D} bend over a tiny sleeping newborn baby with a little copper-red hair in a green blanket. Warm golden light, loving smiles.", "2명 + 아기")],
 [("노래하는 어린 라푼젤", "", 2, "Sunny garden. A little girl of about 7 with a long copper-red braid down to the ground, freckles, a small moss-green dress and a cream apron, sings happily with her arms open among green lettuce rows. Two small brown birds listen.", "아이 1명 · 새 2마리"),
  ("숲속 탑에 도착", "RW", 3, "Deep green forest. In the middle stands "+T+". {R} and {W} stand small at the bottom, looking up at it.", "문 없음 · 계단 없음 · 창문 1개")],
 [("탑 아래에서 부르는 마녀", "W", 2, "At the bottom of "+T+", {W} looks up and calls with one hand beside her mouth, a basket on her arm. Low angle view.", "문 없음"),
  ("머리카락을 내리는 라푼젤", "RW", 3, "View of "+T+". {R} leans out of the top window smiling, her very long copper-red braid hanging all the way down to the ground. {W} climbs up the braid halfway.", "땋은 머리 1줄이 땅까지")],
 [("새들에게 빵을 나누어 주는 라푼젤", "R", 3, "Inside a round stone tower room with a small bed and a rug. {R} sits by the window giving bread crumbs to three small brown birds on the window sill. Green hills are far away. The long braid lies in loops on the floor.", "1명 · 새 3마리"),
  ("창가에서 노래하는 라푼젤", "R", 2, "Outside view close to the tower window at sunset. {R} sits at the window with eyes closed, singing. Soft orange sky over the forest.", "1명")],
 [("노래를 듣는 왕자", "P", 2, "Sunny forest path. {P} stops walking and puts one hand behind his ear to listen, smiling with wonder.", "1명 · 왕관 없음"),
  ("탑을 올려다보는 왕자", "P", 3, "{P} stands small at the bottom of "+T+", looking up and scratching his head.", "1명 · 문 없음")],
 [("나무 뒤에 숨은 왕자, 부르는 마녀", "PW", 2, "Evening forest. In front, {P} hides behind a big tree on the left. Far on the right, {W} stands under "+T+" and calls up.", "2명"),
  ("눈이 동그래진 왕자", "PW", 3, "Close view of {P} peeking from behind a tree with big round eyes and a smile. In the background {W} climbs a long copper-red braid up the tower.", "2명 · 왕자가 크게")],
 [("탑 아래에서 부르는 왕자", "P", 2, "Morning. {P} stands under "+T+", calling up with both hands around his mouth. A very long copper-red braid is coming down from the window.", "1명"),
  ("방에서 처음 만난 두 사람", "RP", 3, "Inside the round tower room. {P} has just come in at the window and bows politely with one hand on his chest. {R} stands a few steps away, surprised, both hands near her mouth.", "2명 · 떨어져 서 있음")],
 [("바다 이야기를 들려주는 왕자", "RP", 3, "Inside the round tower room. {P} and {R} sit on the rug facing each other. {P} opens his arms wide telling a story. Above them is a soft dreamy picture of a blue sea and a busy market.", "2명"),
  ("털실 사다리 생각", "R", 2, "Close view of {R} with a bright idea face, holding up one ball of cream-colored yarn in her hand.", "1명 · 털실 1뭉치")],
 [("밤에 사다리를 뜨는 라푼젤", "R", 3, "Night in the round tower room, candle light. {R} sits on the bed and makes a ladder from thick cream-colored yarn with her hands. Yarn balls in a basket.", "1명"),
  ("길어진 사다리를 들어 보는 라푼젤", "R", 2, "Early morning light. {R} proudly holds up a long cream-colored yarn ladder with clear steps; the rest of it lies in a pile on the floor.", "사다리 모양이 또렷하게")],
 [("깜빡 말해 버린 라푼젤", "RW", 3, "Inside the round tower room. {R} covers her mouth with both hands: oops! {W} stands beside her with a red, surprised face.", "2명"),
  ("사다리를 찾은 마녀", "RW", 2, "{W} pulls a long cream-colored yarn ladder out from under the bed. {R} stands behind her, looking worried.", "2명 · 침대 1개")],
 [("짧아진 머리의 라푼젤", "SW", 2, "Inside the round tower room. {W} holds the long cut copper-red braid. {S} touches her short hair, with wet eyes. No scissors pointing at anyone. Gentle mood.", "라푼젤 머리는 짧게 · 땋은 머리는 마녀 손에"),
  ("용기 있게 말하는 라푼젤", "S", 3, "{S} stands tall with a brave face and one hand on her heart. Behind her, the open window shows a wide golden field and blue hills.", "1명 · 짧은 머리")],
 [("탑에서 마녀를 만난 왕자", "PW", 2, "Evening. Inside the round tower room {P} climbs in at the window and looks surprised. {W} stands with folded arms.", "2명 · 라푼젤 없음"),
  ("덤불에 앉아 눈을 비비는 왕자", "P", 3, "Evening at the bottom of the tower. {P} sits in a soft green bush with some leaves in his hair, rubbing his eyes with the back of one hand. Not hurt, no blood.", "1명 · 다친 곳 없음")],
 [("냇물을 건너는 왕자", "P", 2, "Autumn forest with red and yellow leaves. {P} walks carefully over stepping stones in a small stream with a wooden walking stick, eyes half closed.", "1명"),
  ("노래를 듣고 달려가는 왕자", "P", 3, "Golden autumn field. {P} runs with a hopeful smile and one hand stretched out. The wind blows leaves around him. A tiny cottage is far away.", "1명")],
 [("다시 만나 꼭 안은 두 사람", "SP", 3, "In front of a small wooden cottage in a golden field, {S} and {P} hug tightly like dear friends, both smiling with happy tears.", "2명 · 짧은 머리"),
  ("맑아진 왕자의 눈", "SP", 2, "Close view of the faces of {S} and {P} looking at each other. His brown eyes are bright and clear, with small sparkles of light around them.", "2명")],
 [("엄마 아빠를 다시 만난 라푼젤, 멀리 사과하는 마녀", "SMDW", 3, "Sunny day in front of a small cottage. {S} hugs {M} and {D}, everyone smiling. A few steps away, {W} bows her head and holds out a basket of green lettuce as a sorry gift.", "4명 · 왕자 없음"),
  ("모두 함께 노래하는 끝 장면", "SPMDW", 2, "Happy ending in a flower field under a wide blue sky. {S} sings in the middle with her short hair blowing in the wind. {P}, {M}, {D} and {W} stand around her and clap, smiling.", "정확히 5명")],
]
NAME = {"R": "ch-rapunzel", "S": "ch-rapunzel2", "W": "ch-rwitch", "P": "ch-rprince", "M": "ch-rmom", "D": "ch-rdad"}
def main():
    assert len(A) == len(PAGES)
    o = [f"# 🌿 「{TITLE}」({TITLE_EN}) 그림 프롬프트 (뮤즈용)", "",
         "그림 형제의 1812년 원작을 새로 쓴 책이에요. **영화 속 모습과 닮지 않게** 머리색 · 옷 · 탑을 새로 정했어요.", "", "## 만드는 순서",
         "1. **캐릭터 6장**을 먼저 만들어요. 그림체 참고로 앱의 「신데렐라」 그림 `cinderella-p02.png`를 함께 올려 주세요.",
         "2. **⭐ 장면 18장**(`rapunzel-p01` ~ `p18`)을 만들어요. 그림체 참고 1장과 그 장면에 나오는 캐릭터 그림을 함께 올려 주세요.",
         "3. 마음에 들면 **중간 그림 18장**(`p01b` ~ `p18b`)도 만들어요. 같은 쪽의 ⭐ 그림도 함께 올리면 장소와 옷이 똑같이 나와요.",
         "4. 크기는 모두 **정사각형**(바다 · 공룡 책과 같아요). 머리나 발이 잘리거나, 글자가 있거나, 사람 수가 다르면 다시 그려 달라고 해 주세요.", "",
         "그림체 참고: https://ldk8302-cmyk.github.io/ainuri-explorers/art/tales/cinderella/cinderella-p02.webp", "", "## 1. 캐릭터 6장"]
    for f, ko, k, act in CHARS:
        o += ["", f"### `{f}.png` — {ko}", "- 함께 올릴 그림: 그림체 참고 1장" + (" + `ch-rapunzel.png`(얼굴이 똑같게)" if k == "S" else ""), "```", STYLE + "One full-body character, front view, centered, plain white background: " + C[k] + ", " + act + "." + RULE, "```"]
    o += ["", "## 2. 장면"]
    for i, (pg, two) in enumerate(zip(PAGES, A), 1):
        assert sum(x[2] for x in two) == len(pg), i
        at = 0
        for j, (ko, who, n, en, chk) in enumerate(two):
            L = pg[at:at + n]; at += n
            o += ["", f"### {'⭐ ' if not j else ''}`rapunzel-p{i:02d}{'b' if j else ''}.png` — {ko}", "- 이 그림에서 읽는 글: " + " / ".join(k for k, _ in L),
                  "- 함께 올릴 그림: 그림체 참고 1장" + "".join(f" + `{NAME[w]}.png`" for w in who) + (f" + `rapunzel-p{i:02d}.png`" if j else ""), "- 확인: " + chk, "```", STYLE + en.format(**C) + RULE, "```"]
    p = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "docs", "art", "prompts", "rapunzel.md")
    open(p, "w").write("\n".join(o) + "\n"); print("그림", len(CHARS) + sum(map(len, A)), "장")
if __name__ == "__main__": main()
