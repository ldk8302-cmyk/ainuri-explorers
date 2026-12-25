"""예체능 퀴즈 그림 프롬프트(뮤즈용) → docs/art/prompts/arts-quiz.md"""
from pathlib import Path
STYLE = "Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, gentle paper texture, an even dark-brown (never black) pencil outline, cozy mid-saturation pastel palette, soft light from the upper left. Match the painting style of the attached reference picture island-style-ref exactly. Absolutely no text, letters, numbers, logos, signatures or watermarks."
CUT = "Plain pure white (#FFFFFF) background only: no floor, no cast shadow, no sparkles, no frame. Exactly ONE subject, centered, completely visible with 8% empty margin on every side. Square 1:1."
FULL = "A full-bleed scene, horizontal 16:10. One clear subject, easy for a 6-year-old to recognize at a small size. The upper-right corner is natural background (no blank boxes)."
KID = "Exactly ONE cheerful 6-year-old Korean child with short dark-brown hair and round rosy cheeks, plain coral-pink long-sleeve T-shirt, light-blue leggings, white sneakers, child proportions (about 3.5 heads tall)."
INS = [
 ("piano", "피아노", "a small upright piano seen from a slight front angle", "흰 건반과 검은 건반(검은 건반은 두 개·세 개씩)이 또렷한지", "The keyboard clearly shows white keys, with black keys in the real pattern: groups of two and three."),
 ("xylo", "실로폰", "a children's rainbow xylophone with exactly 8 metal bars and two mallets resting on it", "막대 8개, 왼쪽이 길고 오른쪽으로 갈수록 짧은지", "Bars go from longest on the left to shortest on the right, colored red, orange, yellow, green, sky blue, blue, purple, red."),
 ("guitar", "기타", "an acoustic guitar standing upright", "줄이 여섯 개인지, 소리 구멍이 있는지", "Six strings, one round sound hole, a natural wood body."),
 ("violin", "바이올린", "a violin with its bow placed beside it", "줄 네 개, 활이 옆에 있는지", "Four strings, f-shaped sound holes, chin rest; the bow is next to the violin and not touching it."),
 ("recorder", "리코더", "a cream-colored soprano recorder placed diagonally", "구멍이 앞쪽에 한 줄로 있는지", "Finger holes in one straight line on the front, a clear mouthpiece at the top."),
 ("trumpet", "트럼펫", "a shiny golden trumpet, side view", "누르는 단추(밸브) 세 개", "Exactly three valves, one bell, one mouthpiece."),
 ("drum", "북", "a red children's snare-style drum with two wooden drumsticks resting on top", "북채 두 개", "Exactly two drumsticks."),
 ("triangle", "트라이앵글", "a silver triangle instrument hanging from a short string loop, with its metal beater beside it", "한쪽 모서리가 열려 있는지, 치는 막대가 있는지", "The metal triangle is open at one bottom corner."),
 ("tambourine", "탬버린", "a round tambourine with small metal jingles around the wooden rim", "테두리에 작은 쇠 방울", "Five pairs of jingles spaced around the rim."),
 ("maraca", "마라카스", "a pair of colorful maracas crossed gently", "두 개 한 쌍", "Exactly two maracas."),
 ("castanets", "캐스터네츠", "a pair of children's castanets, one red shell and one blue shell joined by an elastic string", "빨강·파랑 두 짝", "Two round shells slightly open like a clam."),
 ("janggu", "장구", "a Korean traditional janggu, an hourglass-shaped drum lying on its side", "가운데가 잘록하고 양쪽에 둥근 가죽", "Slim waist in the middle, a round white leather head on both ends, red-brown body, V-shaped tightening ropes along the body."),
 ("sogo", "소고", "a Korean traditional sogo, a small flat hand drum with a short wooden handle", "손잡이가 달린 작은 북", "Round flat drum with a short handle at the bottom and a small blue-and-red taegeuk swirl in the center."),
 ("jing", "징", "a Korean traditional jing, a large round brass gong with a rope handle and one padded mallet", "끈 손잡이와 천을 감은 채", "Wide smooth golden brass disc with a shallow rim, a rope loop at the top, one mallet with a cloth-wrapped head."),
 ("gayageum", "가야금", "a Korean traditional gayageum, a long wooden zither placed diagonally", "줄 열두 개 정도, 줄마다 받침(안족)", "Long narrow wooden body, twelve strings, a small wooden bridge under each string."),
 ("kkwaenggwari", "꽹과리", "a Korean traditional kkwaenggwari, a small round brass hand gong with a small wooden mallet", "징보다 작고 끈이 짧은지", "Small brass disc with a thin short cord, and one slim wooden mallet with a round tip."),
]
POSE = [
 ("stand", "차렷", "standing straight, arms relaxed down at the sides, feet together"),
 ("hooray", "만세", "standing, both arms raised high in a V shape, hands open"),
 ("wide", "두 팔 벌리기", "standing, both arms stretched straight out to the sides at shoulder height, making a T shape"),
 ("hips", "허리에 손", "standing, both hands on the hips, elbows pointing out"),
 ("clap", "손뼉 치기", "standing, clapping both hands together in front of the chest"),
 ("heart", "머리 위로 하트", "standing, both arms curved above the head with fingertips touching, making one big heart shape"),
 ("onearm", "한 팔 들기", "standing, ONLY the arm on the right side of the picture raised straight up, the other arm down"),
 ("oneleg", "한 발로 서기", "balancing on ONE leg (the leg on the left side of the picture); the other knee is lifted and bent to the side; both arms stretched out to the sides"),
 ("squat", "쪼그려 앉기", "squatting low, both knees fully bent, both feet flat on the ground, hands on the knees"),
 ("legs", "다리 벌리기", "standing with both legs spread wide apart, both hands on the hips"),
 ("bend", "옆으로 기울이기", "standing, upper body bending clearly toward the left side of the picture; the arm on the right side of the picture reaches over the head, the other hand is on the hip"),
 ("plane", "비행기 자세", "airplane balance pose: standing on ONE leg, upper body leaning toward the left side of the picture, both arms spread like wings, the other leg stretched out toward the right side"),
 ("kick", "발차기", "gently kicking: standing on the leg on the left side of the picture, the other leg stretched out sideways to the right side of the picture"),
 ("jump", "폴짝 뛰기", "jumping in the air, both feet off the ground, knees bent, both arms raised"),
]
FACE = [("happy", "기뻐요", "a big happy open smile, eyes curved like crescents"), ("sad", "슬퍼요", "sad: eyebrows drooping, mouth turned down, one tear on the cheek"), ("angry", "화나요", "angry (still cute, not scary): eyebrows slanted down toward the nose, cheeks puffed, mouth pressed into a frown"), ("wow", "깜짝 놀랐어요", "surprised: eyes wide and round, eyebrows raised, small round open mouth"), ("sleepy", "졸려요", "sleepy: eyes almost closed, yawning a little, one hand near the mouth"), ("scared", "무서워요", "a little scared (gentle): shoulders raised, eyebrows worried, hands held near the cheeks")]
MOOD = [
 ("sleep", "아기가 새근새근 자는 밤", "느린 자장가", "A baby sleeping peacefully in a crib at night, moonlight through the window, a teddy bear beside the baby. Very quiet, calm mood."),
 ("race", "운동회 달리기", "빠르고 힘찬 음악", "Exactly THREE children running fast side by side on a sunny school sports field, colorful blank bunting above. Very energetic mood."),
 ("sled", "눈썰매", "딸랑딸랑 신나는 음악", "Exactly TWO laughing children riding one wooden sled down a snowy hill, snow flying. Joyful, fast mood."),
 ("party", "생일잔치", "생일 노래", "Exactly THREE children around a table with one birthday cake with candles, balloons, plain party hats. Joyful mood."),
 ("rain", "보슬비 내리는 창가", "마라카스 소리", "One child sitting by a window, watching soft rain fall on green leaves and puddles outside. Calm mood."),
 ("stars", "별이 반짝이는 밤", "트라이앵글 소리", "A wide deep-blue night sky full of twinkling stars above a small sleeping village on a hill. No people. Quiet, magical mood."),
 ("horse", "다그닥 달리는 말", "캐스터네츠 소리", "Exactly ONE brown horse galloping across a green meadow, seen from the side. Lively mood."),
 ("elephant", "쿵쿵 걷는 코끼리", "북소리", "Exactly ONE big friendly elephant walking with heavy steps on a savanna path, small dust puffs at its feet. Slow, heavy mood."),
]
o = ["# 🎨 예체능 퀴즈 그림 — 뮤즈용 프롬프트", "",
 f"> 모두 **{len(INS)+1+len(POSE)+len(FACE)+len(MOOD)}장**이에요. 지금은 코드로 그린 그림이 들어가 있어서 문제는 이미 풀 수 있어요. 그림이 오면 온 것부터 바꿔 넣어요.", "",
 "## 만드는 차례", "",
 "| 차례 | 무엇 | 장수 | 왜 필요한가요? |", "|---|---|---|---|",
 f"| ⭐ 1 | 악기 | {len(INS)} | 가장 급해요. 실로폰·트라이앵글·장구처럼 이모지에 없는 악기가 많고, 악기 이름을 배우는 문제에 계속 나와요. |",
 f"| ⭐ 2 | 듣기 장면 | {len(MOOD)} | 음악을 듣고 어울리는 장면을 고르는 문제의 보기예요. |",
 f"| 3 | 몸동작 어린이 | {len(POSE)+1} | 따라 하기·춤·균형 잡기. 14가지 동작이 **모두 같은 아이**여야 해요. |",
 f"| 4 | 얼굴 표정 | {len(FACE)} | 마음을 표정으로 나타내기. 몸동작과 같은 아이예요. |", "",
 "## 꼭 지켜 주세요", "",
 "1. 상자 안 영어를 **통째로** 복사하고, `docs/art/prompts/island-style-ref.png`를 그림체 참고로 늘 함께 올려요.",
 "2. 몸동작과 표정은 **3-0번 `kid-ref`를 먼저** 만들고, 나머지에 그 그림을 함께 올려요. 그래야 같은 아이가 나와요.",
 "3. 몸동작은 **팔과 다리의 자리가 곧 정답**이에요. 조금만 달라도 문제가 틀려지니 [확인]을 꼭 봐 주세요.",
 "4. 파일 이름은 제목 옆 이름 그대로 보내 주세요. 만든 만큼만 보내셔도 돼요.",
 "5. **명화(별이 빛나는 밤, 해바라기 …)는 만들지 마세요.** 진짜 그림이 아니면 잘못 배우게 돼요. 누구나 쓸 수 있는 진짜 그림 파일을 제가 구해서 넣을게요.",
 "6. 색칠 그림·종이접기·리듬 카드·색 섞기는 칸과 개수가 문제마다 바뀌어야 해서 코드로 그려요. 만들지 않으셔도 돼요.", ""]
