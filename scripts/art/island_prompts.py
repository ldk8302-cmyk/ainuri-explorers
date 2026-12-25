# 💎🎒🌋⭐ 남은 네 섬 이야기 모험 그림 프롬프트 → docs/art/prompts/{crystal,backpack,lava,starlight}.md   (python3 -I scripts/art/island_prompts.py)
import os
STYLE = "Warm, premium children's picture-book illustration in gouache paint and colored pencil: soft opaque color areas with fine pencil grain, an even dark-brown (never black) pencil outline, rounded chubby shapes, soft light from the upper left. Match the painting style of the attached reference picture exactly. Absolutely no text, letters, numbers, arrows, logos, signatures or watermarks."
BG = "Tall 3:4 portrait picture, full bleed to all four edges, no frame. EMPTY stage for a children's game: absolutely NO animals, NO people, NO characters, NO faces. Large simple shapes, calm uncluttered middle, clear flat ground in the lower half where characters will be placed later. The most important things stay inside the middle 60% of the width. Eye level of a small child."
SH = "Square 1:1 sheet on a plain pure white (#FFFFFF) background: FOUR separate drawings in a clean 2x2 arrangement, each one complete, about the same size, with wide white space between them (nothing touches or overlaps). No ground, no shadow, no frame, no dividing lines."
def who(d, a, b, c, e): return f"{SH}\nSubject: the SAME single character in all four drawings, same body, same clothes, same colors: {d}\nTop-left: {a}\nTop-right: {b}\nBottom-left: {c}\nBottom-right: {e}"
def four(d, a, b, c, e): return f"{SH}\nSubject: FOUR different {d}, each ONE single item, simple, chubby and very easy to tell apart.\nTop-left: {a}\nTop-right: {b}\nBottom-left: {c}\nBottom-right: {e}"
def tale(d, a, b, c, e): return f"{SH}\nSubject: FOUR small story pictures that happen one after another, each painted inside a soft rounded square of the same size, white space between them. {d}\nTop-left (first): {a}\nTop-right (second): {b}\nBottom-left (third): {c}\nBottom-right (last): {e}"
def same(f, t): return f"{BG}\nScene: EXACTLY the same picture as the attached {f} picture, same camera, same objects in the same places, but now {t}"
def bg(t): return f"{BG}\nScene: {t}"
P, F = "style-place.png", "style-friend.png"
after = lambda f: f"{P}, 완성된 {f}.png"

