# 파랑새반 이야기 2권 「산타 할아버지가 오실까?」 — 한영 본문 + 뮤즈용 그림 프롬프트
#   python3 scripts/story/santa.py  → docs/art/prompts/santa.md
# 본문(PAGES)은 그림이 오면 src/data/stories.ts 의 BLUE 에 그대로 옮겨요(앱 규칙도 여기서 미리 검사해요)
import os, re, json

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")

# ───────── 그림 공통 문장 ─────────
STYLE = ("[STYLE] Match the art style of the attached style reference picture (a page from our earlier book \"A Walk in the Jungle\") exactly: "
 "a warm children's picture-book illustration in soft colored pencil and watercolor-gouache, gentle paper grain, thin warm-brown pencil outlines (never black ink). "
 "Cute, rounded children about 3 heads tall with big round heads, large glossy dark-brown eyes with white highlights, rosy pink cheeks, small noses and small smiling mouths, small rounded hands. "
 "Warm, cozy, calm pastel colors with medium saturation; soft light; short lavender-brown shadows. Gentle and never scary, made for 5–7 year olds. "
 "Absolutely no text, letters, numbers, speech bubbles, signs, logos, signatures or watermarks anywhere in the image.")
GREEN = ("[BACKGROUND] Flat, pure chroma-key green (#00FF00) only, perfectly even, no paper texture, no gradient, no floor, no cast shadow, no glow or outline halo. "
 "Exactly one subject, centered, whole body visible from head to feet with 10% empty margin on every side. Do not use this bright green anywhere on the subject. Square 1:1.")
COMP = ("[COMPOSITION] Square 1:1, full-bleed: the painting fills all four edges, no border, frame or white margin. "
 "The TOP-RIGHT corner area (right quarter of the width × top quarter of the height) shows only simple background such as wall, window frame, sky or leaves — "
 "no faces, no characters, no important objects there (an app icon will cover it). Keep that corner painted naturally as part of the scene: never paste a flat patch of color there. "
 "All characters stay inside the lower two-thirds of the picture, whole bodies visible, nothing cut off at the edges.")

# 일곱 친구: 1권과 같은 얼굴·머리 + 이번 책은 겨울 옷(1권 티셔츠와 같은 색)
KIDS = {
 "chaebin": ("채빈", "Chaebin", "yellow", "two high pigtails tied with a sky-blue bow and a small hair clip",
   "a sunflower-yellow knit sweater with a few small white stars, khaki long pants, yellow sneakers"),
 "hayul": ("하율", "Hayul", "sky blue", "straight bangs and two braids with pink hair ties",
   "a sky-blue knit sweater, navy long pants, sky-blue sneakers"),
 "jia": ("지아", "Jia", "pink", "shoulder-length hair with a small pink hair clip",
   "a rose-pink knit sweater, khaki long pants, pink sneakers"),
 "somin": ("소민", "Somin", "orange", "two round buns on top of the head with pink ribbons",
   "a tangerine-orange knit sweater, denim long pants, orange sneakers"),
 "roun": ("로운", "Roun", "red", "short, slightly messy hair",
   "a tomato-red knit sweater, khaki long pants, red sneakers"),
 "juhwan": ("주환", "Juhwan", "mint-and-white stripes", "short, neat hair",
   "a mint-and-white horizontally striped knit sweater, navy long pants, mint sneakers"),
 "siwoo": ("시우", "Siwoo", "lavender", "short hair and a round face",
   "a lavender knit sweater, khaki long pants, lavender sneakers"),
}
ORDER = list(KIDS)
# 새로 나오는 사람·동물: (한글, 영어, 생김새, 첨부하면 좋은 그림·사진)
NEW = {
 "chaeeun": ("채은 (채빈이 동생)", "Chaeeun", "a 4-year-old little girl, Chaebin's younger sister: same face shape and eyes as Chaebin but smaller and chubbier, one short ponytail on top with a small yellow bow. "
   "Butter-yellow pajamas with little white moons, bare feet", "채은이 사진(있으면) + `ch-chaebin.png`"),
 "harin": ("하린 (하율이 동생)", "Harin", "a 4-year-old little girl, Hayul's younger sister: same round face and straight bangs as Hayul but smaller, short bob hair. "
   "A light-blue dress with small white dots over white leggings, blue indoor slippers", "하린이 사진(있으면) + `ch-hayul.png`"),
 "yunsik": ("윤식 (소민이 동생)", "Yunsik", "a 4-year-old little boy, Somin's younger brother: same face as Somin but smaller, short round haircut. "
   "A peach-orange sweatshirt with a small bear face on the chest, navy pants, orange indoor slippers", "윤식이 사진(있으면) + `ch-somin.png`"),
 "somi": ("소미 선생님", "Ms. Somi", "a kind young kindergarten teacher in the late 20s (follow the attached photo for face, hair and look if attached): shoulder-length dark-brown hair tucked behind the ears, warm smile. "
   "A cream knit cardigan over a white shirt, a pale-yellow apron with one small pocket, beige long skirt, white indoor shoes", "선생님 사진(동의를 받았으면)"),
 "hyangkyung": ("향경 선생님", "Ms. Hyangkyung", "a cheerful young kindergarten teacher in the 30s (follow the attached photo for face, hair and look if attached): long dark hair in a low ponytail, bright smile. "
   "A sage-green knit sweater, a light-pink apron, navy long pants, white indoor shoes", "선생님 사진(동의를 받았으면)"),
 "santa": ("산타 할아버지", "Santa", "a jolly, plump grandpa Santa with rosy cheeks, round gold glasses, a big fluffy white beard and mustache, kind twinkling eyes. "
   "A classic red suit and red hat with white fur trim, a wide black belt with a gold buckle, black boots. Friendly and soft, never scary", "—"),
 "rudolph": ("루돌프", "Rudolph", "a gentle young reindeer with soft caramel-brown fur, a cream belly, big friendly eyes with long lashes, small rounded antlers, "
   "a round shiny red nose with a soft glow, a red collar with one small golden bell. An original design — not based on any movie or TV character", "—"),
 "rounmom": ("로운이 엄마", "Roun's mom", "a young Korean mother in her 30s: short wavy dark-brown hair, warm smile, a coral-red knit cardigan over a white T-shirt, blue jeans, house slippers", "사진(있으면)"),
 "jiamom": ("지아 엄마", "Jia's mom", "a young Korean mother in her 30s: long straight dark hair loosely tied at the side, gentle eyes, soft lilac pajama set (long sleeves and long pants)", "사진(있으면)"),
 "poounnie": ("푸언니 (채빈이 곰 인형)", "Pooh Unnie", "Chaebin's favorite teddy bear: an original, soft, slightly worn cream-pink plush bear, about the size of a 5-year-old's torso, "
   "round ears, small black button eyes, a stitched smile, a big pink ribbon around the neck, one small heart patch on the tummy. "
   "NOT Winnie-the-Pooh: not yellow, no red shirt, no honey pot", "—"),  # 앱에서는 상점·스티커의 P언니 그림(ch-pu-basic)을 그대로 써요
}

