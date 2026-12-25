/**
 * 🧭 84단계: 나침반 섬 여섯 곳 이야기(마음 정원 · 시계탑 마을 · 우리 동네 · 숲속 탐험 · 꼬마 박물관 · 나침반 성)
 * 큰 나침반이 고장 났어요 → 다섯 마을에서 보석을 하나씩 받아요 → 성에서 나침반을 고치고 두 번째 별 조각을 찾아요
 * 새싹 섬보다 한 걸음 어려워요: 시계 보기 · 열까지 셈 · 길 찾기 · 짝 기억하기
 */
import { R, sh } from "../core/util";
import { mix, nums, rep, listen, GAE, SET, type Actor, type Card, type Part, type Quest, type Step } from "./questKit";
import type { Subj } from "../quiz/types";

type P = Extract<Step, { k: "pick" }>;
const ask = (part: Part, bg: string, s: Subj, t: string, say: string, ans: Card, no: Card[], hint: string, more: Partial<P> = {}): Step => ({ k: "pick", part, bg, s, t: "q:" + t, say, ...mix<Card>(ans, sh(no).slice(0, 2)), hint, ...more });
const num = (part: Part, bg: string, t: string, say: string, n: number, hint: string, show?: Card[]): Step => ({ k: "pick", part, bg, s: "m", t: "q:" + t, say, ...nums(n), hint, show });
const eng = (bg: string, en: string, pic: string, no: string[], hint: string): Step => ask(3, bg, "e", "en", "영어로 불러요. 잘 듣고 골라요.", { pic }, no.map((x) => ({ pic: x })), hint, { en });
const tell = (bg: string, say: string, cast: Actor[], more: object = {}): Step => ({ k: "tell", part: 0, bg, say, cast, ...more });
const end = (bg: string, say: string, cast: Actor[], more: object = {}): Step => ({ k: "tell", part: 4, bg, end: true, say, cast, ...more });
const word = (part: Part, bg: string, w: string, say: string, hint: string): Step => ({ k: "order", part, bg, s: "h", t: "q:word", say, opts: sh([...w].map((txt, i) => ({ txt, n: i + 1 }))), seq: [...w].map((_, i) => i + 1), hint });
const line = (part: Part, bg: string, s: Subj, t: string, say: string, l: Card[], hint: string): Step => ({ k: "order", part, bg, s, t: "q:" + t, say, opts: sh(l.map((c, i) => ({ ...c, n: i + 1 }))), seq: l.map((_, i) => i + 1), hint });
const T = (txt: string): Card => ({ txt }), I = (pic: string, txt?: string): Card => (txt ? { pic, txt } : { pic });
/** 시계 그림: 시 · 분 */
const K = (h: number, m = 0): Card => ({ clk: [h, m] });
export const HOUR = ["", "한 시", "두 시", "세 시", "네 시", "다섯 시", "여섯 시", "일곱 시", "여덟 시", "아홉 시", "열 시", "열한 시", "열두 시"];
/** 여덟보다 큰 수도 우리말로 */
const SETN = ["", "한", "두", "세", "네", "다섯", "여섯", "일곱", "여덟", "아홉", "열"];
const other = (h: number, k: number) => ((h - 1 + k) % 12) + 1;

