import { R, rp, sh } from "../core/util";
import { bank, nums, o4, type BankRow } from "./common";
import { countRows, swatch } from "../art/quizArt";
import type { Gen, QOut } from "./types";
import { jo } from "../core/hangul";
import { TALK, talkTypes } from "./talk";

/** 영어는 기초 회화(상황별 묻고 답하기)가 먼저예요: 10문제 중 약 7문제 */
export const TALK_RATE = 0.7;

/** [그림, 영어, 뜻, 분류] */
export const EW: [string, string, string, string][] = [
  ["🍎", "apple", "사과", "f"], ["🍌", "banana", "바나나", "f"], ["🍇", "grapes", "포도", "f"], ["🍓", "strawberry", "딸기", "f"], ["🍊", "orange", "오렌지", "f"],
  ["🍉", "watermelon", "수박", "f"], ["🍑", "peach", "복숭아", "f"], ["🍋", "lemon", "레몬", "f"], ["🍒", "cherry", "체리", "f"], ["🍍", "pineapple", "파인애플", "f"],
  ["🥕", "carrot", "당근", "v"], ["🌽", "corn", "옥수수", "v"], ["🥔", "potato", "감자", "v"], ["🍅", "tomato", "토마토", "v"], ["🥒", "cucumber", "오이", "v"],
  ["🥛", "milk", "우유", "d"], ["🍞", "bread", "빵", "d"], ["🥚", "egg", "달걀", "d"], ["🎂", "cake", "케이크", "d"], ["🍕", "pizza", "피자", "d"],
  ["🍦", "ice cream", "아이스크림", "d"], ["🍪", "cookie", "쿠키", "d"], ["🧀", "cheese", "치즈", "d"], ["🍚", "rice", "밥", "d"], ["🍩", "donut", "도넛", "d"],
  ["🐱", "cat", "고양이", "a"], ["🐶", "dog", "강아지", "a"], ["🐟", "fish", "물고기", "a"], ["🐦", "bird", "새", "a"], ["🐰", "rabbit", "토끼", "a"],
  ["🐘", "elephant", "코끼리", "a"], ["🦁", "lion", "사자", "a"], ["🐵", "monkey", "원숭이", "a"], ["🐻", "bear", "곰", "a"], ["🐷", "pig", "돼지", "a"],
  ["🐮", "cow", "소", "a"], ["🐴", "horse", "말", "a"], ["🦆", "duck", "오리", "a"], ["🐢", "turtle", "거북이", "a"], ["🐧", "penguin", "펭귄", "a"],
  ["🦋", "butterfly", "나비", "a"], ["🐝", "bee", "벌", "a"], ["🐸", "frog", "개구리", "a"], ["🐯", "tiger", "호랑이", "a"], ["🦒", "giraffe", "기린", "a"],
  ["🦓", "zebra", "얼룩말", "a"], ["🐔", "chicken", "닭", "a"], ["🐑", "sheep", "양", "a"], ["🐭", "mouse", "쥐", "a"], ["🦊", "fox", "여우", "a"],
  ["🐼", "panda", "판다", "a"], ["🐳", "whale", "고래", "a"], ["🐙", "octopus", "문어", "a"], ["🦀", "crab", "게", "a"], ["🐌", "snail", "달팽이", "a"],
  ["🚗", "car", "자동차", "t"], ["🚌", "bus", "버스", "t"], ["✈️", "airplane", "비행기", "t"], ["🚲", "bicycle", "자전거", "t"], ["🚂", "train", "기차", "t"],
  ["🚀", "rocket", "로켓", "t"], ["🚢", "ship", "배", "t"], ["🚁", "helicopter", "헬리콥터", "t"], ["🚕", "taxi", "택시", "t"], ["🚚", "truck", "트럭", "t"],
  ["☀️", "sun", "해", "n"], ["🌙", "moon", "달", "n"], ["⭐", "star", "별", "n"], ["🌈", "rainbow", "무지개", "n"], ["🌳", "tree", "나무", "n"],
  ["🌸", "flower", "꽃", "n"], ["☁️", "cloud", "구름", "n"], ["🌧️", "rain", "비", "n"], ["❄️", "snow", "눈", "n"], ["🌊", "sea", "바다", "n"],
  ["🏠", "house", "집", "o"], ["📖", "book", "책", "o"], ["⚽", "ball", "공", "o"], ["⏰", "clock", "시계", "o"], ["☂️", "umbrella", "우산", "o"],
  ["🎁", "gift", "선물", "o"], ["🎈", "balloon", "풍선", "o"], ["👑", "crown", "왕관", "o"], ["🎹", "piano", "피아노", "o"], ["✏️", "pencil", "연필", "o"],
  ["🔑", "key", "열쇠", "o"], ["🛏️", "bed", "침대", "o"], ["🥁", "drum", "북", "o"], ["⛄", "snowman", "눈사람", "o"], ["🧸", "teddy bear", "곰 인형", "o"],
  ["👕", "shirt", "셔츠", "c"], ["👟", "shoes", "신발", "c"], ["🎒", "bag", "가방", "o"], ["🧦", "socks", "양말", "c"], ["🧤", "gloves", "장갑", "c"],
  ["🧢", "cap", "모자", "c"], ["👗", "dress", "원피스", "c"], ["👖", "pants", "바지", "c"], ["🧣", "scarf", "목도리", "c"], ["👓", "glasses", "안경", "o"],
  ["👀", "eyes", "두 눈", "b"], ["👂", "ear", "귀", "b"], ["👃", "nose", "코", "b"], ["👄", "mouth", "입", "b"], ["✋", "hand", "손", "b"],
  ["🦶", "foot", "발", "b"], ["🦷", "tooth", "이빨", "b"]
];
const GROUP: Record<string, string> = { f: "과일(fruit)", a: "동물(animal)", t: "탈것(vehicle)", c: "옷(clothes)", v: "채소(vegetable)" };
/** 과일·채소는 아이들이 헷갈리기 쉬워서(토마토 등) 서로의 오답으로 쓰지 않아요 */
const NEAR: Record<string, string[]> = { f: ["v"], v: ["f"] };
/** 보기끼리 한쪽이 다른 쪽을 품으면(bear/teddy bear, 눈/눈사람, 말/얼룩말) 헷갈려요 */
const apart = (a: string, pool: string[]) => pool.filter((x) => x === a || (!x.includes(a) && !a.includes(x)));
const EN = EW.map((x) => x[1]), KO = EW.map((x) => x[2]);
export const ECOL: [string, string, string][] = [["red", "빨강", "#e63946"], ["blue", "파랑", "#3a86ff"], ["yellow", "노랑", "#ffd23f"], ["green", "초록", "#52b788"], ["pink", "분홍", "#ff8fb8"], ["orange", "주황", "#ff9f1c"], ["purple", "보라", "#9b6bff"], ["black", "검정", "#2b2d42"], ["white", "하양", "#ffffff"], ["brown", "갈색", "#8d5a2b"], ["gray", "회색", "#9aa0ab"]];
const ENUM = ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const LET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const EM = ["🍎", "⭐", "🐥", "🍪", "🎈", "🐟", "🚗", "🌸"];
const EG: BankRow[] = [
  ["‘Hello’는 어떤 인사일까요?", "안녕하세요", "잘 자요", "고마워요", "🙋"], ["‘Thank you’는 무슨 뜻일까요?", "고마워요", "미안해요", "안녕", "🙏"],
  ["‘Good night’은 언제 하는 인사일까요?", "자기 전에", "아침에", "점심에", "🌙"], ["‘Good morning’은 언제 하는 인사일까요?", "아침에", "자기 전에", "밥 먹기 전에", "🌅"],
  ["‘Sorry’는 무슨 뜻일까요?", "미안해요", "고마워요", "안녕히 가세요", "🙇"], ["‘Goodbye’는 무슨 뜻일까요?", "잘 가요", "안녕하세요", "맛있어요", "👋"],
  ["‘Yes’는 무슨 뜻일까요?", "네", "아니요", "몰라요", "👍"], ["‘No’는 무슨 뜻일까요?", "아니요", "네", "좋아요", "🙅"],
  ["‘Please’는 언제 쓰는 말일까요?", "부탁할 때", "헤어질 때", "잘 때", "🤲"], ["‘I love you’는 무슨 뜻일까요?", "사랑해요", "배고파요", "졸려요", "💖"],
  ["‘Happy birthday’는 언제 하는 말일까요?", "생일에", "아플 때", "잘 때", "🎂"], ["‘How are you?’에 알맞은 대답은?", "I'm fine.", "Goodbye!", "Sorry.", "😊"],
  ["‘See you’는 무슨 뜻일까요?", "또 만나", "미안해", "배불러", "🤗"], ["‘Wow!’는 언제 하는 말일까요?", "깜짝 놀랐을 때", "잘 때", "밥 먹을 때", "😮"],
  ["‘I'm hungry’는 무슨 뜻일까요?", "배고파요", "졸려요", "추워요", "🍽️"], ["‘I'm sleepy’는 무슨 뜻일까요?", "졸려요", "배고파요", "신나요", "😴"],
  ["‘Stand up’은 무슨 뜻일까요?", "일어나요", "앉아요", "뛰어요", "🧍"], ["‘Sit down’은 무슨 뜻일까요?", "앉아요", "일어나요", "노래해요", "🪑"],
  ["‘Good job!’은 무슨 뜻일까요?", "잘했어요", "미안해요", "배고파요", "👍"], ["‘Let's go!’는 무슨 뜻일까요?", "가자!", "자자!", "먹자!", "🏃"],
  ["‘Excuse me’는 언제 쓰는 말일까요?", "지나가도 되는지 물을 때", "생일 축하할 때", "잘 때", "🚶"], ["‘Help!’는 무슨 뜻일까요?", "도와주세요", "고마워요", "배불러요", "😥"],
  ["‘Open the door’는 무슨 뜻일까요?", "문을 열어요", "문을 닫아요", "창문을 봐요", "🚪"], ["‘Wash your hands’는 무슨 뜻일까요?", "손을 씻어요", "발을 씻어요", "밥을 먹어요", "🧼"]
];

