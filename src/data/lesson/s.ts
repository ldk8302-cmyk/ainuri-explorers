/** 🔬 과학 1~5단계 수업(개구리 박사). 동물 소리는 진짜 녹음이에요 */
import * as A from "../../art/sciArt";
import { HEX, MIXC, SENSE, VOL } from "../../quiz/lvsci";
import { josa } from "../../core/hangul";
import { cards, drill, now, pic, picks, practice, tag, type Lesson } from "./kit";

const AN: [string, string, string, string][] = [["art/animals/hen.webp", "닭", "ani:hen", "닭은 꼬꼬댁 울고, 알을 낳아요."], ["art/animals/cow.webp", "소", "ani:cow", "소는 음매 울고, 풀을 먹어요."], ["art/animals/sheep.webp", "양", "ani:sheep", "양은 몸이 폭신한 털로 덮여 있어요."], ["art/animals/cat.webp", "고양이", "ani:cat", "고양이는 발소리가 나지 않게 살금살금 걸어요."], ["art/animals/dog.webp", "개", "ani:dog", "개는 냄새를 아주 잘 맡아요."], ["art/animals/pig.webp", "돼지", "ani:pig", "돼지는 코로 땅을 파며 먹이를 찾아요."]];
const PP: [A.PPart, string][] = [["꽃", "꽃은 나중에 열매와 씨앗을 만들어요."], ["잎", "잎은 햇빛을 받아 양분을 만들어요."], ["줄기", "줄기는 물이 지나가는 길이에요."], ["뿌리", "뿌리는 땅속에서 물을 마셔요."]];
const SE: [string, string, string][] = [["spring", "봄", "봄에는 꽃이 피고 나비가 날아와요."], ["summer", "여름", "여름에는 덥고 매미가 울어요."], ["autumn", "가을", "가을에는 나뭇잎이 알록달록 물들어요."], ["winter", "겨울", "겨울에는 눈이 오고 추워요."]];
const ph = (k: string) => `art/animals/${k}.webp`;
const HM: [string, string, string][] = [[ph("whale"), "바다", "고래와 문어는 바다에 살아요."], [ph("squir"), "숲", "다람쥐와 사슴은 숲에 살아요."], [ph("frog"), "물가", "나 같은 개구리는 물가에 살아요!"], [ph("eagle"), "하늘", "독수리는 하늘을 훨훨 날아다녀요."]];
const SN = ["눈", "코", "혀", "귀", "손"].map((k) => SENSE.find((x) => x[2] === k)!);
const s1: Lesson = {
  hello: "안녕! 나는 개구리 박사예요. 돋보기를 들고 자연을 살펴봐요!", done: "자연 탐험을 마쳤어요! 퀴즈로 확인해 볼까요?",
  pages: [
    { k: "ani", icon: "🐮", name: "동물 소리 탐험", lines: ["농장 친구들을 만나러 왔어요.", "소리만 들어도 누구인지 알 수 있을까요?"], ask: "동물을 눌러 진짜 소리를 들어 봐요!", fig: (s) => cards(AN.map((x) => [x[0], x[1]] as const), s), taps: AN.map((x) => [{ t: `${x[1]}!`, s: x[2] }, x[3]]) },
    { k: "home", icon: "🏡", name: "어디에 살까?", lines: ["동물마다 사는 곳이 달라요.", "사는 곳에 맞게 몸도 다르게 생겼어요."], ask: "사는 곳을 눌러 봐요!", fig: (s) => (s.t >= 0 ? `<div class="lzmany photo">${[["whale", "octop", "dolph"], ["squir", "deer", "owl"], ["frog", "swan", "hippo"], ["eagle", "butte", "bee"]][s.t].map((e) => pic(ph(e))).join("")}</div>` : "") + cards(HM.map((x) => [x[0], x[1]] as const), s, { n: 4 }), taps: HM.map((x) => x[2]) },
    { k: "plant", icon: "🌷", name: "식물의 몸", lines: ["식물에게도 몸이 있어요.", "꽃, 잎, 줄기, 뿌리! 하는 일이 모두 달라요."], ask: "이름을 눌러 하는 일을 알아봐요!", fig: (s) => A.plantParts(PP[now(s, [0, 3])][0]) + picks("t", PP.map((p) => p[0]), s.t, "q4"), taps: PP.map((x) => x[1]) },
    { k: "sense", icon: "👃", name: "내 몸의 다섯 탐정", lines: ["우리 몸에는 다섯 탐정이 살아요.", "눈, 코, 혀, 귀, 손! 세상을 알려 주지요."], ask: "탐정을 눌러 무슨 일을 하는지 들어 봐요!", fig: (s) => (s.t >= 0 ? tag(SN[s.t][0]) : "") + cards(SN.map((x) => [x[1], x[2]] as const), s, { n: 5, cls: "sm", hot: s.on > 0 ? [0, 1, 2, 3, 4] : [] }), taps: SN.map((x) => `${josa(x[2], "으로/로")} ${x[0]}.`) },
    { k: "season", icon: "🍂", name: "빙글빙글 네 계절", lines: ["봄, 여름, 가을, 겨울. 네 계절이 차례로 와요.", "겨울이 지나면 다시 봄이에요!"], ask: "계절을 눌러 여행해 봐요!", fig: (s) => `<img class="lzscene" src="art/qscene/season-${SE[now(s, [0, 3])][0]}.webp" alt="">` + picks("t", SE.map((x) => x[1]), s.t), taps: SE.map((x) => x[2]) },
    drill("so", "🧺", "동물과 식물 나누기", practice("s", 1, "n1asort")),
    drill("mt", "🔗", "날씨에 필요한 것 잇기", practice("s", 1, "n1wneed"))
  ]
};