// ───────── 💗 마음 정원 ─────────
const HEART: Quest = {
  intro: "단짝 친구가 다투자 마음 꽃이 모두 시들었어요",
  ep: [
    { icon: "🥀", name: "시든 마음 꽃", gift: "웃는 마음 꽃이 피었어요", make: () => {
      const n = R(6, 8), k = R(2, 3);
      return [
        tell("ht-wilt", "마음 정원의 꽃이 모두 고개를 숙였어요.", [["rabbit-sad", 34, 5, 44, "sad"], ["nuri-look", 80, 4, 32]]),
        tell("ht-wilt", "“고슴도치랑 다퉜어요. 마음이 아파요.”", [["rabbit-sad", 32, 4, 46, "sad"], ["flower-sad", 80, 4, 28]]),
        ask(1, "ht-wilt", "s", "feel", "친구가 내 그림을 찢었어요. 내 마음은 어떨까요?", I("flower-angry"), [I("flower-joy"), I("flower-scared")], "얼굴이 화끈화끈, 주먹이 꼭 쥐어져요."),
        ask(1, "ht-wilt", "h", "read", "이름표를 읽고 알맞은 꽃을 골라요.", I("flower-scared"), [I("flower-joy"), I("flower-angry"), I("flower-sad")], "깜깜한 밤에 큰 소리가 나면 드는 마음이에요.", { show: [T("무서워요")] }),
        ask(1, "ht-wilt", "h", "cause", "토끼는 왜 슬플까요?", T("친구와 다퉈서"), [T("선물을 받아서"), T("잠이 와서")], "토끼가 한 말을 떠올려 봐요."),
        { k: "pairs", part: 2, bg: "ht-wilt", bg2: ["ht-bloom", .4], say: "꽃 카드를 뒤집어서 똑같은 마음끼리 짝지어요.", pics: ["flower-joy", "flower-sad", "flower-angry", "flower-scared"], hint: "어디에 있었는지 잘 기억해 봐요.", done: "마음의 짝을 모두 찾았어요!" },
        num(3, "ht-wilt", "sub", `꽃 ${GAE[n]} 송이 가운데 ${GAE[k]} 송이가 시들었어요. 싱싱한 꽃은 몇 송이일까요?`, n - k, "흐린 꽃을 빼고 남은 꽃을 세어 봐요.", Array.from({ length: n }, (_, i) => ({ pic: "flower-joy", off: i >= n - k }))),
        ask(3, "ht-wilt", "h", "heart", "슬퍼하는 토끼에게 어떻게 해 주면 좋을까요?", T("옆에서 이야기를 들어 줘요"), [T("울지 말라고 화내요"), T("못 본 척해요")], "내가 슬플 때 친구가 어떻게 해 주면 좋을까요?"),
        eng("ht-wilt", "flower", "flower-joy", ["tree", "ball"], "향기가 나고 나비가 찾아와요. 다시 들어 봐요."),
        end("ht-wilt", "“내 마음을 알아줘서 고마워요.” 꽃 하나가 활짝!", [["rabbit-shy", 36, 5, 50, "joy"], ["flower-joy", 78, 5, 32, "hop"]], { bg2: ["ht-bloom", .35] })
      ];
    } },
    { icon: "💧", name: "고운 말 물뿌리개", gift: "고운 말에 꽃이 쑥쑥 자랐어요", make: () => {
      const a = R(4, 5), b = R(3, 4);
      return [
        tell("ht-wilt", "마음 꽃은 물 대신 고운 말을 먹고 자란대요.", [["nuri", 34, 5, 46, "hop"], ["flower-sad", 78, 5, 30, "sad"]], { bg2: ["ht-bloom", .35] }),
        ask(1, "ht-wilt", "h", "thanks", "친구가 색연필을 빌려주었어요. 뭐라고 말할까요?", T("고마워"), [T("미안해"), T("잘 자")], "도움을 받았을 때 하는 말이에요."),
        ask(1, "ht-wilt", "h", "sorry", "모르고 친구의 발을 밟았어요. 뭐라고 말할까요?", T("미안해"), [T("축하해"), T("잘 먹겠습니다")], "잘못했을 때 하는 말이에요."),
        ask(1, "ht-wilt", "h", "name", "‘사랑해’라고 쓴 카드를 찾아요.", T("사랑해"), [T("사람해"), T("자랑해"), T("사랑채")], "첫 글자부터 끝 글자까지 천천히 읽어 봐요."),
        { k: "sort", part: 2, bg: "ht-wilt", bg2: ["ht-bloom", .5], say: "고운 말은 꽃밭에, 미운 말은 휴지통에 넣어요.", items: sh([{ txt: "고마워", b: 0 }, { txt: "저리 가", b: 1 }, { txt: "같이 놀자", b: 0 }, { txt: "너 미워", b: 1 }, { txt: "괜찮아?", b: 0 }, { txt: "흥, 싫어", b: 1 }]), bins: [{ txt: "꽃밭", pic: "flower-joy", col: "#ffd6e6" }, { txt: "휴지통", pic: "crate", col: "#d9dce6" }], hint: "들으면 내 기분이 어떨지 생각해 봐요.", done: "고운 말만 남았어요! 꽃이 활짝 웃어요." },
        num(3, "ht-bloom", "add", `보라 꽃 ${GAE[a]} 송이, 노란 꽃 ${GAE[b]} 송이. 모두 몇 송이일까요?`, a + b, `${SET[a]} 다음부터 이어서 세어 봐요.`, [...rep("flower-scared", a), T("+"), ...rep("flower-joy", b)]),
        word(3, "ht-bloom", "고마워", "글자를 차례로 눌러 ‘고마워’를 만들어요.", "천천히 말해 봐요. 고, 마, 워."),
        ask(3, "ht-bloom", "h", "polite", "할머니께 선물을 받았어요. 바른 인사는 무엇일까요?", T("고맙습니다"), [T("고마워"), T("안녕")], "어른께는 ‘-습니다’로 말해요."),
        end("ht-bloom", "고운 말을 듣고 꽃들이 쑥쑥 자랐어요!", [["flower-joy", 20, 4, 30, "hop"], ["rabbit", 52, 5, 48, "joy"], ["nuri", 84, 4, 30, "hop2"]])
      ];
    } },
    { icon: "🦔", name: "토라진 두 친구", gift: "두 친구가 화해했어요", make: () => {
      const n = R(3, 4);
      return [
        tell("ht-tree", "“흥!” 고슴도치도 등을 돌리고 앉았어요.", [["hedge-angry", 28, 6, 40], ["rabbit-angry", 74, 6, 42]]),
        tell("ht-tree", "“토끼가 내 도토리를 가져간 줄 알았어요.”", [["hedge-sad", 34, 5, 48, "sad"], ["nuri-look", 80, 4, 32]]),
        ask(1, "ht-tree", "h", "think", "도토리는 나무 구멍에 있었어요. 어떻게 된 일일까요?", T("고슴도치가 넣고 잊었어요"), [T("토끼가 먹었어요"), T("도토리가 걸어갔어요")], "토끼가 가져간 것이 아니었어요."),
        ask(1, "ht-tree", "m", "same", "두 친구가 도토리를 똑같이 나눠요. 바르게 나눈 것은?", T("셋과 셋"), [T("하나와 다섯"), T("둘과 넷")], "두 쪽의 수가 같아야 해요.", { show: rep("acorn", 6) }),
        ask(1, "ht-tree", "h", "first", "‘토끼’와 같은 소리로 시작하는 것은 무엇일까요?", I("tomato", "토마토"), [I("carrot", "당근"), I("acorn", "도토리"), I("banana", "바나나")], "입으로 말해 봐요. 토끼, 토—"),
        { k: "maze", part: 2, bg: "ht-tree", say: "토끼를 고슴도치에게 데려다줘요. 화살표를 눌러요.", who: "rabbit-shy", goal: "hedge-sad", w: 4, h: 4, get: "", done: "두 친구가 드디어 만났어요!" },
        line(3, "ht-tree", "h", "makeup", "화해하는 차례대로 눌러요.", [T("친구에게 다가가요"), T("“미안해.” 하고 말해요"), T("손을 꼭 잡아요")], "먼저 친구 곁으로 가야 해요."),
        { k: "give", part: 3, s: "m", t: "q:give", bg: "ht-tree", say: `도토리를 ${GAE[2 * n]} 개 담아 친구에게 선물해요.`, food: "acorn", n: 2 * n, pool: 10, show: [I("hedge-wow")], hint: "하나씩 옮기며 소리 내어 세어 봐요." },
        eng("ht-tree", "rabbit", "rabbit", ["hedge", "cat"], "귀가 길고 깡충깡충 뛰는 친구예요. 다시 들어 봐요."),
        end("ht-tree", "“미안해.” “나도 미안해.” 두 친구가 꼭 안았어요.", [["rabbit", 36, 6, 46, "joy"], ["hedge", 68, 6, 42, "hop"]])
      ];
    } },
    { icon: "🌸", name: "마음 꽃 잔치", gift: "빨간 보석을 받았어요", make: () => {
      const p = sh(["flower-joy", "flower-sad", "flower-scared"]);
      return [
        tell("ht-bloom", "정원에 꽃이 가득! 두 친구가 잔치를 열어요.", [["rabbit", 28, 5, 42, "joy"], ["hedge", 66, 5, 40, "hop"], ["nuri", 90, 28, 24, "hop2"]]),
        ask(1, "ht-bloom", "s", "feel", "잔치에 초대받았어요. 어떤 마음일까요?", I("flower-joy"), [I("flower-sad"), I("flower-angry"), I("flower-scared")], "생일 선물을 받을 때와 같은 마음이에요."),
        ask(1, "ht-bloom", "m", "pattern", "꽃을 차례대로 심어요. 빈자리에 올 꽃은 무엇일까요?", I(p[2]), [I(p[0]), I(p[1])], "처음 세 송이를 소리 내어 말해 봐요.", { show: [I(p[0]), I(p[1]), I(p[2]), I(p[0]), I(p[1]), T("?")] }),
        ask(1, "ht-bloom", "h", "wait", "친구가 먼저 그네를 타고 있어요. 어떻게 할까요?", T("차례를 기다려요"), [T("친구를 밀어요"), T("줄을 흔들어요")], "모두 즐거워지는 방법을 골라요."),
        { k: "find", part: 2, bg: "ht-bloom", say: "웃고 있는 기쁨 꽃만 모두 찾아 눌러요.", yes: ["flower-joy", "flower-joy", "flower-joy", "flower-joy"], no: ["flower-sad", "flower-angry", "flower-scared", "flower-sad"], hint: "입꼬리가 올라간 꽃을 찾아봐요.", done: "기쁨 꽃으로 꽃다발을 만들었어요!" },
        num(3, "ht-bloom", "three", "꽃 두 송이, 세 송이, 한 송이를 모았어요. 모두 몇 송이일까요?", 6, "둘 다음부터 이어서 세어 봐요.", [...rep("flower-joy", 2), T("+"), ...rep("flower-sad", 3), T("+"), I("flower-scared")]),
        word(3, "ht-bloom", "친구", "글자를 차례로 눌러 ‘친구’를 만들어요.", "함께 노는 사람이에요. 친, 구."),
        ask(3, "ht-bloom", "h", "opposite", "‘기쁘다’와 반대인 말은 무엇일까요?", T("슬프다"), [T("예쁘다"), T("즐겁다")], "눈물이 날 때의 마음이에요."),
        end("ht-bloom", "“나침반 보석이에요. 이 마음을 잊지 말아요!”", [["rabbit-shy", 28, 5, 42, "joy"], ["gem-red", 52, 26, 22, "hop"], ["hedge", 76, 5, 38, "hop2"]])
      ];
    } }
  ]
};

