# 🎨 방귀쟁이 며느리 그림 프롬프트(뮤즈용) → docs/art/prompts/toots.md
#   python3 -B scripts/story/toots_art.py
# ✅ 점검: 옛 조선 모습(기모노 · 중국 옷 금지) · 모든 장면에 가을 + 낮밤 · 방귀는 '바람과 하얀 구름'(옷을 다 입고, 엉덩이 맨살 없음) · 부푼 배는 풍선처럼 우습게
#   방 안은 버선 · 신발 없음 · 꽃가지 없음 · 지붕은 6쪽 b에서 날아가고 9쪽 b부터 새 지붕
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from toots import PAGES, TITLE, TITLE_EN
from rapunzel_art import STYLE, RULE
K = "toots"
BASE = STYLE
STYLE = BASE + "Setting: a Korean farm village long ago (Korean folk tale, Joseon era), traditional Korean hanbok clothes, NOT Japanese or Chinese. "
FIX = " The wind picture is clean and funny: everybody is fully dressed, no bare skin, no smell lines, no brown or green clouds."
D = "a short sunny-yellow Korean hanbok jacket with a red ribbon tie, a long full coral-red hanbok skirt"
WOMAN = "the young woman (a kind Korean woman of about 20, friendly round face, rosy cheeks, " + D
BUN = ", black hair parted in the middle and tied in a low bun at the back of her neck with ONE silver hairpin"
C = {
 "A": WOMAN + ", black hair in ONE long braid down her back with a red ribbon, white socks and straw shoes)",
 "W": WOMAN + BUN + ", white socks and straw shoes)",
 "I": WOMAN + BUN + ", white Korean cloth socks and NO shoes)",
 "H": "her husband (a cheerful slim Korean man of about 22, no beard, black hair in a neat topknot with a thin black headband, sky-blue hanbok jacket, white hanbok trousers",
 "F": "Father (a jolly plump Korean grandfather of about 60, long white beard, gray topknot with a black headband, moss-green hanbok vest over a white hanbok jacket, white trousers",
 "M": "Mother (a warm small Korean grandmother of about 60, gray hair in a low bun, violet hanbok jacket, gray-blue hanbok skirt",
 "G": "the little girl (a Korean girl of about 6, black hair in two short braids with yellow ribbons, light-green hanbok jacket, pink hanbok skirt, straw shoes)",
 "B": "the boatman (a sturdy sun-tanned Korean man of about 45, short black beard, round straw hat, brown hanbok vest over a white jacket with rolled-up sleeves, white trousers)",
 "P": "Korean village people (men, women and children in simple hanbok clothes of white, light blue, brown and soft orange)",
}
FULL = {"H": ", straw shoes)", "F": ", straw shoes)", "M": ", straw shoes)"}; SOCK = ", white Korean cloth socks and NO shoes)"
YARD = "the family yard: a small old Korean farmhouse with clay walls, wooden posts, a narrow wooden porch and ONE paper-covered wooden door with a round iron door ring; around it a low stone wall, some brown clay jars and ONE persimmon tree with orange fruits and red-orange leaves"
HOME = YARD + "; the house has a thick golden rice-straw roof"
BARE = YARD + "; the straw roof is GONE, only the bare wooden roof beams are left, and straw lies all over the yard"
ROOM = "the main room of the Korean farmhouse: plain clay walls, yellow paper floor, ONE low wooden cupboard, ONE open paper-covered door through which we see the sunny autumn yard. Indoors nobody wears shoes; no plants, flowers or branches inside the room; the top right corner is plain wall"
PEAR = "ONE very tall old Korean pear tree with a long bare trunk; many round golden-yellow Korean pears (round like apples, NOT long green pears) and yellow-orange leaves only at the very top"
BOAT = "ONE wooden old Korean river sailboat with ONE tall mast and ONE big plain white cloth sail"
PUFF = "a strong funny swirl of wind with round white puff clouds comes from behind her coral-red skirt"
AUT = "Bright sunny AUTUMN DAY: clear blue sky, red, orange and yellow leaves, golden rice fields. No snow, no green summer trees. "
IN = "Bright sunny AUTUMN DAY seen through the open door: orange persimmon tree, blue sky. "
EVE = "AUTUMN EVENING: dark-blue sky, big full moon, warm yellow light of paper lanterns, red and orange leaves. No snow. "
CHARS = [("ch-tbride", "며느리(2쪽부터)", "W", "standing with a warm smile, both hands folded in front of her"), ("ch-tmaiden", "시집가기 전 아가씨(1쪽)", "A", "standing with a shy smile and one finger on her lips"), ("ch-tgroom", "신랑", "H", "standing with a big smile, one hand waving"),
 ("ch-tfather", "시아버지", "F", "standing and laughing, one hand on his long white beard"), ("ch-tmother", "시어머니", "M", "standing with open welcoming arms"), ("ch-peargirl", "여자아이", "G", "standing and holding ONE big round golden-yellow Korean pear"),
 ("ch-boatman", "뱃사공", "B", "standing with ONE long wooden oar"), ("ch-tvillage", "마을 사람들", "p", "standing close together and smiling")]