def kid_line(k):
    ko, en, col, hair, outfit = KIDS[k]
    return f"{en}: the child from the attached sheet ch-{k}2 (same face, {hair}, same hair color), about 6–7 years old, wearing {outfit}."
def new_line(k): return f"{NEW[k][1]}: {NEW[k][2]}."

# ───────── 본문: 쪽마다 (한글 제목, 영어 제목, [(동그라미, 한글, 영어)]) ─────────
# 동그라미: 말하는 사람(해설은 그 쪽 주인공) · sall = 일곱 친구 함께
P = [
 ("아직 육십 밤", "Sixty More Nights", [
  ("sall", "빨간 나뭇잎이 떨어지는 가을이에요.", "It is fall. Red leaves are falling."),
  ("somi", "소미 선생님이 달력을 보여 주었어요.", "Ms. Somi shows everyone a calendar."),
  ("somi", "소미 선생님: “크리스마스에 산타 할아버지가 오신단다!”", "Ms. Somi: \"Santa is coming at Christmas!\""),
  ("jia", "지아: “우아! 우리 어린이집에요?”", "Jia: \"Wow! To our school?\""),
  ("somin", "소민: “언제 오세요?”", "Somin: \"When is Santa coming?\""),
  ("hayul", "하율: “어디 보자. 아직 육십 밤 남았어.”", "Hayul: \"Let me see. Sixty more nights!\""),
  ("roun", "로운: “육십 밤? 너무 길어!”", "Roun: \"Sixty nights? That's too long!\""),
  ("siwoo", "시우: “우리 같이 기다리자.”", "Siwoo: \"Let's wait together.\""),
 ]),
 ("어떻게 생겼을까?", "What Does Santa Look Like?", [
  ("sall", "친구들은 산타 할아버지를 그렸어요.", "The friends draw pictures of Santa."),
  ("hayul", "하율: “빨간 옷을 입었을까?”", "Hayul: \"Does Santa wear red clothes?\""),
  ("siwoo", "시우: “하얀 수염도 있을까?”", "Siwoo: \"Does Santa have a white beard?\""),
  ("somin", "소민: “정말 뚱뚱할까?”", "Somin: \"Is Santa really round and chubby?\""),
  ("roun", "로운: “응! 배가 이만큼 클 거야!”", "Roun: \"Yes! A belly this big!\""),
  ("juhwan", "주환: “나는 공룡을 타고 오면 좋겠어.”", "Juhwan: \"I hope Santa rides a dinosaur!\""),
  ("chaebin", "채빈: “나는 조금 무서워. 목소리가 크면 어떡해?”", "Chaebin: \"I'm a little scared. What if Santa is loud?\""),
  ("jia", "지아: “걱정하지 마. 내가 옆에 있을게.”", "Jia: \"Don't worry. I'll be right next to you.\""),
 ]),
 ("뭘 받고 싶어?", "What Do You Want?", [
  ("jia", "지아: “너희는 뭘 받고 싶어?”", "Jia: \"What do you want?\""),
  ("roun", "로운: “나는 빨간 자동차! 거북선도 좋아!”", "Roun: \"A red car! A turtle ship, too!\""),
  ("juhwan", "주환: “나는 공룡 알.”", "Juhwan: \"A dinosaur egg.\""),
  ("hayul", "하율: “나는 보물 상자. 하린이가 못 여는 걸로!”", "Hayul: \"A treasure box. One Harin can't open!\""),
  ("chaebin", "채빈: “나는 색연필. 푸언니를 그려 줄 거야.”", "Chaebin: \"Colored pencils. I'll draw Pooh Unnie!\""),
  ("somin", "소민: “나는 요리 놀이 세트!”", "Somin: \"A toy cooking set!\""),
  ("siwoo", "시우: “나는 손가락 인형. 동생들이랑 놀 거야.”", "Siwoo: \"Finger puppets. I'll play with the little kids.\""),
  ("somin", "소민: “지아야, 너는?”", "Somin: \"Jia, what about you?\""),
  ("jia", "지아: “음, 나는 비밀이야!”", "Jia: \"Hmm, it's a secret!\""),
 ]),
 ("열 밤 남았어요", "Ten More Nights", [
  ("sall", "하얀 눈이 내려요.", "White snow is falling."),
  ("sall", "이제 열 밤 남았어요.", "Ten more nights!"),
  ("roun", "로운: “눈이다! 눈이 와!”", "Roun: \"Snow! It's snowing!\""),
  ("hayul", "하율: “그런데 산타 할아버지가 정말 오실까?”", "Hayul: \"But will Santa really come?\""),
  ("siwoo", "시우: “길을 잃으면 어떡해?”", "Siwoo: \"What if Santa gets lost?\""),
  ("juhwan", "주환: “루돌프가 있잖아. 코가 반짝반짝해.”", "Juhwan: \"Rudolph can help. His nose glows!\""),
  ("somin", "소민: “그럼 꼭 오실 거야!”", "Somin: \"Then Santa will come for sure!\""),
 ]),
 ("나만 못 받으면 어떡해?", "What If I Get Nothing?", [
  ("somin", "그때 소민이가 작은 목소리로 말했어요.", "Then Somin speaks in a small voice."),
  ("somin", "소민: “착한 아이만 선물을 받는대.”", "Somin: \"Only good kids get presents.\""),
  ("sall", "모두 조용해졌어요.", "Everyone gets very quiet."),
  ("somin", "소민: “나는 윤식이랑 싸웠어.”", "Somin: \"I had a fight with Yunsik.\""),
  ("hayul", "하율: “나는 하린이한테 화냈어.”", "Hayul: \"I got angry at Harin.\""),
  ("roun", "로운: “나는 떼쓰고 소리 질렀어.”", "Roun: \"I threw a fit and yelled.\""),
  ("juhwan", "주환: “나는 공룡을 안 빌려줬어.”", "Juhwan: \"I didn't share my dinosaur.\""),
  ("siwoo", "시우: “나는 엄마 말을 안 들었어.”", "Siwoo: \"I didn't listen to Mom.\""),
  ("chaebin", "채빈: “나는 자주 울었어.”", "Chaebin: \"I cried a lot.\""),
  ("jia", "지아는 아무 말도 하지 않았어요.", "Jia doesn't say anything."),
 ]),
 ("꾹! 후! 할 수 있어!", "Stop! Breathe! I Can Do It!", [
  ("chaebin", "채빈: “나만 선물을 못 받으면 어떡해?”", "Chaebin: \"What if I don't get a present?\""),
  ("siwoo", "시우: “나도 걱정돼.”", "Siwoo: \"I'm worried, too.\""),
  ("jia", "지아: “괜찮아. 오늘부터 해 보면 돼!”", "Jia: \"It's okay. We can start today!\""),
  ("roun", "로운: “어떻게?”", "Roun: \"How?\""),
  ("jia", "지아: “화가 나면 꾹 참아. 그리고 후, 숨을 쉬어.”", "Jia: \"When you get mad, stop. Then breathe.\""),
  ("sall", "친구들은 다 같이 해 보았어요.", "The friends all try it together."),
  ("sall", "모두: “꾹! 후! 나는 할 수 있어!”", "Everyone: \"Stop! Breathe! I can do it!\""),
  ("hyangkyung", "향경 선생님: “정말 멋진 약속이구나!”", "Ms. Hyangkyung: \"What a wonderful promise!\""),
 ]),
 ("하율이의 성", "Hayul's Castle", [
  ("hayul", "하율이가 블록으로 멋진 성을 만들었어요.", "Hayul builds a great castle with blocks."),
  ("harin", "와르르! 하린이가 성을 무너뜨렸어요.", "Crash! Harin knocks the castle down."),
  ("hayul", "하율: “하린아! 내 성!”", "Hayul: \"Harin! My castle!\""),
  ("hayul", "하율이는 소리치고 싶었어요.", "Hayul wants to shout."),
  ("hayul", "그때 친구들과 한 약속이 떠올랐어요.", "Then Hayul remembers the promise."),
  ("hayul", "하율: “꾹! 후! 나는 할 수 있어!”", "Hayul: \"Stop! Breathe! I can do it!\""),
  ("harin", "하린: “언니, 미안해.”", "Harin: \"I'm sorry, Hayul.\""),
  ("hayul", "하율: “괜찮아. 우리 같이 다시 만들자.”", "Hayul: \"It's okay. Let's build it again.\""),
  ("harin", "하린: “언니, 사랑해!”", "Harin: \"I love you, Hayul!\""),
 ]),
 ("마지막 쿠키", "The Last Cookie", [
  ("somin", "쿠키가 딱 하나 남았어요.", "There is just one cookie left."),
  ("yunsik", "윤식: “내 거야!”", "Yunsik: \"It's mine!\""),
  ("somin", "소민: “아니야, 내 거야!”", "Somin: \"No, it's mine!\""),
  ("yunsik", "윤식이 눈에 눈물이 고였어요.", "Yunsik's eyes fill with tears."),
  ("somin", "소민: “꾹! 후! 나는 할 수 있어!”", "Somin: \"Stop! Breathe! I can do it!\""),
  ("somin", "소민이는 쿠키를 반으로 나누었어요.", "Somin breaks the cookie in half."),
  ("somin", "소민: “너 반, 나 반. 어때?”", "Somin: \"Half for you, half for me. Okay?\""),
  ("yunsik", "윤식: “좋아! 누나 최고!”", "Yunsik: \"Yes! Somin, you're the best!\""),
 ]),
 ("이순신 장군처럼", "Just Like Admiral Yi", [
  ("roun", "정리할 시간이에요.", "It's time to clean up."),
  ("roun", "바닥에 자동차가 아주 많아요.", "There are so many cars on the floor."),
  ("roun", "로운: “싫어! 더 놀고 싶어!”", "Roun: \"No! I want to play more!\""),
  ("roun", "로운이는 소리 지르고 싶었어요.", "Roun wants to scream."),
  ("roun", "발도 쿵쿵 구르고 싶었어요.", "Roun wants to stomp, stomp, stomp!"),
  ("roun", "로운: “이순신 장군님은 포기하지 않아.”", "Roun: \"Admiral Yi Sun-sin never gives up.\""),
  ("roun", "로운: “꾹! 후! 나는 할 수 있어!”", "Roun: \"Stop! Breathe! I can do it!\""),
  ("roun", "빨간 차, 파란 차, 노란 차! 로운이가 모두 정리했어요.", "Red car, blue car, yellow car! Roun puts them all away."),
  ("rounmom", "엄마: “로운아, 정말 멋지다!”", "Mom: \"Roun, that's amazing!\""),
  ("roun", "로운: “엄마, 나 히어로 같지?”", "Roun: \"Mom, I'm like a hero, right?\""),
 ]),
 ("내 공룡 빌려줄게", "You Can Borrow My Dinosaur", [
  ("juhwan", "주환이가 티라노사우루스를 가지고 놀고 있어요.", "Juhwan is playing with a T-rex."),
  ("siwoo", "시우: “나도 한번 해 봐도 돼?”", "Siwoo: \"Can I try?\""),
  ("juhwan", "주환: “안 돼. 내가 제일 좋아하는 거야.”", "Juhwan: \"No. It's my favorite.\""),
  ("juhwan", "주환이는 잠깐 생각했어요.", "Juhwan thinks for a moment."),
  ("juhwan", "주환: “꾹! 후! 자, 빌려줄게.”", "Juhwan: \"Stop! Breathe! Okay, you can use it.\""),
  ("siwoo", "시우: “정말? 고마워!”", "Siwoo: \"Really? Thank you!\""),
  ("juhwan", "주환: “별거 아니야. 살살 다뤄 줘.”", "Juhwan: \"No big deal. Please be gentle.\""),
  ("siwoo", "점심시간에는 시우가 당근을 보았어요.", "At lunch, Siwoo sees carrots."),
  ("siwoo", "시우: “나는 당근이 싫어.”", "Siwoo: \"I don't like carrots.\""),
  ("siwoo", "시우: “꾹! 후! 냠! 어? 맛있네!”", "Siwoo: \"Stop! Breathe! Yum! Huh? It's good!\""),
 ]),
 ("채은이와 푸언니", "Chaeeun and Pooh Unnie", [
  ("chaebin", "밤이 되었어요.", "Now it is night."),
  ("poounnie", "채빈이는 푸언니를 꼭 안고 있어요.", "Chaebin is hugging Pooh Unnie tight."),
  ("poounnie", "푸언니는 채빈이가 제일 좋아하는 곰 인형이에요.", "Pooh Unnie is Chaebin's favorite teddy bear."),
  ("chaeeun", "채은: “언니, 나 무서워.”", "Chaeeun: \"Chaebin, I'm scared.\""),
  ("chaebin", "채빈이도 깜깜한 밤이 조금 무서워요.", "Chaebin is scared of the dark, too."),
  ("chaebin", "채빈: “꾹! 후! 나는 할 수 있어!”", "Chaebin: \"Stop! Breathe! I can do it!\""),
  ("chaebin", "채빈: “채은아, 오늘은 푸언니랑 자.”", "Chaebin: \"Chaeeun, sleep with Pooh Unnie tonight.\""),
  ("chaeeun", "채은: “언니는 안 무서워?”", "Chaeeun: \"Aren't you scared, Chaebin?\""),
  ("chaebin", "채빈: “괜찮아. 네가 옆에 있잖아.”", "Chaebin: \"I'm okay. You're right here with me.\""),
 ]),
 ("이제 한 밤", "One More Night", [
  ("jia", "이제 한 밤 남았어요.", "One more night!"),
  ("jia", "지아는 잠이 오지 않아요.", "Jia can't fall asleep."),
  ("jia", "지아: “엄마, 나 사실은 걱정돼.”", "Jia: \"Mom, I'm worried.\""),
  ("jiamom", "엄마: “뭐가 걱정돼?”", "Mom: \"What are you worried about?\""),
  ("jia", "지아: “나도 떼쓴 적이 있어. 몰래 운 적도 있어.”", "Jia: \"I threw fits, too. I cried in secret.\""),
  ("jia", "지아: “나만 선물을 못 받으면 어떡해?”", "Jia: \"What if I don't get a present?\""),
  ("jia", "지아 눈에서 눈물이 똑 떨어졌어요.", "A tear falls from Jia's eye."),
  ("jiamom", "엄마가 지아를 꼭 안아 주었어요.", "Mom gives Jia a big hug."),
  ("jiamom", "엄마: “울어도 괜찮아. 우리 지아, 정말 노력했잖아.”", "Mom: \"It's okay to cry. You tried so hard, Jia.\""),
 ]),
 ("딸랑딸랑!", "Jingle, Jingle!", [
  ("sall", "드디어 오늘이에요!", "Today is the day!"),
  ("sall", "친구들은 어린이집에서 기다리고 있어요.", "The friends are waiting at school."),
  ("santa", "딸랑딸랑! 딸랑딸랑!", "Jingle, jingle! Jingle, jingle!"),
  ("hayul", "하율: “쉿! 무슨 소리야?”", "Hayul: \"Shh! What's that sound?\""),
  ("somin", "소민: “종소리야!”", "Somin: \"It's a bell!\""),
  ("somi", "소미 선생님: “얘들아, 누가 오셨을까?”", "Ms. Somi: \"Everyone, guess who's here!\""),
  ("santa", "문이 활짝 열렸어요.", "The door opens wide."),
  ("santa", "산타 할아버지: “호호호! 메리 크리스마스!”", "Santa: \"Ho, ho, ho! Merry Christmas!\""),
  ("sall", "모두: “산타 할아버지다!”", "Everyone: \"It's Santa!\""),
  ("siwoo", "시우: “정말 빨간 옷을 입었어!”", "Siwoo: \"Santa really wears red!\""),
  ("hayul", "하율: “하얀 수염도 있어!”", "Hayul: \"And a white beard!\""),
  ("roun", "로운: “배도 정말 커!”", "Roun: \"And a really big belly!\""),
  ("santa", "산타 할아버지: “호호호! 쿠키를 많이 먹었단다!”", "Santa: \"Ho, ho, ho! I ate lots of cookies!\""),
 ]),
 ("안녕, 루돌프!", "Hello, Rudolph!", [
  ("santa", "마당에는 커다란 썰매가 있었어요.", "There is a big sleigh in the yard."),
  ("rudolph", "그 앞에 루돌프가 서 있었어요.", "Rudolph is standing in front of it."),
  ("juhwan", "주환: “우아! 코가 진짜 빨개!”", "Juhwan: \"Wow! What a red nose!\""),
  ("juhwan", "늘 멋진 척하던 주환이도 깜짝 놀랐어요.", "Even cool Juhwan is surprised."),
  ("roun", "로운: “썰매가 자동차보다 빨라요?”", "Roun: \"Is the sleigh faster than a car?\""),
  ("santa", "산타 할아버지: “그럼! 비행기보다도 빠르지!”", "Santa: \"Yes! Even faster than a plane!\""),
  ("somin", "소민: “저요! 저 먼저 만져 볼래요!”", "Somin: \"Me! Let me pet Rudolph first!\""),
  ("jia", "지아: “채빈아, 너도 해 볼래?”", "Jia: \"Chaebin, do you want to try?\""),
  ("chaebin", "채빈: “조금 무서워. 꾹! 후! 나는 할 수 있어!”", "Chaebin: \"I'm a little scared. Stop! Breathe! I can do it!\""),
  ("rudolph", "채빈이가 루돌프를 살살 쓰다듬었어요.", "Chaebin gently pets Rudolph."),
  ("chaebin", "채빈: “따뜻해! 안녕, 루돌프!”", "Chaebin: \"So warm! Hello, Rudolph!\""),
 ]),
 ("선물이다!", "Presents!", [
  ("santa", "산타 할아버지가 커다란 자루를 열었어요.", "Santa opens a big sack."),
  ("santa", "산타 할아버지: “너희가 노력하는 걸 다 보았단다.”", "Santa: \"I saw how hard you all tried.\""),
  ("hayul", "하율이는 보물 상자를 받았어요.", "Hayul gets a treasure box."),
  ("somin", "소민이는 요리 놀이 세트를 받았어요.", "Somin gets a toy cooking set."),
  ("chaebin", "채빈이는 색연필을 받았어요.", "Chaebin gets colored pencils."),
  ("siwoo", "시우는 손가락 인형을 받았어요.", "Siwoo gets finger puppets."),
  ("juhwan", "주환이는 커다란 공룡 알을 받았어요.", "Juhwan gets a big dinosaur egg."),
  ("juhwan", "주환: “이건 트리케라톱스 알이야!”", "Juhwan: \"It's a Triceratops egg!\""),
  ("roun", "로운이는 바퀴 달린 빨간 거북선을 받았어요.", "Roun gets a red turtle ship with wheels."),
  ("roun", "로운: “우아! 자동차인데 거북선이야!”", "Roun: \"Wow! It's a car and a turtle ship!\""),
 ]),
 ("지아의 선물", "Jia's Present", [
  ("jia", "지아는 친구들에게 먼저 받으라고 했어요.", "Jia lets the friends go first."),
  ("jia", "이제 지아 차례예요.", "Now it's Jia's turn."),
  ("santa", "그런데 자루가 텅 비었어요.", "But the sack is empty."),
  ("jia", "지아: “내 선물은 없어요?”", "Jia: \"Is there no present for me?\""),
  ("jia", "지아는 꾹 참았어요. 그래도 눈물이 났어요.", "Jia holds it in. But the tears still come."),
  ("sall", "친구들이 지아 옆으로 모였어요.", "The friends gather around Jia."),
  ("siwoo", "시우: “울지 마. 내 인형 같이 가지고 놀자.”", "Siwoo: \"Don't cry. Let's play with my puppets.\""),
  ("chaebin", "채빈: “내 색연필도 같이 쓰자.”", "Chaebin: \"Let's share my colored pencils.\""),
  ("rudolph", "그때 루돌프가 작은 상자를 물고 왔어요.", "Then Rudolph brings a little box."),
  ("santa", "산타 할아버지: “이런! 썰매에 떨어져 있었구나!”", "Santa: \"Oh my! It was still in the sleigh!\""),
  ("jia", "상자 안에는 반짝이는 나침반이 있었어요.", "Inside the box is a shiny compass."),
  ("jia", "지아: “내가 받고 싶었던 거야! 우리 탐험 갈 때 쓸 거야!”", "Jia: \"Just what I wanted! For our next adventure!\""),
  ("sall", "모두: “만세!”", "Everyone: \"Hooray!\""),
 ]),
 ("우리의 약속", "Our Promises", [
  ("sall", "친구들은 산타 할아버지와 약속했어요.", "The friends make promises to Santa."),
  ("roun", "로운: “이제 떼쓰지 않고 말로 할게요.”", "Roun: \"I'll use my words, not fits.\""),
  ("chaebin", "채빈: “울지 않고 용기 내 볼게요.”", "Chaebin: \"I'll be brave instead of crying.\""),
  ("hayul", "하율: “하린이랑 사이좋게 지낼게요.”", "Hayul: \"I'll be nice to Harin.\""),
  ("somin", "소민: “윤식이한테 양보할게요.”", "Somin: \"I'll let Yunsik go first.\""),
  ("juhwan", "주환: “친구한테 공룡을 빌려줄게요.”", "Juhwan: \"I'll share my dinosaurs with friends.\""),
  ("siwoo", "시우: “엄마 아빠 말씀을 잘 들을게요.”", "Siwoo: \"I'll listen to Mom and Dad.\""),
  ("jia", "지아: “힘들 때는 친구한테 말할게요.”", "Jia: \"When it's hard, I'll tell my friends.\""),
  ("santa", "산타 할아버지: “가끔 잘 안 되어도 괜찮단다. 다시 해 보면 되지!”", "Santa: \"It's okay if it's hard sometimes. Just try again!\""),
  ("santa", "딸랑딸랑! 썰매가 하늘로 날아올랐어요.", "Jingle, jingle! The sleigh flies into the sky."),
  ("hyangkyung", "향경 선생님: “우리 다 같이 인사하자!”", "Ms. Hyangkyung: \"Let's all say goodbye!\""),
  ("sall", "모두: “고맙습니다! 내년에 또 만나요!”", "Everyone: \"Thank you! See you next year!\""),
  ("roun", "로운: “그런데 몇 밤 남았어?”", "Roun: \"But how many more nights?\""),
  ("hayul", "하율: “삼백육십오 밤!”", "Hayul: \"Three hundred sixty-five more nights!\""),
  ("sall", "모두: “뭐라고?”", "Everyone: \"What?!\""),
  ("sall", "모두 함께 하하하 웃었어요. 끝.", "Everyone laughs. Ha-ha-ha! The End."),
 ]),
]