// ───────── ⏰ 시계탑 마을 ─────────
const CLOCK: Quest = {
  intro: "마을의 큰 시계가 멈춰서 아무도 시간을 몰라요",
  ep: [
    { icon: "🕰️", name: "멈춘 시계탑", gift: "큰 시계가 다시 똑딱거려요", make: () => {
      const h = R(2, 5), n = R(7, 9);
      return [
        tell("ck-day", "똑딱똑딱 소리가 뚝! 시계탑이 멈췄어요.", [["owl-worry", 34, 5, 46, "sad"], ["nuri-look", 80, 4, 32]]),
        tell("ck-room", "“톱니바퀴가 빠졌구나. 나를 도와주겠니?”", [["owl-worry", 36, 6, 50], ["gear", 78, 6, 28]]),
        ask(1, "ck-room", "m", "clock", `${HOUR[h]}를 가리키는 시계는 어느 것일까요?`, K(h), [K(other(h, 3)), K(other(h, 6))], `짧은바늘이 ${h}에 있는 시계를 찾아요.`),
        ask(1, "ck-room", "s", "part", "시계를 돌리는 동그랗고 이가 난 부품은 무엇일까요?", I("gear", "톱니바퀴"), [I("bell", "종"), I("spring-coil", "용수철"), I("pendulum", "시계추")], "가장자리가 이처럼 뾰족뾰족해요."),
        num(1, "ck-room", "missing", "시계에서 숫자 하나가 떨어졌어요. 빈 곳의 숫자는 무엇일까요?", n, "하나씩 커지는 수예요. 앞의 수부터 세어 봐요.", [{ n: n - 2 }, { n: n - 1 }, T("?"), { n: n + 1 }]),
        { k: "find", part: 2, bg: "ck-room", say: "흩어진 톱니바퀴를 모두 찾아 눌러요.", yes: ["gear", "gear", "gear", "gear"], no: ["bell", "spring-coil", "pendulum", "bell"], hint: "동그랗고 이가 난 것을 찾아봐요.", done: "톱니바퀴를 모두 모았어요!" },
        ask(3, "ck-room", "m", "after", `지금은 ${HOUR[h]}예요. 한 시간 뒤는 몇 시일까요?`, K(h + 1), [K(h), K(h + 2)], "짧은바늘이 다음 숫자로 한 칸 가요.", { show: [K(h)] }),
        ask(3, "ck-room", "h", "sound", "시계가 가는 소리를 흉내 낸 말은 무엇일까요?", T("똑딱똑딱"), [T("멍멍"), T("보글보글"), T("쿨쿨")], "시곗바늘이 움직이는 소리를 떠올려요."),
        eng("ck-day", "clock", "ck-clock", ["bell", "ball"], "시간을 알려 주는 물건이에요. 다시 들어 봐요."),
        end("ck-day", "똑딱똑딱! 큰 시계가 다시 움직여요.", [["owl-gear", 38, 5, 50, "joy"], ["nuri", 82, 4, 32, "hop2"]])
      ];
    } },
    { icon: "🌅", name: "하루를 차례대로", gift: "마을 친구들이 하루를 되찾았어요", make: () => [
      tell("ck-day", "모두 뒤죽박죽! 아침에 자고 밤에 일어나요.", [["owl-sleepy", 32, 5, 44], ["bear-sad", 76, 5, 38, "sad"]]),
      ask(1, "ck-day", "s", "sky", "해가 막 떠오르는 때는 언제일까요?", I("sky-morning"), [I("sky-noon"), I("sky-night")], "“잘 잤니?” 하고 인사하는 때예요."),
      ask(1, "ck-day", "h", "greet", "잠자기 전에 부모님께 하는 인사는 무엇일까요?", T("안녕히 주무세요"), [T("잘 먹겠습니다"), T("다녀왔습니다")], "밤에 하는 인사예요."),
      ask(1, "ck-day", "s", "day", "깜깜한 밤에 볼 수 있는 것은 무엇일까요?", T("달과 별"), [T("무지개"), T("뜨는 해")], "하늘에서 반짝반짝 빛나요.", { show: [I("sky-night")] }),
      { k: "clock", part: 2, bg: "ck-day", say: "숫자를 눌러 짧은바늘을 옮겨요. 하루를 맞춰 줘요!", todo: [{ h: 8, say: "일어나는 시간은 여덟 시예요.", pic: "sky-morning" }, { h: 12, say: "점심 먹는 시간은 열두 시예요.", pic: "sky-noon" }, { h: 6, say: "저녁 먹는 시간은 여섯 시예요.", pic: "sky-evening" }, { h: 9, say: "잠자는 시간은 아홉 시예요.", pic: "sky-night" }], hint: "말한 시간과 같은 숫자를 눌러요.", done: "하루가 제자리로 돌아왔어요!" },
      line(3, "ck-day", "s", "day", "하늘의 모습을 아침부터 차례대로 눌러요.", [I("sky-morning"), I("sky-noon"), I("sky-evening"), I("sky-night")], "해가 뜨고, 높이 오르고, 져요."),
      ask(3, "ck-day", "m", "clock", "유치원에 가는 시간은 아홉 시예요. 어느 시계일까요?", K(9), [K(3), K(12), K(6)], "짧은바늘이 9에 있는 시계를 찾아요."),
      eng("ck-day", "sun", "sky-noon", ["sky-night", "ball"], "낮에 하늘에서 빛나요. 다시 들어 봐요."),
      end("ck-day", "“이제 제시간에 놀고 제시간에 자요!”", [["bear", 30, 5, 42, "joy"], ["owl", 72, 5, 44, "hop"]])
    ] },
    { icon: "🚂", name: "요일 기차", gift: "일주일 기차가 출발했어요", make: () => {
      const D = ["월", "화", "수", "목", "금", "토", "일"], i = R(0, 4);
      return [
        tell("ck-day", "칙칙폭폭! 요일 기차의 칸이 뒤섞였어요.", [["owl-worry", 34, 5, 46], ["nuri-look", 80, 4, 32]]),
        ask(1, "ck-day", "m", "week", `${D[i]}요일 다음 날은 무슨 요일일까요?`, T(D[i + 1] + "요일"), [T(D[(i + 3) % 7] + "요일"), T(D[(i + 5) % 7] + "요일")], "월, 화, 수, 목, 금, 토, 일! 노래하듯 말해 봐요."),
        num(1, "ck-day", "week", "일주일은 모두 며칠일까요?", 7, "월요일부터 일요일까지 손가락으로 세어 봐요.", D.map(T)),
        ask(1, "ck-day", "h", "week", "‘토요일’이라고 쓴 이름표를 찾아요.", T("토요일"), [T("일요일"), T("목요일"), T("도요일")], "첫 글자가 ‘토’예요."),
        { k: "trail", part: 2, bg: "ck-day", say: "월요일부터 차례대로 눌러 기차를 이어요!", who: "owl", marks: D, n: 7, done: "칙칙폭폭! 일주일 기차가 이어졌어요." },
        ask(3, "ck-day", "m", "when", "오늘은 수요일이에요. 어제는 무슨 요일이었을까요?", T("화요일"), [T("목요일"), T("금요일"), T("일요일")], "어제는 오늘의 바로 앞날이에요."),
        ask(3, "ck-day", "h", "when", "‘내일’은 어떤 날일까요?", T("오늘의 다음 날"), [T("오늘의 앞날"), T("바로 오늘")], "하룻밤 자고 나면 오는 날이에요."),
        eng("ck-day", "bus", "bus", ["car", "bike"], "여러 사람이 함께 타는 커다란 차예요. 다시 들어 봐요."),
        end("ck-day", "“월, 화, 수, 목, 금, 토, 일! 출발!”", [["owl", 36, 5, 48, "joy"], ["chick", 66, 3, 17, "hop"], ["nuri", 84, 4, 30, "hop2"]])
      ];
    } },
    { icon: "🔔", name: "댕댕댕 종소리", gift: "노란 보석을 받았어요", make: () => {
      const h = R(3, 6);
      return [
        tell("ck-night", "밤이 되었어요. 종이 울려야 모두 잠들 수 있어요.", [["owl-sleepy", 34, 5, 46], ["bell", 74, 10, 26, "sad"]]),
        num(1, "ck-night", "bell", `종이 ${GAE[h]} 번 울렸어요. 몇 시일까요?`, h, "종이 울린 수와 시간이 같아요.", rep("bell", h)),
        ask(1, "ck-night", "m", "half", "긴바늘이 6을 가리켜요. 두 시 반은 어느 시계일까요?", K(2, 30), [K(2), K(6)], "반은 긴바늘이 맨 아래로 내려온 때예요."),
        ask(1, "ck-night", "h", "first", "‘종’과 같은 소리로 시작하는 말은 무엇일까요?", T("종이"), [T("공책"), T("콩"), T("동전")], "입으로 말해 봐요. 종, 종—"),
        { k: "clock", part: 2, bg: "ck-night", say: "숫자를 눌러 시계를 맞춰요. 종을 울려 줘요!", todo: sh([3, 5, 7, 10, 11]).slice(0, 4).map((h) => ({ h, say: `시계를 ${HOUR[h]}에 맞춰요.` })), hint: "말한 시간과 같은 숫자를 눌러요.", done: "댕, 댕, 댕! 종소리가 온 마을에 퍼져요." },
        ask(3, "ck-night", "m", "before", `지금은 ${HOUR[h]}예요. 한 시간 전은 몇 시였을까요?`, K(h - 1), [K(h), K(h + 1)], "짧은바늘이 앞 숫자로 한 칸 돌아가요.", { show: [K(h)] }),
        line(3, "ck-night", "s", "sleep", "잠잘 준비를 차례대로 눌러요.", [T("이를 닦아요"), T("잠옷을 입어요"), T("이불 속에 누워요")], "이불에 눕는 것이 맨 마지막이에요."),
        eng("ck-night", "bell", "bell", ["gear", "ball"], "흔들면 땡땡 소리가 나요. 다시 들어 봐요."),
        end("ck-night", "“고맙구나! 노란 나침반 보석을 주마.”", [["owl", 34, 5, 48, "joy"], ["gem-yellow", 62, 26, 22, "hop"], ["nuri", 84, 4, 30, "hop2"]])
      ];
    } }
  ]
};

