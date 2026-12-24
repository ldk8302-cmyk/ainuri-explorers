# 「산타 할아버지가 오실까?」 중간 그림 — 2~4화면마다 그림이 바뀌게(정글 책과 같은 방법)
#   python3 scripts/story/santa_cuts.py  → docs/art/prompts/santa-cuts.md (+ stories.ts 에 넣을 cuts 줄을 보여 줘요)
# CUTS[쪽] = (글마다 그림 글자: a 원래 그림 · b, c… 중간 그림, [(글자, 한글 제목, 친구, 새 인물, 장면, ⭐)])
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import santa as M

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
ALL = M.ORDER
STAR = True

CUTS = [
 ("baaaccdd", [
  ("b", "빨간 단풍잎이 떨어지는 어린이집 마당으로 들어오는 일곱 친구", ALL, [],
   "a cozy kindergarten front yard in autumn. Red and orange maple leaves are falling and swirling in the air. The seven children walk toward the kindergarten door holding hands in a happy line; Jia tries to catch a falling red leaf; Roun kicks up a pile of leaves. A warm wooden kindergarten building with a round window; NO sign or letters on it.", True),
  ("c", "손가락으로 밤을 세어 보는 하율이와 궁금한 소민이", ["hayul", "somin"], [],
   "close-up in the classroom by the calendar wall (the calendar has an EMPTY grid, no numbers). Hayul counts on both hands with a serious, thoughtful face; Somin leans in beside Hayul, looking at the fingers curiously, one finger on the chin.", False),
  ("d", "\"너무 길어!\" 바닥에 벌러덩 눕는 로운이와 다독이는 시우", ["roun", "siwoo"], [],
   "close-up on the classroom rug. Roun lies flat on the back with arms and legs spread out, making a funny dramatic \"too long!\" face. Siwoo kneels beside Roun, gently patting Roun's shoulder with a warm, kind smile.", False),
 ]),
 ("abbbacdd", [
  ("b", "산타를 상상하며 그리는 하율 · 시우 · 소민 (생각 구름 속 산타)", ["hayul", "siwoo", "somin"], [],
   "close-up at the art table. Hayul, Siwoo and Somin draw with crayons, looking up and imagining. Above them floats ONE soft cloud-shaped thought bubble showing a cute round Santa in a red suit with a big white beard and a round tummy (picture only, no letters).", True),
  ("c", "공룡을 탄 산타 그림을 자랑스럽게 들어 보이는 주환이", ["juhwan"], [],
   "close-up of Juhwan proudly holding up a crayon drawing toward the viewer: a child-like crayon picture of Santa riding a big green dinosaur. Juhwan grins with a confident, cool smile. Crayons on the table.", False),
  ("d", "조금 무서운 채빈이 손을 꼭 잡아 주는 지아", ["chaebin", "jia"], [],
   "close-up at the art table. Chaebin looks a little worried, holding a drawing of Santa close. Jia holds Chaebin's hand and smiles kindly, leaning shoulder to shoulder.", False),
 ]),
 ("abccdddee", [
  ("b", "빨간 자동차와 거북선을 꿈꾸는 로운이", ["roun"], [],
   "close-up of Roun sitting on the rug with eyes sparkling, both fists up with excitement. Above Roun floats one big soft dream cloud showing a shiny red toy car and a small Korean turtle ship (geobukseon, a round wooden warship with a turtle-shell roof) side by side. Pictures only, no letters.", False),
  ("c", "공룡 알을 꿈꾸는 주환이와 보물 상자를 꿈꾸는 하율이", ["juhwan", "hayul"], ["harin"],
   "Juhwan and Hayul sit side by side on the rug, each with a dream cloud above: Juhwan's cloud shows a big speckled dinosaur egg; Hayul's cloud shows a wooden treasure chest with a big lock and little Harin pulling at the lid but unable to open it (Hayul giggles). Pictures only.", False),
  ("d", "색연필 · 요리 놀이 · 손가락 인형을 꿈꾸는 채빈 · 소민 · 시우", ["chaebin", "somin", "siwoo"], ["poounnie"],
   "Chaebin, Somin and Siwoo sit in a row on the rug, each with a small dream cloud above: Chaebin — a box of colored pencils and a drawing of the teddy bear Pooh Unnie; Somin — a toy pot and frying pan with a toy egg; Siwoo — three cute finger puppets (a bunny, a chick, a bear) and two little children laughing. Pictures only, no letters.", False),
  ("e", "\"비밀이야!\" 입에 손가락을 대고 웃는 지아", ["jia", "somin"], [],
   "close-up of Jia smiling mischievously with one finger on the lips (\"it's a secret!\"), eyes sparkling. Somin, beside Jia, leans in very curiously, trying to guess. Behind Jia, a tiny closed gift box with a ribbon floats in a small dream cloud.", True),
 ]),
 ("bbaccdd", [
  ("b", "눈 내리는 어린이집 — 창문마다 바깥을 보는 친구들 얼굴", ALL, [],
   "outside view of the cozy kindergarten building on a snowy winter morning. Soft big snowflakes fall; snow covers the roof, small pine trees and the yard. Through the big classroom window we see the seven children's happy faces pressed to the glass, looking out at the snow. NO sign or letters on the building.", True),
  ("c", "창가에서 \"정말 오실까?\" 걱정하는 하율이와 시우", ["hayul", "siwoo"], [],
   "close-up by the classroom window with snow falling outside. Hayul rests the chin on both hands on the windowsill, wondering. Siwoo stands beside Hayul with a worried face, holding the window frame, looking up at the grey snowy sky.", False),
  ("d", "루돌프의 반짝이는 코를 떠올리는 주환이와 신난 소민이", ["juhwan", "somin"], ["rudolph"],
   "Juhwan points up with a confident smile; Somin cheers with both arms up. Above them, a big soft dream cloud shows Rudolph the reindeer flying through a snowy night sky, the round red nose glowing like a little lamp and lighting the way. Pictures only.", False),
 ]),
 ("bbaccddeea", [
  ("b", "작은 목소리로 말하는 소민이, 귀를 기울이는 친구들", ALL, [],
   "the classroom rug. Somin, in the middle, whispers with both hands beside the mouth. The other six children lean in close around Somin with wide, surprised eyes. Soft, slightly quiet mood.", True),
  ("c", "고백하는 소민이와 하율이 (생각 구름: 윤식이와 다툼 · 하린이에게 화냄)", ["somin", "hayul"], ["yunsik", "harin"],
   "Somin and Hayul sit side by side looking down, a little sorry. Above Somin a small memory cloud shows Somin and little Yunsik pulling the same toy; above Hayul a small memory cloud shows Hayul frowning with hands on hips at little Harin. Gentle, not dramatic.", False),
  ("d", "고백하는 로운이와 주환이 (생각 구름: 발 구르기 · 공룡 숨기기)", ["roun", "juhwan"], [],
   "Roun and Juhwan sit side by side looking sheepish. Above Roun a small memory cloud shows Roun stomping and crying with an open mouth; above Juhwan a small memory cloud shows Juhwan hugging a green dinosaur toy away from a friend. Gentle mood.", False),
  ("e", "고백하는 시우와 채빈이 (생각 구름: 엄마 말 안 듣기 · 우는 모습)", ["siwoo", "chaebin"], [],
   "Siwoo and Chaebin sit side by side, a little sad. Above Siwoo a small memory cloud shows Siwoo shaking the head and covering both ears; above Chaebin a small memory cloud shows Chaebin crying with tears. Gentle, soft mood.", False),
 ]),
 ("bbcccaaa", [
  ("b", "\"나만 못 받으면 어떡해?\" 걱정하는 채빈이와 시우", ["chaebin", "siwoo"], [],
   "close-up of Chaebin and Siwoo sitting close together on the rug, both with worried faces; Chaebin hugs both knees, Siwoo holds Chaebin's sleeve.", False),
  ("c", "가슴에 손을 얹고 방법을 알려 주는 지아, \"어떻게?\" 묻는 로운이", ["jia", "roun"], [],
   "Jia stands up in front of the friends with one hand on the chest, eyes closed, showing how to take a deep breath, with a calm proud smile (a small soft breath swirl). Roun looks up at Jia with a curious \"how?\" face, head tilted.", True),
 ]),
 ("bccddaaee", [
  ("b", "블록으로 멋진 성을 완성한 하율이", ["hayul"], [],
   "a cozy living room at home in winter. Hayul kneels proudly beside a tall, colorful block castle with towers and a little flag (no letters), placing the last block on top with a big happy smile.", False),
  ("c", "와르르! 성을 무너뜨린 하린이와 깜짝 놀란 하율이", ["hayul"], ["harin"],
   "the living room. The block castle tumbles down with blocks flying in the air (a soft motion swish). Little Harin stands frozen with hands up and a surprised \"oops\" face; Hayul gasps with both hands on the cheeks.", True),
  ("d", "화가 나지만 친구들과의 약속을 떠올리는 하율이", ["hayul"], [],
   "close-up of Hayul with puffed red cheeks and clenched little fists, about to shout, then remembering: a small soft thought cloud shows the seven friends breathing together with eyes closed. Gentle, not scary.", False),
  ("e", "하린이와 함께 성을 다시 쌓는 하율이", ["hayul"], ["harin"],
   "the living room. Hayul and little Harin build the block castle again together, both smiling; Harin hugs Hayul's arm lovingly. A small heart floats above them.", False),
 ]),
 ("bccddaae", [
  ("b", "접시에 딱 하나 남은 쿠키를 바라보는 소민이와 윤식이", ["somin"], ["yunsik"],
   "a warm home kitchen table. On a white plate there is just ONE round chocolate-chip cookie. Somin and little Yunsik both stare at it with wide eyes from opposite sides of the table, chins on the table edge.", False),
  ("c", "\"내 거야!\" 쿠키를 서로 잡으려는 소민이와 윤식이", ["somin"], ["yunsik"],
   "the kitchen table. Somin and little Yunsik both reach for the same cookie at once, each with a pouting \"it's mine!\" face. Funny and gentle, not angry.", True),
  ("d", "눈물이 고인 윤식이, 눈을 감고 숨을 쉬는 소민이", ["somin"], ["yunsik"],
   "close-up. Little Yunsik's eyes fill with tears, lip trembling. Somin closes the eyes and takes a deep breath (a small soft breath swirl), hand on the chest, calming down.", False),
  ("e", "쿠키를 반씩 먹으며 꼭 껴안는 남매", ["somin"], ["yunsik"],
   "the kitchen. Somin and little Yunsik each hold one half of the cookie and munch happily; Yunsik hugs Somin with a big smile. Cookie crumbs on their cheeks.", False),
 ]),
 ("bbcccddeaa", [
  ("b", "거실 바닥 가득 자동차를 늘어놓고 노는 로운이", ["roun"], [],
   "a living room at home. The floor is covered with many toy cars in red, blue and yellow, lined up like a traffic jam. Roun lies on the tummy playing with a red car, very happy. An empty wooden toy box is nearby.", False),
  ("c", "\"싫어! 더 놀고 싶어!\" 팔짱을 끼고 발을 구르는 로운이", ["roun"], [],
   "close-up of Roun standing with arms crossed, cheeks puffed, stomping one foot (small soft stomp lines), a grumpy but cute face. Toy cars around the feet.", False),
  ("d", "거북선 장난감을 꼭 쥐고 꾹! 후! 숨을 쉬는 로운이", ["roun"], [],
   "close-up of Roun holding a small toy Korean turtle ship (geobukseon, round wooden warship with a turtle-shell roof) to the chest with both hands, eyes closed, taking a big brave breath (a small soft breath swirl). Determined, heroic little expression.", True),
  ("e", "자동차를 하나씩 상자에 넣는 로운이", ["roun"], [],
   "Roun happily puts toy cars one by one into the wooden toy box: a red car in one hand, a blue car in the other, a yellow car already inside. Fewer cars left on the floor.", False),
 ]),
 ("bbccaaadde", [
  ("b", "티라노 장난감으로 노는 주환이, 다가오는 시우", ["juhwan", "siwoo"], [],
   "the classroom toy corner. Juhwan sits on the floor playing with a green T-rex toy, making it roar. Siwoo walks up shyly with hands together, asking to try.", False),
  ("c", "공룡을 꼭 안고 고민하는 주환이", ["juhwan"], [],
   "close-up of Juhwan hugging the green T-rex toy tight to the chest, looking to the side, thinking hard with a small frown — a little thought cloud shows Siwoo's hopeful face.", False),
  ("d", "점심시간, 당근을 보고 얼굴을 찡그리는 시우", ["siwoo"], [],
   "the kindergarten lunch table. Siwoo sits in front of a lunch tray with rice, soup and a few orange carrot slices, making a funny \"yuck\" face and leaning away from the carrots. A spoon in hand.", False),
  ("e", "눈 딱 감고 먹은 당근이 맛있어서 깜짝 놀란 시우", ["siwoo"], [],
   "close-up of Siwoo at the lunch table holding a carrot slice on a fork, chewing, eyes wide with happy surprise (\"Huh? It's good!\"), a small sparkle beside the face.", True),
 ]),
 ("bbbccdaae", [
  ("b", "깜깜한 밤, 푸언니를 꼭 안고 누운 채빈이", ["chaebin"], ["poounnie"],
   "a cozy bedroom at night, a warm star-shaped night light, a moon in the dark-blue window. Chaebin, in yellow pajamas, lies in bed under a starry quilt hugging the teddy bear Pooh Unnie tight, smiling softly.", False),
  ("c", "문가에서 \"무서워\" 하는 채은이와 조금 무서운 채빈이", ["chaebin"], ["chaeeun"],
   "the dark bedroom. Little Chaeeun, in yellow moon pajamas, peeks in at the doorway, scared, holding the door frame. Chaebin sits up in bed hugging Pooh Unnie, also a little scared of the dark shadows (soft, not scary).", False),
  ("d", "푸언니를 안고 눈을 감고 숨을 쉬는 채빈이", ["chaebin"], ["poounnie"],
   "close-up of Chaebin sitting in bed in the night-light glow, eyes closed, taking a brave deep breath (a small soft breath swirl), hugging Pooh Unnie.", False),
  ("e", "푸언니를 사이에 두고 꼭 붙어 잠든 자매", ["chaebin"], ["chaeeun", "poounnie"],
   "the bedroom at night, soft moonlight. Chaebin and little Chaeeun sleep peacefully side by side under the starry quilt, Pooh Unnie snuggled between them. Tiny stars on the ceiling from the night light.", True),
 ]),
 ("bbccddaaa", [
  ("b", "잠이 오지 않아 눈을 뜨고 누운 지아", ["jia"], [],
   "Jia's bedroom at night, snow falling outside the window, soft moonlight. Jia, in pink pajamas, lies in bed with the quilt pulled up, eyes wide open, looking at the ceiling, unable to sleep.", False),
  ("c", "엄마에게 \"사실은 걱정돼\" 털어놓는 지아", ["jia"], ["jiamom"],
   "Jia's bedroom, a little lamp on. Jia sits up in bed hugging a pillow; Jia's mom sits on the edge of the bed, leaning close and listening gently.", False),
  ("d", "몰래 울었던 일을 이야기하는 지아 (생각 구름)", ["jia"], ["jiamom"],
   "close-up of Jia looking down sadly, telling mom; above Jia a small soft memory cloud shows Jia crying alone behind a curtain. Jia's mom strokes Jia's hair.", True),
 ]),
 ("bbccccaaadde", [], ),
]
# 13~17쪽
CUTS[12] = ("bbccccaaaddde", [
  ("b", "크리스마스로 꾸민 교실에서 문을 바라보며 기다리는 친구들", ALL, ["somi", "hyangkyung"],
   "the classroom decorated for Christmas: a Christmas tree with lights, paper snowflakes, garlands (no letters). The seven children sit on the rug in a row, all looking at the closed door with excited, hopeful faces. Ms. Somi and Ms. Hyangkyung stand at the side smiling.", False),
  ("c", "\"쉿!\" 종소리에 귀를 기울이는 친구들", ALL, ["somi"],
   "the decorated classroom. The children freeze and listen: Hayul puts a finger on the lips (\"shh!\"), Somin cups a hand behind the ear, the others look toward the door with wide eyes. Small golden musical sparkles drift in under the door (a bell sound). Ms. Somi smiles mysteriously.", True),
  ("d", "빨간 옷 · 하얀 수염 · 커다란 배를 가리키며 신난 시우 · 하율 · 로운", ["siwoo", "hayul", "roun"], ["santa"],
   "close-up in the classroom. Santa stands in the middle laughing. Siwoo points at the red suit, Hayul points at the big white beard, Roun points at the big round belly, all three amazed and delighted.", False),
  ("e", "\"쿠키를 많이 먹었단다!\" 배를 잡고 웃는 산타와 친구들", ALL, ["santa"],
   "the classroom. Santa laughs heartily holding the round belly with both hands, a few cookie crumbs on the beard. The seven children laugh around Santa.", False),
])
CUTS.append(("bbccddeeeaa", [
  ("b", "눈 덮인 마당의 커다란 썰매와 루돌프, 뛰어나오는 친구들", ALL, ["rudolph"],
   "the snowy kindergarten yard. A big red wooden sleigh with gold trim and a sack of presents stands on the snow, Rudolph standing in front of it. The seven children run out of the kindergarten door toward it, wearing their sweaters with matching knit scarves, mouths open with joy.", True),
  ("c", "루돌프의 빨간 코를 보고 깜짝 놀란 주환이", ["juhwan"], ["rudolph"],
   "close-up in the snowy yard. Juhwan, in a mint scarf, stares face to face at Rudolph's shiny glowing red nose, mouth wide open, totally amazed — usually cool, now surprised.", False),
  ("d", "썰매 옆에서 \"자동차보다 빨라요?\" 묻는 로운이와 웃는 산타", ["roun"], ["santa"],
   "the snowy yard beside the sleigh. Roun, in a red scarf, touches the shiny sleigh and looks up asking Santa; Santa bends down, laughing, pointing up at the sky.", False),
  ("e", "손을 번쩍 든 소민이, 머뭇거리는 채빈이를 응원하는 지아", ["somin", "jia", "chaebin"], ["rudolph"],
   "the snowy yard near Rudolph. Somin raises a hand high, bouncing (\"me first!\"). Jia gently holds Chaebin's hand and encourages; Chaebin hesitates a step behind Jia, a little scared, looking at Rudolph. All wear matching knit scarves.", False),
]))
CUTS.append(("aabbccddee", [
  ("b", "보물 상자를 받은 하율이와 요리 놀이 세트를 받은 소민이", ["hayul", "somin"], ["santa"],
   "the classroom by the Christmas tree. Hayul hugs a wooden treasure chest with a lock, delighted; Somin holds up a toy cooking set (a pot and a frying pan), jumping with joy. Santa smiles behind them.", False),
  ("c", "색연필을 받은 채빈이와 손가락 인형을 받은 시우", ["chaebin", "siwoo"], ["santa"],
   "the classroom. Chaebin opens a box of colored pencils, eyes shining; Siwoo wiggles three finger puppets (a bunny, a chick, a bear) on the fingers, laughing. Santa smiles behind them.", False),
  ("d", "\"트리케라톱스 알이야!\" 커다란 공룡 알을 안은 주환이", ["juhwan"], [],
   "close-up of Juhwan hugging a big speckled dinosaur egg almost as big as the torso, with a huge proud smile; a small dream cloud shows a cute baby Triceratops peeking out of the egg.", True),
  ("e", "바퀴 달린 빨간 거북선을 받은 로운이", ["roun"], [],
   "close-up of Roun holding up a red toy turtle ship with four little wheels (a round warship with a turtle-shell roof, like a car), eyes sparkling, shouting with joy.", False),
]))
CUTS.append(("bbcccdddeeaaa", [
  ("b", "친구들 뒤에서 차례를 기다리는 지아", ["jia"], ["santa"],
   "the classroom by the Christmas tree. In the background, Santa hands out presents to other children (seen small and blurry). In front, Jia stands patiently with hands together, smiling politely and waiting.", False),
  ("c", "텅 빈 자루를 들여다보는 산타, 눈물을 참는 지아", ["jia"], ["santa"],
   "the classroom. Santa peers into the big empty red sack with a surprised face. Jia stands in front of Santa, holding back tears, lips pressed together, eyes shiny.", True),
  ("d", "울고 있는 지아 곁에 모인 친구들 — 인형과 색연필을 내미는 시우와 채빈", ALL, [],
   "the classroom. Jia cries softly (small tears); the other six children gather close around Jia. Siwoo offers the finger puppets; Chaebin offers the box of colored pencils; Hayul pats Jia's back; Somin, Roun and Juhwan look worried and kind.", False),
  ("e", "작은 상자를 물고 달려오는 루돌프, \"이런!\" 놀라는 산타", [], ["rudolph", "santa"],
   "the classroom doorway. Rudolph trots in holding a small red gift box with a gold ribbon gently in the mouth; Santa turns around with a hand on the cheek, surprised and happy (\"Oh my!\").", False),
]))
CUTS.append(("bbbcccdddeaaffff", [
  ("b", "산타 앞에 서서 약속하는 로운이와 채빈이", ["roun", "chaebin"], ["santa"],
   "the snowy kindergarten yard in the evening. Roun and Chaebin stand in front of Santa, each with one hand raised like making a promise, serious and brave faces. Santa listens, smiling warmly.", False),
  ("c", "약속하는 하율 · 소민 · 주환", ["hayul", "somin", "juhwan"], ["santa"],
   "the snowy yard in the evening. Hayul, Somin and Juhwan stand in a row in front of Santa, each with a hand on the chest, making a promise with proud smiles.", False),
  ("d", "약속하는 시우와 지아, 따뜻하게 쓰다듬는 산타", ["siwoo", "jia"], ["santa"],
   "the snowy yard in the evening. Santa kneels on one knee and gently puts a big hand on Siwoo's and Jia's heads; Siwoo and Jia smile with hands on the chest.", True),
  ("e", "딸랑딸랑! 하늘로 날아오르는 썰매", ALL, ["santa", "rudolph"],
   "the snowy yard at dusk. Santa's sleigh pulled by Rudolph lifts off from the snow, rising to the LEFT side of the sky with a trail of golden sparkles and snow puffs. The seven children look up in wonder, some jumping.", False),
  ("f", "\"삼백육십오 밤!\" 하하하 웃음이 터진 친구들", ALL, [],
   "the snowy yard in the evening, warm lights glowing in the kindergarten windows. Hayul holds up both hands counting with a funny face, Roun's mouth hangs open in shock, and the other children burst out laughing, holding their tummies. Joyful ending.", False),
]))