export function qE(d: number): QOut {
  if (Math.random() < TALK_RATE) { const k = rp(talkTypes(d)); return Object.assign(TALK[k][2](d), { t: k }); }
  const mx = d <= 2 ? 5 : 10;
  const pool = d <= 1 ? EW.slice(0, 60) : EW;
  const T: Gen = {
    epic: () => { const w = rp(pool); return { big: w[0], sub: "이 그림은 영어로 무엇일까요?", opts: o4(w[1], apart(w[1], EN)), ans: w[1], en: w[1] }; },
    eword: () => {
      const w = rp(pool), o = new Set([w[0]]);
      for (const x of sh(EW)) { if (o.size >= 4) break; o.add(x[0]); }
      return { big: w[1], bk: "word", sub: `‘${w[1]}’에 맞는 그림을 골라요`, opts: sh([...o]), ans: w[0], voice: w[1], vlang: "en-US", en: w[1] };
    },
    ekor: () => { const w = rp(pool); return { big: w[1], bk: "word", sub: `‘${w[1]}’의 뜻은 무엇일까요?`, opts: o4(w[2], apart(w[2], KO)), ans: w[2], voice: w[1], vlang: "en-US", en: w[1] }; },
    ecol: () => {
      const c = rp(ECOL);
      if (Math.random() < 0.5) return { big: swatch(c[2], 110), bk: "svg", sub: "이 색깔은 영어로 무엇일까요?", opts: o4(c[0], ECOL.map((x) => x[0])), ans: c[0], en: c[0] };
      const o = new Set([c[2]]);
      for (const x of sh(ECOL)) { if (o.size >= 4) break; o.add(x[2]); }
      return { big: c[0], bk: "word", sub: `‘${c[0]}’에 맞는 색깔을 골라요`, opts: sh([...o]).map((h) => swatch(h, 50)), ans: swatch(c[2], 50), voice: c[0], vlang: "en-US", en: c[0] };
    },
    ecolk: () => { const c = rp(ECOL); return { big: c[0], bk: "word", sub: `‘${c[0]}’${jo(c[0], "은/는")} 무슨 색일까요?`, opts: o4(c[1], ECOL.map((x) => x[1])), ans: c[1], voice: c[0], vlang: "en-US", en: c[0] }; },
    enum: () => {
      const n = R(1, mx), e = rp(EM);
      if (Math.random() < 0.5) return { big: countRows(e, n), bk: "html", sub: "How many? 모두 몇 개일까요?", opts: o4(ENUM[n - 1], ENUM.slice(0, Math.max(mx, 4))), ans: ENUM[n - 1], en: ENUM[n - 1] };
      return { big: ENUM[n - 1], bk: "word", sub: `‘${ENUM[n - 1]}’${jo(ENUM[n - 1], "을/를")} 숫자로 쓰면?`, opts: nums(n, 1, 10), ans: String(n), voice: ENUM[n - 1], vlang: "en-US", en: ENUM[n - 1] };
    },
    eabc: () => {
      const r = Math.random();
      if (r < 0.35) { const L = rp([...LET]); return { big: L, bk: "word", sub: "이 대문자와 짝인 소문자는?", opts: o4(L.toLowerCase(), [...LET.toLowerCase()]), ans: L.toLowerCase(), voice: L, vlang: "en-US" }; }
      if (r < 0.6) { const l = rp([...LET.toLowerCase()]); return { big: l, bk: "word", sub: "이 소문자와 짝인 대문자는?", opts: o4(l.toUpperCase(), [...LET]), ans: l.toUpperCase(), voice: l, vlang: "en-US" }; }
      if (r < 0.8) { const i = R(0, 23); return { big: `${LET[i]}, ${LET[i + 1]}, ?`, bk: "expr", sub: "알파벳 순서에서 ?에 들어갈 글자는?", opts: o4(LET[i + 2], [...LET]), ans: LET[i + 2] }; }
      const i = R(1, 25); return { big: `?, ${LET[i]}`, bk: "expr", sub: `알파벳 순서에서 ${LET[i]} 바로 앞 글자는?`, opts: o4(LET[i - 1], [...LET]), ans: LET[i - 1] };
    },
    efirst: () => { const w = rp(pool); return { big: w[0], sub: `‘${w[1]}’의 첫 글자는?`, opts: o4(w[1][0].toUpperCase(), [...LET]), ans: w[1][0].toUpperCase(), voice: w[1], vlang: "en-US", en: w[1] }; },
    estart: () => {
      const w = rp(pool), L = w[1][0].toUpperCase();
      const others = sh(EW.filter((x) => x[1][0].toUpperCase() !== L)).slice(0, 3).map((x) => x[0] + " " + x[1]);
      return { big: L + " " + L.toLowerCase(), bk: "word", sub: `‘${L}’${jo(L, "으로/로")} 시작하는 낱말은?`, opts: sh([w[0] + " " + w[1], ...others]), ans: w[0] + " " + w[1], voice: L, vlang: "en-US", en: w[1], long: true };
    },
    ecat: () => {
      const g = rp(Object.keys(GROUP)), ins = EW.filter((x) => x[3] === g), a = rp(ins);
      const outs = sh(EW.filter((x) => x[3] !== g && !(NEAR[g] || []).includes(x[3]))).slice(0, 3);
      return { big: "🧺", sub: `다음 중 ‘${GROUP[g]}’에 들어가는 것은?`, opts: sh([a, ...outs].map((x) => x[0] + " " + x[1])), ans: a[0] + " " + a[1], en: a[1], long: true };
    },
    egreet: () => bank(EG)
  };
  const L = [
    ["epic", "eword", "ecol", "enum", "egreet"],
    ["epic", "eword", "ekor", "ecol", "enum", "eabc", "egreet"],
    ["ekor", "eword", "ecol", "enum", "eabc", "efirst", "epic", "egreet"],
    ["ekor", "efirst", "eabc", "egreet", "enum", "epic", "estart"],
    ["efirst", "egreet", "ekor", "eabc", "estart", "eword", "ecat"]
  ][d - 1];
  const t = rp(L);
  return Object.assign(T[t](), { t });
}
