# 🐯 팥죽 할멈: 덩치 크고 무서운 척하지만 어리숙한 호랑이로 다시 그리기 + 표정이 글과 안 맞는 그림 고치기 → docs/art/prompts/patjuk-tiger.md
#   python3 -B scripts/story/patjuk_tiger.py   (장면 틀은 moment.py: 앞뒤 사정 · 대사 · 표정 · 시점)
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from patjuk import PAGES
from patjuk_art import A
from moment import STYLE, RULE, scene
TL = ("a HUGE grown-up storybook tiger, more than twice as tall as the old woman, giant head, big heavy belly, thin funny back legs, orange fur with black stripes, very thick black eyebrows, small yellow eyes close together, big round nose, ONE long crooked fang, messy fur on top of the head, striped tail, no clothes; a funny picture book villain, not a cute cub and not a realistic wild animal")
CAST = {"T": ("the tiger", TL),
 "G": ("the old woman", "a small round Korean grandmother, silver-gray hair in a low bun with a wooden hairpin, mustard-yellow hanbok jacket, long sky-blue skirt, white apron, straw shoes"),
 "B": ("the chestnut", "one small shiny brown chestnut, as big as a fist, with a face and tiny arms and legs"),
 "J": ("the turtle", "one small olive-green soft-shelled turtle with a pointed nose"),
 "P": ("the poop", "one small soft brown swirl of dog poop, as big as a bowl, with a face and tiny legs, clean and funny"),
 "M": ("the grinding stone", "two thick round gray stones stacked, one wooden handle on top, a face and short legs, only as high as the tiger's knee"),
 "S": ("the straw mat", "one golden straw mat with a face"),
 "R": ("the wooden carrier", "a Korean A-frame back carrier (jige) of two long wooden poles with straw straps, a face in the middle, the two pole ends are its legs")}