ISLANDS = [
("crystal", "💎 수정 섬", "지혜왕의 수정 등불이 꺼져서 섬이 어두워졌어요. 다섯 마을에서 색깔 수정을 하나씩 받아 등불을 켜고, **세 번째 별 조각**을 찾아요.", [
 ("🌙 별빛 하늘", "밤하늘의 꼬마 별이 빛을 잃었어요. 달과 해와 지구를 만나며 다시 반짝이게 도와요.",
  "빛을 잃은 꼬마 별 → 모양이 바뀌는 달 → 해와 지구와 달 → 👑 별자리 잇기", [
  ("별 언덕", "sk-hill", P, "하늘 가운데가 넓게 비었는지(별자리는 게임이 그려요)", bg("a soft round grassy hill at night under a very large, deep-blue EMPTY sky with only a few tiny dots of stars near the edges. One small wooden stool on the hill. NO moon, NO big stars. Calm and cozy, not dark or scary.")),
  ("우주", "sk-space", P, "행성 얼굴이 없는지", bg("a friendly outer space view with soft purple-blue clouds of light and tiny stars; at the bottom a wide, smooth, pale-grey moon ground to stand on. NO planets, NO rockets.")),
  ("꼬마 별", "sk-star", F, "네 별의 하늘색 목도리가 똑같은지", who("a chubby little five-pointed yellow star child with a cute face, two short arms and two short legs, always wearing a sky-blue scarf.", "sad and dim: pale greyish-yellow color, looking down.", "sleepy, eyes half closed, yawning.", "pointing to the side with one arm, curious.", "bright shining yellow, jumping with a huge smile.")),
  ("달의 모양", "sk-moon", F, "초승달 · 반달 · 조금 덜 찬 달 · 보름달이 뚜렷이 다른지", four("shapes of the moon, soft yellow, NO faces", "a thin CRESCENT moon curved to the right.", "an exact HALF moon, the right half.", "an almost full moon with a small part missing on the left.", "a perfectly round FULL moon.")),
  ("해 · 지구 · 달 · 토성", "sk-sol", F, "지구의 바다와 땅이 보이는지, 얼굴이 없는지", four("things in space, NO faces", "the big bright orange-yellow SUN with short rays.", "the EARTH, blue sea with green land and a little white cloud.", "the grey MOON ball with round craters.", "SATURN, a pale-orange ball with one wide ring.")),
 ]),
 ("♻️ 지구 지킴이", "쓰레기가 많아져 지구가 아파요. 아기 북극곰의 얼음 집도 녹고 있어요.",
  "쓰레기로 덮인 공원 → 똑똑 새는 물 → 다시 쓰는 장난감 → 👑 아기 북극곰의 집", [
  ("지저분한 공원", "ec-dirty", P, "쓰레기가 양옆과 뒤에만 있고 가운데가 비었는지", bg("a small park with one big round tree and one wooden bench at the back; grey-yellow hazy sky, dull grass, small piles of paper, cans and plastic bottles only near the left and right edges.")),
  ("깨끗한 공원", "ec-clean", after("ec-dirty"), "앞 그림과 같은 나무 · 같은 의자인지", same("ec-dirty", "all the trash is gone, the grass is fresh green with little flowers, and the sky is clear blue with soft sunshine.")),
  ("북극 바다", "ec-ice", P, "앞쪽 얼음 바닥이 넓은지", bg("a wide flat white-blue ice field in front, calm blue sea behind it, two rounded snowy icebergs far away, pale pink and blue sky.")),
  ("아기 북극곰", "ec-bear", F, "네 곰의 초록 목도리가 똑같은지", who("a small chubby white polar bear cub standing on two legs, always wearing a leaf-green scarf.", "worried, both paws on the cheeks.", "holding one empty clear plastic bottle, thinking.", "holding a small green sprout in a pot with both paws, smiling.", "jumping for joy with both arms raised.")),
  ("분리수거 통 넷", "ec-bins", F, "글자가 없고 색과 그림만으로 구별되는지", four("recycling bins of the same shape, each with ONE simple picture painted on the front and NO letters", "a BLUE bin with a picture of a sheet of paper.", "a YELLOW bin with a picture of a plastic bottle.", "a GREEN bin with a picture of a glass jar.", "a GREY bin with a picture of a metal can.")),
  ("아껴 써요", "ec-save", F, "물이 나오는 꼭지와 잠긴 꼭지가 뚜렷이 다른지", four("things about saving water and light", "a silver water TAP with a lot of water running out.", "the same silver water TAP turned off, completely dry.", "a yellow desk LAMP switched ON with warm light.", "the same yellow desk LAMP switched OFF, no light.")),
 ]),
 ("💎 퍼즐 동굴", "수정 동굴의 문이 꼭 닫혔어요. 꼬마 박쥐와 규칙을 찾아 문을 하나씩 열어요.",
  "규칙을 찾는 문 → 위아래 보물 선반 → 거울 속 그림자 → 👑 다섯 빛깔 수정 문", [
  ("수정 동굴", "pz-cave", P, "가운데 바닥이 넓고 밝은지", bg("inside a wide friendly cave with smooth lilac-grey walls; soft glowing pale-blue and pink crystals grow only along the left and right walls; warm light, wide flat floor. Magical, not dark.")),
  ("수정 문", "pz-door", P, "문이 가운데 크게 있고 구멍이 비었는지", bg("a big round closed stone door exactly in the center back of the same kind of lilac cave. Around the door frame there are exactly FIVE empty dark crystal-shaped holes. No symbols, no writing.")),
  ("꼬마 박쥐", "pz-bat", F, "네 박쥐의 주황 모자가 똑같은지, 무섭지 않은지", who("a very cute small round purple bat with big ears, small wings and big friendly eyes, always wearing an orange explorer's cap; NO sharp teeth.", "puzzled, one wing on the chin.", "hanging upside down from a tiny branch, smiling.", "holding a small glowing lantern up high.", "flying up with both wings wide, laughing.")),
  ("색깔 수정 넷", "pz-gem", F, "네 색이 뚜렷한지(초록 수정은 제가 만들게요)", four("tall pointed shining crystals of the same size and shape (not round gems)", "a PINK crystal.", "a YELLOW crystal.", "a BLUE crystal.", "a PURPLE crystal.")),
 ]),
 ("📚 이야기 도서관", "바람에 책 속 낱말이 모두 날아갔어요. 생쥐 사서와 낱말을 제자리에 꽂아요.",
  "날아간 낱말 → 반대말 사다리 → 끝말잇기 기차 → 👑 사라진 마지막 쪽", [
  ("도서관 안", "lb-hall", P, "책등에 글자가 없는지", bg("inside a warm round library with tall curved bookshelves full of plain colorful books WITHOUT any letters, one big round window, one wooden ladder on the left side, wide wooden floor in front.")),
  ("책 읽는 다락방", "lb-attic", P, "쿠션이 비어 있는지", bg("a cozy attic reading corner with a slanted wooden ceiling, one round window with evening light, soft empty cushions at both sides, a small rug in the middle, a string of warm lights.")),
  ("생쥐 사서", "lb-mouse", F, "네 생쥐의 안경 · 초록 앞치마가 똑같은지", who("a small grey mouse librarian standing on two legs with big round ears, always wearing small round glasses and a green apron.", "worried, holding an open book with completely blank pages.", "listening with one paw behind the ear.", "carrying a tall pile of plain books happily.", "arms open wide, laughing.")),
  ("마법의 책", "lb-book", F, "책에 글자가 없는지", four("magic storybooks with NO letters", "a closed thick red book with a gold star on the cover.", "an open book with completely BLANK white pages.", "an open book with a small colorful castle and trees popping up from the pages.", "one single loose page with a tiny drawing of a rainbow, softly glowing.")),
 ]),
 ("✈️ 세계 여행", "기러기 조종사가 세계 친구들에게 초대장을 전하러 가요. 인사도 음식도 나라마다 달라요.",
  "안녕? 헬로! 인사 여행 → 맛있는 세계 음식 → 유명한 곳 찾기 → 👑 세계 친구 잔치", [
  ("하늘 비행장", "wd-field", P, "비행기에 글자가 없는지", bg("a small cheerful grass airfield with a wide smooth runway in front, one small round red-and-white toy-like airplane parked at the back, blue sky with a few big clouds. No letters on the plane.")),
  ("세계 광장", "wd-plaza", P, "나라 국기가 없는지(게임이 따로 써요)", bg("a round festival plaza with a wide empty stone floor, colorful plain triangle bunting between lamp posts, a small fountain at the back, long empty tables on both sides, golden afternoon light. NO country flags.")),
  ("기러기 조종사", "wd-goose", F, "네 기러기의 비행 모자 · 빨간 목도리가 똑같은지", who("a chubby white-and-grey goose pilot standing on two legs, always wearing a brown leather flying cap with goggles on top and a red scarf.", "worried, looking at a blank folded map.", "waving hello with one wing.", "holding a stack of plain colored envelopes.", "both wings raised, laughing.")),
  ("세계 친구들", "wd-pals", F, "네 동물이 뚜렷이 다른지", four("happy animal friends from different countries, each standing on two legs and waving", "a PANDA from China with a small red vest.", "a KANGAROO from Australia with a yellow hat.", "a LION from Kenya with an orange cloth over one shoulder.", "a brown MOOSE from Canada with a red-and-black checked scarf.")),
  ("세계 음식", "wd-food", F, "네 음식이 뚜렷이 다른지", four("foods from around the world on small plain plates", "two pieces of SUSHI, salmon and shrimp (Japan).", "a plate of SPAGHETTI with red tomato sauce (Italy).", "two TACOS with colorful filling (Mexico).", "a long golden BAGUETTE bread, cut at one end (France).")),
 ]),
 ("👑 지혜왕의 성", "하얀 수염 지혜왕의 수정 등불이 꺼졌어요. 모은 수정을 끼우고 지혜 문제를 풀어요.",
  "꺼진 등불 → 지혜왕의 수수께끼 → 하늘 정원 길 → 👑 세 번째 별 조각", [
  ("지혜왕의 성 앞", "ws-gate", P, "문이 가운데인지, 글자가 없는지", bg("the front of an elegant pale-blue crystal castle on a hill, one tall arched closed door exactly in the center, wide white stone steps in front, small round trees on both sides, soft dusk sky.")),
  ("등불 방", "ws-hall", P, "가운데 받침대가 비었는지", bg("inside a round pale-blue throne hall with tall windows; exactly in the center back stands one low round EMPTY stone stand, an empty simple wooden throne on the left side, wide shiny floor.")),
  ("지혜왕", "ws-king", F, "네 왕의 왕관 · 파란 망토가 똑같은지", who("a small gentle old white goat king with a long white beard and two short horns, standing on two legs, always wearing a small silver crown and a deep-blue cape with plain silver edges.", "sad, holding his head with one hand.", "thinking, stroking his long beard.", "pointing up with one finger, kindly smiling.", "laughing with both arms open.")),
  ("등불과 보물", "ws-lamp", F, "꺼진 등불과 켜진 등불이 같은 모양인지", four("treasures of the wise king", "a big round crystal LAMP on a silver stand, dark and grey, with exactly FIVE empty holes around its base.", "the SAME crystal LAMP shining brightly in warm light, with FIVE colored crystals (pink, yellow, blue, purple, green) around its base.", "one silver KEY with a small blue crystal.", "one rolled-up plain paper SCROLL tied with a blue ribbon.")),
 ]),
]),
("backpack", "🎒 배낭 섬", "곧 초등학생이 되는 친구들의 섬이에요. 다섯 마을에서 졸업 도장을 하나씩 받아 졸업식을 열고, **네 번째 별 조각**을 찾아요.", [
 ("🎒 학교 가는 길", "처음 학교에 가는 아기 오리가 두근두근해요. 가방 챙기기부터 급식까지 함께해요.",
  "가방을 챙겨요 → 안전하게 학교까지 → 교실의 약속 → 👑 냠냠 급식 시간", [
  ("학교 앞길", "sc-road", P, "학교 건물에 글자 · 시계가 없는지", bg("a clean wide sidewalk leading to a friendly cream-colored elementary school with a red roof in the center back, low hedges on both sides, morning light. No clock, no signs, no cars.")),
  ("교실 안", "sc-class", P, "칠판이 텅 비었는지", bg("inside a bright elementary classroom: one large completely EMPTY green chalkboard at the back, a few small wooden desks and chairs at the left and right sides, a window with sunlight, wide wooden floor in front.")),
  ("급식실", "sc-lunch", P, "식탁 위가 비었는지", bg("a cheerful school lunch room with long EMPTY wooden tables at the back, a serving counter behind them, pastel walls, big windows, wide clean floor in front.")),
  ("아기 오리", "sc-duck", F, "네 오리의 노란 모자 · 파란 가방이 똑같은지", who("a small fluffy cream-white duckling standing on two legs, always wearing a yellow school cap and a blue backpack.", "nervous, holding the backpack straps tightly.", "raising one wing high like a student in class.", "walking happily with one foot forward.", "jumping with both wings raised, laughing.")),
  ("학교 준비물", "sc-things", F, "네 가지가 뚜렷이 다른지", four("school things", "a red PENCIL CASE, open, with two pencils and an eraser showing.", "a plain yellow NOTEBOOK with an empty cover.", "a pair of white indoor SHOES.", "a blue WATER BOTTLE with a strap.")),
 ]),
 ("🐷 꼬마 시장", "너구리 아저씨네 가게가 새로 문을 열어요. 동전을 세고 거스름돈을 챙겨요.",
  "반짝반짝 동전 세기 → 심부름 장바구니 → 거스름돈 주세요 → 👑 돼지 저금통의 꿈", [
  ("시장 골목", "mk-street", P, "간판 · 값이 비었는지", bg("a lively small market lane with three open stalls under striped awnings at the back, wooden boxes with plain fruit and vegetables, EMPTY blank signboards, wide empty stone ground in front. No price tags.")),
  ("가게 안", "mk-shop", P, "계산대 위가 비었는지", bg("inside a cozy little general store: one long EMPTY wooden counter across the middle back, shelves with plain colorful boxes and jars without any labels, a hanging lamp, wide floor in front.")),
  ("너구리 아저씨", "mk-rac", F, "네 너구리의 빨간 앞치마가 똑같은지", who("a chubby friendly raccoon shopkeeper standing on two legs with a striped tail, always wearing a red apron.", "puzzled, scratching his head.", "holding out one open paw as if giving something.", "holding a full paper shopping bag with both arms.", "laughing with both arms raised.")),
  ("가게 물건", "mk-things", F, "값표가 텅 비었는지(값은 게임이 써요)", four("shop things with NO letters and NO numbers", "a pink PIGGY BANK with a slot on top, smiling.", "a small brown open WALLET with a few plain coins.", "a woven SHOPPING BASKET, empty.", "one big plain cream PRICE TAG with a string, completely EMPTY.")),
 ]),
 ("📱 스마트 마을", "햄스터가 화면만 보느라 친구들과 놀지 못했어요. 똑똑하고 안전하게 쓰는 법을 배워요.",
  "멈출 줄 아는 약속 → 비밀번호는 비밀 → 이상한 메시지 → 👑 화면 밖이 더 재밌어", [
  ("스마트 마을", "sm-town", P, "화면에 아무것도 없는지", bg("a cute modern little town square with rounded pastel buildings, one large completely BLANK rounded screen board in the center back, small round trees, wide empty ground in front.")),
  ("햄스터의 방", "sm-room", P, "책상 화면이 꺼져 있는지", bg("a cozy child's room with a low desk and a turned-off plain grey computer screen at the back, a bed on one side, a window with a sunny park outside, toys in a box, wide soft carpet in front.")),
  ("햄스터", "sm-ham", F, "네 햄스터의 줄무늬 옷이 똑같은지", who("a small round golden hamster standing on two legs, always wearing a blue-and-white striped shirt.", "staring at a small plain tablet very closely with tired eyes.", "surprised, stepping back with both paws up.", "making a big X shape with both arms, serious but cute.", "laughing and holding a colorful ball.")),
  ("기기와 자물쇠", "sm-things", F, "화면이 모두 비었는지", four("digital things with completely EMPTY plain light-blue screens", "a TABLET.", "a SMARTPHONE.", "a closed golden PADLOCK.", "a round blue SHIELD with a white star.")),
 ]),
 ("💪 튼튼 몸 지킴이", "캥거루 코치와 내 몸을 소중히 지켜요. 싫을 때는 싫다고 크게 말해요.",
  "뽀득뽀득 손 씻기 → 골고루 먹고 푹 자기 → 내 몸은 내 거예요 → 👑 튼튼 운동회", [
  ("운동장", "bd-field", P, "운동장 가운데가 넓게 비었는지", bg("a sunny school sports field with a wide empty light-brown ground, white running lines only at the far back, colorful plain bunting above, green trees behind.")),
  ("세면대 방", "bd-wash", P, "거울에 아무도 비치지 않는지", bg("a clean bright children's washroom with a low long white sink across the middle back, one wide EMPTY mirror with nothing reflected, light-blue tiles, a small step stool, wide floor in front.")),
  ("캥거루 코치", "bd-roo", F, "네 캥거루의 빨간 머리띠 · 호루라기가 똑같은지", who("a friendly light-brown kangaroo coach with a big tail, always wearing a red headband and a small silver whistle around the neck.", "holding one open palm forward to say STOP, serious but kind.", "showing strong arms, proud.", "jumping high.", "clapping with both paws, big smile.")),
  ("손 씻는 차례", "bd-hands", F, "물 → 비누 → 헹구기 → 수건 차례인지", tale("Only two small child hands are shown, no faces.", "the two hands under running water from a tap.", "the two hands rubbing together with a lot of white soap bubbles.", "the two hands rinsing the bubbles away under the water.", "the two clean hands wiping with a soft yellow towel.")),
 ]),
 ("🤖 코딩 로봇 공장", "장난감 공장의 로봇들이 엉뚱하게 움직여요. 명령을 차례대로 다시 넣어 줘요.",
  "차례대로 명령하기 → 빙글빙글 되풀이 → 벌레를 잡아라 → 👑 로봇 행진", [
  ("로봇 공장", "rb-hall", P, "화면 · 버튼에 글자가 없는지", bg("inside a bright friendly toy factory with a long EMPTY conveyor belt across the back, big rounded pastel machines on both sides, round lamps, wide clean floor in front. No letters, no numbers, no arrows.")),
  ("공장 마당", "rb-yard", P, "길에 화살표가 없는지", bg("the front yard of a rounded pastel toy factory with one big open gate in the center back, plain wide ground in front, small gear-shaped flower beds on both sides.")),
  ("꼬마 로봇 볼트", "rb-bolt", F, "네 로봇의 색과 안테나가 똑같은지", who("a small round friendly robot with a mint-green body, a cream face plate with two round eyes and a smile, one short antenna with a red ball on top.", "confused and dizzy, arms hanging in different directions.", "marching to the side with one leg up.", "holding a wrench, proud.", "both arms raised, very happy.")),
  ("공장 부품", "rb-parts", F, "벌레가 귀여운지", four("toy factory things", "one round green BATTERY-like power ball with a plain lightning shape.", "one toy ROBOT ARM, orange.", "one small cute purple BUG with big silly eyes (a computer bug).", "one wrapped TOY BOX with a yellow ribbon.")),
 ]),
 ("🎓 졸업의 성", "코끼리 교장 선생님이 졸업식을 준비해요. 도장 다섯 개를 모으면 졸업장을 받아요.",
  "사라진 졸업장 → 일곱 살의 하루 → 고마운 마음 → 👑 네 번째 별 조각", [
  ("졸업의 성 앞", "gr-gate", P, "글자가 없는지", bg("the front of a warm cream-and-red castle that looks like a school, one big arched door in the center, blooming cherry trees on both sides, a wide stone path in front, spring sky.")),
  ("졸업식장", "gr-hall", P, "무대가 비었는지", bg("inside a bright graduation hall with a low wide EMPTY wooden stage at the back, red curtains, plain colorful balloons and paper flowers on both sides, wide floor in front. No banner writing.")),
  ("코끼리 교장 선생님", "gr-elep", F, "네 코끼리의 안경 · 남색 조끼가 똑같은지", who("a gentle light-grey elephant principal standing on two legs, always wearing small round glasses and a navy vest.", "worried, looking into an empty box.", "stamping: holding a big wooden round stamp.", "holding out a rolled diploma with a red ribbon.", "raising the trunk high, laughing.")),
  ("졸업 선물", "gr-things", F, "졸업장에 글자가 없는지", four("graduation things with NO letters", "a navy square GRADUATION CAP with a yellow tassel.", "an open DIPLOMA in a red cover, the page completely BLANK.", "a colorful FLOWER BOUQUET.", "a golden MEDAL with a star shape on a red ribbon.")),
 ]),
]),
("lava", "🌋 용암 섬", "따뜻하던 용암 성이 차갑게 식어 아기 용이 오들오들 떨어요. 다섯 마을에서 꼬마 불씨를 하나씩 데려와 성을 데우고, **다섯 번째 별 조각**을 찾아요.", [
 ("📖 이야기 숲", "오소리 할머니의 이야기 나무가 시들었어요. 이야기를 잘 듣고 답하면 잎이 돋아나요.",
  "잃어버린 빨간 장갑 → 씨앗 하나의 여행 → 누가 왜 그랬을까 → 👑 모닥불 이야기 잔치", [
  ("이야기 숲", "tl-wood", P, "나무 구멍이 비었는지", bg("a friendly orange-gold forest clearing with ONE very big old round tree in the center back that has a small door-shaped hollow, soft moss ground in front, warm hazy light.")),
  ("모닥불 자리", "tl-fire", P, "앉은 동물이 없는지", bg("the same kind of forest at night: a small safe campfire with stones around it in the center back, empty log seats on both sides, warm orange light on the ground, starry dark-blue sky between the trees.")),
  ("오소리 할머니", "tl-badg", F, "네 오소리의 보라 숄이 똑같은지", who("a kind old badger grandmother standing on two legs with a black-and-white striped face, always wearing a purple knitted shawl.", "sad, holding one dry brown leaf.", "telling a story with one paw raised, gentle eyes.", "listening with one paw behind the ear.", "laughing with arms open.")),
  ("빨간 장갑 이야기", "tl-glove", F, "네 장면이 차례로 이어지는지, 같은 생쥐인지", tale("The same small grey mouse child with a blue coat in all four.", "the mouse drops one RED MITTEN on a snowy path without noticing.", "the mouse looks at its one bare hand, crying a little.", "a brown bear picks up the red mitten and calls the mouse.", "the mouse wears both red mittens and hugs the bear.")),
  ("씨앗 이야기", "tl-seed", F, "네 장면이 차례로 이어지는지", tale("The same white rabbit child with a yellow scarf in all four.", "the rabbit puts one big seed into brown soil.", "the rabbit waters the soil with a green watering can.", "a small green sprout has come up and the rabbit is surprised.", "a tall sunflower stands beside the smiling rabbit.")),
 ]),
 ("🕵️ 추리 탐정 사무소", "마을에서 과자 단지가 사라졌어요. 꼬마 수달 탐정과 단서를 두 개씩 모아 추리해요.",
  "사라진 과자 단지 → 줄 서기 수수께끼 → 어느 쪽이 무거울까 → 👑 범인은 바로!", [
  ("탐정 사무소", "dt-room", P, "종이 · 판에 글자가 없는지", bg("inside a cozy detective office: a big wooden desk at the back, one large completely EMPTY cork board on the wall, a lamp, a hat stand, a window with soft evening light, wide wooden floor in front.")),
  ("마을 뒷마당", "dt-yard", P, "창틀이 비었는지", bg("a quiet back yard of a small cottage: a wooden table in the center back that is EMPTY, a white fence, one open window, bushes on both sides, soft ground in front.")),
  ("수달 탐정", "dt-otter", F, "네 수달의 체크 모자가 똑같은지", who("a small clever brown otter detective standing on two legs, always wearing a brown checked detective hat and a short beige cape.", "looking through a big magnifying glass, one eye big.", "thinking with one paw on the chin.", "pointing forward with confidence.", "laughing, hat lifted up in one paw.")),
  ("네 친구", "dt-pals", F, "모자 · 안경 · 색이 정확한지(추리 문제에 꼭 필요해요)", four("cat friends standing on two legs, same size and same shape; look carefully at hats and glasses", "a WHITE cat wearing a RED HAT and NO glasses.", "a WHITE cat wearing round GLASSES and NO hat.", "a BLACK cat wearing a RED HAT and NO glasses.", "a BLACK cat wearing round GLASSES and NO hat.")),
  ("단서 넷", "dt-clues", F, "네 가지가 뚜렷이 다른지", four("detective clues", "a big glass COOKIE JAR full of cookies.", "the same glass COOKIE JAR completely EMPTY with a few crumbs.", "one lost RED HAT.", "a simple wooden balance SCALE with two EMPTY plates, perfectly level.")),
 ]),
 ("⛏️ 큰 수 광산", "두더지 광부의 금덩이가 와르르 쏟아졌어요. 열 개씩 묶으면 큰 수도 쉽게 세요.",
  "열 개씩 묶기 → 덜컹덜컹 광산 수레 → 거스름돈과 큰 셈 → 👑 황금 방의 문", [
  ("광산 앞", "mn-gate", P, "표지판이 비었는지", bg("the wooden entrance of a friendly mine in an orange-brown rocky hill in the center back, small rail tracks coming out to the front, two lanterns, one EMPTY blank wooden sign, wide ground in front.")),
  ("황금 방", "mn-cave", P, "바닥 가운데가 비었는지", bg("inside a warm golden-brown mine cave, soft lantern light, a few gold sparkles in the walls on both sides, wooden beams, a big closed round wooden door in the center back, wide flat floor.")),
  ("두더지 광부", "mn-mole", F, "네 두더지의 노란 안전모가 똑같은지", who("a chubby dark-brown mole miner standing on two legs with a pink nose and big pink hands, always wearing a yellow safety helmet with a small lamp and blue overalls.", "surprised, both hands on the cheeks.", "pushing something to the side with both hands, seen from the side.", "holding one big gold nugget up high.", "laughing with both arms raised.")),
  ("금덩이", "mn-gold", F, "주머니 · 수레가 비지 않았는지", four("mine things", "ONE single round shiny GOLD NUGGET.", "one brown cloth BAG tied with a red string, full of gold (this will mean ten).", "one small wooden MINE CART, empty, side view.", "one glowing LANTERN.")),
 ]),
 ("🧪 꼬마 실험실", "개구리 박사의 실험이 엉망이 되었어요. 얼음도 자석도 직접 해 보면 알 수 있어요.",
  "사르르 얼음 실험 → 뜰까? 가라앉을까? → 척척 자석 → 👑 커지는 그림자", [
  ("실험실", "la-room", P, "병에 글자가 없는지", bg("inside a bright children's science lab: one long EMPTY white table across the back, shelves with a few round glass bottles with colorful water and NO labels, a round window, wide floor in front.")),
  ("물놀이 실험 마당", "la-yard", P, "물통이 비치고 텅 비었는지", bg("a sunny garden with one very large clear glass water tank full of clean light-blue water in the center back, completely EMPTY inside, grass in front.")),
  ("개구리 박사", "la-frog", F, "네 개구리의 흰 가운 · 보안경이 똑같은지", who("a small round green frog scientist standing on two legs, always wearing a white lab coat and round safety goggles on the forehead.", "surprised with messy hair-like smoke puffs, face a little sooty, funny.", "looking closely through a magnifying glass.", "holding a glass bottle with pink water, proud.", "jumping with joy, both arms raised.")),
  ("얼음의 변신", "la-ice", F, "차례가 한눈에 보이는지", four("steps of melting ice", "one clear square ICE CUBE.", "the same ice cube HALF MELTED with a small puddle.", "only a round PUDDLE of water.", "a soft white puff of STEAM rising.")),
  ("실험 물건", "la-things", F, "네 가지가 뚜렷이 다른지", four("things for experiments", "one red horseshoe MAGNET with silver ends.", "one big IRON NAIL.", "one plain wooden BLOCK.", "one yellow RUBBER DUCK.")),
 ]),
 ("💬 영어 대화 마을", "앵무새 안내원이 영어로만 말해요. 잘 듣고 뜻을 맞히면 길을 알려 줘요.",
  "헬로! 앵무새 안내원 → 무엇을 하고 있을까 → 영어 카페 → 👑 안녕, 내일 또 만나", [
  ("대화 마을 광장", "en-plaza", P, "말풍선 · 간판이 비었는지", bg("a cheerful little town square with rounded colorful houses, one large EMPTY speech-bubble-shaped white board in the center back, flower pots, wide empty ground in front. No writing anywhere.")),
  ("영어 카페", "en-cafe", P, "메뉴판이 비었는지", bg("inside a cozy small cafe with an EMPTY wooden counter at the back, one EMPTY blank menu board on the wall, two small round tables at the sides, warm light, wide floor in front.")),
  ("앵무새 안내원", "en-parr", F, "네 앵무새의 파란 조끼가 똑같은지", who("a chubby red parrot guide with green and yellow wing tips, standing on two legs, always wearing a small blue vest.", "waving hello with one wing.", "talking with an open beak, one wing raised.", "listening with one wing behind the head.", "laughing with both wings open.")),
  ("무엇을 하나요", "en-act", F, "네 동작이 뚜렷이 다른지, 같은 강아지인지", who("a small cream-colored puppy child wearing a green shirt.", "SLEEPING, curled up on a small pillow.", "EATING an apple.", "RUNNING fast to the side.", "READING an open plain book.")),
 ]),
 ("🌋 용암 성", "불이 꺼진 용암 성에서 아기 용이 떨고 있어요. 다섯 불씨 친구와 따뜻한 불꽃을 되살려요.",
  "오들오들 아기 용 → 뒤죽박죽 불씨들 → 다섯 가지 시험 → 👑 다섯 번째 별 조각", [
  ("용암 성 앞", "lv-gate", P, "무섭지 않은지", bg("the front of a rounded friendly red-brown stone castle built into a small volcano, one big arched wooden door in the center, warm orange sky, dark smooth stones on both sides, wide path in front. Cute, not scary.")),
  ("차가운 불꽃 방", "lv-cold", P, "화로가 비었는지", bg("inside a round stone castle hall in cold blue-grey light, one very big EMPTY round stone fire bowl exactly in the center back, a little frost on the walls, wide floor.")),
  ("따뜻한 불꽃 방", "lv-warm", after("lv-cold"), "앞 그림과 같은 방 · 같은 화로인지", same("lv-cold", "a big soft friendly orange-yellow flame burns in the stone fire bowl, the whole hall glows warm orange and gold, and the frost is gone.")),
  ("아기 용", "lv-drag", F, "네 용의 색이 똑같은지, 초록 용(누리)과 다른지", who("a small chubby RED baby dragon with an orange belly, tiny orange wings and two short cream horns, very cute, always wearing a thick white knitted scarf.", "shivering with cold, arms around the body.", "trying to blow fire but only a small puff of smoke comes out.", "happily holding a warm glowing flame ball in both hands.", "jumping with wings open, big smile.")),
  ("꼬마 불씨 넷", "lv-ember", F, "네 색이 뚜렷한지(초록 불씨는 제가 만들게요)", four("cute little flame sprites, each with a simple smiling face, same size and shape", "a RED-ORANGE flame.", "a YELLOW flame.", "a BLUE flame.", "a PINK-PURPLE flame.")),
 ]),
]),
("starlight", "⭐ 별빛 섬", "마지막 섬이에요! 다섯 마을에서 별빛을 하나씩 모아 별빛 성에 가요. **여섯 번째 별 조각**을 끼우면 큰 별이 다시 빛나고, 지금까지 만난 친구들이 모두 모여 잔치를 열어요.", [
 ("🙇 예절 궁궐", "두루미 선비가 손님맞이를 준비해요. 높임말과 바른 인사로 마음을 전해요.",
  "바르게 인사해요 → 높임말 편지 → 할머니의 생신상 → 👑 궁궐 손님맞이", [
  ("궁궐 마당", "ho-yard", P, "현판에 글자가 없는지", bg("the wide stone courtyard of a graceful traditional Korean palace with one big hall with a curved tiled roof in the center back, a completely BLANK name board, soft early-evening purple sky, pine trees at both sides.")),
  ("궁궐 방", "ho-room", P, "방석 · 상이 비었는지", bg("inside a warm traditional Korean room with paper doors, one low EMPTY wooden table in the center back, two empty silk cushions, a plain folding screen painted with simple mountains only, wide wooden floor in front.")),
  ("두루미 선비", "ho-crane", F, "네 두루미의 갓 · 옥색 한복이 똑같은지", who("a gentle white crane scholar standing on two legs, always wearing a small black Korean gat hat and a pale jade-green hanbok robe.", "making a deep polite bow.", "holding a gift with BOTH wings, politely.", "raising one wing to explain, kind eyes.", "laughing with both wings open.")),
  ("가족", "ho-family", F, "할아버지 · 할머니 · 엄마 · 아빠가 구별되는지", four("rabbit family members in Korean hanbok, standing on two legs", "an old GRANDFATHER rabbit with a white beard and a walking stick.", "an old GRANDMOTHER rabbit with a grey hair bun and glasses.", "a young MOTHER rabbit in a pink hanbok.", "a young FATHER rabbit in a blue hanbok.")),
  ("손님맞이 물건", "ho-things", F, "네 가지가 뚜렷이 다른지", four("Korean things for welcoming guests, with NO letters", "a pale-green TEA CUP on a small saucer.", "a gift box wrapped in a pink silk cloth (BOJAGI) with a big knot.", "a small round table with a BIRTHDAY MEAL: a bowl of seaweed soup, rice and side dishes.", "one plain cream LETTER envelope with a red round seal.")),
 ]),
 ("🚀 우주 기지", "꼬마 우주인 원숭이의 로켓이 고장 났어요. 부품을 맞추고 행성을 지나 날아가요.",
  "조각난 로켓 → 달에서 콩콩 → 행성 차례대로 → 👑 별똥별 소원", [
  ("우주 기지", "sp-base", P, "로켓이 없는지(로켓은 따로 놓아요)", bg("a friendly round white space base on a pale-purple hill at night, one big EMPTY round launch pad in the center, soft blue lights, a large starry sky. NO rocket.")),
  ("붉은 별 땅", "sp-mars", P, "무섭지 않은지", bg("a gentle orange-red planet ground with smooth round rocks at both sides, wide flat front, a deep-blue starry sky with one small blue-green planet far away in the upper left.")),
  ("우주인 원숭이", "sp-monk", F, "네 원숭이의 우주복이 똑같은지", who("a small brown monkey astronaut standing on two legs, always wearing a white space suit with orange stripes, the clear round helmet open so the face is easy to see.", "worried, holding a wrench.", "floating upside down, surprised.", "pointing up to the sky.", "both arms raised, laughing.")),
  ("로켓 조각", "sp-parts", F, "네 조각이 한 로켓처럼 색이 맞는지", four("parts of ONE white-and-red toy rocket, separated", "the red pointed NOSE cone.", "the white BODY with one round window.", "two red side FINS.", "the orange FLAME from the engine.")),
  ("행성 넷", "sp-plan", F, "네 행성이 뚜렷이 다른지", four("planets and space things, NO faces", "MARS, a small red-orange ball.", "JUPITER, a very big ball with brown and cream stripes and one red spot.", "NEPTUNE, a deep-blue ball.", "a COMET with a long shining tail.")),
 ]),
 ("🔭 셈쟁이 천문대", "기린 박사가 별을 세다가 잠들었어요. 열 개씩 묶고 추리하며 별지도를 완성해요.",
  "별 주머니 세기 → 별을 똑같이 나누기 → 숫자 암호 문 → 👑 별지도 완성", [
  ("천문대 언덕", "ob-hill", P, "문이 가운데인지", bg("a round white-and-gold observatory with a dome roof on a grassy hill at night in the center back, a small arched door, a big calm starry sky, wide grass in front.")),
  ("천문대 안", "ob-dome", P, "벽 판이 비었는지", bg("inside a round observatory with an open dome showing the night sky, one very big golden telescope at the left side, one large EMPTY dark-blue board on the back wall, wide wooden floor in front.")),
  ("기린 박사", "ob-gira", F, "네 기린의 별무늬 스카프가 똑같은지", who("a gentle young giraffe astronomer standing on two legs, always wearing a navy scarf with plain yellow stars and small round glasses.", "sleeping while standing, a small bubble at the nose.", "looking up through a small hand telescope.", "counting on the fingers of one hand, thinking.", "laughing with both arms raised.")),
  ("별 물건", "ob-things", F, "주머니가 묶여 있는지", four("star-counting things", "ONE single small yellow STAR, no face.", "one navy cloth BAG tied with a gold string, full of glowing stars (this will mean ten).", "one round glass JAR, EMPTY, with a cork lid.", "one SHOOTING STAR with a short tail.")),
 ]),
 ("🛸 코딩 우주선", "초록 외계인 친구가 길을 잃었어요. 돌덩이를 피해 집까지 가는 명령을 만들어요.",
  "길 잃은 외계인 → 되풀이 명령 → 두 갈래 우주 길 → 👑 집으로 출발", [
  ("우주선 안", "cs-ship", P, "화면 · 버튼에 글자가 없는지", bg("inside a cute round spaceship control room with one very large window showing plain dark-blue space in the center back, a simple rounded control desk with a few plain colored lights, wide floor in front. No letters, no arrows.")),
  ("외계인의 별", "cs-home", P, "집이 비었는지", bg("a friendly little alien planet with soft turquoise ground, round mushroom-like houses in pink and yellow at the back, two small moons in a purple sky, wide empty front.")),
  ("외계인 친구", "cs-alien", F, "네 외계인의 안테나 · 노란 옷이 똑같은지", who("a small very cute light-green alien with one big round head, two big friendly eyes, two short antennae with yellow balls, always wearing a yellow one-piece suit.", "lost and sad, one tear.", "confused, head tilted.", "pressing something with one finger, focused.", "jumping with both arms raised, laughing.")),
  ("우주 길 물건", "cs-things", F, "네 가지가 뚜렷이 다른지", four("space road things", "one round grey space ROCK with craters.", "one green glowing FUEL can without letters.", "one small SATELLITE with two blue panels.", "one tiny round purple SPACESHIP (UFO).")),
 ]),
 ("🗽 세계 영어 항구", "바다사자 선장의 배가 세계로 떠나요. 영어로 듣고 말하며 승객을 도와요.",
  "표 보여 주세요 → 가방 주인 찾기 → 날씨와 기분 → 👑 바다 위 음악회", [
  ("항구", "ha-port", P, "배에 글자가 없는지", bg("a cheerful sunny harbor with a wide wooden pier in front, one big rounded white-and-blue passenger ship at the back without any letters, a small red lighthouse at the right, calm blue sea.")),
  ("배 위", "ha-deck", P, "갑판이 비었는지", bg("the wide EMPTY wooden deck of a passenger ship, white railing at the back, blue sea and sky beyond, plain colorful triangle flags on a string above.")),
  ("바다사자 선장", "ha-seal", F, "네 선장의 모자 · 남색 옷이 똑같은지", who("a chubby brown sea lion captain standing upright, always wearing a white captain's hat and a navy jacket with gold buttons.", "looking far away through a small spyglass.", "holding out one flipper as if asking for something.", "talking happily with one flipper raised.", "laughing with both flippers open.")),
  ("여행 물건", "ha-things", F, "여권 · 표에 글자가 없는지", four("travel things with NO letters", "one plain red PASSPORT with a simple gold globe on the cover.", "one yellow SUITCASE with a handle.", "one plain light-blue TICKET, empty.", "one simple black CAMERA.")),
 ]),
 ("🌠 별빛 성", "드디어 마지막 성이에요. 여섯 별 조각을 모두 끼우면 하늘의 큰 별이 깨어나요.",
  "별빛 문 앞에서 → 친구들의 마지막 도움 → 여섯 조각 맞추기 → 👑 큰 별이 빛나는 밤", [
  ("별빛 성 앞", "fi-gate", P, "문이 가운데인지", bg("the front of a magical pale-gold and lilac castle standing on soft clouds at night, one tall round closed door exactly in the center with a plain star shape on it, wide cloud path in front, big starry sky.")),
  ("별의 방(어두울 때)", "fi-dark", P, "가운데 별 자리가 비었는지", bg("inside a tall round castle hall at night in quiet blue-violet light, exactly in the center back one very large EMPTY star-shaped hollow in the wall, tall windows on both sides, wide shiny floor.")),
  ("별의 방(빛날 때)", "fi-light", after("fi-dark"), "앞 그림과 같은 방인지", same("fi-dark", "a very large golden star shines in the star-shaped hollow, the whole hall glows gold and pink, and soft sparkles float in the air.")),
  ("별빛 유니콘", "fi-uni", F, "네 유니콘의 갈기 색 · 별 목걸이가 똑같은지", who("a small elegant white unicorn standing on four legs with a pale-gold horn and a pastel pink-and-lilac mane, always wearing a star necklace.", "looking up with worry.", "bowing politely with one front leg stretched.", "touching something in front with the glowing horn.", "rearing up happily on two back legs.")),
  ("큰 별과 상", "fi-star", F, "첫 번째 별은 조각 자리 하나만 비었는지", four("treasures of the last castle", "a big golden STAR made of puzzle-like pieces with exactly ONE piece missing at the bottom right.", "the SAME big golden STAR complete and shining brightly.", "a golden explorer's TROPHY cup with a small star.", "a colorful FIREWORK burst.")),
 ]),
])]