const WA: [string, string, string][] = [["ice-1", "얼음", "얼음은 딱딱하고 차가워요."], ["ice-2", "녹는 얼음", "따뜻해지면 얼음이 녹아 물이 돼요."], ["ice-3", "물", "물은 졸졸 흐르고, 담는 그릇에 따라 모양이 바뀌어요."], ["ice-4", "김", "물이 보글보글 끓으면 하얀 김이 피어올라요."]];
const FL: [string, string, 0 | 1][] = [["🍃", "나뭇잎", 1], ["🔑", "열쇠", 0], ["🍎", "사과", 1], ["🔩", "나사", 0], ["🍋", "레몬", 1], ["✂️", "가위", 0]], MG: [string, string, 0 | 1][] = [["📎", "쇠 클립", 1], ["📄", "종이", 0], ["🔑", "쇠 열쇠", 1], ["🧸", "곰 인형", 0], ["✂️", "쇠 가위", 1], ["🧽", "스펀지", 0]];
const s2: Lesson = {
  hello: "오늘은 실험실 문을 활짝 열었어요! 신기한 것이 가득해요.", done: "꼬마 과학자가 다 되었어요! 퀴즈로 가 볼까요?",
  pages: [
    { k: "water", icon: "🧊", name: "변신하는 물", lines: ["물은 변신 대장이에요!", "꽁꽁 얼면 얼음, 녹으면 물.", "물이 보글보글 끓으면 하얀 김이 피어올라요."], ask: "눌러서 얼음을 녹여 봐요!", fig: (s) => pic(`art/quest/lab/${WA[now(s, [2, 0, 3])][0]}.webp`, "xl") + picks("t", WA.map((x) => x[1]), s.t, "q4"), taps: WA.map((x) => x[2]) },
    { k: "shadow", icon: "🌞", name: "그림자 놀이", lines: ["빛이 물건에 막히면 뒤쪽에 그림자가 생겨요.", "그림자는 언제나 해의 반대쪽에 생겨요."], ask: "해를 옮겨 봐요!", fig: (s) => { const x = ([["L", 1], ["L", 0], ["R", 1]] as [A.Side, number][])[now(s, [0, 0])]; return A.shadowPic(x[0], x[1], x[0] === "L" ? 1 : -1, A.SHLEN[x[1]]) + picks("t", ["왼쪽 해", "낮은 해", "오른쪽 해"], s.t, "q3"); }, taps: ["해가 왼쪽에 있으면, 그림자는 오른쪽에 생겨요!", "해가 낮게 뜨면, 그림자가 길어져요!", "해가 오른쪽에 있으면, 그림자는 왼쪽에 생겨요!"] },
    { k: "mag", icon: "🧲", name: "자석에 착!", lines: ["자석은 쇠로 만든 것을 끌어당겨요.", "종이나 나무는 붙지 않아요."], ask: "자석을 대 볼까요? 붙을지 먼저 생각해요!", fig: (s) => (s.t >= 0 ? `<div class="lzmag ${MG[s.t][2] ? "yes" : "no"}">${pic("🧲", "l")}${pic(MG[s.t][0], "l")}</div>` : pic("🧲", "l")) + cards(MG.map((x) => [x[0], x[1]] as const), s), taps: MG.map((x) => (x[2] ? `착! ${josa(x[1], "은/는")} 자석에 붙어요.` : `${josa(x[1], "은/는")} 자석에 안 붙어요.`)) },
    { k: "float", icon: "⛵", name: "뜰까, 가라앉을까?", lines: ["물에 넣으면 뜨는 것도 있고, 가라앉는 것도 있어요.", "커다란 사과는 떠도, 조그만 열쇠는 가라앉아요!"], ask: "물에 퐁당 넣어 봐요!", fig: (s) => A.tankPic(s.t >= 0 ? [[FL[s.t][0], !FL[s.t][2]]] : s.on > 0 ? [["🍎", false], ["🔑", true]] : [], true) + cards(FL.map((x) => [x[0], x[1]] as const), s), taps: FL.map((x) => `퐁당! ${josa(x[1], "은/는")} ${x[2] ? "둥둥 떠요" : "꼬르륵 가라앉아요"}.`) },
    { k: "sound", icon: "🥁", name: "소리는 떨림이에요", lines: ["북을 치면 북이 부르르 떨려요.", "그 떨림이 귀까지 오면 소리가 들려요."], ask: "북을 쳐서 콩을 튀겨 봐요!", fig: (s) => A.drumPic(s.t >= 0 ? s.t : s.on > 0 ? 1 : 0) + picks("t", ["살살", "보통", "세게!"], s.t, "q3"), taps: [{ t: "살살 치면 작은 소리! 콩이 가만히 있어요.", s: "hits:0.4:kung" }, { t: "톡톡 치면 콩이 조금 튀어요.", s: "hits:0.35:kung,kung" }, { t: "세게 치면 큰 소리! 콩이 높이 튀어요!", s: "hits:0.25:kung,kung,kung,kung" }] },
    drill("fl", "🧺", "뜰까? 가라앉을까?", practice("s", 2, "n2ffloat")),
    drill("sh", "🔗", "그림자 짝 찾기", practice("s", 2, "n2fmatch"))
  ]
};