def kids_lines(kids, page):
    out = []
    for k in kids:
        s = f"[CHARACTER] {M.kid_line(k)}"
        if page in (11, 12): s = s.replace(M.KIDS[k][4], f"{M.KIDS[k][2]} pajamas (long sleeves, long pants), bare feet")
        if page in (14, 17): s += " A knit scarf in the same color."
        out.append(s)
    return out

def build():
    out = []; A = out.append
    blk = lambda *p: "```text\n" + "\n".join(p) + "\n```\n"
    n = sum(len(c[1]) for c in CUTS)
    A(f"# 🎄 「산타 할아버지가 오실까?」 중간 그림 {n}장 — 뮤즈용 프롬프트\n")
    A(f"> 지금은 그림 한 장에 글이 평균 10화면이에요. 중간 그림을 넣으면 정글 책처럼 **2~4화면마다 그림이 바뀌어요**(17장 → {17 + n}장).")
    A("> 앱은 미리 준비해 뒀어요. **그림이 온 것부터 하나씩 바뀌고**, 아직 없는 자리에는 지금 그림이 그대로 나와요.\n")
    A("## 만드는 방법\n")
    A("1. **⭐ 17장부터** 만들어요(쪽마다 1장, 가장 중요한 순간). 나머지는 시간 날 때 이어서 하면 돼요.")
    A("2. 상자 안 글을 **통째로** 복사하고, 적힌 그림을 함께 올려요. 그 쪽의 원래 그림(`santa-pNN`)은 **장소와 화풍**을, 캐릭터 그림(`ch-…`)은 **얼굴과 옷**을 맞추는 데 써요. 올릴 수 있는 장수가 모자라면 캐릭터 그림을 먼저 넣어요.")
    A("3. 뮤즈가 사람 수를 자주 틀려서, 중간 그림은 대부분 **1~3명만 크게** 나와요. 일곱 명이 다 나오는 그림에는 `ch-sall`을 올려요.")
    A("4. 푸언니가 나오는 그림에는 상점 P언니 그림(`ch-pu-basic`)을 올려요(노란 곰 · 분홍 원피스).")
    A("5. 저장 이름은 제목 옆 이름 그대로(예: `santa-p01b.png`). 만든 만큼만 보내 주시면 Claude가 확인하고 다듬어서 넣어요.")
    A("6. **확인할 것**: 글자 · 숫자가 없나요? 오른쪽 위 모서리가 자연스러운 배경인가요(덧칠한 네모 없음)? 적힌 사람만 나오나요? 옷 색이 맞나요?\n")
    A("## 한눈에 보기\n\n`원래`는 이미 있는 그림이에요.\n")
    A("| 쪽 | 그림이 바뀌는 순서(괄호는 그 그림에서 읽는 글 수) |\n|---|---|")
    for i, ((ko, _, _), (seq, cs)) in enumerate(zip(M.P, CUTS), 1):
        stars = {c[0] for c in cs if c[5]}
        runs = []; j = 0
        while j < len(seq):
            k = j
            while k < len(seq) and seq[k] == seq[j]: k += 1
            runs.append(("원래" if seq[j] == "a" else ("⭐" if seq[j] in stars else "") + seq[j]) + f"({k - j})"); j = k
        A(f"| {i}. {ko} | {' → '.join(runs)} |")
    A("")
    for i, ((ko, en, lines), (seq, cs)) in enumerate(zip(M.P, CUTS), 1):
        A(f"## {i}쪽. {ko}\n")
        for (c, title, kids, news, desc, star) in cs:
            said = [lines[j][1] for j in range(len(seq)) if seq[j] == c]
            att = [f"santa-p{i:02d}"] + (["ch-sall"] if len(kids) == 7 else [f"ch-{k}2" for k in kids]) + [("ch-pu-basic" if k == "poounnie" else f"ch-{'xsanta' if k == 'santa' else k}") for k in news]
            A(f"### {'⭐ ' if star else ''}{title} — `santa-p{i:02d}{c}.png`\n")
            A(f"함께 올릴 그림: {' · '.join('`' + a + '`' for a in att)}  ")
            A(f"이 그림에서 읽는 글: {' / '.join(said)}\n")
            ref = (f"[REFERENCE] The attached picture santa-p{i:02d} shows the same place, the same characters and the same painting style. "
                   "Match its colors, light and way of painting, but draw a NEW moment with a new camera view; do not copy its layout.")
            nw = []
            for k in news:
                if k == "poounnie": nw.append("[CHARACTER] Pooh Unnie: Chaebin's teddy bear, exactly as in the attached picture ch-pu-basic: a soft butter-yellow plush bear with round ears, pink cheeks, a happy smile, wearing a pink dress with a green leaf collar and a pink headband.")
                else: nw.append(f"[CHARACTER] {M.new_line(k)}")
            who = [M.KIDS[k][1] for k in kids] + [M.NEW[k][1] for k in news]
            cnt = (f"exactly {len(kids)} child{'ren' if len(kids) != 1 else ''} from our class ({', '.join(M.KIDS[k][1] + ' in ' + M.KIDS[k][2] for k in kids)})" if kids else "no children from our class")
            extra = [M.NEW[k][1] for k in news if k not in ("poounnie", "rudolph")]
            cnt += (" plus " + ", ".join(extra) if extra else "") + ". No extra people."
            A(blk(M.STYLE.replace('the attached style reference picture (a page from our earlier book "A Walk in the Jungle")', f"the attached picture santa-p{i:02d} (a page from this same book)"), M.COMP.replace("All characters stay inside the lower two-thirds of the picture, whole bodies visible, nothing cut off at the edges.",
                  "Close-ups may show the characters from the waist up; faces are never cut off at the edges."),
                  ref, *kids_lines(kids, i), *nw, f"[SCENE] Picture book \"Will Santa Come?\", {desc}",
                  f"[CHECK] Count the people: {cnt} No text, letters or numbers anywhere. The top-right corner is natural background."))
    open(os.path.join(ROOT, "docs", "art", "prompts", "santa-cuts.md"), "w").write("\n".join(out))
    return n

if __name__ == "__main__":
    for i, ((_, _, lines), (seq, cs)) in enumerate(zip(M.P, CUTS), 1):
        assert len(seq) == len(lines), (i, len(seq), len(lines))
        assert "a" in seq and sorted(set(seq) - {"a"}) == sorted(c[0] for c in cs), i
        import re
        assert all(len(m.group(0)) <= 5 for m in re.finditer(r"(.)\1*", seq)), (i, seq)
    n = build()
    print("중간 그림", n, "⭐", sum(c[5] for x in CUTS for c in x[1]))
    print("cuts:", [c[0] for c in CUTS])
