# ❄️ 눈의 여왕(The Snow Queen) — 세계 명작
#   원작: 안데르센 동화(1844년). 지은이가 1875년에 세상을 떠나 누구나 쓸 수 있는 이야기예요.
#   글은 처음부터 새로 썼어요. 원작에 나오는 것(깨진 거울 · 장미 · 까마귀 · 산적 소녀 · 순록 · 얼음 퍼즐)만 쓰고, 영화에서 새로 만든 것(자매 · 노래 · 말하는 눈사람 · 마법 손 등)은 하나도 쓰지 않아요.
# ✅ 제작 전 점검(CLAUDE.md 점검표): ① 1844년 원작 ② 실제 아이 없음 ③ 거울 조각은 따끔하게만, 눈의 여왕도 끝에 보내 줘요
#   ④ 나온 사람이 끝에 어떻게 됐는지 있음 ⑤ 쉬운 과거형, 대개 5~10낱말 ⑥ 모든 쪽 5화면 ⑦ 그림 · ⑧ 목소리 배역은 다음 단계
#   python3 -B scripts/story/snowqueen.py → 글 검사
import re
TITLE, TITLE_EN = "눈의 여왕", "The Snow Queen"
TEXT = [
"""옛날 옛날에 카이와 게르다라는 친구가 살았어요. | Once upon a time, there were two friends, Kai and Gerda.
두 집의 지붕은 서로 맞닿아 있었어요. | Their houses stood side by side.
창가에는 둘이 함께 키우는 빨간 장미가 있었어요. | They grew red roses together by the window.
“올해도 장미가 활짝 피었네!” | “Look! Our roses are blooming again!”
카이와 게르다는 날마다 함께 노래하고 놀았어요. | Kai and Gerda sang and played every day.""",
"""겨울이 오자 하얀 눈이 펑펑 내렸어요. | Winter came, and white snow fell.
할머니가 난롯가에서 이야기를 들려주었어요. | Grandma told them a story by the fire.
“저 눈송이들에게도 여왕이 있단다.” | “The snowflakes have a queen, too.”
“눈의 여왕이요?” 게르다가 눈을 반짝였어요. | “A Snow Queen?” asked Gerda with bright eyes.
그날 밤, 창밖에서 커다란 눈송이 하나가 반짝였어요. | That night, one big snowflake sparkled outside.""",
"""먼 하늘에서 이상한 거울이 깨졌어요. 쨍그랑! | Far up in the sky, a strange mirror broke. Crash!
예쁜 것도 밉게 보이게 하는 거울이었어요. | It made pretty things look ugly.
작은 조각들이 바람을 타고 날아왔어요. | Tiny pieces flew down on the wind.
“앗, 따가워!” 한 조각이 카이의 눈에 쏙 들어갔어요. | “Ouch!” One piece went into Kai's eye.
또 한 조각은 카이의 마음속에 들어갔어요. | Another piece went into his heart.""",
"""그날부터 카이는 쌀쌀맞게 변했어요. | From that day, Kai was cold and unkind.
“이 장미는 하나도 안 예뻐!” | “These roses are not pretty at all!”
“카이야, 왜 그래? 어디 아파?” | “Kai, what's wrong? Are you sick?”
카이는 대답도 하지 않고 썰매를 들고 나갔어요. | Kai did not answer. He took his sled and left.
게르다는 혼자 남아 속상했어요. | Gerda was left alone and felt sad.""",
"""광장에 하얗고 커다란 썰매가 나타났어요. | A big white sleigh came to the town square.
카이는 자기 썰매를 그 뒤에 살짝 묶었어요. | Kai tied his little sled behind it.
슈웅! 썰매는 점점 더 빨리 달렸어요. | Whoosh! It went faster and faster.
눈의 여왕이 뒤를 돌아보며 말했어요. | The Snow Queen looked back and spoke.
“춥지? 내 망토 안으로 들어오렴.” | “Are you cold? Come under my cloak.”""",
"""봄이 왔지만 카이는 돌아오지 않았어요. | Spring came, but Kai did not come home.
“내가 카이를 찾으러 갈래!” | “I will go and find Kai!” said Gerda.
게르다는 새로 산 빨간 신발을 신었어요. | Gerda put on her new red shoes.
강가에서 작은 배에 올라탔어요. | She got into a little boat by the river.
배는 흔들흔들 물결을 따라 흘러갔어요. | The boat rocked and floated down the river.""",
"""강가에 꽃이 가득한 작은 집이 있었어요. | By the river was a little house full of flowers.
마음씨 좋은 할머니가 게르다를 맞아 주었어요. | A kind old woman welcomed Gerda.
“나랑 여기서 오래오래 살자꾸나.” | “Stay here with me for a long, long time.”
게르다는 달콤한 버찌를 먹고 꽃밭에서 놀았어요. | Gerda ate sweet cherries and played in the garden.
그러다 카이를 깜빡 잊고 말았어요. | Soon, she forgot about Kai.""",
"""어느 날 게르다는 할머니 모자에서 장미 그림을 보았어요. | One day, Gerda saw a rose on the old woman's hat.
“장미… 아, 맞다! 카이!” | “A rose… Oh, no! Kai!”
게르다는 꽃들에게 물었어요. “카이를 보았니?” | “Have you seen Kai?” she asked the flowers.
꽃들은 살랑살랑 고개를 저었어요. | The flowers gently shook their heads.
게르다는 할머니께 인사하고 다시 길을 떠났어요. | Gerda said goodbye and set off again.""",
"""길에서 까만 까마귀 한 마리를 만났어요. | On the way, she met a black crow.
“까악! 성에 똑똑한 남자아이가 왔대.” | “Caw! A clever boy came to the castle.”
“혹시 카이일까?” 게르다의 가슴이 두근두근했어요. | “Could it be Kai?” Her heart went thump, thump.
까마귀와 게르다는 성으로 살금살금 들어갔어요. | The crow and Gerda tiptoed into the castle.
하지만 그 아이는 카이가 아니었어요. | But the boy was not Kai.""",
"""그곳에는 어린 왕자와 공주가 있었어요. | There were a young prince and princess.
“친구를 찾으러 여기까지 왔다고?” | “You came all this way to find your friend?”
두 사람은 게르다를 따뜻하게 안아 주었어요. | They gave Gerda a warm hug.
“이 옷과 마차를 가져가. 꼭 찾길 바라!” | “Take these warm clothes and our coach. Good luck!”
게르다는 고마워서 손을 크게 흔들었어요. | Gerda waved and waved to thank them.""",
"""깊은 숲에서 산적들이 마차를 막아섰어요. | Deep in the woods, robbers stopped the coach.
“멈춰! 이 아이는 내 친구 할 거야!” | “Stop! This girl will be my friend!”
산적 소녀가 게르다의 손을 꼭 잡았어요. | A robber girl took Gerda's hand.
게르다는 카이 이야기를 모두 들려주었어요. | Gerda told her all about Kai.
산적 소녀의 눈이 촉촉해졌어요. | The robber girl's eyes filled with tears.""",
"""그때 비둘기가 구구 말했어요. | Then a pigeon spoke. Coo, coo!
“눈의 여왕이 카이를 북쪽으로 데려갔어.” | “The Snow Queen took Kai to the north.”
산적 소녀는 순록을 풀어 주며 말했어요. | The robber girl set her reindeer free.
“순록아, 게르다를 북쪽 나라로 데려다줘!” | “Reindeer, take Gerda to the far north!”
“고마워! 너는 정말 좋은 친구야.” | “Thank you! You are a true friend.”""",
"""순록은 눈밭을 달리고 또 달렸어요. | The reindeer ran and ran over the snow.
밤하늘에는 초록빛 오로라가 춤을 추었어요. | Green lights danced in the night sky.
북쪽 할머니가 따뜻한 수프를 끓여 주었어요. | An old woman of the north made warm soup.
“할머니, 게르다에게 큰 힘을 주세요!” 순록이 부탁했어요. | “Please make Gerda strong!” said the reindeer.
“게르다는 벌써 가장 큰 힘을 가졌단다. 바로 따뜻한 마음이지.” | “She is strong already. She has a warm heart.”""",
"""마침내 하얀 얼음 성이 보였어요. | At last, they saw a white ice palace.
눈송이 병사들이 길을 막았어요. 휘이잉! | Snowflake guards stood in the way. Whoosh!
게르다는 무서웠지만 노래를 불렀어요. | Gerda was scared, but she sang her song.
호오, 하얀 입김이 따뜻한 빛으로 변했어요. | Her warm breath turned into a soft light.
눈송이들이 사르르 비켜 주었어요. | The snowflakes slowly moved away.""",
"""성 안에는 카이가 혼자 앉아 있었어요. | Inside the palace, Kai sat all alone.
카이는 꽁꽁 언 손으로 얼음 조각을 맞추고 있었어요. | He was doing an ice puzzle with cold hands.
“이 퍼즐을 맞추면 집에 갈 수 있어.” | “If I finish this puzzle, I can go home.”
하지만 마지막 모양이 자꾸 틀렸어요. | But he could not finish it.
카이는 집이 어디인지도 기억나지 않았어요. | He could not even remember his home.""",
"""“카이야! 드디어 찾았어!” | “Kai! I found you at last!”
게르다는 달려가 카이를 꼭 안았어요. | Gerda ran and hugged him tight.
따뜻한 눈물이 카이의 가슴에 톡 떨어졌어요. | Her warm tears fell on his chest.
그러자 얼음 같던 마음이 사르르 녹았어요. | Then his icy heart melted.
“게르다? 게르다구나!” | “Gerda? Is it really you?”""",
"""카이가 엉엉 울자 거울 조각이 쏙 빠졌어요. | Kai cried, and the mirror piece fell out.
얼음 조각들이 춤추며 저절로 딱 맞춰졌어요. | The ice pieces danced and made the last shape.
그때 눈의 여왕이 돌아와 그 모습을 보았어요. | Just then, the Snow Queen came back and saw it.
“약속대로 집에 가도 좋다. 따뜻한 마음이 이겼구나.” | “You may go home. A warm heart has won.”
두 친구는 손을 잡고 순록의 등에 올라탔어요. | Hand in hand, the friends got on the reindeer.""",
"""집에 오니 다시 봄이었어요. | When they got home, it was spring again.
창가에는 빨간 장미가 활짝 피어 있었어요. | The red roses were blooming by the window.
“할머니, 다녀왔습니다!” | “Grandma, we're home!”
할머니는 두 아이를 품에 꼭 안아 주었어요. | Grandma held them both in her arms.
카이와 게르다는 오래오래 행복하게 살았어요. | Kai and Gerda lived happily ever after."""
]
QUIZ = [
 ("What did Kai and Gerda grow? (카이와 게르다가 함께 키운 꽃은?)", ["Red roses (빨간 장미)", "Sunflowers (해바라기)", "Tulips (튤립)"], 0),
 ("What went into Kai's eye? (카이의 눈에 들어간 것은?)", ["A petal (꽃잎)", "A mirror piece (거울 조각)", "A candy (사탕)"], 1),
 ("Who took Gerda to the north? (게르다를 북쪽으로 데려다준 친구는?)", ["The crow (까마귀)", "The pigeon (비둘기)", "The reindeer (순록)"], 2),
 ("What was Kai doing in the palace? (카이는 얼음 성에서 무엇을 했나요?)", ["An ice puzzle (얼음 퍼즐)", "Cooking (요리)", "Dancing (춤추기)"], 0),
 ("What melted Kai's icy heart? (카이의 차가운 마음을 녹인 것은?)", ["The hot sun (뜨거운 해)", "Gerda's warm tears (게르다의 따뜻한 눈물)", "A big fire (큰 불)"], 1),
]
PAGES = [[tuple(x.strip() for x in l.split(" | ")) for l in p.strip().split("\n")] for p in TEXT]
def check():
    bad = []
    n = lambda t: len([x for x in re.split(r"(?<=[.!?])\s+", re.sub(r"[“\"][^”\"]*[”\"]", "Q", t)) if x])
    for i, p in enumerate(PAGES, 1):
        for ko, en in p:
            if not 5 < len(ko) <= 60: bad.append((i, "한글 길이", ko))
            if n(ko) > 2 or n(en) > 3: bad.append((i, "문장 수", ko, en))
            if not re.match(r"^[A-Z\"“][^가-힣]+[.!?\"”]$", en): bad.append((i, "영어 부호", en))
            if len(en.split()) > 14: bad.append((i, "영어가 길어요", len(en.split()), en))
    return bad
if __name__ == "__main__":
    print(len(PAGES), "쪽", sum(map(len, PAGES)), "화면"); [print("⚠️", *b) for b in check()]