OLD = "Old Korean mountain village, Joseon era, straw-roofed cottages only, never tiled roofs, not Japanese or Chinese. "
DAY, NIGHT = OLD + "Sunny spring day.", OLD + "Dark snowy winter night outside, dark-blue sky."
KIT = OLD + "Small farm kitchen: earthen floor, clay walls, low clay stove with a fire hole and ONE black iron pot on top, ONE brown clay water jar. Outside the window it is a dark snowy night."
X = [  # 이름, 그릴 이, 인자
 ("p02", dict(before="the old woman was quietly planting beans, all alone and happy.", now="a giant tiger suddenly jumps out in front of her and roars. It is the first time they meet.", line="the tiger shouts in a loud, showing-off voice: 'Roar! I'm hungry. I will eat you up!'",
   faces={"T": ("proud and bossy, sure that he is the scariest of all", "he stands tall on his back legs, both front paws high with claws out. His mouth is a gigantic open roar with the crooked fang, his thick brows are pushed down in a V. But a tiny yellow butterfly has just landed on his nose, and his eyes cross to look at it."),
          "G": ("shocked and very frightened", "her eyes are wide open and round, her brows shoot up, her mouth is a big open O. Both hands fly up, her body leans back, away from him, and she looks up at his giant mouth. Her small hand hoe is falling in the air.")},
   after="she will quickly think of a trick.", cam="low, from the ground near the old woman, so the tiger towers over her and fills half of the picture; the tiger on the left, she is tiny on the right.", extra=DAY), "코에 나비 · 할머니는 깜짝 놀란 O자 입"),
 ("p02b", dict(before="he said he would eat her, and she was terrified.", now="a clever idea has come to her. She talks to him, still a little nervous.", line="the old woman says in a calm, clever voice: 'Tiger, please wait until my beans grow.'",
   faces={"T": ("puzzled, his small brain works very slowly", "he sits like a hill, still twice as tall as she is, and scratches his messy head with one claw. One brow is up and one is down, his mouth hangs a little open, his eyes look down at her finger."),
          "G": ("brave and clever, but still careful", "her eyes are bright and sharp, one brow is up, her mouth is open because she is talking, closed hand on her chest, the other hand raises one finger. She looks straight up into his face.")},
   after="she will promise him red bean porridge in winter.", cam="from the side at the old woman's eye level, with green bean sprouts between them.", extra=DAY), "어리둥절한 호랑이 · 꾀를 내는 할머니(활짝 웃지 않음)"),
 ("p03", dict(before="she promised him a bowl of porridge in winter.", now="the greedy tiger imagines eating the porridge AND the old woman.", line="the tiger says dreamily: 'First the porridge, and then you? Great!'",
   faces={"T": ("greedy and foolishly happy", "he rubs his giant belly with both paws. His eyes roll up to the sky, his brows are high, his mouth is wide with a silly grin, his long tongue hangs out at one side and big drops of drool fall. He does not look at her at all."),
          "G": ("secretly worried, hoping that her trick works", "her brows are drawn together, her mouth is a small tight line, her hands are squeezed together in front of her chest. Her eyes look sideways up at his drool.")},
   after="he will go home and come back in winter.", cam="from the side; she stands beside his belly and is only as high as his belly.", extra=DAY, smile=("T",)), "침 흘리는 호랑이 · 걱정스러운 할머니"),
 ("p03b", dict(before="he agreed to wait until winter.", now="he struts home to the mountains, very proud of himself, at sunset.", line="the tiger calls back: 'I will come back on the longest night of winter!'",
   faces={"T": ("proud one second ago, now suddenly surprised", "he walked with his nose in the air and did not look at the road, so his foot has just hit a small stone. He wobbles on one leg, front paws waving. We see him from behind, his head turned to the side: his eyes are round, his brows jump up, his mouth is a small round 'oops', and he looks down at the stone.")},
   after="the beans will grow all summer.", cam="from behind and a little above on the mountain path; his broad back fills the path, the small cottage is far below in the valley.", extra=OLD + "Orange sunset."), "돌부리에 걸려 비틀 · 멀리 초가집"),
 ("p11", dict(before="all the little friends are hiding and everything is silent.", now="crunch, crunch: the tiger sneaks to the cottage late at night.", line="the tiger shouts: 'Roar! Old woman, I'm here!'",
   faces={"T": ("sure that he is terribly scary, and very hungry", "he tiptoes through deep snow with both front paws raised like claws. His brows are pushed down in a V, his narrow eyes shine yellow and look at the warm window, his mouth is wide open with the crooked fang. But a tall pile of snow sits on his head like a hat, and he does not notice it.")},
   after="the old woman will send him into the kitchen, where the friends wait.", cam="low and far, in front of him; his giant shadow on the snow looks like a monster, he is almost as tall as the straw roof. Tense, blue and quiet, only the window is warm yellow.", extra=NIGHT + " Big full moon. Very big paw prints behind him."), "긴장되는 밤 · 괴물 그림자 · 머리에 눈 모자"),
 ("p11b", dict(before="the tiger roared at her door.", now="she is trembling inside, but she carries out the plan and sends him to the kitchen.", line="the old woman says bravely: 'You must be cold. Go and warm up in the kitchen.'",
   faces={"T": ("freezing cold, he forgets to be scary", "he hugs himself and his knees knock together. His brows are slanted up in the middle, his eyes are half closed and look longingly at the kitchen fire, his teeth chatter in a wavy mouth, a small icicle hangs from his big nose."),
          "G": ("frightened, but brave", "one hand squeezes her apron tightly, the other hand points to the kitchen. Her brows are drawn together, her eyes are wide and watch him carefully, her lips are pressed into a firm mouth, one drop of sweat on her cheek.")},
   after="he will walk right into the trap.", cam="from the yard; she is tiny in the doorway, he bends down under the edge of the straw roof.", extra=NIGHT), "덜덜 떠는 호랑이 · 무섭지만 씩씩한 할머니(웃지 않음)"),
 ("p12", dict(before="he came in from the freezing snow.", now="he warms himself and does not know that the chestnut hides in the ashes.", line="the tiger sighs: 'Ah, so warm!'",
   faces={"T": ("cozy and blissful, completely careless", "he crouches in front of the fire hole, away from the pot, and holds his giant paws to the fire. His eyes are closed in two happy curves, his brows are relaxed, his cheeks are puffed like two balloons and his mouth is a small round O that blows on the fire. His face looks into the fire hole.")},
   after="the hot chestnut will pop out and hit his nose.", cam="from the side at floor level; he is squeezed into the small kitchen, his head under the roof beams, his bottom fills half of the room.", extra=KIT + " No chestnut can be seen."), "불구멍 앞에서 볼 부풀려 후후"),
 ("p12b", dict(before="he was blowing on the fire, warm and happy.", now="POP! The hot chestnut has just shot out and hit his nose. The exact moment of the hit.", line="the tiger yells: 'Ouch! Hot, hot! My nose!'",
   faces={"T": ("shocked and hurting", "his head jerks back. His eyes are huge and cross to look at the chestnut, his brows fly up, his mouth is a giant screaming O, his whiskers stand straight out, his nose is bright red, both paws are thrown up."),
          "B": ("brave, like a little hero", "it is right on the tip of his nose with one fist forward. Its eyes are determined, its brows are down, its mouth shouts 'Hah!', it looks straight at the tiger.")},
   after="he will run to the water jar to cool his nose.", cam="close, from the side, action view with a few tiny sparks between the fire hole and his nose.", extra=KIT + " No fire on the tiger."), "맞는 순간 · 알밤 1개 · 비명 지르는 큰 입"),
 ("p13", dict(before="his nose burned, so he put his paw in the water jar.", now="SNAP! The turtle hidden in the jar bites his paw. The exact moment of the bite.", line="the tiger howls: 'Ow, ow! What is this?'",
   faces={"T": ("in pain and totally confused", "one giant paw is inside the jar. His brows are slanted up in the middle, his eyes are wide with two funny big tears and look down at the turtle, his mouth is a crooked howling cry. His nose is still red."),
          "J": ("fierce and stubborn, it will not let go", "it is INSIDE the jar, only its head and front feet are above the edge. Its mouth bites firmly on the paw, its eyes are squeezed narrow, its brows are down, it looks up at him.")},
   after="he will jump up in surprise.", cam="close, from the front; the jar in the middle, the tiger bends over it, water splashes.", extra=KIT), "자라는 항아리 안 · 꽉 문 입 · 아파하는 호랑이"),
 ("p13b", dict(before="something bit him in the dark water.", now="he jumps high in fright, away from the jar.", line="",
   faces={"T": ("scared out of his wits", "he is in the air, all four paws spread out like a flying frog, all his fur stands up like a brush, his head bumps the roof beam. His eyes are as round as plates, his brows are at the top of his head, his mouth is a wobbly scream, he looks down at the jar."),
          "J": ("very pleased with its trick", "it looks out of the jar, one front foot over its mouth, and giggles. Its eyes are happy curves, its brows are up, it looks up at the tiger.")},
   after="he will step back, right onto the poop.", cam="low, from the floor, looking up at the flying tiger; clear empty space between him and the jar.", extra=KIT, smile=("J",)), "털이 곤두선 호랑이 · 킥킥 웃는 자라만 웃음"),
 ("p14", dict(before="he stepped backward without looking and trod on the poop.", now="slip, BUMP! He has just landed on his bottom and smells something terrible.", line="the tiger groans: 'Yuck! What is that smell?' The poop laughs: 'Hee-hee! It's me!'",
   faces={"T": ("disgusted and dizzy", "he sits on his big bottom, both BACK legs up in the air, one front paw pinches his nose, the other holds him up. His eyes are squeezed to thin lines, his brows are twisted, his mouth is bent down with the tongue out, he looks away from the poop."),
          "P": ("cheeky and triumphant", "a little flattened under one BACK paw, it laughs loudly with a wide open mouth. Its eyes are happy curves, its brows are up, it looks at the tiger.")},
   after="he will run to the door, holding his nose.", cam="from the front at floor level, his back paws and the poop near us.", extra=KIT + " One tiger with two front paws, two back paws, one tail.", smile=("P",)), "엉덩방아 · 뒷발 밑 개똥 · 코를 쥔 앞발"),
 ("p14b", dict(before="the kitchen was full of bad surprises and a terrible smell.", now="he wants to run away, but his big belly gets stuck in the small door.", line="",
   faces={"T": ("in a panic", "he pushes with all his strength, one paw pinches his nose, the other stretches out to the yard. His face is red, his cheeks are puffed, his eyes bulge and look out at the yard, his brows are slanted up in the middle, his mouth is squeezed tight around the crooked fang."),
          "P": ("playful", "tiny behind him inside the kitchen, it waves goodbye and laughs. Its eyes are happy curves, its brows are up, its mouth is wide open, it looks at his back.")},
   after="the grinding stone above the door will drop on his head.", cam="from the snowy yard, straight at the door; his belly fills the whole doorway.", extra=NIGHT, smile=("P",)), "문에 배가 낀 호랑이 · 당황한 얼굴"),
 ("p15", dict(before="he squeezed out of the door and BONK, the grinding stone fell on his head.", now="he is dizzy and will fall over in a moment.", line="",
   faces={"T": ("completely dizzy", "he wobbles on his thin back legs, arms hanging. His eyes are two swirls that look nowhere, his brows go in different directions, his mouth is open and crooked with the tongue hanging out. One round bump on his head, little yellow stars turn around it."),
          "M": ("strong and serious, job done", "it stands on the ground beside him with its hands on its sides. Its brows are straight, its eyes are calm and look up at him, its mouth is a firm line.")},
   after="he will fall onto the straw mat on the ground.", cam="from the front in the yard, the kitchen door behind him; a big flat straw mat lies on the snow in front of his feet.", extra=NIGHT), "빙글빙글 눈 · 혹 1개 · 바닥에 멍석"),
 ("p15b", dict(before="he fell onto the mat, and the mat rolled him up in one second.", now="he is wrapped up tight and cannot move at all.", line="the tiger begs: 'Help! I can't move!'",
   faces={"T": ("helpless and close to tears", "only his huge head sticks out at one end and his tail at the other end. His brows are slanted up in the middle, his eyes are big, wet and look at us for help, his mouth is a trembling, wide open cry, his ears hang down."),
          "S": ("proud, holding on tight", "its face is on the outside of the roll, its straw arms hug the roll. Its eyes are squeezed with effort, its brows are down, its mouth is a tight line, it looks toward the tiger's head.")},
   after="the carrier will lift him up and carry him to the river.", cam="from the side, a little above; the roll is as long as the cottage, like one giant rice roll.", extra=NIGHT), "울상 1개 · 김밥처럼 말림 · 꼬리 1개"),
 ("p16", dict(before="the carrier lifted the rolled-up tiger onto its back.", now="it races down the snowy path to the river, hop, hop!", line="",
   faces={"T": ("terrified of the wild ride", "his giant head sticks out of the top of the straw roll. The wind blows his cheeks and whiskers back, his eyes are round with tiny pupils and look at the river ahead, his brows are high, his mouth is a long scream."),
          "R": ("strong and determined", "it runs in giant steps on its two pole legs. Its brows are down, its eyes look straight ahead, its mouth is open and breathes hard, small white puffs of breath.")},
   after="one, two, three, splash! He will be thrown into the river.", cam="from the side, running from left to right, snow flying; the river waits at the right edge. The roll is three times bigger than the carrier.", extra=NIGHT + " Big full moon."), "비명 지르는 호랑이 · 힘껏 달리는 지게(다리 2개)"),
 ("p16b", dict(before="splash, he was thrown into the river.", now="he swims away and says sorry. The danger is over.", line="the tiger cries: 'I'm sorry! I will never come back!'",
   faces={"T": ("ashamed, sorry and very wet", "his wet fur hangs over his forehead, a small fish sits on his head. He looks back over his shoulder at the bank, his brows are slanted up in the middle, his eyes are big and teary, his mouth is turned down, and he holds his two front paws together to say sorry."),
          "R": ("relieved and glad", "it stands on the bank and waves goodbye with one arm. Its eyes are bright, its brows are relaxed, it has a friendly smile on its mouth and looks at the tiger.")},
   after="all the friends will go back to the old woman.", cam="from behind the carrier on the snowy bank, looking over the river; the tiger is big in the water, splashes around him, the empty straw mat on the snow.", extra=OLD + "Early dawn, first pink light, wide river without ice, bare trees.", smile=("R",)), "싹싹 비는 호랑이 · 머리 위 물고기 1마리"),
]
E = "Edit the attached picture. Keep the same place, light, colors, clothes, things and drawing style. Change ONLY the faces, the body poses and what is named below. "
W = "If houses can be seen outside the window or door, they are small straw-roofed cottages, not tiled roofs, and the sky is dark night."
F = [  # 표정이 글과 안 맞는 그림
 ("p05", "마지막이 될지도 모를 팥죽을 쑤는데 즐겁게 웃고 있어요", dict(before="winter has come, and tonight the tiger will come to eat her.", now="on the longest night she cooks porridge, but she can only think of the tiger.", line="",
   faces={"G": ("heavy-hearted and afraid of tonight", "she stirs slowly, her shoulders hang. Her brows are slanted up in the middle, her tired eyes look down into the pot, her mouth is closed and turned down.")}, after="she will start to cry.", cam="the same as now.", extra=W), "축 처진 어깨 · 걱정스러운 얼굴"),
 ("p05b", "눈물을 닦는데 입이 웃고 있어요", dict(before="she thought: 'What if this is my last porridge?'", now="she cannot hold it any more and cries quietly.", line="",
   faces={"G": ("very sad and lonely", "she presses the white cloth to one eye, her back is bent. Her eyes are half closed with big tears on both cheeks, her brows are slanted up in the middle, her mouth trembles and is turned down, she looks at the floor.")}, after="a little chestnut will hear her crying.", cam="the same as now.", extra=W), "눈물 두 뺨 · 아래로 처진 입"),
 ("p06", "“왜 울어요?” 하고 걱정하는데 알밤이 신나게 웃어요", dict(before="the old woman was crying alone.", now="the chestnut has just rolled in and sees her tears. She tells it that the tiger comes tonight.", line="the chestnut asks softly: 'Grandma, why are you crying?' She answers: 'A tiger is coming to eat me tonight.'",
   faces={"B": ("worried about her", "it stands close to her knee, one tiny hand on her skirt. Its eyes are big and look up at her face, its brows are slanted up in the middle, its mouth is a small open o."),
          "G": ("sad and frightened", "tears are on her cheeks, one hand is on her heart. Her wet eyes look down at the chestnut, her brows are slanted up in the middle, her mouth is open because she speaks, turned down.")}, after="the chestnut will promise to help.", cam="the same as now.", extra=W), "걱정하는 알밤 · 눈물 젖은 할머니"),
 ("p07", "“눈이 왜 빨개요?” 하고 걱정하는데 둘 다 웃고 있어요", dict(before="she cried so much that her eyes are red.", now="the turtle has crawled in and notices her red eyes. She tells it about the tiger.", line="the turtle asks: 'Grandma, why are your eyes so red?'",
   faces={"J": ("surprised and worried", "it stretches its neck up to her. Its eyes are round and look at her red eyes, its brows are slanted up, its mouth is a small open o, one front foot is raised."),
          "G": ("sad, but thankful that somebody asks", "she bends down, one hand on her cheek. Her eyes are red and wet and look at the turtle, her brows are slanted up in the middle, her mouth is small and turned down.")}, after="the turtle will promise to help, too.", cam="the same as now.", extra=W), "빨간 눈의 할머니 · 걱정하는 자라"),
 ("p09b", "호랑이를 기다리며 숨어 있는데 방긋 웃고 있어요", dict(before="the grinding stone ate its porridge and climbed up above the door.", now="it waits for the tiger in the dark. Quiet and tense.", line="",
   faces={"M": ("serious and watchful, like a guard", "it sits very still on the beam, both hands on its knees. Its brows are straight and low, its narrow eyes look down at the open door, its mouth is a firm closed line.")}, after="later it will drop on the tiger's head.", cam="the same as now.", extra=W), "망보는 진지한 얼굴"),
 ("p10b", "몰래 숨어서 기다리는데 지게가 활짝 웃어요", dict(before="they finished their porridge. The night gets deeper and the tiger comes soon.", now="both hide: the mat pretends to be a normal mat, the carrier pretends to be a normal carrier. They hold their breath.", line="",
   faces={"S": ("tense, trying not to move", "it lies completely flat on the ground. Only its two eyes are open and look sideways to the dark path, its brows are up, its mouth is a tiny tight line."),
          "R": ("tense and alert", "it stands stiff and still by the stone wall, straps hanging down. Its eyes look sideways to the dark path, its brows are low, its mouth is pressed shut.")}, after="they will hear footsteps in the snow.", cam="the same as now.", extra=NIGHT), "숨죽인 두 친구 · 옆을 살피는 눈"),
]
NM = {"T": "ch-pattiger", "G": "ch-patgranny", "B": "ch-chestnut", "J": "ch-softturtle", "P": "ch-poop", "M": "ch-millstone", "S": "ch-strawmat", "R": "ch-jige"}
def read(n):
    i = int(n[1:3]) - 1; b = n.endswith("b"); k = A[i][0][2]
    return A[i][b][0], " / ".join(x for x, _ in (PAGES[i][k:] if b else PAGES[i][:k]))