// ───────── 🏥 우리 동네 ─────────
const TOWN: Quest = {
  intro: "바람에 편지가 흩어져 모두 주인을 잃었어요",
  ep: [
    { icon: "✉️", name: "주인 잃은 편지", gift: "편지가 주인을 찾아갔어요", make: () => {
      const a = R(4, 6), b = R(3, 4);
      return [
        tell("tw-street", "휘이잉! 바람에 편지가 모두 날아갔어요.", [["mail-worry", 36, 5, 48, "sad"], ["nuri-look", 82, 4, 32]]),
        ask(1, "tw-street", "a", "place", "편지와 소포를 보내는 곳은 어디일까요?", I("pl-post"), [I("pl-hosp"), I("pl-fire"), I("pl-bread")], "커다란 편지 봉투가 그려진 곳이에요."),
        ask(1, "tw-street", "h", "read", "편지에 ‘병원’이라고 쓰여 있어요. 어디로 갈까요?", I("pl-hosp"), [I("pl-post"), I("pl-bread"), I("pl-lib")], "아플 때 가는 곳이에요.", { show: [T("병원")] }),
        num(1, "tw-street", "sub", `편지 ${GAE[a]} 통 가운데 두 통을 전했어요. 몇 통 남았을까요?`, a - 2, "흐린 편지는 이미 전한 편지예요.", Array.from({ length: a }, (_, i) => ({ pic: "letter", off: i >= a - 2 }))),
        { k: "maze", part: 2, bg: "tw-street", say: "편지를 모두 주워서 우체국으로 가요. 화살표를 눌러요.", who: "mail-run", goal: "pl-post", w: 4, h: 4, get: "letter", done: "편지를 모두 모아 우체국에 왔어요!" },
        ask(3, "tw-street", "h", "polite", "편지를 전하며 할아버지께 뭐라고 말할까요?", T("편지 왔습니다!"), [T("편지 받아!"), T("잘 가!")], "어른께는 높임말로 말해요."),
        num(3, "tw-street", "add", `어제는 편지 ${GAE[a]} 통, 오늘은 ${GAE[b]} 통. 모두 몇 통일까요?`, a + b, `${SET[a]} 다음부터 이어서 세어 봐요.`, [...rep("letter", a), T("+"), ...rep("letter", b)]),
        eng("tw-street", "house", "house", ["bus", "tree"], "지붕과 문이 있는 곳이에요. 다시 들어 봐요."),
        end("tw-street", "“편지가 모두 주인을 찾았어요. 고마워요!”", [["mail", 38, 5, 50, "joy"], ["letter", 72, 28, 18, "hop"], ["nuri", 84, 4, 30, "hop2"]])
      ];
    } },
    { icon: "🩺", name: "아픈 친구 돕기", gift: "아기 곰이 다시 튼튼해졌어요", make: () => [
        tell("tw-clinic", "아기 곰이 배가 아파요. 어떻게 도와줄까요?", [["bear-sad", 36, 6, 48, "sad"], ["mail-worry", 82, 5, 32]]),
        ask(1, "tw-clinic", "a", "job", "아픈 친구를 진찰하고 치료하는 사람은 누구일까요?", I("job-doc"), [I("job-fire"), I("job-baker"), I("job-police")], "하얀 옷을 입고 청진기를 걸었어요."),
        ask(1, "tw-clinic", "s", "body", "청진기로 무엇을 들을까요?", T("쿵쿵 심장 소리"), [T("삐뽀삐뽀 소리"), T("노랫소리")], "가슴에 가만히 대고 들어요.", { show: [I("job-doc")] }),
        ask(1, "tw-clinic", "h", "name", "‘의사’라고 쓴 이름표를 찾아요.", T("의사"), [T("의자"), T("이사"), T("가수")], "끝 글자가 ‘사’예요. 첫 글자도 잘 봐요."),
        { k: "match", part: 2, bg: "tw-street", say: "일하는 친구를 알맞은 일터와 이어 줘요.", top: sh([I("job-doc"), I("job-fire"), I("job-baker"), I("job-police")]), bot: sh([I("pl-hosp"), I("pl-fire"), I("pl-bread"), I("pl-police")]), hint: "입은 옷과 든 물건을 잘 살펴봐요.", done: "모두 일터를 찾았어요!" },
        ask(3, "tw-clinic", "s", "health", "배가 아플 때 먹으면 좋은 것은 무엇일까요?", T("따뜻한 죽"), [T("차가운 얼음과자"), T("매운 떡볶이")], "부드럽고 따뜻한 음식이 좋아요."),
        num(3, "tw-clinic", "double", "약은 하루에 세 번 먹어요. 이틀이면 모두 몇 번 먹을까요?", 6, "셋 다음부터 이어서 세어 봐요."),
        eng("tw-clinic", "doctor", "job-doc", ["job-fire", "job-police"], "아플 때 도와주는 사람이에요. 다시 들어 봐요."),
        end("tw-clinic", "“이제 하나도 안 아파요!” 아기 곰이 웃어요.", [["bear", 34, 6, 46, "joy"], ["job-doc", 74, 6, 44, "hop"]])
      ] },
    { icon: "🥐", name: "빵집 심부름", gift: "따끈한 빵이 도착했어요", make: () => {
      const n = R(6, 9), p = R(3, 5);
      return [
        tell("tw-bakery", "고소한 냄새! 빵집 돼지 아저씨가 바빠요.", [["job-baker", 36, 6, 50, "joy"], ["nuri", 82, 5, 32]]),
        ask(1, "tw-bakery", "s", "make", "빵은 무엇으로 만들까요?", T("밀가루"), [T("모래"), T("종이")], "하얗고 고운 가루예요."),
        ask(1, "tw-bakery", "s", "nose", "빵 냄새를 맡는 곳은 우리 몸 어디일까요?", T("코"), [T("귀"), T("손"), T("발")], "얼굴 한가운데에 있어요."),
        ask(1, "tw-bakery", "h", "count-word", "빵을 셀 때 알맞은 말은 무엇일까요?", T("빵 한 개"), [T("빵 한 마리"), T("빵 한 송이")], "마리는 동물, 송이는 꽃을 셀 때 써요."),
        { k: "give", part: 2, s: "m", t: "q:give", bg: "tw-bakery", say: `손님이 빵 ${GAE[n] || SETN[n]} 개를 주문했어요. 접시에 담아요.`, food: "bread", n, pool: 12, hint: "하나씩 담으며 소리 내어 세어 봐요." },
        num(3, "tw-bakery", "plates", `쿠키를 한 접시에 ${GAE[p]} 개씩 담았어요. 두 접시면 모두 몇 개일까요?`, p * 2, `${SET[p]} 다음부터 이어서 세어 봐요.`, [...rep("cookie", p), T("+"), ...rep("cookie", p)]),
        ask(3, "tw-bakery", "h", "polite", "가게에 들어갈 때 하는 인사는 무엇일까요?", T("안녕하세요"), [T("안녕히 주무세요"), T("잘 먹었습니다")], "사람을 만나면 하는 인사예요."),
        eng("tw-bakery", "bread", "bread", ["apple", "milk"], "밀가루로 만든 폭신한 음식이에요. 다시 들어 봐요."),
        end("tw-bakery", "“심부름 고마워요! 빵도 하나 받아요.”", [["job-baker", 36, 6, 48, "joy"], ["bread", 66, 20, 20, "hop"], ["mail", 84, 4, 32, "hop2"]])
      ];
    } },
    { icon: "🗺️", name: "우리 동네 지도", gift: "파란 보석을 받았어요", make: () => [
      tell("tw-street", "“우리 동네 지도를 함께 만들어 볼까요?”", [["mail-look", 36, 5, 48, "hop"], ["nuri", 82, 4, 32]]),
      ask(1, "tw-street", "a", "place", "책을 읽고 빌리는 곳은 어디일까요?", I("pl-lib"), [I("pl-police"), I("pl-bread"), I("pl-hair")], "커다란 책이 그려진 곳이에요."),
      ask(1, "tw-street", "s", "call", "불이 났을 때 달려오는 사람은 누구일까요?", I("job-fire"), [I("job-baker"), I("job-doc")], "빨간 헬멧을 쓰고 호스를 들어요."),
      ask(1, "tw-street", "h", "sign", "길을 잃었어요. 누구에게 도와 달라고 할까요?", T("경찰관"), [T("지나가는 고양이"), T("모르는 차 아저씨")], "우리를 지켜 주는 사람이에요."),
      { k: "pairs", part: 2, bg: "tw-street", say: "카드를 뒤집어서 똑같은 곳끼리 짝지어요.", pics: ["pl-hosp", "pl-post", "pl-bread", "pl-lib"], hint: "어디에 있었는지 잘 기억해 봐요.", done: "동네 지도가 완성되었어요!" },
      { k: "sort", part: 3, bg: "tw-street", say: "누구의 물건일까요? 알맞은 친구에게 줘요.", items: sh([{ pic: "firetruck", b: 0 }, { pic: "exting", b: 0 }, { pic: "letter", b: 1 }, { pic: "mailbox", b: 1 }]), bins: [{ txt: "소방관", pic: "job-fire", col: "#ffd3c4" }, { txt: "우체부", pic: "mail", col: "#cfe3ff" }], hint: "그 물건으로 무슨 일을 하는지 생각해 봐요.", done: "모두 제 물건을 찾았어요!" },
      line(3, "tw-street", "h", "mail", "편지가 가는 차례대로 눌러요.", [T("편지를 써요"), T("우체통에 넣어요"), T("친구가 받아요")], "먼저 편지를 써야 보낼 수 있어요."),
      word(3, "tw-street", "우체국", "글자를 차례로 눌러 ‘우체국’을 만들어요.", "천천히 말해 봐요. 우, 체, 국."),
      end("tw-street", "“파란 나침반 보석이에요. 특급 배달이요!”", [["mail", 34, 5, 48, "joy"], ["gem-blue", 62, 28, 22, "hop"], ["job-doc", 84, 4, 32, "hop2"]])
    ] }
  ]
};