const GR = ["씨앗이 흙 속에서 콜콜 자요.", "물을 마시고 새싹이 쏙 나와요.", "잎과 줄기가 쑥쑥 자라요.", "예쁜 꽃이 활짝 피어요.", "꽃이 진 자리에 열매가 열려요. 열매 속에는 다시 씨앗이!"];
const MV: [string, string, string][] = [["🐟", "물고기", "물고기는 지느러미로 헤엄쳐요."], ["🐦", "새", "새는 날개로 날아요."], ["🐍", "뱀", "뱀은 배로 스르르 기어가요."], ["🦘", "캥거루", "캥거루는 튼튼한 뒷다리로 깡충깡충 뛰어요."]];
const s3: Lesson = {
  hello: "왜 그럴까? 궁금한 게 많은 친구, 어서 와요!", done: "왜 그런지 이제 알겠지요? 퀴즈에서 설명해 봐요!",
  pages: [
    { k: "grow", icon: "🌱", name: "씨앗의 꿈", lines: GR, ask: "하나씩 눌러 씨앗을 키워 봐요!", fig: (s) => { const k = s.t >= 0 ? s.t : Math.min(4, s.on); return `<div class="lzbig svg">${A.plantPic(k)}</div>` + picks("t", ["씨앗", "새싹", "잎", "꽃", "열매"], s.t >= 0 ? s.t : k, "q5"); }, taps: GR },
    { k: "need", icon: "💧", name: "식물의 밥", lines: [{ t: "식물도 밥이 필요해요. 바로 햇빛과 물이에요!", set: { a: 1, b: 1 } }, { t: "하나라도 없으면 시들시들해요.", set: { a: 0, b: 0 } }], ask: "화분에 햇빛과 물을 줘 봐요!", fig: (s) => `<div class="lzbig svg">${A.potGrow({ sun: !!s.a, water: !!s.b })}</div>` + `<div class="lzr"><button data-g="sun:0" class="${s.a ? "on" : ""}">☀️ 햇빛</button><button data-g="wat:0" class="${s.b ? "on" : ""}">💧 물</button></div>`, tap: (s, k) => { if (k === "sun") s.a = s.a ? 0 : 1; else s.b = s.b ? 0 : 1; return s.a && s.b ? "햇빛도 물도 듬뿍! 쑥쑥 튼튼하게 자라요." : s.a ? "햇빛은 있는데 물이 없어요. 목이 말라요!" : s.b ? "물은 있는데 햇빛이 없어요. 어두워서 힘이 없어요!" : "햇빛도 물도 없어요. 시들시들, 도와주세요!"; } },
    { k: "move", icon: "🏃", name: "움직이는 방법", lines: ["동물은 저마다 다르게 움직여요.", "몸의 생김새를 보면 까닭을 알 수 있어요."], ask: "동물을 누르고 몸으로 따라 해 봐요!", fig: (s) => (s.t >= 0 ? pic(MV[s.t][0], "l mv" + s.t) : "") + cards(MV.map((x) => [x[0], x[1]] as const), s, { n: 4 }), taps: MV.map((x) => x[2]) },
    { k: "wind", icon: "🌬️", name: "보이지 않는 바람", lines: ["바람은 공기가 움직이는 거예요.", "눈에는 안 보여도, 깃발을 보면 알 수 있어요."], ask: "바람 세기를 바꿔 봐요!", fig: (s) => `<div class="lzbig svg">${A.windPic("깃발", "R", s.t >= 0 ? s.t : 1)}</div>` + picks("t", ["바람 없음", "산들바람", "센바람"], s.t, "q3"), taps: ["바람이 없으면 깃발이 축 늘어져요.", "산들바람이 불면 깃발이 살랑살랑해요.", "센바람이 불면 깃발이 펄럭펄럭 힘차게 날려요!"] },
    { k: "rain", icon: "🌈", name: "무지개 일곱 색", lines: ["비가 그치고 해가 나면 무지개가 떠요.", "물방울이 햇빛을 일곱 색으로 나누어 주는 거예요!"], ask: "색을 차례대로 불러 봐요!", fig: (s) => A.rainbowPic(A.RAIN.map((c, i) => (s.t < 0 || i <= s.t ? c[0] : null))) + `<div class="lzr dots">${A.RAIN.map((c, i) => `<button data-g="t:${i}" aria-label="${c[0]}" style="background:${c[1]}"></button>`).join("")}</div>`, taps: A.RAIN.map((c) => `${c[0]}!`) },
    { k: "push", icon: "🛷", name: "밀고 당기는 힘", lines: ["물건은 힘을 줘야 움직여요.", "길이 가파를수록 공은 더 빨리 굴러가요!"], ask: "비탈길을 바꿔 봐요!", fig: (s) => `<div class="lzbig svg">${A.rampPic([18, 38, 62][s.t >= 0 ? s.t : 1])}</div>` + picks("t", ["완만한 길", "보통 길", "가파른 길"], s.t, "q3"), taps: ["완만한 길에서는 공이 느릿느릿 굴러가요.", "보통 길에서는 공이 데굴데굴 굴러가요.", "가파른 길에서는 공이 쌩! 하고 굴러가요."] },
    drill("gr", "🎞️", "식물이 자라는 차례", practice("s", 3, "n3agrow")),
    drill("mv", "🔗", "움직임 짝 찾기", practice("s", 3, "n3amove"))
  ]
};

