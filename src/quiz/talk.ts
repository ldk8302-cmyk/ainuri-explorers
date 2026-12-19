/**
 * 영어 기초 회화(만 5~6세): 상황별로 묻고 답하기
 * - reply: 친구·선생님·캐릭터가 한 말에 알맞은 대답 고르기
 * - say:   이럴 때 영어로 뭐라고 말할까?
 * - mean:  교실 영어(Stand up! Sit down! …) 듣고 뜻 고르기
 * - ask:   대답을 보고 알맞은 질문 고르기(Lv.4~5)
 * 대화 말풍선은 영어 음성으로 읽어 줘요.
 */
import { R, rp, sh } from "../core/util";
import { countRows } from "../art/quizArt";
import { FRIENDS, PING, bubble } from "./fun";
export { bubble };
import type { QOut } from "./types";

/** 말하는 사람 */
type Who = "f" | "t" | "m" | "c";
const TEACHER = ["👩‍🏫", "선생님"] as const;
const MOM = ["👩", "엄마"] as const;
const CHAR: [string, string][] = [["🦖", "티라노"], ["👸", "공주님"], ["🧚", PING[0]], ["🐻", "곰돌이"], ["🐰", "토끼"]];
function speaker(w: Who): [string, string] {
  if (w === "t") return [...TEACHER];
  if (w === "m") return [...MOM];
  if (w === "c") return rp(CHAR);
  return [rp(["🧒", "👧", "👦"]), rp(FRIENDS)];
}

/** [말, 정답, 오답들, 상황 그림, 말하는 사람, 낮은 레벨, 높은 레벨] */
type Reply = [string, string, string[], string, Who, number, number];
const FEEL: [string, string][] = [["😊", "I'm happy."], ["😢", "I'm sad."], ["😴", "I'm sleepy."], ["😋", "I'm hungry."], ["😡", "I'm angry."], ["🤒", "I'm sick."]];
const COLOR: [string, string][] = [["🍎", "red"], ["🍌", "yellow"], ["🐸", "green"], ["🍊", "orange"], ["🍇", "purple"], ["🐳", "blue"], ["🌸", "pink"], ["🐻", "brown"]];
const THING: [string, string][] = [["🐶", "a dog"], ["🐱", "a cat"], ["🐰", "a rabbit"], ["🍎", "an apple"], ["🍌", "a banana"], ["⚽", "a ball"], ["📖", "a book"], ["🚗", "a car"], ["🎈", "a balloon"], ["🐟", "a fish"], ["🐘", "an elephant"], ["⭐", "a star"]];
const WEATHER: [string, string][] = [["☀️", "It's sunny."], ["🌧️", "It's rainy."], ["☁️", "It's cloudy."], ["❄️", "It's snowy."]];
const WANT: [string, string][] = [["🍦", "Ice cream, please."], ["🍪", "A cookie, please."], ["🥛", "Milk, please."], ["🍞", "Bread, please."], ["💧", "Water, please."]];
const DOING: [string, string][] = [["🎨", "I'm drawing."], ["📖", "I'm reading."], ["🍽️", "I'm eating."], ["🎤", "I'm singing."], ["💃", "I'm dancing."], ["🏃", "I'm running."]];
const GOING: [string, string][] = [["🏫", "To school."], ["🏠", "Home."], ["🏥", "To the hospital."], ["🏖️", "To the beach."]];
const FAMILY: [string, string, string][] = [["👩", "Who is she?", "She is my mom."], ["👨", "Who is he?", "He is my dad."], ["👵", "Who is she?", "She is my grandma."], ["👴", "Who is he?", "He is my grandpa."]];
const AGES = ["I'm five.", "I'm six.", "I'm seven."];
const NUMW = ["One!", "Two!", "Three!", "Four!", "Five!"];

const REPLY: Reply[] = [
  ["Hello!", "Hi!", ["Good night!", "I'm sorry.", "Thank you!"], "👋", "f", 1, 3],
  ["Good morning!", "Good morning!", ["Good night!", "I'm sorry.", "See you!"], "🌅", "t", 1, 3],
  ["Goodbye!", "Bye! See you!", ["Hello!", "Good morning!", "I'm hungry."], "👋", "f", 1, 3],
  ["Good night!", "Good night, Mom!", ["Good morning!", "Let's play!", "I'm six."], "🌙", "m", 1, 3],
  ["Thank you!", "You're welcome.", ["Good night!", "I'm sad.", "Hello!"], "🎁", "f", 2, 5],
  ["I'm sorry.", "That's okay.", ["Good morning!", "Happy birthday!", "I'm six."], "🙏", "f", 2, 5],
  ["Let's play together!", "Okay! Let's play.", ["Good night!", "I'm sorry.", "It's red."], "⚽", "f", 1, 4],
  ["Here you are.", "Thank you!", ["I'm sorry.", "Good night!", "Bye!"], "🎁", "f", 2, 4],
  ["Happy birthday!", "Thank you!", ["I'm sorry.", "Good morning!", "It's sunny."], "🎂", "f", 1, 4],
  ["Nice to meet you.", "Nice to meet you, too.", ["Good night!", "I'm hungry.", "It's red."], "🤝", "f", 3, 5],
  ["Are you okay?", "I'm okay. Thank you.", ["Happy birthday!", "It's sunny.", "Good night!"], "🩹", "t", 3, 5],
  ["Can I have some juice?", "Sure. Here you are.", ["I'm five.", "Good night!", "It's cloudy."], "🧃", "f", 4, 5],
  ["Do you want to play with me?", "Yes! Let's play.", ["It's snowy.", "She is my mom.", "Good night!"], "🧸", "f", 3, 5],
  ["Wash your hands, please.", "Okay!", ["Happy birthday!", "It's red.", "I'm six."], "🧼", "t", 2, 4]
];