# ───────── 장면: (나오는 친구, 새 인물, 장면 설명, [확인할 것]) ─────────
ALL = ORDER
S = [
 (ALL, ["somi"], "Page 1, a cozy kindergarten classroom in autumn. Through a big window, red and orange leaves are falling. "
  "Ms. Somi kneels on the left holding up a large wall calendar: a page with an EMPTY grid of squares and one tiny Christmas tree drawing — no numbers or letters. "
  "The seven children sit on a round rug in front of Ms. Somi. Jia jumps up with both arms raised, amazed. Hayul counts on both hands' fingers. Roun holds both cheeks with a \"too long!\" face. "
  "Siwoo smiles and leans toward Somin. Chaebin, Somin and Juhwan look excited.", ["아이 7명 + 소미 선생님", "달력에 숫자·글자 없음"]),
 (ALL, [], "Page 2, the classroom art corner. The seven children sit around a low wooden table with crayons, drawing Santa on paper. "
  "Their drawings are simple child-like crayon pictures of Santa (one shows Santa riding a green dinosaur, in front of Juhwan). "
  "Roun stands up holding both arms out in a big round circle to show a huge belly, everyone laughing. Chaebin looks a little worried, and Jia puts a hand on Chaebin's shoulder, smiling kindly.",
  ["아이 7명", "그림 속에도 글자 없음"]),
 (ALL, [], "Page 3, the seven children sit in a circle on the rug, dreaming. Above each child floats a small soft cloud-shaped dream bubble (pictures only, no letters): "
  "Roun — a red toy car and a small Korean turtle ship; Juhwan — a big speckled dinosaur egg; Hayul — a wooden treasure chest with a lock; Chaebin — a box of colored pencils; "
  "Somin — a toy pot and pan cooking set; Siwoo — three cute finger puppets. Jia smiles with a finger on the lips, and Jia's bubble shows only a closed gift box with a ribbon (a secret).",
  ["아이 7명", "꿈 구름 7개가 맞는 아이 위에 있는지", "지아의 구름은 닫힌 선물 상자"]),
 (ALL, [], "Page 4, a snowy winter morning. The seven children press against a big classroom window; soft white snow falls outside on small pine trees. "
  "Roun points at the snow, mouth open with joy. Hayul looks up thoughtfully. Siwoo looks a little worried. Juhwan touches the tip of the nose and makes a \"shining\" gesture with the other hand. "
  "Somin cheers. A paper chain hangs on the wall (no numbers).", ["아이 7명", "창밖에 눈"]),
 (ALL, [], "Page 5, the classroom rug, a quiet moment. The children sit in a circle with sad, thoughtful faces, looking down. Somin, in the middle, speaks softly with hands together. "
  "Jia sits a little apart at the edge of the circle, hugging both knees silently, eyes down. Soft, gentle mood, not dark.", ["아이 7명", "지아만 조금 떨어져 무릎을 안고 있음"]),
 (ALL, ["hyangkyung"], "Page 6, the classroom. The seven children stand in a row doing a breathing exercise together: eyes closed, cheeks puffed out, blowing out a long breath "
  "(small soft breath swirls in front of their mouths), small fists held at the chest. Jia stands in front, leading. "
  "Ms. Hyangkyung stands at the side clapping with a big proud smile.", ["아이 7명 + 향경 선생님"]),
 (["hayul"], ["harin"], "Page 7, a cozy living room at home. A colorful block castle has just tumbled down; blocks lie scattered on the floor. "
  "Hayul kneels beside the blocks with eyes closed, taking a deep calm breath (one small breath swirl). Little Harin stands beside Hayul, hugging Hayul's arm and saying sorry with teary, sweet eyes. "
  "A winter window behind.", ["하율 + 하린 두 명만", "무너진 블록 성"]),
 (["somin"], ["yunsik"], "Page 8, a warm home kitchen table. On a plate there is one round chocolate-chip cookie broken into two halves. "
  "Somin holds out one half to little Yunsik with a kind smile. Yunsik, with a tiny tear still on the cheek, beams and reaches for it. A glass of milk on the table.", ["소민 + 윤식 두 명만", "쿠키 반쪽씩"]),
 (["roun"], ["rounmom"], "Page 9, a living room at home. Roun stands proudly with hands on hips, like a little hero, next to a toy box full of red, blue and yellow toy cars. "
  "A small toy Korean turtle ship sits on a shelf behind. Roun's mom stands at the doorway clapping with a big smile.", ["로운 + 엄마", "빨강·파랑·노랑 자동차"]),
 (["juhwan", "siwoo"], [], "Page 10, the classroom toy corner. Juhwan holds out a green T-rex toy to Siwoo with a slightly shy, kind smile. "
  "Siwoo receives it with both hands, eyes sparkling with joy. In the background, a lunch table with small bowls (a few orange carrot slices visible).", ["주환 + 시우 두 명만", "초록 티라노 장난감"]),
 (["chaebin"], ["chaeeun", "poounnie"], "Page 11, a cozy bedroom at night, lit by a warm star-shaped night light; the window shows a dark-blue night sky with a moon. "
  "Chaebin, in yellow pajamas, sits up in bed and gently hands the teddy bear Pooh Unnie to little sister Chaeeun, who hugs it happily. Both are tucked under a quilt. Chaebin wears pajamas here instead of the sweater.",
  ["채빈 + 채은 + 곰 인형 푸언니", "곰 인형은 분홍빛 크림색(노란 곰 아님)"]),
 (["jia"], ["jiamom"], "Page 12, Jia's bedroom at night, soft moonlight and a little lamp; snow falls outside the window. "
  "Jia, in pink pajamas, sits in bed crying a little (one tear), and Jia's mom sits on the bed hugging Jia warmly. Gentle, tender mood. Jia wears pajamas here instead of the sweater.",
  ["지아 + 엄마 두 명만"]),
 (ALL, ["santa", "somi", "hyangkyung"], "Page 13, the classroom decorated for Christmas: a small Christmas tree with lights, paper snowflakes, colorful garlands (no letters). "
  "The classroom door on the left is wide open and jolly Santa steps in, waving and laughing, with a small brass bell in one hand. "
  "The seven children jump up in delight; Siwoo points at Santa's red suit, Hayul points at the beard, Roun points at the big belly. Ms. Somi and Ms. Hyangkyung stand at the back smiling.",
  ["아이 7명 + 산타 + 선생님 2명"]),
 (ALL, ["santa", "rudolph"], "Page 14, the snowy kindergarten yard. A big red wooden sleigh with gold trim stands on the snow, and Rudolph the red-nosed reindeer stands in front of it. "
  "Chaebin gently pets Rudolph's neck with a brave little smile; Jia stands right beside Chaebin, encouraging. Somin raises a hand high (\"me first!\"). Juhwan stares at the glowing red nose, amazed. "
  "Roun points at the sleigh, asking Santa, who laughs beside it. Hayul and Siwoo watch happily. The children wear their sweaters with matching knit scarves.",
  ["아이 7명 + 산타 + 루돌프", "채빈이가 루돌프를 쓰다듬음"]),
 (ALL, ["santa"], "Page 15, the classroom by the Christmas tree. Santa kneels beside a big open brown sack, handing out presents. Each child happily holds a present: "
  "Hayul — a wooden treasure chest; Somin — a toy cooking set (pot and pan); Chaebin — a box of colored pencils; Siwoo — three finger puppets on the fingers; "
  "Juhwan — a big speckled dinosaur egg; Roun — a red toy turtle ship with four wheels. Jia stands at the back with empty hands, smiling politely and waiting.",
  ["아이 7명 + 산타", "선물 6가지가 맞는 아이 손에", "지아는 빈손"]),
 (ALL, ["santa", "rudolph"], "Page 16, the classroom. Jia holds a small open gift box; inside, a shiny golden compass sparkles. Jia's eyes still have small tears but Jia is smiling with joy. "
  "Rudolph stands beside Jia, having just brought the box. The other six children cheer around Jia with arms up. Santa, beside the empty sack, laughs with a hand on one cheek (\"oh my!\").",
  ["아이 7명 + 산타 + 루돌프", "지아 손의 상자 속 금빛 나침반"]),
 (ALL, ["santa", "rudolph", "hyangkyung", "somi"], "Page 17, evening in the snowy kindergarten yard. High up in the sky on the left, Santa's sleigh pulled by Rudolph flies away past the moon, leaving a trail of sparkles. "
  "The seven children and the two teachers stand in the yard waving goodbye. Roun looks up puzzled, and everyone else laughs happily. Warm lights glow in the kindergarten windows.",
  ["아이 7명 + 선생님 2명", "썰매는 왼쪽 하늘(오른쪽 위 모서리 비움)"]),
]

