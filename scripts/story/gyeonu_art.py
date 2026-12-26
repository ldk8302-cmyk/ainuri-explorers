# 🎨 견우와 직녀 그림 프롬프트(뮤즈용) → docs/art/prompts/gyeonu.md
#   python3 -B scripts/story/gyeonu_art.py
# ✅ 점검: 우리나라 옛 한복(중국 선녀 옷 · 고리 머리 · 기모노 금지) · 장면마다 계절 + 낮밤 + 땅(구름 나라인지 땅인지)
#   은하수: 견우 = 오른쪽(동쪽) 강가, 직녀 = 왼쪽(서쪽) 강가 · 베 짜는 정자 안은 버선 · 새 다리는 까치 + 까마귀(진짜 새 모습) · 앞 그림에 있던 물건(분홍 천 · 꽃목걸이) 이어짐
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gyeonu import PAGES, TITLE, TITLE_EN
from rapunzel_art import STYLE, RULE
K = "gyeonu"
BASE = STYLE
KOR = "traditional old Korean hanbok clothes with short tied jackets, NOT Chinese robes with long flowing sleeves or floating scarves, NOT Japanese kimono"
STYLE = BASE + "Setting: an old Korean folk tale about the star lovers in the sky, " + KOR + ". "
J = "Jiknyeo (a kind Korean woman of about 20, round friendly face, rosy cheeks, black hair parted in the middle and tied in ONE long braid down her back with a golden ribbon, no hair loops, soft-pink hanbok jacket with a white collar, long full lavender hanbok skirt, "
C = {
 "J": J + "white socks and pink cloth shoes)", "S": J + "white Korean cloth socks and NO shoes)",
 "G": "Gyeonu (a cheerful strong Korean man of about 22, sun-tanned friendly face, no beard, black hair in a neat topknot with a plain green headband, dark-green hanbok vest over a white hanbok jacket, light-brown hanbok trousers, white socks and straw shoes)",
 "K": "the Sky King (a gentle round Korean king of about 60, long gray beard, warm eyes, deep-blue Korean royal robe with plain golden trim, black Korean king's hat, black boots)",
 "O": "the big cow (ONE big gentle golden-brown Korean cow, two short curved horns, soft brown eyes, a small brass bell on a rope around its neck)",
 "P": "sky people (Korean men and women in simple hanbok clothes of white, mint, pale yellow and light blue)",
 "M": "the magpie (ONE Korean magpie, a real bird: black head and back, white belly and white shoulders, long blue-green shining tail, friendly eyes, no clothes)",
 "R": "the crow (ONE round all-black crow, a real bird: black feathers with a soft blue shine, black beak, friendly eyes, no clothes)",
 "A": "a little brown rabbit and a little red-brown squirrel with a bushy tail (real small animals, no clothes)",
 "T": "a little girl of about 6 (short black hair with a red ribbon, yellow hanbok jacket, red hanbok skirt) and her grandmother (gray hair in a low bun, white hanbok jacket, light-green hanbok skirt)",
}
FULL = {}; SOCK = ""
LAND = "the sky country: the ground is soft white fluffy clouds with green grass meadows on top"
PAV = "Jiknyeo's weaving place: ONE small open wooden Korean pavilion with a gray tiled roof and a clean wooden floor, standing on a big white cloud; inside stands ONE simple old wooden Korean weaving loom with half-finished cloth. Nobody wears shoes on the wooden floor"
FIELD = "Gyeonu's field: a wide green meadow on the clouds with many small white and yellow star-shaped flowers and ONE low wooden fence"
GARD = "the King's garden: a round flower garden on the clouds with a low stone wall; far behind it ONE Korean palace with a curved gray tiled roof and red wooden posts"
RIVER = "the Star River: ONE very wide shining river made of thousands of blue-white stars, flowing through the deep-blue sky between two cloud banks"
BRIDGE = "ONE long gently curved bridge made only of hundreds of living magpies (black and white) and crows (all black), side by side and wing to wing, high over the Star River"
EARTH = "On the earth far below the sky: a small old Korean village with straw-roofed houses, rice fields and green mountains"
SPR = "Bright SPRING DAY in the sky country: soft light-blue sky, a few pale stars even by day, pink blossoms. No snow, no autumn leaves. "
SUM = "Bright SUMMER DAY in the sky country: light-blue sky, a few pale stars even by day, fresh green grass. No snow, no autumn leaves. "
NIG = "Clear SUMMER NIGHT in the sky: deep-blue sky full of stars, soft bright moonlight, everything easy to see and cozy. No snow. "
RAIN = "Gray SUMMER EVENING with heavy rain on the earth, fresh green trees, not scary, no lightning. No snow. "
CHARS = [("ch-jiknyeo", "직녀", "J", "standing with a warm smile and holding a folded pink cloth"), ("ch-gyeonu", "견우", "G", "standing with a big smile and holding a bunch of green grass"),
 ("ch-skyking", "하늘나라 임금님", "K", "standing and smiling, one hand on his long gray beard"), ("ch-bigcow", "누렁이", "O", "standing sideways and looking at us happily"),
 ("ch-skypeople", "하늘나라 사람들", "p", "standing close together and smiling"), ("ch-starmagpie", "까치", "M", "standing sideways, one wing a little open, looking brave"), ("ch-starcrow", "까마귀", "R", "standing sideways and looking kind"),
 ("ch-starbirds", "까치와 까마귀", "b", "standing side by side, wing to wing, and smiling"), ("ch-rainpals", "토끼와 다람쥐", "A", "sitting side by side and looking up with curious eyes"), ("ch-starkids", "별 보는 아이와 할머니", "T", "standing hand in hand; the girl points up")]