ONE = dict(C, p="exactly three Korean village people (one woman, one man, one little boy, in simple light-blue, brown and soft-orange hanbok clothes)")
NAME = {"A": "ch-tmaiden", "W": "ch-tbride", "I": "ch-tbride", "H": "ch-tgroom", "F": "ch-tfather", "M": "ch-tmother", "G": "ch-peargirl", "B": "ch-boatman", "P": "ch-tvillage"}
A = [
 [("비밀이 있는 아가씨", "A", 3, AUT + "On a country path in front of a small village of straw-roofed Korean houses {A} walks with ONE basket of chestnuts on her arm. She smiles shyly and puts one finger on her lips, as if she has a secret.", "1명 · 땋은 머리"),
  ("방귀에 나뭇잎이 우수수", "A", 2, AUT + "Under a big orange autumn tree {A} is surprised by her own toot: "+PUFF+" and hundreds of leaves fly off the tree. She covers her mouth with one hand, blushes and looks around. Nobody else is there.", "1명 · 하얀 바람 구름")],
 [("다정한 신랑과 걷는 며느리", "WH", 2, AUT + "{W} and {H} walk side by side on a path between golden rice fields toward a small village and smile at each other. He carries ONE red cloth bundle.", "2명 · 이제부터 쪽머리"),
  ("반갑게 맞아 주는 시아버지와 시어머니", "WFM", 3, AUT + "In front of "+HOME+". {F} and {M} welcome {W} with open arms. She bows politely and holds one hand on her tummy with a small nervous smile.", "3명")],
 [("밥상에서 방귀를 참는 며느리", "IHFM", 2, IN + "In "+ROOM+". Four people sit on the floor around ONE low round wooden table with bowls of rice and soup: {I}, {H}, {F} and {M}. The other three eat happily; the young woman presses her lips together, puffs her cheeks and holds something in.", "4명 · 모두 버선"),
  ("얼굴이 노래진 며느리", "W", 3, AUT + "In "+HOME+". {W} stands alone and holds her tummy with both hands. Her tummy under the skirt is puffed up round like a balloon full of air (funny, a tummy full of gas). Her face is pale yellow, with puffed cheeks and small drops of sweat.", "1명 · 노란 얼굴 · 풍선처럼 부푼 배")],
 [("걱정하는 가족", "IHFM", 3, IN + "In "+ROOM+". {I} sits on the floor with a pale-yellow face and a tummy puffed up like a balloon. {H}, {F} and {M} sit close around her and look at her with kind, worried faces.", "4명 · 모두 버선"),
  ("작은 소리로 비밀을 말하는 며느리", "IM", 2, IN + "In "+ROOM+". Close view. {I}, with a pale-yellow face, looks down shyly and whispers behind one hand. {M} sits beside her, holds her other hand and listens kindly.", "2명 · 모두 버선")],
 [("하하하 웃는 가족", "IHFM", 2, IN + "In "+ROOM+". {H}, {F} and {M} laugh warmly and kindly together. {I}, with a pale-yellow face and round puffed tummy, looks up at them in surprise. Nobody points at her.", "4명 · 놀리지 않고 다정하게"),
  ("단단히 붙잡은 가족", "WHFM", 3, AUT + "In "+HOME+". {W} stands in the middle of the yard with a round puffed tummy and holds up one hand as a warning. {F} hugs ONE wooden post of the porch, {M} holds the round iron ring of the door with both hands, and {H} hugs the trunk of the persimmon tree. Funny and excited.", "4명 · 기둥 · 문고리 · 나무")],
 [("뿌우우웅! 커다란 방귀", "W", 2, AUT + "In "+HOME+". Close view from the side. {W} bends forward a little with closed eyes and fists: a giant toot! "+PUFF[0].upper()+PUFF[1:]+" and blows leaves and straw across the yard.", "1명 · 하얀 바람 구름"),
  ("하늘로 날아가는 지붕", "FMH", 3, AUT + "A huge wind blows through "+YARD+". The whole golden rice-straw roof flies high up into the blue sky in pieces. {F} hugs ONE wooden post and his long white beard flies straight sideways; {M} holds on to the door ring; {H} hugs the persimmon tree. All three have funny surprised faces, nobody is hurt. The young woman is not in this picture.", "3명 · 날아가는 볏짚 지붕 · 옆으로 날리는 수염")],
 [("속이 시원해진 며느리", "W", 3, AUT + "Close view in the yard. {W} has a flat tummy and a healthy pink face again. She stretches both arms and breathes out with a big happy smile. A few last leaves float down.", "1명 · 분홍 얼굴 · 홀쭉한 배"),
  ("엉망이 된 마당", "WHFM", 2, AUT + "Wide view of "+BARE+". {W} covers her mouth with both hands and looks sorry. {F}, {M} and {H} sit on the ground with straw on their heads and look around in surprise.", "4명 · 지붕 없는 집")],
 [("미안해서 눈물이 글썽한 며느리", "W", 2, AUT + "In "+BARE+". {W} stands with tears in her eyes, holds a small bunch of straw in her hands and looks up at the bare beams.", "1명 · 지붕 없는 집"),
  ("어깨를 토닥이는 시아버지", "WFM", 3, AUT + "In "+BARE+". {F} laughs kindly and pats the shoulder of {W}, who begins to smile with a tear on her cheek. {M} wipes her cheek with a white handkerchief.", "3명 · 지붕 없는 집")],
 [("다 같이 고치는 지붕", "WHFM", 2, AUT + "In "+YARD+"; the roof is HALF covered with new golden straw and half bare beams. {H} stands on a wooden ladder with a bundle of straw on his shoulder. {W} stands on the ground and ties straw with a rope. {F} twists a straw rope on the porch and {M} carries straw. Happy teamwork.", "4명 · 반만 덮인 지붕 · 사다리 1개"),
  ("서로 보며 웃는 부부", "WH", 3, AUT + "Late afternoon, golden light. In front of "+HOME+", new and neat. {H} smiles brightly at {W} with one thumb up, and she laughs happily with one hand on her cheek.", "2명 · 새 지붕")],
 [("높은 배나무 아래에 모인 사람들", "P", 3, AUT + "Wide view. Under "+PEAR+", about six {P} stand and look far up. The tree is three times taller than a house. ONE man tries to reach up with a stick that is much too short.", "여섯 명쯤 · 배는 꼭대기에만"),
  ("훌쩍훌쩍 우는 여자아이", "GW", 2, AUT + "At the foot of the tall pear tree {G} cries with small tears and holds ONE empty little basket. {W} kneels in front of her and listens kindly.", "2명 · 빈 바구니 1개")],
 [("앞으로 나선 며느리", "WP", 2, AUT + "Under "+PEAR+", {W} steps forward with one hand up and a brave smile. About five {P} step back and look at her with curious faces.", "며느리 1명 + 다섯 명쯤"),
  ("응원하는 가족을 보는 며느리", "WHFM", 3, AUT + "Beside the trunk of the tall pear tree {W} nods bravely with a fist. {H}, {F} and {M} stand beside her and cheer with their fists in the air.", "4명")],
 [("나무 쪽으로 뀌는 방귀", "W", 2, AUT + "Wide view from the side. {W} stands with her back to "+PEAR+", bends forward a little with hands on her knees and winks. "+PUFF[0].upper()+PUFF[1:]+" and blows up to the top of the tree.", "1명 · 하얀 바람 구름이 나무 쪽으로"),
  ("비처럼 쏟아지는 배", "GP", 3, AUT + "Dozens of round golden-yellow Korean pears and orange leaves fall like rain. {G} and about four {P} hold up baskets and aprons, catch the pears and cheer with open arms. Nobody is hit.", "여자아이 1명 + 네 명쯤 · 둥근 노란 배")],
 [("제일 큰 배를 주는 며느리", "WGP", 3, AUT + "{W} kneels and gives ONE very big round golden-yellow Korean pear with both hands to {G}. Behind them about four {P} carry baskets full of round yellow pears.", "며느리 · 여자아이 + 네 명쯤 · 큰 배 1개"),
  ("고마워서 꼭 안는 여자아이", "WG", 2, AUT + "{G} holds ONE very big round golden-yellow Korean pear in one arm and hugs {W} with the other arm. Both smile with closed eyes. Warm close view.", "2명 · 큰 배 1개")],
 [("바람이 없어 멈춘 돛단배", "BP", 3, AUT + "By a wide calm river stands "+BOAT+"; the sail hangs down completely limp and the water is smooth like a mirror. {B} scratches his head on the boat. About four {P} with baskets full of pears and vegetables wait on the boat and look worried.", "뱃사공 1명 + 네 명쯤 · 축 처진 돛"),
  ("돛단배에 올라타는 며느리", "WB", 2, AUT + "{W} steps from the river bank onto "+BOAT+" with a big smile. {B} holds out his hand and looks hopeful. The white sail hangs limp.", "2명 · 축 처진 돛")],
 [("돛을 부풀리는 방귀", "WB", 2, AUT + "On "+BOAT+" in the river. {W} stands at the back of the boat, bends forward a little and holds the rail; "+PUFF+" and fills the white sail, which grows big and round. {B} holds the mast and laughs.", "2명 · 둥글게 부푼 돛"),
  ("씽씽 달리는 돛단배", "WBP", 3, AUT + "Wide exciting view. "+BOAT+", with the sail big and round, races over the blue river with white splashes. On board {W}, {B} and about three {P} cheer with their arms in the air. Exactly four silver fish jump out of the water with funny surprised eyes.", "며느리 · 뱃사공 + 세 명쯤 · 물고기 4마리")],
 [("고마운 선물을 가져온 사람들", "WP", 3, AUT + "In "+HOME+". About six {P} bring gifts: sacks of rice, folded pretty cloth in many colors and plates of small white and pink rice cakes. {W} stands in front of the porch, surprised and thankful, with both hands on her cheeks.", "며느리 1명 + 여섯 명쯤"),
  ("큰 잔치를 준비하는 가족", "WHFM", 2, EVE + "In "+HOME+". Paper lanterns without letters hang over long low tables full of food: rice cakes, round yellow pears, soup bowls. {W}, {H}, {F} and {M} carry plates to the tables together and smile.", "4명 · 달밤 · 글자 없는 등불")],
 [("덩더쿵 춤추는 잔치", "FPG", 2, EVE + "In front of "+HOME+". Under paper lanterns without letters {F} dances with raised arms; {G} and about five {P} dance in a circle around him; ONE man plays ONE Korean hourglass drum.", "시아버지 · 여자아이 + 다섯 명쯤 · 장구 1개"),
  ("시아버지의 작은 방귀에 웃는 가족", "FWHM", 3, EVE + "Close view in the lantern-lit yard. {F} looks back over his shoulder with a funny surprised face; behind him floats just ONE tiny white puff cloud. {W}, {H} and {M} hold their tummies and laugh out loud.", "4명 · 아주 작은 하얀 구름 1개")],
 [("모두의 특별한 힘을 말해 주는 며느리", "WGHFM", 3, AUT + "On the wooden porch of "+HOME+". {W} sits with {G} on her lap and talks to her with a warm smile. {H}, {F} and {M} sit beside them and laugh happily.", "5명"),
  ("행복한 가족", "WHFM", 2, AUT + "Golden sunset light. Happy ending in front of "+HOME+". {W}, {H}, {F} and {M} stand close together, arm in arm, and laugh. Behind the young woman floats ONE small white puff cloud, and a few red and orange leaves dance around them.", "4명 · 작은 하얀 구름 1개")],
]
REF = "https://ldk8302-cmyk.github.io/ainuri-explorers/art/tales/magpie/magpie-p01.webp"
def desc(w, room): return C[w] + ((SOCK if room else FULL[w]) if w in FULL else "")
def main():
    assert len(A) == len(PAGES)
    n = len(CHARS); keep = {"HOME": ("toots-p02b", HOME), "ROOM": ("toots-p03", ROOM), "PEAR": ("toots-p10", PEAR), "BOAT": ("toots-p14", BOAT), "BARE": ("toots-p07b", BARE)}
    o = [f"# 💨 「{TITLE}」({TITLE_EN}) 그림 프롬프트 (뮤즈용)", "",
         "입으로 전해 온 우리 옛이야기를 새로 쓴 책이에요. **옛날 우리나라 농촌의 가을**이에요. 뮤즈가 일본 · 중국 옷이나 집을 그리면 다시 그려 달라고 해 주세요.", "", "## 꼭 확인해 주세요",
         "- **처음부터 끝까지 가을**이에요(빨갛고 노란 나뭇잎). 눈도, 초록 여름 나무도 없어요.", "- 1~16쪽과 18쪽은 **밝은 낮**, 16쪽 b와 17쪽만 **달밤 잔치**예요.",
         "- 방귀는 **하얀 바람 구름**이에요. 옷은 늘 다 입고 있고, 갈색이나 초록 구름은 안 돼요.", "- 지붕: 6쪽 b에서 날아가고 → 7쪽 b ~ 8쪽 b는 **지붕 없는 집** → 9쪽은 반만 덮임 → 9쪽 b부터 새 지붕이에요.",
         "- 배(과일)는 **둥글고 노란 우리나라 배**예요. 길쭉한 초록 배가 아니에요.", "- 방 안(3쪽 · 4쪽 · 4쪽 b · 5쪽)은 모두 **하얀 버선**, 신발 없음이에요.", "", "## 만드는 순서",
         f"1. **캐릭터 {n}장**을 먼저 만들어요. 그림체 참고로 「은혜 갚은 까치」 그림 `magpie-p01`을 함께 올려 주세요.",
         "2. **⭐ 장면 18장**(`toots-p01` ~ `p18`)과 `toots-p02b`(집)를 만들어요. 그림체 참고 1장과 그 장면에 나오는 캐릭터 그림을 함께 올려 주세요.",
         "3. **중간 그림 18장**(`p01b` ~ `p18b`)도 만들어요. 같은 쪽의 ⭐ 그림도 함께 올리면 장소와 옷이 똑같이 나와요.",
         "4. 크기는 모두 **정사각형 1024×1024**예요(줄이지 말고 그대로 올려 주세요). 머리나 발이 잘리거나, 글자가 있거나, 사람 수가 다르면 다시 그려 달라고 해 주세요.",
         "5. **`toots-p02b`(집)를 장면 중에 맨 먼저** 그려 주세요. 집이 나오는 그림에 함께 올리면 집이 똑같이 나와요. 방 · 배나무 · 돛단배도 그림마다 함께 올릴 그림을 적어 두었어요.",
         "6. 올리는 곳: `public/art/tales/toots/`", "", "그림체 참고: " + REF, "", f"## 1. 캐릭터 {n}장"]
    for f, ko, k, act in CHARS:
        o += ["", f"### `{f}.png` — {ko}", "- 함께 올릴 그림: 그림체 참고 1장" + (" + `ch-tbride.png`" if k == "A" else ""), "```", BASE + "Full-body character picture, centered, plain white background, traditional Korean hanbok, NOT Japanese or Chinese: " + ONE[k] + FULL.get(k, "") + ", " + act + "." + RULE, "```"]
    o += ["", "## 2. 장면"]
    for i, (pg, two) in enumerate(zip(PAGES, A), 1):
        assert sum(x[2] for x in two) == len(pg), i
        at = 0
        for j, (ko, who, cnt, en, chk) in enumerate(two):
            L = pg[at:at + cnt]; at += cnt; room = ROOM in en
            assert "AUTUMN" in en and all("{%s}" % w in en for w in who) and all(w in who for w in C if "{%s}" % w in en), (i, j)
            assert room == ("I" in who), ("버선", i, j)
            txt = en
            for w in C:
                a = "{%s}" % w
                if a in txt: x, y = txt.split(a, 1); txt = x + desc(w, room) + y.replace(a, C[w].split(" (")[0])
            me = f"{K}-p{i:02d}{'b' if j else ''}"
            more = [r for r, s in keep.values() if (s in en or (r == "toots-p02b" and YARD in en) or (r == "toots-p10" and "pear tree" in en)) and r not in (me, f"{K}-p{i:02d}" if j else "")]
            rule = RULE.replace(" The top right corner is a natural part of the background.", "") if room else RULE
            o += ["", f"### {'⭐ ' if not j else ''}`{me}.png` — {ko}", "- 이 그림에서 읽는 글: " + " / ".join(k for k, _ in L),
                  "- 함께 올릴 그림: 그림체 참고 1장" + "".join(f" + `{NAME[w]}.png`" for w in who) + (f" + `{K}-p{i:02d}.png`" if j else "") + "".join(f" + `{m}.png`" for m in more), "- 확인: " + chk, "```", STYLE + re.sub(r"(?<=[.!] )[a-z]", lambda m: m.group().upper(), txt[0].upper() + txt[1:]) + (FIX if "puff cloud" in en else "") + rule, "```"]
    p = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "docs", "art", "prompts", K + ".md")
    open(p, "w").write("\n".join(o) + "\n"); print("그림", n + sum(map(len, A)), "장")
if __name__ == "__main__": main()