def check():
    """앱 규칙을 미리 검사해요(tests/unit/phase22.test.ts 와 같은 규칙)"""
    n = lambda t: len([x for x in re.split(r"(?<=[.!?])\s+", re.sub(r"[“\"][^”\"]*[”\"]", "Q", t)) if x])
    bad = []
    for _, _, lines in P:
        for c, k, e in lines:
            if not (5 < len(k) <= 60) or n(k) > 2: bad.append(("ko", k))
            if not re.match(r'^[A-Z"“][^가-힣]+[.!?"”]$', e) or n(e) > 3: bad.append(("en", e))
            w = len(re.findall(r"[A-Za-z'-]+", re.sub(r"^[A-Z][\w.]*( [A-Z]\w+)?: ", "", e)))
            if any(len(re.findall(r"[A-Za-z'-]+", x)) > 8 for x in re.split(r"(?<=[.!?])\s+", re.sub(r'^[A-Z][\w.]*( [A-Z]\w+)?: ', '', e))): bad.append(("words", e))
    assert len(P) == len(S) == 17
    return bad

def build():
    names = {k: v[0] for k, v in KIDS.items()}; names.update({k: v[0].split(" (")[0] for k, v in NEW.items()}); names["sall"] = "모두"
    out = []; A = out.append
    blk = lambda *p: "```text\n" + "\n".join(p) + "\n```\n"
    A("# 🎄 파랑새반 이야기 2 「산타 할아버지가 오실까?」 — 한영 본문 · 그림 프롬프트 (뮤즈용)\n")
    A("> 1권 「정글 속을 걸어요」와 같은 방법이에요. 본문은 한 화면에 한글 한 줄 + 영어 한 줄, 그림은 캐릭터 → 장면 순서로 만들어요.")
    A("> 그림을 다 만들면 파일 이름 그대로 올려 주세요. 앱에 넣고 한국어·영어 낭독도 같은 목소리로 녹음해서, 파랑새반 코드로 들어왔을 때만 보이게 할게요.\n")
    A("## 0. 뮤즈로 만들 때 — 1권과 같이 꼭 지켜 주세요\n")
    A("1. **프롬프트는 영어**예요. 상자 안 글을 통째로 복사해 주세요. 위에 한국어 요약을 붙였어요.")
    A("2. **그림체 맞추기**: 모든 그림에 1권 그림 한 장(`jungle-p01.png` 추천)을 **그림체 참고**로 함께 넣어 주세요. 1권과 같은 그림체가 나와요.")
    A("3. **순서**: ① 일곱 친구 겨울 옷 그림(`ch-chaebin2` …, 1권 캐릭터 그림을 넣어서) → ② 일곱 명 나란히(`ch-sall`) → ③ 새 인물·동물·곰 인형 → ④ 장면 17장.")
    A("4. **옷**: 이번 책은 겨울이라 1권 티셔츠와 **같은 색 스웨터 + 긴바지**예요(채빈 노랑 · 하율 하늘 · 지아 분홍 · 소민 주황 · 로운 빨강 · 주환 민트 줄무늬 · 시우 연보라). "
      "밤 장면(11·12쪽)만 잠옷이에요. 1권에서 시우가 들던 곰 인형은 이번 책에서는 들지 않아요(곰 인형은 채빈이의 **푸언니**예요).")
    A("5. **동생들·선생님·엄마**: 사진이 있으면 한 사람에 한 장씩 넣어 주세요. 동생은 언니·누나 캐릭터 그림을 같이 넣으면 닮게 나와요. 사진이 없으면 글 설명대로 그려요. "
      "⚠️ 선생님·엄마·동생 사진도 그림이 공개되니 미리 동의를 받아 주세요.")
    A("6. **뮤즈가 약한 곳**(사람 수 · 손에 든 물건 · 좌우 위치)은 장면마다 적었어요. 틀리면 한 가지씩 고쳐 달라고 하세요. 예: \"아이를 7명으로 맞춰 줘\", \"오른쪽 위 모서리를 하늘로 자연스럽게 그려 줘\".")
    A("7. **확인할 것**: 글자·숫자·말풍선 없음 · 오른쪽 위 모서리가 자연스러운 배경(덧칠한 네모 없음) · 아이 수와 옷 색 · 장면마다 적은 [확인]. 1권 14쪽처럼 네모로 덧칠된 자국이 생기면 다시 그려 달라고 해 주세요.\n")
    A("## 1. 한영 본문\n")
    A("제목: **산타 할아버지가 오실까? — Will Santa Come?** · 부제: 아이누리 어린이집의 크리스마스 — *Christmas at Ainuri Kindergarten*\n")
    A("'동그라미'는 그 문장을 읽을 때 화면 구석 동그라미 그림에 나올 사람이에요(말하는 사람).\n")
    for i, (ko, en, lines) in enumerate(P, 1):
        A(f"### {i}쪽. {ko} — {en}  ·  그림 `santa-p{i:02d}.png`\n")
        A("| # | 동그라미 | 한글 | English |\n|---|---|---|---|")
        for j, (c, k, e) in enumerate(lines, 1): A(f"| {j} | {names[c]} | {k} | {e} |")
        A("")
    A("### 번역 안내를 지킨 곳 · 원고에서 바꾼 곳\n")
    A("- 반복 문구는 모든 쪽에서 똑같이: **Stop! Breathe! I can do it!** · **Sixty / Ten / One more night(s)!** · 365밤도 **Three hundred sixty-five more nights!**")
    A("- 10쪽 주환이의 '꾹! 후! 자, 빌려줄게.'는 반복 문구 앞부분을 살려 **Stop! Breathe! Okay, you can use it.**으로 했어요.")
    A("- 동생이 부르는 '언니 · 누나'는 이름으로 바꿨어요(I'm sorry, Hayul. · Somin, you're the best! · Chaebin, I'm scared.).")
    A("- 해설은 현재형, 5쪽 고백과 12쪽 지아의 고백은 쉬운 과거형이에요. '어린이집'은 아이들이 쓰는 말 **school**로 옮겼어요.")
    A("- 2쪽 '정말 뚱뚱할까?'는 놀리는 말처럼 들리지 않게 **round and chubby**로 했어요.")
    A("- 앱 화면 규칙(한 화면 두 문장까지) 때문에 마지막 '하하하! 모두 함께 웃었어요. / 끝.'은 한 화면 '모두 함께 하하하 웃었어요. 끝.'으로 합쳤어요. 그 밖의 글은 원고 그대로예요.")
    A("- 생활 표현 14개는 표 그대로 넣었어요.\n")
    A("### 이야기 퀴즈(다 읽고)\n")
    A("1. 화가 날 때 친구들은 어떻게 하기로 했나요? — **꾹! 후! 숨을 쉬어요** / 크게 소리 질러요 / 혼자 숨어요")
    A("2. 지아가 받은 선물은 무엇이었나요? — **나침반** / 색연필 / 공룡 알")
    A("3. 소민이는 마지막 쿠키를 어떻게 했나요? — **반으로 나누었어요** / 혼자 먹었어요 / 버렸어요\n")
    A("## 2. 캐릭터 — 일곱 친구 겨울 옷 (1권 캐릭터 그림 + 사진 첨부)\n")
    for k in ORDER:
        ko, en, col, hair, outfit = KIDS[k]
        A(f"### {ko} ({en}) — `ch-{k}2.png`\n")
        A(f"첨부: 1권 `ch-{k}.png` + {ko} 사진(1권에서 쓴 것) + 그림체 참고 `jungle-p01.png`\n")
        A(blk(f"[TASK] Draw the same child as in the attached character sheet ch-{k} (same face, eyes, {hair}, same hair color, same age). Use the attached photo only to keep the face recognizable. Only the clothes change.",
              STYLE, f"[CHARACTER] {en}, about 6–7 years old, wearing (draw exactly this): {outfit}. Holding nothing.",
              "[POSE] Standing, facing the viewer, turned very slightly to one side, a happy friendly smile, relaxed arms, whole body visible.", GREEN))
    A("### 일곱 명 나란히 — `ch-sall.png` · 모든 장면에 참고 그림으로 넣어요\n")
    A(blk("[TASK] Draw the seven children from the seven attached winter character sheets standing side by side in ONE row, same size, all facing the viewer. Copy each child exactly from their own sheet; do not mix features.",
          STYLE, "[ORDER] Left to right, exactly seven: 1 Chaebin (yellow sweater, blue hair bow), 2 Hayul (sky-blue sweater, braids), 3 Jia (pink sweater, shoulder-length hair), "
          "4 Somin (orange sweater, two buns), 5 Roun (red sweater), 6 Juhwan (mint-and-white striped sweater), 7 Siwoo (lavender sweater).",
          "[POSE] Friendly smiles, a small gap between each child, whole bodies visible.", GREEN.replace("Exactly one subject, centered", "The row of children centered").replace("Square 1:1.", "Wide 16:9.")))
    A("## 3. 캐릭터 — 새 인물 · 루돌프 · 곰 인형\n")
    for k, (ko, en, d, att) in NEW.items():
        A(f"### {ko} — `ch-{k}.png`\n")
        A(f"첨부: {att} + 그림체 참고 `jungle-p01.png`\n")
        task = "[TASK] Turn the person in the attached photo (if attached) into a picture-book character: keep the face shape, eyes, hairstyle and hair color recognizable; do not copy the photo's clothes, background or pose; it must look painted, not photorealistic." if att not in ("—",) else ""
        A(blk(*[x for x in (task, STYLE, f"[CHARACTER] {en}: {d}.", "[POSE] Facing the viewer, a warm friendly expression, whole body visible.", GREEN) if x]))
    A("## 4. 장면 17장\n")
    A("> 첨부: `ch-sall.png`(일곱 명이 나오는 장면) 또는 그 장면 친구의 `ch-…2.png` + 새 인물 그림 + 그림체 참고 `jungle-p01.png`. 1쪽은 책 표지로도 써요.\n")
    for i, ((ko, en, _), (kids, news, desc, chk)) in enumerate(zip(P, S), 1):
        att = (["ch-sall.png"] if len(kids) == 7 else [f"ch-{k}2.png" for k in kids]) + [f"ch-{k}.png" for k in news]
        A(f"### {i}쪽. {ko} — `santa-p{i:02d}.png`{' · 📕 표지 겸용' if i == 1 else ''}\n")
        A(f"첨부: {', '.join('`' + x + '`' for x in att)} + `jungle-p01.png`(그림체)  \n[확인] {' · '.join(chk)}\n")
        chars = "\n".join(f"[CHARACTER] {kid_line(k)}" for k in kids)
        if i in (11, 12): chars = chars.replace(KIDS[kids[0]][4], "pajamas in the same color (long sleeves, long pants), bare feet")
        nw = "\n".join(f"[CHARACTER] {new_line(k)}" for k in news)
        cnt = f"exactly {len(kids)} child{'ren' if len(kids) > 1 else ''} from our class" + (f" plus {', '.join(NEW[k][1] for k in news)}" if news else "")
        A(blk(STYLE, COMP, chars + ("\n" + nw if nw else ""), f"[SCENE] Picture book \"Will Santa Come?\", {desc}",
              f"[CHECK] Count the people: {cnt}. No extra people. No text anywhere. The top-right corner is natural background."))
    open(os.path.join(ROOT, "docs", "art", "prompts", "santa.md"), "w").write("\n".join(out))

def pages_ts():
    """src/data/stories.ts 에 넣을 쪽 목록(그림이 오면 써요)"""
    L = []
    for si, (_, _, lines) in enumerate(P):
        for c, k, e in lines: L.append(f"    [{json.dumps(k, ensure_ascii=False)}, {json.dumps(c)}, {json.dumps(e, ensure_ascii=False)}, {si}],")
    return "\n".join(L)

if __name__ == "__main__":
    b = check()
    for x in b: print("⚠️", x)
    build()
    print("쪽", len(P), "화면", sum(len(x[2]) for x in P), "문제", len(b))
