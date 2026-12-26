# 🎨 은혜 갚은 까치 그림 프롬프트(뮤즈용) → docs/art/prompts/magpie.md
#   python3 -B scripts/story/magpie_art.py
# ✅ 점검: 옛 조선 모습(기모노 · 도리이 · 중국 옷 금지) · 모든 장면에 계절 + 낮밤 + 창밖 · 구렁이는 우습고 무섭지 않게(송곳니 · 피 없음) · 까치 수 · 빈집은 늘 같은 초가집
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from magpie import PAGES, TITLE, TITLE_EN
from rapunzel_art import STYLE, RULE
K = "magpie"
BASE = STYLE
STYLE = BASE + "Setting: a Korean mountain long ago (Korean folk tale, Joseon era), NOT Japanese or Chinese. "
MAN = "the young man (a kind Korean scholar of about 20, friendly round face, no beard, clean white traditional Korean long coat with a thin blue cord belt, white trousers, straw shoes"
C = {
 "Y": MAN + ", a wide-brimmed black Korean horsehair hat called a gat, and ONE dark-blue cloth bundle tied on his back)",
 "N": MAN.replace("straw shoes", "white Korean cloth socks and NO shoes") + ", NO hat: his black hair is in a neat topknot with a thin black headband, no bundle on his back)",
 "M": "Mother Magpie (a Korean magpie: glossy black head and back, pure white belly and white shoulders, blue-green shine on the wings, long black tail, black beak, kind big eyes, ONE small pink azalea flower beside her head)",
 "F": "Father Magpie (a Korean magpie: glossy black head and back, pure white belly and white shoulders, blue-green shine on the wings, long black tail, black beak, a little bigger, a funny tuft of feathers on top of his head, NO flower)",
 "B": "small fluffy baby magpies with short tails, black heads, round white bellies and yellow beaks",
 "G": "a flock of magpies (Korean magpies: black heads and backs, pure white bellies and shoulders, blue-green shine on the wings, long black tails; NOT crows)",
 "S": "the big snake (one very long, thick, soft moss-green snake with a yellow belly and simple brown spots, big round eyes, thick grumpy eyebrows, funny rather than scary, no fangs, no clothes)",
}
E = "an old empty Korean straw-roofed cottage with clay walls, ONE paper-covered wooden door and ONE small square window"
I = "one small simple room inside the old Korean straw-roofed cottage: clay walls, yellow paper floor, ONE low wooden table with ONE small oil lamp, ONE open small square window; no plants, flowers or branches inside the room"
BELL = "ONE huge old Korean bronze temple bell hanging low under a small open Korean wooden bell pavilion with a dark tiled roof and four red-brown pillars; beside the bell ONE thick wooden log hangs on two ropes to strike the bell"
TREE = "ONE huge old green zelkova tree with ONE big round nest of twigs on a high branch"
DAY = "Bright sunny SPRING DAY: blue sky, fresh light-green leaves, pink azaleas. "
DUSK = "SPRING EVENING just after sunset: dark-blue sky, a bright full moon, first stars. No snow, no daylight. "
NIGHT = "SPRING NIGHT: dark-blue sky, bright full moon and stars, soft silver moonlight. No snow, no daylight. "
ROOM = "SPRING NIGHT, warm light of the oil lamp; through the window only a dark-blue night sky with the moon. No snow, no daylight. "
DAWN = "Very EARLY SPRING MORNING just before sunrise: dark-blue sky with a thin pink and orange line behind the mountains. No snow. "
SUN = "SPRING SUNRISE: golden morning light, pink and orange sky, pink azaleas. No snow. "
SUMMER = "Bright EARLY SUMMER DAY: blue sky, deep-green leaves, small white wild flowers. "
CHARS = [("ch-seonbi", "선비", "Y", "standing with a warm smile, one hand waving"), ("ch-mommagpie", "엄마 까치", "M", "standing, wings folded, gentle smile"), ("ch-dadmagpie", "아빠 까치", "F", "standing proudly, one wing on his chest"),
 ("ch-babymagpie", "새끼 까치", "b", "sitting with an open happy beak"), ("ch-magpies", "까치 친구들", "g", "standing close together and smiling"), ("ch-bigsnake", "구렁이", "S", "curled up in a neat pile with the head up, grumpy but funny")]