const VO = VOL.map((x) => x + (x.endsWith("요") ? "!" : ""));
const s4: Lesson = {
  hello: "실험복을 입고, 안경을 쓰고! 실험을 시작해 볼까요?", done: "실험 대성공! 퀴즈에서 실력을 보여 줘요!",
  pages: [
    { k: "rule", icon: "🥽", name: "실험실 약속", lines: ["실험하기 전에 약속을 해요!", "이 약속을 지키면 안전하고 재미있어요."], ask: "약속을 하나씩 눌러 봐요!", fig: (s) => cards([["🤝", "어른과 함께"], ["art/quest/lab/frog-oops.webp", "먹지 않기"], ["🧼", "손 씻기"]], s), taps: ["실험은 꼭 어른과 함께해요.", "실험 재료는 절대 먹지 않아요.", "실험이 끝나면 손을 깨끗이 씻어요."] },
    { k: "mix", icon: "🎨", name: "색깔 섞기 실험", lines: ["두 색을 섞으면 새로운 색이 태어나요!", "먼저 무슨 색이 될지 상상해 봐요."], ask: "물감 두 가지를 섞어 봐요!", fig: (s) => { const m = MIXC[now(s, [0, 0])]; return `<div class="lzmix"><i style="background:${HEX[m[0]]}"></i><em>+</em><i style="background:${HEX[m[1]]}"></i><em>=</em><i class="${s.t >= 0 ? "pop" : ""}" style="background:${s.t >= 0 ? HEX[m[2]] : "#fff"}">${s.t >= 0 ? "" : "?"}</i></div>` + cards(MIXC.map((x) => ["", `${x[0]} + ${x[1]}`] as const), s, { n: 2, cls: "sm" }); }, taps: MIXC.map((x) => `${josa(x[0], "과/와")} ${josa(x[1], "을/를")} 섞으면, ${x[2]}!`) },
    { k: "melt", icon: "🥄", name: "녹는 것과 안 녹는 것", lines: ["물에 넣고 휘휘 저어 볼까요?", "녹으면 안 보이게 되지만, 물속에 숨어 있어요."], ask: "컵에 넣고 저어 봐요!", fig: (s) => { const L: [string, string, number][] = [["🧂", "소금", 1], ["🍬", "사탕", 1], ["🔑", "열쇠", 0], ["🐚", "조개", 0]]; return `<div class="lzcup">${A.cupIn(s.t < 0 ? "" : ["salt", "🍬", "🔑", "art/quest/sea/shell.webp"][s.t], s.t < 2)}</div>` + cards(L.map((x) => [x[0], x[1]] as const), s, { n: 4 }); }, taps: ["소금은 스르르 녹아요. 이제 눈에 안 보여요!", "사탕은 조금씩 작아지다가 녹아요.", "열쇠는 녹지 않아요. 그대로 있어요.", "조개껍데기도 녹지 않아요. 그대로 있어요."] },
    { k: "light", icon: "🔦", name: "커지는 그림자", lines: ["손전등과 인형만 있으면 그림자극장이 열려요!", "인형을 손전등 가까이 대면 그림자가 커져요."], ask: "인형을 옮겨 봐요!", fig: (s) => A.flashPic(s.t >= 0 ? s.t : s.on > 0 ? 0 : 1) + picks("t", ["가까이", "가운데", "멀리"], s.t, "q3"), taps: ["손전등 가까이! 그림자가 아주 커졌어요.", "가운데에 두면 그림자도 중간 크기예요.", "손전등에서 멀리! 그림자가 작아졌어요."] },
    { k: "vol", icon: "🌋", name: "보글보글 화산", lines: VOL.map((x) => x + "."), ask: "차례대로 눌러 화산을 터뜨려요!", fig: (s) => { const k = s.t >= 0 ? s.t : Math.min(3, s.on); return `<div class="lzbig svg">${A.volcanoPic(k)}</div>` + picks("t", ["① 화산", "② 가루", "③ 식초", "④ 거품"], k, "q4"); }, taps: VO },
    drill("me", "🧺", "녹을까? 안 녹을까?", practice("s", 4, "n4fmelt")),
    drill("vo", "🎞️", "화산 실험 차례", practice("s", 4, "n4fvol"))
  ]
};