def main():
    o = [f"# 🐯 「팥죽 할멈과 호랑이」 다시 그리기: 호랑이 1장 + 장면 {len(X)}장 + 표정 고치기 {len(F)}장", "",
         "장면마다 **앞뒤 사정 · 지금 하는 말 · 누가 어떤 마음인지 · 눈과 눈썹과 입 · 보는 곳 · 보는 자리**를 다 적었어요. 받은 그림이 「확인」과 다르면 다시 그려 달라고 해 주세요.", "", "## 만드는 순서",
         "1. **호랑이 `ch-pattiger`** 1장만 먼저 만들어요. 마음에 들 때까지 이 한 장만 다시 그려요.",
         "2. 「2. 장면」은 순서대로 만들어요. 첫 번째로 **새 호랑이**, 두 번째로 지금 그림(장소 참고)을 올려요.",
         "3. 「3. 표정 고치기」는 **지금 그림 1장만** 올려요. 호랑이가 안 나와서 먼저 해도 돼요.",
         "4. ⚠️ 표정이 다르면 `The face is wrong. Read the feelings again and change only the faces.`, 진짜 동물처럼 나오면 `Too realistic. Make him a funny picture book character.`, 작으면 `Make him much bigger.`라고 말해 주세요.",
         "5. 크기는 정사각형 1024×1024, **같은 이름으로** `public/art/tales/patjuk/`에 올려 주세요.", "", "## 1. 호랑이", "", "### `ch-pattiger.png` — 호랑이",
         "- 함께 올릴 그림: 그림체 참고로 `patjuk-p01` 1장(앞의 호랑이 그림들은 올리지 마세요)", "- 확인: 큰 덩치 · 짙은 눈썹 · 삐뚤어진 송곳니 1개 · 겁주는데 어딘가 어리숙함 · 흰 배경", "```",
         STYLE + "Copy only the drawing STYLE of the attached picture, not its person. One full-body character, whole body from ears to tail, centered, plain white background. The tiger is " + TL + ". WHO HE IS: he believes he is the scariest boss of the mountain, but he is slow, greedy and clumsy, and everybody can see it. HE IS DOING: his scariest roar. He stands on his thin back legs, both front paws raised with claws out, chest pushed forward. FACE: his thick brows are pushed down in an angry V, his mouth is a gigantic open roar with the crooked fang, but his small eyes are a little crossed and one ear is folded over. He is NOT smiling. A tiny brown chestnut lies next to his foot to show how huge he is. No other people or objects." + RULE, "```", "", f"## 2. 장면 {len(X)}장"]
    for n, a, chk in X:
        t, L = read(n)
        ed = STYLE + "The FIRST attached picture is the tiger: the same body and fur. The SECOND attached picture shows only the place, the house and the drawing style; do NOT copy its tiger, its faces or its poses. "
        o += ["", f"### `patjuk-{n}.png` — {t}", "- 이 그림에서 읽는 글: " + L, "- 함께 올릴 그림: ① **새 `ch-pattiger`** ② 지금 `patjuk-" + n + "`" + "".join(f" {'③④'[j]} `{NM[w]}`" for j, w in enumerate(w for w in a["faces"] if w != "T")), "- 확인: " + chk, "```", scene(n, CAST, edit=ed, **a), "```"]
    o += ["", f"## 3. 표정 고치기 {len(F)}장"]
    for n, why, a, chk in F:
        t, L = read(n)
        o += ["", f"### `patjuk-{n}.png` — {t}", "- 고칠 곳: " + why, "- 이 그림에서 읽는 글: " + L, f"- 함께 올릴 그림: 지금 `patjuk-{n}` 1장", "- 확인: " + chk, "```", scene(n, CAST, edit=E, **a), "```"]
    p = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "docs", "art", "prompts", "patjuk-tiger.md")
    open(p, "w").write("\n".join(o) + "\n"); print("호랑이 1 + 장면", len(X), "+ 표정", len(F), "가장 긴 글", max(map(len, o)))
if __name__ == "__main__": main()