/** [상황(한국어), 그림, 정답, 오답들, 레벨] */
type Say = [string, string, string, string[], number, number];
const SAY: Say[] = [
  ["아침에 선생님을 만났어요", "🌅👩‍🏫", "Good morning!", ["Good night!", "I'm sorry.", "Happy birthday!"], 1, 4],
  ["친구에게 선물을 받았어요", "🎁", "Thank you!", ["I'm sorry.", "Goodbye!", "Good night!"], 1, 4],
  ["친구 발을 실수로 밟았어요", "🦶", "I'm sorry.", ["Thank you!", "Hello!", "Happy birthday!"], 1, 4],
  ["유치원이 끝나 집에 가요", "🏠👋", "Goodbye! See you!", ["Good morning!", "Nice to meet you.", "I'm hungry."], 1, 4],
  ["자기 전에 엄마에게 인사해요", "🌙", "Good night, Mom!", ["Good morning!", "Thank you!", "Let's play!"], 1, 4],
  ["오늘은 친구 생일이에요", "🎂", "Happy birthday!", ["I'm sorry.", "Good night!", "Goodbye!"], 1, 4],
  ["처음 만난 친구에게 인사해요", "🤝", "Nice to meet you.", ["Good night!", "I'm sorry.", "I'm sleepy."], 2, 5],
  ["친구와 같이 놀고 싶어요", "⚽", "Let's play!", ["Good night!", "I'm sorry.", "It's rainy."], 1, 4],
  ["배가 고파요", "🍽️", "I'm hungry.", ["I'm sleepy.", "I'm happy.", "Thank you!"], 2, 5],
  ["너무 졸려요", "😴", "I'm sleepy.", ["I'm hungry.", "Hello!", "Let's play!"], 2, 5],
  ["친구가 그림을 아주 잘 그렸어요", "🎨", "Good job!", ["I'm sorry.", "Good night!", "I'm sick."], 2, 5],
  ["친구가 넘어졌어요", "🩹", "Are you okay?", ["Happy birthday!", "Good job!", "Thank you!"], 3, 5],
  ["물을 마시고 싶어요", "💧", "Water, please.", ["Good night!", "I'm sorry.", "Bye!"], 3, 5],
  ["도움이 필요해요", "🙋", "Help me, please!", ["Good job!", "Happy birthday!", "Good night!"], 3, 5],
  ["이게 뭔지 궁금해요", "🎁❓", "What is it?", ["How old are you?", "Good night!", "I'm fine."], 4, 5],
  ["화장실에 가고 싶어요", "🚽", "May I go to the bathroom?", ["Happy birthday!", "What is it?", "I'm fine."], 4, 5],
  ["친구 장난감을 써 보고 싶어요", "🧸", "Can I use it, please?", ["Good night!", "I'm sorry.", "How are you?"], 5, 5]
];

/** 교실 영어: [말, 뜻, 그림] */
const MEAN: [string, string, string][] = [
  ["Stand up!", "일어나요", "🧍"], ["Sit down, please.", "앉아요", "🪑"], ["Clap your hands!", "박수 쳐요", "👏"], ["Line up!", "줄을 서요", "🚶"],
  ["Be quiet, please.", "조용히 해요", "🤫"], ["Come here!", "이리 와요", "👋"], ["Wash your hands.", "손을 씻어요", "🧼"], ["Open your book.", "책을 펴요", "📖"],
  ["Jump!", "점프해요", "🦘"], ["Let's eat!", "밥 먹자!", "🍚"], ["Good job!", "잘했어요", "👍"], ["Look at me!", "나를 봐요", "👀"], ["Raise your hand.", "손을 들어요", "🙋"]
];
const BODY: [string, string][] = [["👃", "nose"], ["👀", "eyes"], ["👂", "ears"], ["👄", "mouth"], ["✋", "hand"], ["🦶", "foot"]];