RULE = """## 꼭 지켜 주세요

- 함께 올릴 그림은 `quest-ref` 폴더에 있어요: `style-place.png`(배경 그림체) · `style-friend.png`(친구 그림체). 지난 섬과 같은 그림이에요.
- **배경에는 동물 · 사람이 하나도 없어야** 하고, 네 칸 그림은 **새하얀 바탕**이어야 해요.
- “완성된 …”이라고 적힌 배경은 앞 그림을 먼저 만든 뒤 함께 올려 주세요. 같은 자리에서 색 · 불빛만 바뀌어야 해요.
- **글자 · 숫자 · 화살표가 없어야** 해요. 게임이 정확하게 그려 넣어요.
- 같은 친구의 네 그림은 **옷 색과 소품이 똑같아야** 해요.
- 파일 이름은 달라도 제가 보고 찾을게요.
"""
if __name__ == "__main__":
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../docs/art/prompts"); seen = set()
    for key, title, story, W in ISLANDS:
        N = sum(len(w[3]) for w in W)
        o = [f"# {title} 이야기 모험 그림 — 뮤즈용 프롬프트 ({N}장)\n",
             "> 배경과 친구들을 **따로** 그려요. **한 곳씩** 보내 주셔도 돼요. 그림이 온 곳부터 이야기로 바뀌어요(마지막 성은 앞의 다섯 곳 그림이 다 있어야 열려요).\n",
             f"**이어지는 이야기**: {story}\n",
             "| 차례 | 곳 | 이야기 네 편 | 장수 |\n|---|---|---|---|" + "".join(f"\n| {i+1} | {w[0]} | {w[2]} | {len(w[3])} |" for i, w in enumerate(W)) + "\n", RULE]
        n = 0
        for t, st, _, L in W:
            o.append(f"# {t}\n\n*{st}*\n")
            for name, f, ref, chk, pr in L:
                assert f not in seen, f; seen.add(f); n += 1
                o.append(f"## {n}. {name} — `{f}.png`\n\n- 함께 올릴 그림: {ref}\n- 확인할 것: {chk}\n\n```text\n{STYLE}\n{pr}\n```\n")
        open(f"{out}/{key}.md", "w").write("\n".join(o)); print(key, N)
    print(len(seen))