ONE = dict(C, p="exactly three sky people (one woman in mint and white, one man in light blue, one woman in pale yellow; simple hanbok clothes)", b="exactly two birds: ONE Korean magpie (black and white, long blue-green tail) and ONE all-black crow, real birds without clothes")
NAME = {"J": "ch-jiknyeo", "S": "ch-jiknyeo", "G": "ch-gyeonu", "K": "ch-skyking", "O": "ch-bigcow", "P": "ch-skypeople", "M": "ch-starmagpie", "R": "ch-starcrow", "A": "ch-rainpals", "T": "ch-starkids"}
A = [
 [("베틀 앞에 앉은 직녀", "S", 3, SPR + "Wide view of "+PAV+". {S} sits at the loom and weaves shining cloth with a happy smile. Rolls of colorful cloth lie beside her.", "1명 · 버선 · 베틀 1개"),
  ("노을과 무지개가 되는 옷감", "S", 2, SPR + "Close view in "+PAV+". {S} holds up a long pink cloth with both hands and smiles. The far end of the cloth floats out into the sky and softly turns into a pink sunset cloud; ONE rainbow shines behind it.", "1명 · 버선 · 분홍 천 · 무지개 1개")],
 [("들판에서 소를 돌보는 견우", "GO", 3, SPR + "Wide view of "+FIELD+". {G} gives a handful of green grass to {O} and pats its neck. Exactly three smaller brown cows eat grass far behind.", "견우 · 누렁이 + 뒤에 작은 소 3마리"),
  ("꼬리를 흔드는 누렁이와 별꽃", "GO", 2, SPR + "In "+FIELD+". {G} waters the tall star flowers with ONE wooden bucket and laughs. {O} stands beside him and swishes its tail.", "견우 · 누렁이 · 물통 1개")],
 [("바람에 날아간 분홍 옷감", "JO", 3, SPR + "In "+FIELD+". A strong wind blows ONE long pink cloth over the meadow. It has just landed on the horns of {O}, who looks up at it in surprise. {J} runs after it with one arm stretched out.", "직녀 · 누렁이 · 뿔에 걸린 분홍 천 1개"),
  ("마주 보고 웃는 견우와 직녀", "GJO", 2, SPR + "In "+FIELD+". {O} stands in the middle and wears the pink cloth over its horns like a funny hat. On the right {G} and on the left {J} look at each other and laugh.", "2명 + 누렁이 · 분홍 천 1개")],
 [("딸기를 나누는 두 사람", "JG", 2, SPR + "In "+FIELD+". {J} and {G} sit side by side on the grass. Between them stands ONE small basket of red strawberries; she gives him ONE strawberry with a smile.", "2명 · 딸기 바구니 1개"),
  ("별꽃 목걸이", "GJ", 3, SPR + "Close view in "+FIELD+". {G} gently puts ONE necklace of small white and yellow star flowers around the neck of {J}. Both blush and smile. Pink petals float in the air.", "2명 · 꽃목걸이 1개")],
 [("축하해 주는 임금님", "KJG", 2, SPR + "In front of ONE Korean palace with a curved gray tiled roof and red wooden posts on the clouds. {K} opens both arms and laughs happily. {J}, who wears ONE necklace of star flowers, and {G} stand in front of him hand in hand and bow a little.", "3명 · 직녀는 꽃목걸이"),
  ("구름 위의 결혼 잔치", "JGP", 3, SPR + "On a big white cloud {J}, who wears ONE necklace of star flowers, and {G} stand in the middle and hold both hands. Around them exactly four {P} dance with raised arms, and ONE of them plays ONE big round Korean drum. Pink petals fall like snow.", "견우 · 직녀 + 네 명 · 북 1개 · 꽃잎")],
 [("구름 미끄럼 타기", "JG", 3, SPR + "On a steep white cloud shaped like a slide {J} and {G} slide down one after the other, with their arms in the air, and laugh out loud. Two shooting stars with bright tails fly across the sky.", "2명 · 별똥별 2개"),
  ("할 일을 잊은 두 사람", "JGO", 2, SPR + "In "+FIELD+", the grass near the fence is all eaten and short. In front {O} and exactly two smaller thin brown cows look hungry and sad beside ONE empty wooden food box. Far behind on a white cloud {J} and {G} play and do not see them.", "앞에 소 3마리 · 멀리 2명 · 빈 먹이통")],
 [("꽃밭에 들어간 소들", "O", 2, SPR + "In "+GARD+". {O} and exactly two smaller brown cows stand in the middle of the flower beds and happily eat the flowers; petals stick to their mouths. Many flowers are already gone, only stems are left. No people.", "소 3마리 · 먹힌 꽃밭"),
  ("걱정하는 임금님", "KJG", 3, SPR + "The sky is pale and plain, without any color, rainbow or sunset. In front of "+GARD+", {K} looks worried, not angry, and talks kindly to {J} and {G}, who stand in front of him and look down with sorry faces. The flower beds behind them are eaten bare.", "3명 · 화난 얼굴이 아니라 걱정하는 얼굴")],
 [("생각에 잠긴 임금님", "KJG", 3, SPR + "In "+GARD+". {K} strokes his beard, thinks hard and points with one open hand to a wide shining river of stars far away in the sky. {J} and {G} stand together and listen.", "3명 · 멀리 은하수"),
  ("손가락을 거는 약속", "JG", 2, "Soft SPRING EVENING in the sky country: violet and blue sky with the first stars. No snow. Close view on a white cloud. {J} and {G} hook their little fingers together for a promise. They look at each other with brave gentle smiles, no tears.", "2명 · 새끼손가락 약속")],
 [("은하수 양쪽으로 가는 두 사람", "GJO", 3, "Clear SPRING NIGHT in the sky: deep-blue sky full of stars, soft moonlight. No snow. Wide view of "+RIVER+". On the RIGHT bank {G} walks with {O} and two smaller brown cows. On the LEFT bank {J} walks with ONE bundle of cloth. The wide river is between them; there is no bridge and no boat.", "견우는 오른쪽 · 직녀는 왼쪽 · 가운데 은하수"),
  ("강 건너로 손을 흔드는 두 사람", "JG", 2, "Clear SPRING NIGHT in the sky: deep-blue sky full of stars, soft moonlight. No snow. View over "+RIVER+". On the LEFT bank {J} and on the RIGHT bank {G} wave to each other with big brave smiles. No bridge, no boat.", "직녀 왼쪽 · 견우 오른쪽 · 울지 않음")],
 [("다시 부지런히 일하는 견우", "GO", 1, "Early SUMMER MORNING in the sky country: golden light, a few pale stars, fresh green grass. No snow, no autumn leaves. In "+FIELD+". {G} carries a big armful of fresh green grass to {O} and exactly two smaller brown cows, who look round, healthy and happy.", "견우 + 소 3마리 · 통통한 소"),
  ("노을을 선물하는 직녀", "SG", 4, "SUMMER SUNSET in the sky country: a big glowing pink and orange sunset and ONE rainbow. No snow. In front on the LEFT is "+PAV+": {S} stands at the edge of the floor beside the loom and waves. Far away across the wide shining river of stars, on the RIGHT bank, {G} is very small and waves back.", "직녀 버선 · 멀리 작은 견우 · 노을 · 무지개 1개")],
 [("강가로 달려가는 두 사람", "JG", 3, NIG + "Wide view of "+RIVER+". On the LEFT bank {J} and on the RIGHT bank {G} run to the edge of the water with happy faces and stretched-out arms. There is no bridge and no boat.", "직녀 왼쪽 · 견우 오른쪽 · 다리 없음"),
  ("눈물이 또르르", "JG", 2, NIG + "Closer view of "+RIVER+". On the LEFT bank {J} and on the RIGHT bank {G} stand at the edge and stretch out their hands to each other, but the river is too wide. A few round shining tears roll down their cheeks. A soft, gentle feeling, not scary.", "2명 · 작은 눈물 · 다리 없음")],
 [("비가 주룩주룩 내리는 땅", "A", 3, RAIN + EARTH+". A stream has become wide and brown and water covers the rice fields. On a high green hill in front {A} stand safe and look at the rain. No people, nobody is hurt.", "토끼 1마리 · 다람쥐 1마리 · 물에 잠긴 논"),
  ("하늘을 올려다보는 까치", "AM", 2, RAIN + "Close view on the high green hill, under ONE big pine tree. {M} sits on a low branch and points up at the sky with one wing. {A} sit below under big green leaves and look up in surprise.", "까치 1마리 · 토끼 · 다람쥐")],
 [("모여드는 까치와 까마귀", "MR", 3, RAIN + "On the big pine tree {M} and {R} sit in front on one branch and talk to each other with open beaks. From all sides about twenty more magpies and crows fly to the tree.", "앞에 까치 1 · 까마귀 1 + 뒤에 여러 마리"),
  ("비를 뚫고 날아오르는 새들", "MR", 2, NIG + "High above gray rain clouds hundreds of magpies and crows fly up in a long line past ONE big yellow moon toward a wide shining river of stars. {M} and {R} fly in front, large and brave. Rain falls only below the clouds.", "까치와 까마귀 여러 마리 · 달 1개 · 은하수")],
 [("새들이 만든 긴 다리", "MR", 2, NIG + "Wide view of "+BRIDGE+". The bridge reaches from the LEFT cloud bank to the RIGHT cloud bank. {M} and {R} are the two big birds in front and smile at us. No people yet.", "새로만 만든 다리 1개 · 사람 없음"),
  ("다리를 건너는 견우와 직녀", "JG", 3, NIG + "On "+BRIDGE+". From the LEFT {J} and from the RIGHT {G} walk softly on the birds' backs toward the middle, with open arms and happy faces. The birds smile, nobody is hurt.", "직녀 왼쪽 · 견우 오른쪽 · 새 다리")],
 [("꼭 껴안은 두 사람", "JG", 3, NIG + "Close view in the middle of "+BRIDGE+". {J} and {G} hug each other tightly with closed eyes and happy smiles. Small stars shine all around them.", "2명 · 새 다리 한가운데"),
  ("깍깍 노래하는 새들", "MR", 2, NIG + "Close view of the bird bridge: {M} and {R} sing with wide-open beaks, and many birds beside them sing, too. Far below, through a round hole in the clouds, we see the small Korean village on the earth: the rain has stopped and the wet roofs shine in the moonlight.", "까치 1 · 까마귀 1 크게 · 아래 땅은 비가 그침")],
 [("밤새 나누는 이야기", "JG", 3, NIG + "On the middle of "+BRIDGE+". {J} and {G} sit side by side on the birds' backs and talk happily. In a soft white thought cloud above them we see ONE baby cow and ONE rainbow, no letters.", "2명 · 생각 구름 속 송아지 1 · 무지개 1"),
  ("빙그레 웃는 임금님", "KJG", 2, NIG + "In front {K} stands on a white cloud and looks at the bird bridge with a warm smile, both hands on his tummy. Far away on the bridge {J} and {G} sit together, very small.", "임금님 크게 · 멀리 작은 2명")],
 [("웃으며 인사하는 아침", "JG", 3, "Early SUMMER MORNING in the sky: soft pink and gold sunrise, the last stars, calm shining river of stars. No snow. On "+BRIDGE+". In the middle {J}, on the left, and {G}, on the right, hold one hand and wave with the other. Both smile bravely, no tears.", "2명 · 웃는 얼굴 · 눈물 없음"),
  ("새들의 머리를 쓰다듬는 직녀", "JMR", 2, "Early SUMMER MORNING in the sky: soft pink and gold sunrise. No snow. Close view on the LEFT cloud bank. {J} kneels and gently pats the head of {M}; {R} waits beside it. The feathers on top of both birds' heads are very messy and stand up in a funny way. The birds are happy and not hurt.", "직녀 · 까치 1 · 까마귀 1 · 헝클어진 머리 깃털")],
 [("별을 가리키는 아이와 할머니", "T", 2, "Clear SUMMER NIGHT on the earth: deep-blue sky with the wide Milky Way full of stars and exactly TWO extra big bright stars, one on each side of it. No snow. In the yard of ONE small straw-roofed old Korean house {T} sit on ONE low wooden bench. The girl points up at the two big stars; her grandmother hugs her.", "아이 1 · 할머니 1 · 큰 별 2개 · 비 없음"),
  ("언제나 함께인 마음", "JG", 3, NIG + "Happy ending. View over "+RIVER+". On the LEFT bank {J} and on the RIGHT bank {G} smile at each other and hold one hand on their hearts. Above each of them shines ONE big bright star, and a thin soft line of golden starlight joins the two stars over the river. Gentle summer rain falls like tiny shining drops far below.", "직녀 왼쪽 · 견우 오른쪽 · 큰 별 2개")],
]
REF = "https://ldk8302-cmyk.github.io/ainuri-explorers/art/tales/magpie/magpie-p01.webp"
def desc(w, room): return C[w] + ((SOCK if room else FULL[w]) if w in FULL else "")
def main():
    assert len(A) == len(PAGES)
    n = len(CHARS); keep = {"PAV": (f"{K}-p01", PAV), "FIELD": (f"{K}-p02", FIELD), "GARD": (f"{K}-p07", GARD), "RIVER": (f"{K}-p09", RIVER), "BRIDGE": (f"{K}-p14", BRIDGE)}
    o = [f"# 🌌 「{TITLE}」({TITLE_EN}) 그림 프롬프트 (뮤즈용)", "",
         "입으로 전해 온 우리 옛이야기를 새로 쓴 책이에요. **하늘나라의 봄과 여름**이에요. 뮤즈가 중국 선녀 옷(긴 소매 · 펄럭이는 띠 · 고리 머리)이나 일본 옷을 그리면 다시 그려 달라고 해 주세요.", "", "## 꼭 확인해 주세요",
         "- **직녀는 언제나 왼쪽, 견우는 언제나 오른쪽** 강가예요(9쪽부터).", "- 직녀: 분홍 저고리 + 연보라 치마 + 길게 땋은 머리. 견우: 초록 조끼 + 초록 머리띠 + 상투예요.",
         "- **14쪽 전에는 은하수에 다리도 배도 없어요.** 14쪽부터 새들이 다리가 돼요.", "- 다리는 **까치(검정 + 하양)와 까마귀(까만색)로만** 만들어요. 새는 옷을 입지 않은 진짜 새예요.",
         "- 1~8쪽은 **봄 낮**(8쪽 b는 저녁), 9쪽은 봄밤, 10쪽부터 **여름**이에요. 11쪽과 13쪽 b ~ 16쪽은 **밝은 여름밤**, 17쪽은 해 뜨는 아침이에요.", "- 베틀이 있는 정자 마루(1쪽 · 10쪽 b)에서는 **하얀 버선**, 신발 없음이에요.", "", "## 만드는 순서",
         f"1. **캐릭터 {n}장**을 먼저 만들어요. 그림체 참고로 「은혜 갚은 까치」 그림 `magpie-p01`을 함께 올려 주세요.",
         "2. **⭐ 장면 18장**(`gyeonu-p01` ~ `p18`)을 만들어요. 그림체 참고 1장과 그 장면에 나오는 캐릭터 그림을 함께 올려 주세요.",
         "3. **중간 그림 18장**(`p01b` ~ `p18b`)도 만들어요. 같은 쪽의 ⭐ 그림도 함께 올리면 장소와 옷이 똑같이 나와요.",
         "4. 크기는 모두 **정사각형 1024×1024**예요(줄이지 말고 그대로 올려 주세요). 머리나 발이 잘리거나, 글자가 있거나, 사람 수가 다르면 다시 그려 달라고 해 주세요.",
         "5. **`p02`(들판) · `p09`(은하수) · `p14`(새 다리)를 장면 중에 맨 먼저** 그려 주세요. 다른 그림에 함께 올리면 장소가 똑같이 나와요. 그림마다 함께 올릴 그림을 적어 두었어요.",
         "6. 올리는 곳: `public/art/tales/gyeonu/`", "", "그림체 참고: " + REF, "", f"## 1. 캐릭터 {n}장"]
    for f, ko, k, act in CHARS:
        o += ["", f"### `{f}.png` — {ko}", "- 함께 올릴 그림: 그림체 참고 1장", "```", BASE + "Full-body character picture, centered, plain white background. " + ("Only animals, no people: " if k in "OMRbA" else "People wear " + KOR + ": ") + ONE[k] + FULL.get(k, "") + ", " + act + "." + RULE, "```"]
    o += ["", "## 2. 장면"]
    for i, (pg, two) in enumerate(zip(PAGES, A), 1):
        assert sum(x[2] for x in two) == len(pg), i
        at = 0
        for j, (ko, who, cnt, en, chk) in enumerate(two):
            L = pg[at:at + cnt]; at += cnt; room = PAV in en
            assert re.search("SPRING|SUMMER", en) and all("{%s}" % w in en for w in who) and all(w in who for w in C if "{%s}" % w in en), (i, j)
            assert room == ("S" in who), ("버선", i, j)
            txt = en
            for w in C:
                a = "{%s}" % w
                if a in txt: x, y = txt.split(a, 1); txt = x + desc(w, room) + y.replace(a, C[w].split(" (")[0])
            me = f"{K}-p{i:02d}{'b' if j else ''}"
            more = [r for r, s in keep.values() if (s in en or (r == f"{K}-p09" and "river of stars" in en) or (r == f"{K}-p14" and "bird bridge" in en)) and r not in (me, f"{K}-p{i:02d}" if j else "")]
            rule = RULE.replace(" The top right corner is a natural part of the background.", "") if room and "Close" in en else RULE
            o += ["", f"### {'⭐ ' if not j else ''}`{me}.png` — {ko}", "- 이 그림에서 읽는 글: " + " / ".join(k for k, _ in L),
                  "- 함께 올릴 그림: 그림체 참고 1장" + "".join(f" + `{NAME[w]}.png`" for w in who) + (f" + `{K}-p{i:02d}.png`" if j else "") + "".join(f" + `{m}.png`" for m in more), "- 확인: " + chk, "```", STYLE + re.sub(r"(?<=[.!] )[a-z]", lambda m: m.group().upper(), txt[0].upper() + txt[1:]) + rule, "```"]
    p = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "docs", "art", "prompts", K + ".md")
    open(p, "w").write("\n".join(o) + "\n"); print("그림", n + sum(map(len, A)), "장")
if __name__ == "__main__": main()