const pick = (ans: string, wrong: string[], d: number) => sh([ans, ...sh(wrong).slice(0, d <= 2 ? 2 : 3)]);
const talkQ = (who: [string, string], line: string, ans: string, wrong: string[], d: number, ctx = ""): QOut =>
  ({ t: "", big: bubble(who, line, ctx), bk: "html", sub: `${who[1]}의 말에 알맞은 대답을 골라요`, opts: pick(ans, wrong, d), ans, voice: line, vlang: "en-US", en: /[가-힣]/.test(ans) ? undefined : ans, long: true });

/** 회화 문제 유형(레벨에 맞는 것만) */
export const TALK: Record<string, [number, number, (d: number) => QOut]> = {
  "c:reply": [1, 5, (d) => {
    const r = rp(REPLY.filter((x) => d >= x[5] && d <= x[6]));
    const who: [string, string] = r[4] === "f" && Math.random() < 0.3 ? rp(CHAR) : speaker(r[4]);
    return talkQ(who, r[0], r[1], r[2], d, r[3]);
  }],
  "c:say": [1, 5, (d) => {
    const s = rp(SAY.filter((x) => d >= x[4] && d <= x[5]));
    return { t: "", big: `<div class="tk-sit">${s[1]}</div>`, bk: "html", sub: `${s[0]}. 영어로 뭐라고 말할까요?`, opts: pick(s[2], s[3], d), ans: s[2], en: s[2], long: true };
  }],
  "c:mean": [1, 3, (d) => {
    const m = rp(MEAN), wrong = MEAN.filter((x) => x !== m).map((x) => x[1]);
    return { t: "", big: bubble([...TEACHER], m[0]), bk: "html", sub: "선생님이 이렇게 말했어요. 무슨 뜻일까요?", opts: pick(m[1], wrong, d), ans: m[1], voice: m[0], vlang: "en-US", en: m[0] };
  }],
  "c:touch": [1, 3, () => {
    const b = rp(BODY), wrong = sh(BODY.filter((x) => x !== b)).slice(0, 3).map((x) => x[0]);
    const line = `Touch your ${b[1]}!`;
    return { t: "", big: bubble([...TEACHER], line), bk: "html", sub: "선생님 말을 듣고 만질 곳을 골라요", opts: sh([b[0], ...wrong]), ans: b[0], voice: line, vlang: "en-US", en: line };
  }],
  "c:feel": [2, 5, (d) => {
    const f = rp(FEEL);
    return talkQ(speaker("f"), "How are you?", f[1], FEEL.filter((x) => x !== f).map((x) => x[1]), d, `<span class="tk-me">내 기분 ${f[0]}</span>`);
  }],
  "c:age": [2, 4, (d) => {
    const n = R(5, 7);
    return talkQ(speaker(Math.random() < 0.5 ? "t" : "f"), "How old are you?", AGES[n - 5], [...AGES.filter((x) => x !== AGES[n - 5]), "I'm fine.", "It's red."], d, `<span class="tk-me">🎂 ${"🕯️".repeat(n)}</span>`);
  }],
  "c:name": [2, 4, (d) => {
    const me = rp(FRIENDS);
    return talkQ(speaker("t"), "What's your name?", `My name is ${me}.`, ["I'm six.", "I'm fine.", "It's sunny."], d, `<span class="tk-me">🏷️ ${me}</span>`);
  }],
  "c:color": [1, 5, (d) => {
    const c = rp(COLOR), ans = `It's ${c[1]}.`;
    return talkQ(speaker("f"), "What color is it?", ans, COLOR.filter((x) => x[1] !== c[1]).map((x) => `It's ${x[1]}.`), d, c[0]);
  }],
  "c:what": [3, 5, (d) => {
    const t = rp(THING), ans = `It's ${t[1]}.`;
    return talkQ(speaker("f"), "What is it?", ans, THING.filter((x) => x !== t).map((x) => `It's ${x[1]}.`), d, t[0]);
  }],
  "c:many": [3, 4, (d) => {
    const n = R(1, 5), e = rp(["🍎", "⭐", "🎈", "🐥"]);
    return talkQ(speaker("t"), "How many?", NUMW[n - 1], NUMW.filter((x) => x !== NUMW[n - 1]), d, countRows(e, n, 5));
  }],
  "c:like": [3, 5, (d) => {
    const yes = Math.random() < 0.5, f = rp([["🍎", "apples"], ["🍓", "strawberries"], ["🍦", "ice cream"], ["🥕", "carrots"], ["🍕", "pizza"]]);
    return talkQ(speaker("f"), `Do you like ${f[1]}?`, yes ? "Yes, I do." : "No, I don't.", [yes ? "No, I don't." : "Yes, I do.", "I'm six.", "Good night!"], d, `${f[0]} <span class="tk-me">내 마음 ${yes ? "😋👍" : "🙅"}</span>`);
  }],
  "c:weather": [3, 5, (d) => {
    const w = rp(WEATHER);
    return talkQ(speaker(rp(["t", "m"] as Who[])), "How's the weather?", w[1], WEATHER.filter((x) => x !== w).map((x) => x[1]), d, w[0]);
  }],
  "c:want": [4, 5, (d) => {
    const w = rp(WANT);
    return talkQ(speaker(rp(["m", "t"] as Who[])), "What do you want?", w[1], WANT.filter((x) => x !== w).map((x) => x[1]), d, `<span class="tk-me">내가 고른 것 ${w[0]}</span>`);
  }],
  "c:can": [4, 5, (d) => {
    const yes = Math.random() < 0.5, a = rp([["🏊", "swim"], ["🚴", "ride a bike"], ["🎤", "sing"], ["⚽", "kick a ball"]]);
    return talkQ(speaker("f"), `Can you ${a[1]}?`, yes ? "Yes, I can." : "No, I can't.", [yes ? "No, I can't." : "Yes, I can.", "I'm hungry.", "It's sunny."], d, `${a[0]} <span class="tk-me">나는 ${yes ? "할 수 있어요 👍" : "아직 못 해요 🙅"}</span>`);
  }],
  "c:who": [4, 5, (d) => {
    const f = rp(FAMILY);
    return talkQ(speaker("f"), f[1], f[2], FAMILY.filter((x) => x !== f).map((x) => x[2]), d, f[0]);
  }],
  "c:doing": [5, 5, (d) => {
    const a = rp(DOING);
    return talkQ(speaker("m"), "What are you doing?", a[1], DOING.filter((x) => x !== a).map((x) => x[1]), d, `<span class="tk-me">나 ${a[0]}</span>`);
  }],
  "c:going": [5, 5, (d) => {
    const g = rp(GOING);
    return talkQ(speaker("f"), "Where are you going?", g[1], GOING.filter((x) => x !== g).map((x) => x[1]), d, g[0]);
  }],
  "c:ask": [4, 5, () => {
    const QA: [string, string][] = [["How old are you?", "I'm six."], ["How are you?", "I'm happy."], ["What color is it?", "It's red."], ["What is it?", "It's a dog."], ["How's the weather?", "It's sunny."], ["Do you like apples?", "Yes, I do."], ["Can you swim?", "Yes, I can."]];
    const q = rp(QA), wrong = sh(QA.filter((x) => x !== q)).slice(0, 3).map((x) => x[0]);
    return { t: "", big: bubble(speaker("f"), q[1]), bk: "html", sub: "친구가 이렇게 대답했어요. 어떤 질문을 받았을까요?", opts: sh([q[0], ...wrong]), ans: q[0], voice: q[1], vlang: "en-US", en: q[0], long: true };
  }]
};
/** 레벨에 맞는 회화 유형 이름 */
export const talkTypes = (d: number) => Object.keys(TALK).filter((k) => d >= TALK[k][0] && d <= TALK[k][1]);