ONE = dict(C, b="ONE small fluffy baby magpie with a short tail, black head, round white belly and yellow beak", g="exactly three Korean magpies (black heads and backs, pure white bellies and shoulders, blue-green shine on the wings, long black tails; NOT crows)")
NAME = {"Y": "ch-seonbi", "N": "ch-seonbi", "M": "ch-mommagpie", "F": "ch-dadmagpie", "B": "ch-babymagpie", "G": "ch-magpies", "S": "ch-bigsnake"}
A = [
 [("방에서 책을 읽는 선비", "N", 2, "Bright SPRING MORNING seen through an open paper-covered door: green garden, sunshine. {N} sits on the yellow paper floor of a small neat Korean room and reads ONE open old book on a low wooden desk. The pages show only soft gray lines, no letters.", "1명 · 책에 글자 없음"),
  ("길을 떠나는 선비", "Y", 3, DAY + "{Y} walks cheerfully along a country path away from a small straw-roofed village toward a high green mountain.", "1명 · 갓 · 파란 보따리 1개")],
 [("진달래 핀 산길에서 소리를 듣는 선비", "Y", 2, DAY + "On a mountain path between many pink azaleas {Y} stops, puts one hand behind his ear and looks up to listen.", "1명"),
  ("큰 나무 위의 까치 둥지", "MFB", 3, DAY + "Close view of "+TREE+". Inside the nest sit exactly three {B}. {M} and {F} stand on the edge of the nest and call for help with open beaks.", "새끼 까치 3마리 · 엄마 · 아빠 = 모두 5마리")],
 [("나무를 오르는 구렁이", "S", 2, DAY + "{S} winds around the trunk of "+TREE+" and climbs up, licking its lips like a hungry child. The nest is high above, far from the snake. Funny, not scary.", "구렁이 1마리"),
  ("떨고 있는 새끼 까치와 지키는 부모", "MFB", 3, DAY + "Close view of the big round nest of twigs. Exactly three {B} hug each other and tremble. {M} and {F} spread their wings around them to protect them. No snake in this picture.", "새끼 까치 3마리 · 엄마 · 아빠 = 모두 5마리")],
 [("막대기로 땅을 두드리는 선비", "YS", 3, DAY + "Under the big old tree {Y} holds ONE long wooden stick and hits the GROUND with it, with a brave face. {S} is wrapped around the lower trunk and looks down at him in surprise. The stick does not touch the snake.", "선비 1명 · 막대기 1개 · 구렁이 1마리"),
  ("미끄러져 내려와 투덜대는 구렁이", "S", 2, DAY + "{S} has slid down and lies in a funny tangled pile at the foot of the big old tree, looks back over its body with puffed cheeks and grumbles.", "구렁이 1마리")],
 [("풀밭의 새끼 까치를 안아 올리는 선비", "Y", 4, DAY + "{Y} kneels in the green grass and gently holds exactly ONE small fluffy baby magpie (short tail, black head, round white belly, yellow beak) in both hands, smiling at it. The long stick lies on the ground. No snake.", "선비 1명 · 새끼 까치 1마리"),
  ("둥지에 새끼 까치를 넣어 주는 선비", "Y", 1, DAY + "{Y} stands safely on a thick low branch of "+TREE+" and puts ONE small fluffy baby magpie back into the nest, where exactly TWO other baby magpies wait with open beaks.", "선비 1명 · 새끼 까치 모두 3마리")],
 [("선비 위를 빙글빙글 도는 까치 부부", "YMF", 3, DAY + "Under the big old tree {Y} looks up and laughs. {M} and {F} fly in a happy circle above his head.", "선비 1명 · 까치 2마리"),
  ("손을 흔들며 길을 가는 선비", "YMF", 2, DAY + "{Y} walks away on the mountain path, looks back and waves. {M} and {F} sit side by side on a branch and wave with one wing each.", "선비 1명 · 까치 2마리")],
 [("캄캄해진 산길의 선비", "Y", 3, DUSK + "{Y} stands alone on a dark mountain path between tall pine trees and looks for a place to sleep. ONE brown owl sits on a branch. Quiet and mysterious, not scary.", "선비 1명 · 부엉이 1마리"),
  ("달빛 아래 빈집과 산꼭대기의 종", "Y", 2, DUSK + "Wide view. {Y}, small and seen from behind, looks at "+E+" in a clearing. High above on the top of the mountain stands a small open Korean bell pavilion with one big bell, clearly visible in front of the full moon.", "선비 1명 · 초가집 1채 · 산꼭대기의 종")],
 [("빈집의 문을 여는 선비", "Y", 3, NIGHT + "{Y} carefully slides open the paper-covered wooden door of "+E+" and looks inside.", "선비 1명"),
  ("주먹밥을 남겨 두고 잠든 선비", "N", 2, ROOM + "In "+I+". {N} sleeps peacefully on his side under a simple blue-gray blanket. On the low table lies ONE plain round white rice ball (no seaweed) on a green leaf. His black hat and blue bundle are beside the wall.", "선비 1명 · 주먹밥 1개")],
 [("몸이 답답해서 눈을 뜬 선비", "NS", 3, ROOM + "In "+I+". {S} is wrapped loosely around the body of {N}, like a thick green blanket roll; his head, shoulders and feet are free. He has just opened his eyes and looks very surprised. The snake looks at him with a pouting face. Funny, not scary, he is not hurt.", "선비 1명 · 구렁이 1마리 · 아프지 않은 모습"),
  ("얼굴을 마주 본 선비와 구렁이", "NS", 2, ROOM + "Close view. The face of {N} and the face of {S} look at each other, nose to nose. The snake raises one eyebrow; the young man remembers and opens his mouth in an O.", "선비 1명 · 구렁이 1마리")],
 [("미안하다고 말하는 선비", "NS", 3, ROOM + "In "+I+". {N} sits on the floor with {S} wrapped loosely around his body and speaks kindly to it. The snake listens with puffed cheeks and rubs its empty belly with the tip of its tail.", "선비 1명 · 구렁이 1마리"),
  ("꼬리로 산꼭대기의 종을 가리키는 구렁이", "NS", 2, ROOM + "{S}, still wrapped loosely around {N}, points with the tip of its tail through the open small square window. Far away on the mountaintop we see the small bell pavilion with one bell in the moonlight.", "선비 1명 · 구렁이 1마리 · 창밖의 종")],
 [("창밖의 종을 바라보는 선비", "N", 3, ROOM + "Close view from the side. {N} looks out of the open small square window at the far mountaintop with the small bell pavilion in the moonlight. Worried but calm. Only a small part of the moss-green snake body is around his waist.", "선비 1명 · 창밖의 종"),
  ("창가에서 이야기를 들은 아빠 까치", "F", 2, NIGHT + "Seen from outside the cottage. {F} sits on the sill of the small square window, which glows warm yellow, and opens his beak and wings in surprise.", "까치 1마리")],
 [("까치들을 깨우는 아빠 까치", "FG", 3, NIGHT + "In a pine forest {F} flies in front of the branches and calls loudly. {G}, about eight birds, wake up on the branches: some yawn, some rub their eyes with a wing.", "아빠 까치 1마리 + 까치 여덟 마리쯤"),
  ("달빛 속으로 날아오르는 까치들", "G", 2, NIGHT + "{G}, about ten birds, fly up together over the dark pine forest, in front of a huge round full moon. Bright white bellies, beautiful and hopeful.", "까치 열 마리쯤 · 보름달")],
 [("커다란 종을 쪼는 엄마 까치", "MG", 2, NIGHT + "On the mountaintop: "+BELL+". {M} flies in front of the bell and pecks it with her beak; the bell is much bigger than she is. {G}, about six birds, watch from the wooden railing.", "종 1개 · 엄마 까치 1마리 + 까치 여섯 마리쯤"),
  ("다 같이 줄을 문 까치들", "MFG", 3, NIGHT + "On the mountaintop: "+BELL+". {M}, {F} and {G}, about eight birds, hold the ropes of the hanging wooden log in their beaks and pull it back together, wings flapping hard. Teamwork.", "종 1개 · 통나무 1개 · 까치 열 마리쯤")],
 [("종소리에 눈이 동그래진 구렁이", "SN", 3, ROOM + "In "+I+". {S}, wrapped loosely around {N}, lifts its head with huge round surprised eyes and looks toward the window. The young man looks up with hope and begins to smile.", "선비 1명 · 구렁이 1마리"),
  ("지쳐도 멈추지 않는 까치들", "MG", 2, NIGHT + "At the bell on the mountaintop: "+BELL+". Close view of {M} and {G}, about six birds, with tired but brave faces and small drops of sweat, pulling the rope with their beaks. No injuries.", "종 1개 · 까치 일곱 마리쯤 · 다치지 않음")],
 [("마지막 힘을 모은 까치들", "FG", 3, DAWN + "On the mountaintop: "+BELL+". The log hits the bell and soft golden rings of light spread out from it. {F} and {G}, about eight birds, let go of the rope and lean back with all their strength.", "종 1개 · 까치 아홉 마리쯤"),
  ("해돋이에 기뻐하는 까치들", "G", 2, SUN + "The big golden sun rises over green mountains. {G}, about eight birds, jump and dance happily around the big bronze bell under the small open Korean bell pavilion with their wings in the air.", "종 1개 · 까치 여덟 마리쯤 · 해")],
 [("몸을 풀어 주는 구렁이", "NS", 2, SUN + "In "+I+"; golden morning sun shines through the window and the lamp is out. {S} has let go and lies in a loose circle on the floor beside {N}, who stretches both arms with a happy face and is completely free.", "선비 1명 · 구렁이 1마리 · 아침 햇빛"),
  ("구렁이에게 주먹밥을 주는 선비", "NS", 3, SUN + "In front of "+E+". {N} kneels and offers ONE plain round white rice ball (no seaweed) on a green leaf with both hands. {S} opens its mouth with a big happy shy smile and pink cheeks.", "선비 1명 · 구렁이 1마리 · 주먹밥 1개")],
 [("산꼭대기로 달려간 선비", "YG", 3, SUN + "On the mountaintop: "+BELL+". {Y} runs up the last stone steps with open arms. {G}, about eight birds, sit close together beside the bell, tired and smiling.", "선비 1명 · 종 1개 · 까치 여덟 마리쯤"),
  ("까치들의 날개를 쓰다듬는 선비", "YMF", 2, SUN + "{Y} sits on a stone step beside the big bronze bell. {M} sits on his knee and he gently pats her wing; {F} leans on his arm with closed happy eyes.", "선비 1명 · 까치 2마리")],
 [("까치 가족을 다시 찾아온 선비", "YB", 3, SUMMER + "Under "+TREE+" {Y} looks up with a big smile. Exactly three {B}, now a little bigger with longer tails, fly around him for the first time.", "선비 1명 · 어린 까치 3마리"),
  ("함께 웃는 선비와 까치 가족", "YMFB", 2, SUMMER + "Happy ending. {Y} sits under the big old green tree and laughs. {M} sits on his left shoulder, {F} on his right shoulder, and exactly three {B} sit on his knees. Far behind on the mountaintop stands the small bell pavilion.", "선비 1명 · 까치 모두 5마리")],
]
REF = "https://ldk8302-cmyk.github.io/ainuri-explorers/art/tales/patjuk/patjuk-p01.webp"
SEASON = r"SPRING|SUMMER"
def main():
    assert len(A) == len(PAGES)
    n = len(CHARS)
    o = [f"# 🐦 「{TITLE}」({TITLE_EN}) 그림 프롬프트 (뮤즈용)", "",
         "입으로 전해 온 우리 옛이야기를 새로 쓴 책이에요. **옛날 우리나라 산골의 봄**이에요. 뮤즈가 일본 · 중국 옷이나 집을 그리거나, 까치를 온몸이 까만 까마귀로 그리면 다시 그려 달라고 해 주세요(까치는 배와 어깨가 하얘요).", "", "## 하루의 흐름(그림마다 꼭 확인해 주세요)",
         "- 1~6쪽: 봄, 밝은 낮", "- 7~14쪽: 봄, 달 밝은 밤", "- 15쪽 ⭐: 해 뜨기 바로 전 새벽 → 15쪽 b ~ 17쪽: 해돋이 아침", "- 18쪽: 초여름, 밝은 낮", "- **눈은 한 번도 오지 않아요**", "", "## 만드는 순서",
         f"1. **캐릭터 {n}장**을 먼저 만들어요. 그림체 참고로 「팥죽 할멈」 그림 `patjuk-p01`을 함께 올려 주세요.",
         "2. **⭐ 장면 18장**(`magpie-p01` ~ `p18`)을 만들어요. 그림체 참고 1장과 그 장면에 나오는 캐릭터 그림을 함께 올려 주세요.",
         "3. **중간 그림 18장**(`p01b` ~ `p18b`)도 만들어요. 같은 쪽의 ⭐ 그림도 함께 올리면 장소와 옷이 똑같이 나와요.",
         "4. 크기는 모두 **정사각형 1024×1024**예요(줄이지 말고 그대로 올려 주세요). 머리나 발이 잘리거나, 글자가 있거나, 수가 다르면 다시 그려 달라고 해 주세요.",
         "5. 방 안 장면은 `magpie-p08b`를, 종이 나오는 장면은 `magpie-p13`을 함께 올리면 방과 종이 똑같이 나와요. **그래서 이 두 장을 먼저 그리면 편해요.**",
         "6. 올리는 곳: `public/art/tales/magpie/`", "", "그림체 참고: " + REF, "", f"## 1. 캐릭터 {n}장"]
    for f, ko, k, act in CHARS:
        o += ["", f"### `{f}.png` — {ko}", "- 함께 올릴 그림: 그림체 참고 1장", "```", BASE + "Full-body character picture, centered, plain white background: " + ONE[k] + ", " + act + "." + RULE, "```"]
    o += ["", "## 2. 장면"]
    for i, (pg, two) in enumerate(zip(PAGES, A), 1):
        assert sum(x[2] for x in two) == len(pg), i
        at = 0
        for j, (ko, who, cnt, en, chk) in enumerate(two):
            L = pg[at:at + cnt]; at += cnt
            assert re.search(SEASON, en), ("계절 없음", i, j)
            assert all("{%s}" % w in en for w in who) and all(w in who for w in C if "{%s}" % w in en), (i, j)
            txt = en
            for w in C:
                a = "{%s}" % w
                if a in txt: x, y = txt.split(a, 1); txt = x + C[w] + y.replace(a, C[w].split(" (")[0])
            me = f"{K}-p{i:02d}{'b' if j else ''}"
            more = [r for r, on in (("magpie-p08b", I in en), ("magpie-p13", BELL in en)) if on and r != me and r != f"{K}-p{i:02d}"]
            o += ["", f"### {'⭐ ' if not j else ''}`{me}.png` — {ko}", "- 이 그림에서 읽는 글: " + " / ".join(k for k, _ in L),
                  "- 함께 올릴 그림: 그림체 참고 1장" + "".join(f" + `{NAME[w]}.png`" for w in who) + (f" + `{K}-p{i:02d}.png`" if j else "") + "".join(f" + `{m}.png`" for m in more), "- 확인: " + chk, "```", STYLE + re.sub(r"(?<=\. )[a-z]", lambda m: m.group().upper(), txt[0].upper() + txt[1:]) + RULE, "```"]
    p = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "docs", "art", "prompts", K + ".md")
    open(p, "w").write("\n".join(o) + "\n"); print("그림", n + sum(map(len, A)), "장")
if __name__ == "__main__": main()