def add(title, f, att, check, body): o.extend([f"### {title} — `{f}.png`", "", f"함께 올릴 그림: {att}  ", f"[확인] {check}", "", "```text", body, "```", ""])
o += ["## 1. ⭐ 악기", ""]
for f, ko, en, chk, more in INS: add(ko, "in-" + f, "`island-style-ref`", chk + " · 악기 하나만 · 글자 없음", f"[TASK] Draw {en}.\n[STYLE] {STYLE}\n[DETAILS] {more} Accurate, real-life structure so a child can learn the instrument from it. No face, no hands, no people, no music notes.\n[BACKGROUND] {CUT}")
o += ["## 2. ⭐ 듣기 장면", ""]
for f, ko, snd, en in MOOD: add(ko, "mood-" + f, "`island-style-ref`", f"이 그림의 소리: {snd} · 사람과 동물 수가 맞는지 · 글자 없음", f"[TASK] {en}\n[STYLE] {STYLE}\n[LAYOUT] {FULL}")
o += ["## 3. 몸동작 어린이", ""]
add("3-0. 기준이 되는 아이(먼저 만들어요)", "kid-ref", "`island-style-ref`", "온몸이 보이는지 · 옷에 무늬가 없는지", f"[TASK] Create a character reference: {KID} Standing, facing the viewer, whole body visible, gentle smile, arms slightly away from the body.\n[STYLE] {STYLE}\n[BACKGROUND] {CUT}")
for f, ko, en in POSE: add(ko, "pose-" + f, "`island-style-ref` · `kid-ref`", "팔 두 개·다리 두 개 · 동작이 설명과 같은지 · `kid-ref`와 같은 아이", f"[TASK] Draw the SAME child as in the attached kid-ref (same face, hair, clothes). Only the pose changes.\n[POSE] The child is {en}. Facing the viewer, whole body visible from head to feet. The pose must be clear even as a black silhouette. Exactly two arms and two legs.\n[STYLE] {STYLE}\n[BACKGROUND] {CUT}")
o += ["## 4. 얼굴 표정", ""]
for f, ko, en in FACE: add(ko, "face-" + f, "`island-style-ref` · `kid-ref`", "표정이 한눈에 보이는지 · `kid-ref`와 같은 아이", f"[TASK] Draw the SAME child as in the attached kid-ref, head and shoulders only.\n[EXPRESSION] The child looks {en}. The feeling must be recognizable at a very small size.\n[STYLE] {STYLE}\n[BACKGROUND] {CUT}")
Path("docs/art/prompts/arts-quiz.md").write_text("\n".join(o), encoding="utf-8")