// ── 학습지형 회화: 대화 순서 맞추기 · 질문↔대답 줄 긋기 · 듣고 상황 그림 고르기 ──
export const DIALOGS: string[][] = [
  ["🧒 Hello!", "👧 Hi! How are you?", "🧒 I'm fine, thank you."],
  ["👩‍🏫 Good morning!", "🧒 Good morning!", "👩‍🏫 How are you?", "🧒 I'm happy!"],
  ["🧒 Happy birthday!", "👧 Thank you!", "🧒 This is for you. 🎁", "👧 Wow! I love it!"],
  ["🧒 What's your name?", "👧 My name is 지아.", "🧒 Nice to meet you!", "👧 Nice to meet you, too!"],
  ["👩 What do you want?", "🧒 Milk, please.", "👩 Here you are.", "🧒 Thank you!"],
  ["🧒 I'm sorry.", "👧 That's okay.", "🧒 Let's play!", "👧 Okay!"]
];
export const QA_PAIRS: [string, string][] = [
  ["How are you?", "I'm fine."], ["How old are you?", "I'm six."], ["What's your name?", "My name is 지아."], ["What color is it?", "It's blue."],
  ["Thank you!", "You're welcome."], ["I'm sorry.", "That's okay."], ["Do you like milk?", "Yes, I do."], ["How's the weather?", "It's sunny."]
];
export const HEAR: [string, string][] = [["Good night!", "🌙"], ["Happy birthday!", "🎂"], ["Let's eat!", "🍚"], ["Wash your hands.", "🧼"], ["Good morning!", "🌅"], ["Let's play soccer!", "⚽"], ["It's rainy.", "🌧️"], ["I'm sleepy.", "😴"]];