const PN: [A.Planet, string][] = [["수성", "수성은 해와 가장 가까운 행성이에요."], ["지구", "지구는 우리가 사는 파란 행성이에요."], ["화성", "화성은 붉은 흙으로 덮인 빨간 행성이에요."], ["목성", "목성은 가장 커다란 행성이에요."], ["토성", "토성은 크고 멋진 고리를 두르고 있어요."], ["해왕성", "해왕성은 해에서 가장 먼 행성이에요. 아주 추워요!"]];
const OG: [A.Organ, string][] = [["뇌", "뇌는 생각하고 기억해요."], ["심장", "심장은 두근두근 피를 온몸으로 보내요."], ["폐", "폐는 숨을 쉴 때 부풀어요."], ["위", "위는 먹은 음식을 잘게 부숴요."]];
const DN: [string, string, string][] = [["trex", "티라노사우루스", "티라노사우루스는 이빨이 크고 앞발이 짧아요."], ["brach", "브라키오사우루스", "브라키오사우루스는 목이 길어서 높은 나뭇잎을 먹어요."], ["tri", "트리케라톱스", "트리케라톱스는 뿔이 세 개예요."], ["steg", "스테고사우루스", "스테고사우루스는 등에 넓적한 판이 있어요."]];
const s5: Lesson = {
  hello: "우주선 준비 완료! 우주와 몸속과 옛날로 떠나요. 셋, 둘, 하나!", done: "대단한 과학자예요! 마지막 퀴즈에 도전해 봐요!",
  pages: [
    { k: "plan", icon: "🪐", name: "행성 여행", lines: ["해 둘레에는 여덟 개의 행성이 돌고 있어요.", "우리가 사는 지구도 그 가운데 하나예요!"], ask: "행성에 내려 봐요!", fig: (s) => A.solarPic(-1, s.t >= 0 ? A.PLAN.indexOf(PN[s.t][0]) : s.on > 0 ? 2 : -1) + cards(PN.map((p) => [A.planetPic(p[0]), p[0]] as const), s), taps: PN.map((x) => x[1]) },
    { k: "moon", icon: "🌙", name: "모양이 바뀌는 달", lines: ["달은 스스로 빛나지 않아요. 햇빛을 받아 빛나요.", "햇빛을 받는 쪽만 보여서, 날마다 모양이 달라 보여요."], ask: "날짜를 바꿔 달을 키워 봐요!", fig: (s) => `<div class="lzbig svg">${A.moonPic(now(s, [0, 2]))}</div>` + picks("t", ["초승달", "반달", "보름달"], s.t, "q3"), taps: ["가느다란 눈썹 같은 초승달이에요.", "반쪽만 밝은 반달이에요.", "둥글고 환한 보름달! 소원을 빌어 볼까요?"] },
    { k: "body", icon: "🫀", name: "몸속 탐험", lines: ["우리 몸속에는 쉬지 않고 일하는 친구들이 있어요.", "가슴에 손을 대 봐요. 두근두근, 느껴지나요?"], ask: "몸속 친구를 불러 봐요!", fig: (s) => A.bodyPic(s.t >= 0 ? OG[s.t][0] : s.on > 0 ? "심장" : null) + picks("t", OG.map((x) => x[0]), s.t, "q4"), taps: OG.map((x) => x[1]) },
    { k: "dino", icon: "🦖", name: "공룡과 화석", lines: ["아주 먼 옛날, 지구에는 공룡이 살았어요.", "땅속에서 찾은 뼈 화석을 보고 알 수 있지요."], ask: "공룡을 만나 봐요!", fig: (s) => cards(DN.map((x) => [`art/dinos/${x[0]}.webp`, x[1]] as const), s, { n: 2, cls: "sm" }), taps: DN.map((x) => x[2]) },
    { k: "elec", icon: "💡", name: "전기가 다니는 길", lines: ["전기는 끊어지지 않은 동그란 길로만 다녀요.", "전선이 이어지면, 반짝! 불이 켜져요."], ask: "길을 잇고 끊어 봐요!", fig: (s) => { const k = ([["ok", 1], ["cut", 0], ["nobat", 0]] as [A.Circ, number][])[now(s, [1, 0])]; return `<div class="lzbig svg">${A.circuitPic(k[0], !!k[1])}</div>` + picks("t", ["모두 이어요", "전선 끊기", "건전지 빼기"], s.t, "q3"); }, taps: ["길이 이어졌어요. 불이 반짝 켜졌어요!", "전선이 끊어졌어요. 전기가 못 지나가요.", "건전지가 없어요. 전기를 보내 줄 힘이 없어요."] },
    { k: "eco", icon: "♻️", name: "지구 지킴이", lines: ["지구가 아프지 않게 우리가 도와줘요!", "나누어 버리고, 아껴 쓰면 돼요."], ask: "지킴이가 하는 일을 눌러 봐요!", fig: (s) => cards([["art/quest/eco/bin-paper.webp", "종이"], ["art/quest/eco/bin-can.webp", "캔"], [`art/quest/eco/lamp-${s.t === 2 ? "off" : "on"}.webp`, "전등 끄기"], [`art/quest/eco/tap-${s.t === 3 ? "off" : "on"}.webp`, "물 잠그기"]], s, { n: 4 }), taps: ["종이는 종이끼리 모아서 버려요.", "캔은 캔끼리 모아서 버려요.", "딸깍! 방에서 나갈 때는 전등을 꺼요.", "이를 닦는 동안에는 물을 잠가요."] },
    drill("mo", "🎞️", "달이 커지는 차례", practice("s", 5, "n5wmoon")),
    drill("bo", "🔗", "몸속 친구가 하는 일", practice("s", 5, "n5bjob"))
  ]
};
export const S = { s1, s2, s3, s4, s5 };