// ───────── 🌳 숲속 탐험 ─────────
const FOREST: Quest = {
  intro: "숲의 봄 · 여름 · 가을 · 겨울이 뒤죽박죽 섞였어요",
  ep: [
    { icon: "🍂", name: "뒤죽박죽 계절", gift: "사계절이 제자리로 돌아왔어요", make: () => [
      tell("fr-summer", "어라? 한여름 숲에 갑자기 눈이 내려요!", [["deer-sad", 36, 6, 48, "sad"], ["snowflake", 74, 52, 18, "hop"], ["nuri-look", 82, 4, 30]]),
      ask(1, "fr-spring", "s", "season", "분홍 꽃이 피고 새싹이 돋아요. 어느 계절일까요?", T("봄"), [T("여름"), T("가을"), T("겨울")], "겨울이 지나고 따뜻해지는 때예요."),
      ask(1, "fr-winter", "s", "season", "추운 겨울에 손을 따뜻하게 해 주는 것은 무엇일까요?", I("gloves", "장갑"), [I("icecream", "아이스크림"), I("watermelon", "수박")], "두 손에 쏙 끼워요."),
      ask(1, "fr-autumn", "h", "season", "‘가을’이라고 쓴 이름표를 찾아요.", T("가을"), [T("겨울"), T("거울"), T("마을")], "첫 글자가 ‘가’예요."),
      { k: "sort", part: 2, bg: "fr-spring", say: "여름과 겨울에 어울리는 것을 나누어 담아요.", items: sh([{ pic: "watermelon", b: 0 }, { pic: "snowman", b: 1 }, { txt: "물놀이", b: 0 }, { pic: "gloves", b: 1 }, { pic: "icecream", b: 0 }, { txt: "눈싸움", b: 1 }]), bins: [{ txt: "여름", pic: "sun", col: "#ffe9a8" }, { txt: "겨울", pic: "snowflake", col: "#d6ecff" }], hint: "더울 때일까요, 추울 때일까요?", done: "여름과 겨울이 제자리를 찾았어요!" },
      line(3, "fr-spring", "s", "season", "계절이 바뀌는 차례대로 눌러요.", [T("봄"), T("여름"), T("가을"), T("겨울")], "꽃이 피는 봄이 맨 먼저예요."),
      num(3, "fr-autumn", "add", "한 계절은 석 달이에요. 두 계절은 모두 몇 달일까요?", 6, "세 달에 세 달을 더해요.", [...rep("ginkgo", 3), T("+"), ...rep("ginkgo", 3)]),
      eng("fr-spring", "tree", "tree", ["house", "sun"], "초록 잎이 달린 키 큰 식물이에요. 다시 들어 봐요."),
      end("fr-spring", "“숲이 다시 예뻐졌어요!” 아기 사슴이 폴짝 뛰어요.", [["deer", 38, 6, 52, "joy"], ["butterfly", 74, 44, 22, "hop"]])
    ] },
    { icon: "🍁", name: "나뭇잎 길잡이", gift: "아기 사슴이 길을 찾았어요", make: () => {
      const c = sh(["maple", "ginkgo"]), n = R(3, 5);
      return [
        tell("fr-autumn", "“집에 가는 길을 잃었어요.” 사슴이 울먹여요.", [["deer-sad", 36, 6, 50, "sad"], ["nuri-look", 82, 4, 32]]),
        ask(1, "fr-autumn", "s", "leaf", "부채처럼 생긴 노란 잎은 어느 것일까요?", I("ginkgo"), [I("maple"), I("acorn"), I("pinecone")], "가을에 노랗게 물드는 은행잎이에요."),
        ask(1, "fr-autumn", "s", "tree", "도토리는 어디에서 열릴까요?", T("참나무"), [T("땅속"), T("바닷속")], "다람쥐가 나무 밑에서 주워요.", { show: [I("acorn")] }),
        ask(1, "fr-autumn", "m", "pattern", "나뭇잎이 길을 알려 줘요. 다음에 올 것은 무엇일까요?", I(c[1]), [I(c[0]), I("acorn")], "처음부터 이름을 소리 내어 말해 봐요.", { show: [I(c[0]), I(c[0]), I(c[1]), I(c[0]), I(c[0]), T("?")] }),
        { k: "maze", part: 2, bg: "fr-autumn", say: "도토리를 주우며 엄마에게 가요. 화살표를 눌러요.", who: "deer-walk", goal: "house", w: 5, h: 4, get: "acorn", done: "도토리도 모으고 집도 찾았어요!" },
        num(3, "fr-autumn", "count", "단풍잎만 세어 봐요. 모두 몇 장일까요?", n, "빨간 단풍잎만 하나씩 짚어 봐요.", sh([...rep("maple", n), ...rep("ginkgo", 7 - n)])),
        ask(3, "fr-autumn", "h", "mimic", "낙엽을 밟을 때 나는 소리는 무엇일까요?", T("바스락바스락"), [T("첨벙첨벙"), T("깡충깡충"), T("꿀꺽꿀꺽")], "마른 잎이 부서지는 소리예요."),
        eng("fr-autumn", "leaf", "maple", ["acorn", "sun"], "나무에 달린 납작한 것이에요. 다시 들어 봐요."),
        end("fr-autumn", "“바스락바스락! 나뭇잎이 길을 알려 줬어요.”", [["deer-walk", 38, 6, 50, "joy"], ["maple", 70, 36, 16, "hop"], ["ginkgo", 84, 26, 16, "hop2"]])
      ];
    } },
    { icon: "🦋", name: "애벌레의 꿈", gift: "애벌레가 나비가 되었어요", make: () => {
      const n = R(4, 6);
      return [
        tell("fr-summer", "“나도 하늘을 날고 싶어요.” 애벌레가 말해요.", [["larva", 36, 7, 42], ["nuri", 80, 4, 32]]),
        ask(1, "fr-summer", "s", "grow", "애벌레는 자라서 무엇이 될까요?", I("butterfly"), [I("chick"), I("fish"), I("bturtle")], "꽃밭을 팔랑팔랑 날아다녀요.", { show: [I("larva")] }),
        ask(1, "fr-summer", "s", "bug", "곤충의 다리는 모두 몇 개일까요?", T("여섯 개"), [T("두 개"), T("네 개")], "개미와 나비를 떠올려 봐요. 네 개보다 많아요."),
        ask(1, "fr-summer", "h", "mimic", "나비가 나는 모습을 흉내 낸 말은 무엇일까요?", T("팔랑팔랑"), [T("엉금엉금"), T("쿵쾅쿵쾅"), T("데굴데굴")], "가볍게 날갯짓하는 모습이에요."),
        { k: "give", part: 2, s: "m", t: "q:give", bg: "fr-summer", say: `배고픈 애벌레에게 나뭇잎 ${GAE[n + 2]} 장을 줘요.`, food: "leaf", n: n + 2, pool: 10, show: [I("larva")], hint: "하나씩 옮기며 소리 내어 세어 봐요." },
        line(3, "fr-summer", "s", "grow", "나비가 되는 차례대로 눌러요.", [I("bug-egg"), I("larva"), I("pupa"), I("butterfly")], "작고 동그란 알이 맨 먼저예요."),
        num(3, "fr-summer", "wing", "나비 한 마리의 날개는 네 장이에요. 두 마리는 모두 몇 장일까요?", 8, "넷 다음부터 이어서 세어 봐요.", [I("butterfly"), I("butterfly")]),
        eng("fr-summer", "butterfly", "butterfly", ["fish", "chick"], "예쁜 날개로 꽃을 찾아가요. 다시 들어 봐요."),
        end("fr-summer", "“팔랑팔랑! 드디어 하늘을 날아요.”", [["butterfly", 40, 34, 44, "hop"], ["deer", 28, 4, 40, "joy"], ["nuri", 80, 4, 32, "hop2"]])
      ];
    } },
    { icon: "❄️", name: "쿨쿨 겨울잠", gift: "초록 보석을 받았어요", make: () => {
      const n = R(8, 10), k = R(3, 4);
      return [
        tell("fr-winter", "하얀 눈이 펑펑! 숲속 친구들이 잠잘 준비를 해요.", [["deer", 34, 6, 46], ["bear", 78, 5, 38]]),
        listen("snore", "누군가 벌써 잠들었어요. 코 고는 소리는 어느 상자일까요?", 1, "fr-winter", ["knock", "bird"]),
        ask(1, "fr-winter", "s", "sleep", "겨울잠을 자는 동물은 누구일까요?", I("bear"), [I("dog"), I("hen"), I("deer")], "가을에 많이 먹고 굴속에서 쿨쿨 자요."),
        ask(1, "fr-winter", "s", "winter", "겨울잠을 자는 까닭은 무엇일까요?", T("춥고 먹을 것이 적어서"), [T("노는 것이 싫어서"), T("너무 더워서")], "눈 덮인 숲에 무엇이 모자랄까요?"),
        { k: "find", part: 2, bg: "fr-winter", say: "겨울 숲에 어울리지 않는 것을 모두 찾아 눌러요.", yes: ["watermelon", "butterfly", "icecream", "larva"], no: ["snowman", "snowflake", "gloves", "scarf"], hint: "따뜻할 때 볼 수 있는 것을 찾아봐요.", done: "겨울 숲이 제 모습을 찾았어요!" },
        num(3, "fr-winter", "sub", `도토리 ${SETN[n]} 개 가운데 ${GAE[k]} 개를 먹었어요. 몇 개 남았을까요?`, n - k, "흐린 도토리는 먹은 도토리예요.", Array.from({ length: n }, (_, i) => ({ pic: "acorn", off: i >= n - k }))),
        word(3, "fr-winter", "눈사람", "글자를 차례로 눌러 ‘눈사람’을 만들어요.", "천천히 말해 봐요. 눈, 사, 람."),
        eng("fr-winter", "snowman", "snowman", ["bear", "tree"], "눈을 굴려서 만든 친구예요. 다시 들어 봐요."),
        end("fr-winter", "“잘 자, 봄에 만나!” 사슴이 초록 보석을 줬어요.", [["deer", 34, 6, 46, "joy"], ["gem-green", 60, 28, 22, "hop"], ["nuri", 84, 4, 30, "hop2"]], { snd: "snore" })
      ];
    } }
  ]
};

// ───────── 🏯 꼬마 박물관 ─────────
const MUSEUM: Quest = {
  intro: "박물관의 보물들이 감쪽같이 사라졌어요",
  ep: [
    { icon: "🏺", name: "사라진 보물", gift: "보물이 제자리로 돌아왔어요", make: () => [
      tell("ms-hall", "어흥, 큰일 났어요! 보물이 모두 사라졌어요.", [["tiger-wow", 36, 5, 48, "sad"], ["nuri-look", 82, 4, 32]]),
      ask(1, "ms-hall", "a", "use", "더울 때 살랑살랑 바람을 일으키는 것은 무엇일까요?", I("ko-fan"), [I("ko-vase"), I("ko-mask"), I("janggu")], "손에 들고 흔들면 시원해요."),
      ask(1, "ms-hall", "h", "read", "이름표를 읽고 알맞은 보물을 골라요.", I("ko-mask"), [I("ko-fan"), I("ko-vase")], "얼굴에 쓰고 춤을 춰요.", { show: [T("탈")] }),
      ask(1, "ms-hall", "a", "care", "박물관에서는 어떻게 할까요?", T("눈으로만 봐요"), [T("손으로 만져요"), T("뛰어다녀요")], "보물이 깨지지 않게 지켜 줘요."),
      { k: "pairs", part: 2, bg: "ms-hall", say: "카드를 뒤집어서 똑같은 보물끼리 짝지어요.", pics: ["ko-vase", "ko-fan", "ko-mask", "janggu"], hint: "어디에 있었는지 잘 기억해 봐요.", done: "보물을 모두 되찾았어요!" },
      num(3, "ms-hall", "row", "보물을 한 줄에 네 개씩 두 줄로 놓았어요. 모두 몇 개일까요?", 8, "넷 다음부터 이어서 세어 봐요.", [...rep("ko-vase", 4), T("+"), ...rep("ko-vase", 4)]),
      ask(3, "ms-hall", "a", "hanbok", "우리나라 옷의 이름은 무엇일까요?", T("한복"), [T("한글"), T("한옥")], "꼬마 호랑이가 입은 옷이에요.", { show: [I("tiger")] }),
      eng("ms-hall", "tiger", "tiger", ["cat", "dog"], "어흥! 줄무늬가 있는 동물이에요. 다시 들어 봐요."),
      end("ms-hall", "“보물이 모두 돌아왔어요. 어흥, 최고예요!”", [["tiger", 38, 5, 50, "joy"], ["ko-vase", 74, 20, 20, "hop"], ["nuri", 86, 3, 28, "hop2"]])
    ] },
    { icon: "🌕", name: "설날과 한가위", gift: "명절 상을 멋지게 차렸어요", make: () => {
      const n = R(7, 9);
      return [
        tell("ms-yard", "“새해 복 많이 받으세요!” 호랑이가 세배해요.", [["tiger-bow", 38, 5, 54], ["nuri", 84, 4, 32]]),
        ask(1, "ms-yard", "a", "food", "설날 아침에 먹는 음식은 무엇일까요?", I("fd-tteok", "떡국"), [I("fd-song", "송편"), I("lolly", "막대 사탕")], "하얀 떡을 넣고 끓인 따뜻한 국이에요."),
        ask(1, "ms-yard", "a", "food", "한가위에 빚는 반달 모양 떡은 무엇일까요?", I("fd-song", "송편"), [I("fd-tteok", "떡국"), I("fd-yak", "약과")], "솔잎 위에 놓고 쪄요."),
        ask(1, "ms-yard", "s", "moon", "한가위 밤하늘에는 어떤 달이 뜰까요?", T("둥근 보름달"), [T("가느다란 초승달"), T("네모난 달")], "소원을 비는 커다란 달이에요."),
        { k: "give", part: 2, s: "m", t: "q:give", bg: "ms-yard", say: `송편을 ${SETN[n]} 접시 담아 이웃과 나눠요.`, food: "fd-song", n, pool: 12, hint: "하나씩 담으며 소리 내어 세어 봐요." },
        { k: "sort", part: 3, bg: "ms-yard", say: "설날과 한가위에 어울리는 것을 나누어요.", items: sh([{ pic: "fd-tteok", b: 0 }, { txt: "세배", b: 0 }, { pic: "fd-song", b: 1 }, { txt: "보름달", b: 1 }]), bins: [{ txt: "설날", col: "#ffd3c4" }, { txt: "한가위", col: "#fff0b3" }], hint: "새해 첫날일까요, 보름달이 뜨는 날일까요?", done: "두 명절을 잘 알고 있네요!" },
        num(3, "ms-yard", "age", "나는 여섯 살이에요. 설날이 지나면 몇 살이 될까요?", 7, "여섯 다음 수를 말해 봐요."),
        eng("ms-yard", "moon", "sky-night", ["sky-noon", "ball"], "밤하늘에서 환하게 빛나요. 다시 들어 봐요."),
        end("ms-yard", "“보름달님, 모두 행복하게 해 주세요!”", [["tiger", 36, 5, 48, "joy"], ["fd-song", 68, 6, 24, "hop"], ["nuri", 86, 4, 28, "hop2"]])
      ];
    } },
    { icon: "🥁", name: "덩더꿍 소리", gift: "신나는 장단을 배웠어요", make: () => [
      tell("ms-yard", "덩더꿍! 어디선가 신나는 소리가 들려요.", [["tiger-dance", 38, 5, 52, "joy"], ["janggu", 78, 6, 30, "hop"]], { inst: "hit:kung" }),
      ask(1, "ms-yard", "a", "inst", "가운데가 잘록한 우리나라 악기는 무엇일까요?", I("janggu"), [I("piano"), I("xylo"), I("triangle")], "양쪽을 두드려서 소리를 내요."),
      ask(1, "ms-yard", "h", "mimic", "장구 소리를 흉내 낸 말은 무엇일까요?", T("덩더꿍"), [T("야옹"), T("삐뽀삐뽀"), T("졸졸졸")], "어깨가 들썩들썩하는 소리예요."),
      ask(1, "ms-yard", "a", "play", "바람 부는 날 하늘에 높이 띄우는 것은 무엇일까요?", I("pl-kite", "연"), [I("pl-top", "팽이"), I("pl-yut", "윷"), I("pl-jegi", "제기")], "긴 실을 잡고 달려요."),
      { k: "band", part: 2, bg: "ms-yard", say: "장단을 잘 듣고 똑같이 눌러요.", who: ["janggu", "drum", "castanets", "triangle"], snds: ["hit:kung", "hit:ttak", "hit:jjak", "hit:ching"], names: ["쿵", "딱", "짝", "칭"], done: "덩더꿍! 멋진 장단이에요." },
      num(3, "ms-yard", "yut", "윷가락은 네 개예요. 세 개가 뒤집혔다면 안 뒤집힌 것은 몇 개일까요?", 1, "넷에서 셋을 빼 봐요.", [I("pl-yut")]),
      ask(3, "ms-yard", "m", "pattern", "장단이 되풀이돼요. 다음은 무엇일까요?", T("짝"), [T("쿵"), T("칭")], "쿵, 쿵, 짝이 되풀이돼요.", { show: [T("쿵"), T("쿵"), T("짝"), T("쿵"), T("쿵"), T("?")] }),
      eng("ms-yard", "drum", "drum", ["piano", "triangle"], "둥둥 두드리는 악기예요. 다시 들어 봐요."),
      end("ms-yard", "얼씨구, 좋다! 모두 덩실덩실 춤을 춰요.", [["tiger-dance", 38, 5, 52, "joy"], ["nuri", 80, 4, 34, "hop"], ["janggu", 60, 3, 20, "hop2"]], { inst: "hit:kung" })
    ] },
    { icon: "🎎", name: "박물관 잔치", gift: "보라 보석을 받았어요", make: () => {
      const a = R(5, 6), b = R(3, 4);
      return [
        tell("ms-hall", "“보물도 찾았으니 잔치를 열어요!”", [["tiger", 36, 5, 48, "joy"], ["fd-yak", 72, 6, 24, "hop"], ["nuri", 88, 24, 24]]),
        ask(1, "ms-hall", "a", "drink", "밥알이 동동 뜬 달콤한 마실 것은 무엇일까요?", I("fd-sik", "식혜"), [I("milk", "우유"), I("soup", "국")], "하얀 밥알이 동동 떠 있어요."),
        num(1, "ms-hall", "add", `약과 ${GAE[a]} 개에 ${GAE[b]} 개를 더 놓았어요. 모두 몇 개일까요?`, a + b, `${SET[a]} 다음부터 이어서 세어 봐요.`, [...rep("fd-yak", a), T("+"), ...rep("fd-yak", b)]),
        ask(1, "ms-hall", "h", "name", "‘한글’이라고 쓴 카드를 찾아요.", T("한글"), [T("한복"), T("하늘"), T("한강")], "끝 글자가 ‘글’이에요."),
        { k: "match", part: 2, bg: "ms-hall", say: "그림을 알맞은 이름과 이어 줘요.", top: sh([I("pl-yut"), I("pl-kite"), I("pl-top"), I("pl-jegi")]), bot: sh([T("윷"), T("연"), T("팽이"), T("제기")]), hint: "이름을 소리 내어 읽어 봐요.", done: "놀이 이름을 모두 맞혔어요!" },
        ask(3, "ms-hall", "a", "house", "기와지붕이 있는 우리나라 집은 무엇일까요?", T("한옥"), [T("이글루"), T("천막")], "나무와 흙으로 지은 옛집이에요."),
        ask(3, "ms-hall", "h", "king", "한글을 만든 임금님은 누구일까요?", T("세종대왕"), [T("이순신 장군"), T("잠꾸러기 새싹 왕")], "만 원짜리 돈에도 그려져 있어요."),
        word(3, "ms-hall", "우리나라", "글자를 차례로 눌러 ‘우리나라’를 만들어요.", "천천히 말해 봐요. 우, 리, 나, 라."),
        end("ms-hall", "“어흥! 보라 나침반 보석을 선물할게요.”", [["tiger", 34, 5, 48, "joy"], ["gem-purple", 62, 28, 22, "hop"], ["nuri", 86, 4, 30, "hop2"]])
      ];
    } }
  ]
};

// ───────── 🏰 나침반 성 ─────────
const CASTLE: Quest = {
  intro: "큰 나침반이 빙글빙글 돌기만 해서 모두 길을 잃었어요",
  ep: [
    { icon: "🧭", name: "빙글빙글 나침반", gift: "성문이 활짝 열렸어요", make: () => {
      const h = R(7, 11);
      return [
        tell("cp-gate", "“어질어질! 나침반이 고장 나서 길을 잃었어요.”", [["fox-dizzy", 36, 5, 48, "sad"], ["nuri-look", 82, 4, 32]]),
        ask(1, "cp-gate", "s", "tool", "길을 찾을 때 방향을 알려 주는 물건은 무엇일까요?", I("comp-off", "나침반"), [I("bell", "종"), I("gear", "톱니바퀴")], "동그란 판 위에서 바늘이 움직여요."),
        ask(1, "cp-gate", "m", "clock", `성문은 ${HOUR[h]}에 열려요. 어느 시계일까요?`, K(h), [K(other(h, 4)), K(other(h, 8))], `짧은바늘이 ${h}에 있는 시계를 찾아요.`),
        ask(1, "cp-gate", "h", "opposite", "‘오른쪽’과 반대인 말은 무엇일까요?", T("왼쪽"), [T("위쪽"), T("바깥쪽")], "두 손을 들어 양쪽을 말해 봐요."),
        { k: "match", part: 2, bg: "cp-gate", say: "보석을 준 친구를 찾아 이어 줘요.", top: sh([I("gem-red"), I("gem-yellow"), I("gem-blue"), I("gem-purple")]), bot: sh([I("rabbit"), I("owl"), I("mail"), I("tiger")]), hint: "토끼는 빨강, 부엉이는 노랑! 이야기를 떠올려 봐요.", done: "딸깍! 보석이 모두 빛나요." },
        num(3, "cp-gate", "left5", "보석이 다섯 개 필요해요. 네 개를 끼웠다면 몇 개 더 필요할까요?", 1, "다섯이 되려면 얼마나 더 필요할까요?", [I("gem-red"), I("gem-yellow"), I("gem-blue"), I("gem-purple"), T("?")]),
        ask(3, "cp-gate", "h", "left", "토끼의 바로 오른쪽에 있는 친구는 누구일까요?", I("owl"), [I("tiger"), I("mail")], "오른손이 있는 쪽으로 한 칸 가요.", { show: [I("mail"), I("rabbit"), I("owl"), I("tiger")] }),
        eng("cp-gate", "fox", "fox", ["tiger", "rabbit"], "꼬리가 풍성한 주황색 동물이에요. 다시 들어 봐요."),
        end("cp-gate", "끼이익! 성문이 활짝 열렸어요.", [["fox", 38, 5, 50, "joy"], ["nuri", 82, 4, 32, "hop2"]])
      ];
    } },
    { icon: "🌿", name: "덤불 미로", gift: "미로를 빠져나왔어요", make: () => {
      const n = R(4, 6);
      return [
        tell("cp-maze", "성 안에는 커다란 덤불 미로가 있어요.", [["fox-map", 34, 5, 46], ["nuri", 80, 4, 32]]),
        ask(1, "cp-maze", "m", "path", "화살표를 읽어요. 오른쪽으로 가라는 표시는?", T("➡️"), [T("⬅️"), T("⬆️"), T("⬇️")], "오른손이 있는 쪽을 가리켜요."),
        num(1, "cp-maze", "step", `앞으로 ${GAE[n]} 걸음, 또 세 걸음 갔어요. 모두 몇 걸음일까요?`, n + 3, `${SET[n]} 다음부터 세 번 더 세어 봐요.`),
        ask(1, "cp-maze", "h", "help", "길을 잃었을 때 가장 먼저 할 일은 무엇일까요?", T("그 자리에 멈춰 서요"), [T("아무 데나 뛰어가요"), T("모르는 사람을 따라가요")], "움직이지 않아야 가족이 찾기 쉬워요."),
        { k: "maze", part: 2, bg: "cp-maze", say: "나침반 보석을 모으며 여왕에게 가요. 화살표를 눌러요.", who: "nuri", goal: "fox", w: 5, h: 5, get: "gem-green", done: "미로를 멋지게 빠져나왔어요!" },
        line(3, "cp-maze", "m", "big", "작은 수부터 차례대로 눌러 길을 이어요.", (() => { const a = R(6, 9); return [T(String(a)), T(String(a + 4)), T(String(a + 9))]; })(), "가장 작은 수를 먼저 찾아요."),
        ask(3, "cp-maze", "h", "position", "‘안’과 반대인 말은 무엇일까요?", T("밖"), [T("앞"), T("옆")], "집 안에서 나가면 어디일까요?"),
        eng("cp-maze", "star", "bigstar", ["sky-night", "ball"], "밤하늘에서 반짝여요. 다시 들어 봐요."),
        end("cp-maze", "“길 찾기 대장이네요!” 여왕이 손뼉을 쳐요.", [["fox", 36, 5, 48, "joy"], ["nuri", 80, 4, 34, "hop"]])
      ];
    } },
    { icon: "📜", name: "찢어진 지도", gift: "보물 지도가 완성되었어요", make: () => {
      const a = R(6, 7), b = R(3, 4), k = R(12, 16);
      return [
        tell("cp-hall", "별 조각이 있는 곳을 그린 지도가 찢어졌어요!", [["fox-map", 34, 6, 46], ["map-torn", 76, 10, 34, "hop2"]]),
        ask(1, "cp-hall", "a", "town", "지도에 책 그림이 있어요. 어디일까요?", I("pl-lib"), [I("pl-hosp"), I("pl-bread"), I("pl-fire")], "책을 읽고 빌리는 곳이에요."),
        ask(1, "cp-hall", "s", "season", "지도에 단풍잎이 있어요. 어느 계절일까요?", T("가을"), [T("봄"), T("여름"), T("겨울")], "나뭇잎이 빨갛게 물드는 때예요.", { show: [I("maple")] }),
        num(1, "cp-hall", "seq", "지도의 숫자를 이어요. 빈 곳은 무엇일까요?", k + 2, "하나씩 커지는 수예요.", [{ n: k }, { n: k + 1 }, T("?"), { n: k + 3 }]),
        { k: "pairs", part: 2, bg: "cp-hall", say: "카드를 뒤집어 지도 조각의 짝을 모두 찾아요.", pics: ["rabbit", "owl", "mail", "deer", "tiger", "fox"], hint: "어디에 있었는지 잘 기억해 봐요.", done: "지도 조각을 모두 맞췄어요!" },
        num(3, "cp-hall", "steps", `성까지 ${GAE[a]} 걸음, 탑까지 ${GAE[b]} 걸음. 모두 몇 걸음일까요?`, a + b, `${SET[a]} 다음부터 이어서 세어 봐요.`),
        word(3, "cp-hall", "나침반", "글자를 차례로 눌러 ‘나침반’을 만들어요.", "천천히 말해 봐요. 나, 침, 반."),
        ask(3, "cp-hall", "h", "read", "지도에 쓴 글을 읽고 알맞은 곳을 골라요.", I("sky-night"), [I("sky-noon"), I("sky-morning")], "달과 별이 있는 그림을 찾아요.", { show: [T("밤에만 보여요")] }),
        end("cp-hall", "“이제 보여요! 별 조각은 바로 이 방에 있어요.”", [["fox-point", 34, 6, 46, "joy"], ["map-full", 74, 14, 36, "hop"]])
      ];
    } },
    { icon: "🌟", name: "두 번째 별 조각", gift: "두 번째 별 조각을 찾았어요", make: () => [
      tell("cp-hall", "드디어 큰 나침반 앞이에요. 다섯 보석을 끼워요!", [["fox", 26, 6, 42], ["comp-off", 66, 22, 40, "hop"]]),
      ask(1, "cp-hall", "s", "feel", "처음 보는 문 앞이라 두근두근해요. 어떤 마음일까요?", I("flower-scared"), [I("flower-angry"), I("flower-sad")], "몸이 떨리고 뒤로 숨고 싶어요."),
      ask(1, "cp-hall", "m", "half", "보물 방은 세 시 반에 열려요. 어느 시계일까요?", K(3, 30), [K(3), K(6)], "반은 긴바늘이 맨 아래로 내려온 때예요."),
      line(1, "cp-hall", "s", "season", "계절이 바뀌는 차례대로 눌러요.", [T("봄"), T("여름"), T("가을"), T("겨울")], "꽃이 피는 봄이 맨 먼저예요."),
      { k: "rub", part: 2, bg: "cp-hall", say: "나침반을 손가락으로 문질러 반짝반짝 빛내요.", items: ["comp-off"], to: "comp", hits: 18, done: "번쩍! 나침반이 별 조각을 가리켜요." },
      num(3, "cp-hall", "shard", "별 조각은 모두 여섯 개예요. 두 개를 찾았다면 몇 개 남았을까요?", 4, "여섯에서 둘을 빼 봐요.", Array.from({ length: 6 }, (_, i) => ({ pic: i < 2 ? "shard" : "shard-off" }))),
      ask(3, "cp-hall", "h", "thanks", "도와준 친구들에게 뭐라고 말할까요?", T("도와줘서 고마워"), [T("나 혼자 했어"), T("이제 저리 가")], "듣는 친구가 기뻐할 말을 골라요."),
      eng("cp-hall", "star", "bigstar", ["sky-noon", "ball"], "밤하늘에서 반짝여요. 다시 들어 봐요."),
      end("cp-hall", "“고마워요, 탐험대!” 다음은 수정 섬이에요.", [["fox", 78, 6, 38, "joy"], ["shard", 50, 40, 26, "joy"], ["nuri", 48, 2, 34, "joy"], ["rabbit", 14, 4, 26, "hop"], ["owl", 24, 26, 24, "hop2"]])
    ] }
  ]
};
/** 그림이 모두 있는 곳만 이야기로 열려요(없는 곳은 지금처럼 10문제 퀴즈) */
export const COMPASS_DIR: Record<number, string> = { 6: "heart", 7: "clock", 8: "town", 9: "season", 10: "museum", 11: "compass" };
export const COMPASS: Record<number, Quest> = { 6: HEART, 7: CLOCK, 8: TOWN, 9: FOREST, 10: MUSEUM, 11: CASTLE };
