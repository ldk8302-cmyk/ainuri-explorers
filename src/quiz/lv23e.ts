/**
 * 23단계 영어 보강: 듣기 · 읽기 · 쓰기 · 말하기를 단계마다 고루(미리 만든 영어 녹음으로 또렷하게 들려줘요)
 * 지시문은 영어로 읽어 주고, 🇰🇷 버튼으로 한국어 도움말을 들어요.
 */
import { R, rp, sh } from "../core/util";
import { slots, speak, trace } from "./interactive";
import { type LRow, pick, opt, sent, ox } from "./lvkit";
import type { QOut } from "./types";

const an = (w: string) => (/^[aeiou]/.test(w) ? "an" : "a");
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
/** 영어 지시문 문제: sub(영어) · voice(영어로 읽기) · ko(한국어 도움) */
const E = (q: QOut, ko: string, say = ""): QOut => ({ ...q, voice: q.voice ?? `${q.sub.replace(/<[^>]*>/g, "")}${say ? " " + say : ""}`, vlang: "en-US", ko });
const pic = (e: string, s: string) => `<span class="spic">${e}</span>${sent(s)}`;

/** 첫소리 낱말 [글자, 낱말, 그림] */
const ABC: [string, string, string][] = [
  ["a", "apple", "🍎"], ["b", "ball", "⚽"], ["b", "bear", "🐻"], ["c", "cat", "🐱"], ["c", "cake", "🎂"], ["d", "dog", "🐶"], ["d", "duck", "🦆"],
  ["e", "egg", "🥚"], ["f", "fish", "🐟"], ["f", "frog", "🐸"], ["g", "grapes", "🍇"], ["h", "horse", "🐴"], ["k", "kite", "🪁"], ["l", "lion", "🦁"],
  ["m", "moon", "🌙"], ["m", "monkey", "🐵"], ["o", "octopus", "🐙"], ["p", "pig", "🐷"], ["r", "rabbit", "🐰"], ["s", "sun", "☀️"], ["s", "star", "⭐"],
  ["t", "tree", "🌳"], ["t", "tiger", "🐯"], ["u", "umbrella", "☂️"], ["w", "whale", "🐳"], ["z", "zebra", "🦓"]
];
const BODY: [string, string][] = [["👀", "eyes"], ["👂", "ears"], ["👃", "nose"], ["👄", "mouth"], ["✋", "hand"], ["🦶", "feet"]];
/** 반대말 짝 [낱말, 그림, 반대 낱말, 반대 그림] */
const ADJ: [string, string, string, string][] = [
  ["big", "🐘", "small", "🐭"], ["hot", "🔥", "cold", "🧊"], ["happy", "😊", "sad", "😢"], ["fast", "🚀", "slow", "🐌"], ["tall", "🦒", "short", "🐢"]
];
const CVC: [string, string][] = [["🐱", "cat"], ["🐶", "dog"], ["🐷", "pig"], ["☀️", "sun"], ["🚌", "bus"], ["🎩", "hat"], ["🛏️", "bed"], ["📦", "box"], ["🦊", "fox"], ["🐔", "hen"], ["🐜", "ant"], ["🐮", "cow"]];
const W4: [string, string][] = [["🐟", "fish"], ["🐸", "frog"], ["🦆", "duck"], ["🎂", "cake"], ["🌳", "tree"], ["⭐", "star"], ["⚽", "ball"], ["🐦", "bird"], ["🌙", "moon"], ["🪁", "kite"], ["🐻", "bear"], ["🍋", "lemon"]];
/** 색깔 물건 [그림, 색깔] */
const COLQ: [string, string][] = [["🍎", "red"], ["🍌", "yellow"], ["🍇", "purple"], ["🥦", "green"], ["🍊", "orange"], ["🐸", "green"], ["🐷", "pink"], ["🐻", "brown"], ["⛄", "white"], ["💙", "blue"]];
/** 할 수 있는 일 [동사, 그림들] */
const CAN: [string, string[]][] = [["fly", ["🐦", "🦋", "🐝"]], ["swim", ["🐟", "🐳", "🐙"]], ["hop", ["🐸", "🐰"]], ["climb", ["🐵", "🐿️"]]];
const CANNOT_FLY = ["🐟", "🐘", "🐢", "🐷"];
const FRUITS: [string, string, string][] = [["🍎", "apple", "apples"], ["🍌", "banana", "bananas"], ["🍇", "grape", "grapes"], ["🍓", "strawberry", "strawberries"], ["🍊", "orange", "oranges"], ["🍪", "cookie", "cookies"], ["🍩", "donut", "donuts"], ["🥕", "carrot", "carrots"]];
const PETS: [string, string, string][] = [["🐶", "dog", "dogs"], ["🐱", "cat", "cats"], ["🐰", "rabbit", "rabbits"], ["🐟", "fish", "fish"], ["🐦", "bird", "birds"]];
const NAMES = ["Tom", "Mia", "Sam", "Amy", "Ben", "Lily"];
const COLORS = ["red", "blue", "yellow", "green", "pink", "purple"];
const TOYS_W: [string, string][] = [["⚽", "ball"], ["🪁", "kite"], ["🎈", "balloon"], ["🚗", "car"], ["🧸", "teddy bear"], ["🖍️", "crayon"]];
const NUM = ["zero", "one", "two", "three", "four", "five", "six"];
/** 이럴 땐 뭐라고 말할까요? [그림, 한국어 상황, 영어 말, 다르게 말해도 되는 말] */
const SAY_WHEN: [string, string, string, string[]][] = [
  ["🌅", "아침에 친구를 만났어요", "Good morning!", ["Good morning"]],
  ["🎁", "선물을 받았어요", "Thank you!", ["Thank you", "Thanks"]],
  ["👋", "친구와 헤어져요", "Goodbye!", ["Goodbye", "Bye", "Bye bye"]],
  ["🙇", "친구에게 실수했어요", "I'm sorry.", ["I am sorry", "Sorry"]],
  ["🌙", "잠자리에 들어요", "Good night!", ["Good night"]],
  ["🤝", "새 친구를 처음 만났어요", "Nice to meet you!", ["Nice to meet you"]],
  ["🎂", "친구 생일이에요", "Happy birthday!", ["Happy birthday"]],
  ["🙋", "낮에 친구를 만났어요", "Hello!", ["Hello", "Hi"]],
  ["😋", "음식이 아주 맛있어요", "Yummy!", ["Yummy", "It's yummy"]],
  ["🍽️", "밥을 먹기 전이에요", "Let's eat!", ["Let's eat", "Let us eat"]]
];
const SIGHT_T = ["the", "is", "can", "see", "you", "and", "like", "my"];

export const XE2: LRow[][] = [
  // 1단계: 알파벳 — 듣기(B is for ball) · 읽기(글자 → 그림)
  [
    { g: () => { const w = rp(ABC), L = w[0].toUpperCase(), s = `${L} is for ${w[1]}.`; return E({ t: "lv:elsnd", f: "listen", x: { say: s, lang: "en-US" }, big: "🎧", sub: "Listen and choose the picture.", opts: opt(w[2], ABC.filter((x) => x[0] !== w[0]).map((x) => x[2])), ans: w[2], en: s }, "잘 듣고 알맞은 그림을 골라요", s); }, w: 2 },
    { g: () => { const w = rp(ABC), L = w[0]; return E({ t: "lv:eletw", big: `<span class="lvletter">${L.toUpperCase()}${L}</span>`, bk: "html", sub: `Which one starts with ${L.toUpperCase()}?`, opts: opt(w[2], ABC.filter((x) => x[0] !== L).map((x) => x[2]), 3), ans: w[2], en: w[1] }, `${L.toUpperCase()} 글자로 시작하는 그림을 골라요`); }, w: 2 }
  ],
  // 2단계: 낱말 — 쓰기(낱말 따라 쓰기) · 듣기(Touch your nose!) · 읽기(반대말 낱말) · 말하기(색깔)
  [
    { g: () => { const w = rp(CVC); return { ...trace(w[1], "Trace the word.", `Trace the word. ${w[1]}.`, { big: w[0], t: "lv:etracew", vlang: "en-US" }), ko: `그림에 맞는 영어 낱말 ${w[1]}을(를) 따라 써요`, en: w[1] }; }, w: 2 },
    { g: () => { const b = rp(BODY), s = `Touch your ${b[1]}!`; return E({ t: "lv:ebody", f: "listen", x: { say: s, lang: "en-US" }, big: "🎧", sub: "Listen and choose the picture.", opts: opt(b[0], BODY.map((x) => x[0]), 3), ans: b[0], en: s }, "잘 듣고 어디를 만져야 하는지 그림을 골라요", s); } },
    { g: () => { const a = rp(ADJ), flip = Math.random() < 0.5, w = flip ? a[2] : a[0], ans = flip ? a[3] : a[1], other = flip ? a[1] : a[3]; return E({ t: "lv:eadj", big: sent(w), bk: "html", sub: "Read and choose the picture.", opts: sh([ans, other, rp(ADJ.filter((x) => x !== a))[rp([1, 3])]]), ans, en: w }, `‘${w}’ 낱말을 읽고 알맞은 그림을 골라요`); } },
    { g: () => { const c = rp(COLQ); return { ...speak("lv:esaycol", "What color is it? Say it in English.", c[1], "en-US", { big: c[0], voice: "What color is it?", vlang: "en-US", alt: [`It's ${c[1]}`, `It is ${c[1]}`] }), ko: "무슨 색깔인지 영어로 말해요" }; }, w: 2 }
  ],
  // 3단계: 문장 — 듣기(It can fly) · 읽기(묻고 답하기) · 쓰기(네 글자 낱말 철자) · 말하기(It is a cat.)
  [
    { g: () => { const c = rp(CAN), a = rp(c[1]), s = `It can ${c[0]}.`; const wrong = c[0] === "fly" ? CANNOT_FLY : CAN.filter((x) => x[0] !== c[0] && x[0] !== "fly").flatMap((x) => x[1]).filter((x) => !c[1].includes(x)); return E({ t: "lv:ecan", f: "listen", x: { say: s, lang: "en-US" }, big: "🎧", sub: "Listen and choose the picture.", opts: sh([a, ...pick(wrong, 2)]), ans: a, en: s }, "잘 듣고 그 일을 할 수 있는 친구를 골라요", s); } },
    { g: () => { const c = rp(CAN), yes = Math.random() < 0.5, who = yes ? rp(c[1]) : rp(c[0] === "fly" ? CANNOT_FLY : ["🐘", "🐢"]); const nm: Record<string, string> = { "🐦": "bird", "🦋": "butterfly", "🐝": "bee", "🐟": "fish", "🐳": "whale", "🐙": "octopus", "🐸": "frog", "🐰": "rabbit", "🐵": "monkey", "🐿️": "squirrel", "🐘": "elephant", "🐢": "turtle", "🐷": "pig" }; const q = `Can ${an(nm[who])} ${nm[who]} ${c[0]}?`, A = yes ? "Yes, it can." : "No, it can't."; return E({ t: "lv:erdq", big: pic(who, q), bk: "html", sub: "Read and choose the answer.", voice: `Read and choose the answer. ${q}`, opts: ["Yes, it can.", "No, it can't."], ans: A, long: true, en: `${q} ${A}` }, "질문을 읽고 알맞은 대답을 골라요"); } },
    { g: () => { const w = rp(W4), ch = [...w[1]], extra = pick([..."abcdefghiklmnoprstu"].filter((x) => !ch.includes(x)), 2); return E(slots("lv:espell4", "tiles", "Spell the word.", ch.map(() => null), ch, extra, { big: w[0], voice: `Spell the word. ${w[1]}.`, vlang: "en-US" }), "그림을 보고 철자를 차례대로 놓아요"); } },
    { g: () => { const w = rp(CVC), s = `It is ${an(w[1])} ${w[1]}.`; return { ...speak("lv:esayit", "What is it? Answer in English.", s, "en-US", { big: w[0], voice: "What is it?", vlang: "en-US", alt: [`It's ${an(w[1])} ${w[1]}`, `${an(w[1])} ${w[1]}`, w[1]] }), ko: "그림이 무엇인지 ‘It is a ~.’로 말해요" }; }, w: 2 }
  ],
  // 4단계: 생활 표현 — 듣기(I want ~) · 읽기(짧은 글 읽고 답하기) · 쓰기(문장 빈칸 철자) · 말하기(상황에 맞는 말)
  [
    { g: () => { const f = rp(FRUITS), s = `I want ${an(f[1])} ${f[1]}, please.`; return E({ t: "lv:ewant", f: "listen", x: { say: s, lang: "en-US" }, big: "🎧", sub: "Listen and choose the picture.", opts: opt(f[0], FRUITS.map((x) => x[0])), ans: f[0], en: s }, "잘 듣고 친구가 갖고 싶은 것을 골라요", s); }, w: 2 },
    { g: () => { const n = rp(NAMES), t = rp(TOYS_W), c = rp(COLORS), txt = `${n} has a ${c} ${t[1]}.`; return E({ t: "lv:estory", big: pic(t[0], txt), bk: "html", sub: `What color is the ${t[1]}?`, voice: `${txt} What color is the ${t[1]}?`, opts: opt(c, COLORS, 3), ans: c, en: txt }, "글을 읽고 물건이 무슨 색인지 골라요"); }, w: 2 },
    { g: () => { const w = rp(CVC), ch = [...w[1]], extra = pick([..."abcdefghiklmnoprstu"].filter((x) => !ch.includes(x)), 2), s = `I see ${an(w[1])} ${w[1]}.`; return E(slots("lv:ewblank", "tiles", "Write the missing word.", ch.map(() => null), ch, extra, { big: pic(w[0], `I see ${an(w[1])} ___.`), voice: `Write the missing word. ${s}`, vlang: "en-US" }), "그림을 보고 빈칸에 들어갈 낱말을 글자 카드로 써요"); } },
    { g: () => { const w = rp(SAY_WHEN); return { ...speak("lv:esaywhen", `${w[1]}. What do you say?`, w[2], "en-US", { big: w[0], voice: "What do you say?", vlang: "en-US", alt: w[3] }), ko: `${w[1]}. 영어로 뭐라고 말할까요?` }; }, w: 2 }
  ],
  // 5단계: 이야기 — 듣기(묻고 답하는 대화) · 읽기(두 문장 이야기 ⭕❌) · 쓰기(사이트 워드) · 말하기(I like ~.)
  [
    { g: () => { const p = rp(PETS), s = `What pet do you have? I have ${p[1] === "fish" ? "a fish" : an(p[1]) + " " + p[1]}.`; return E({ t: "lv:edlg", f: "listen", x: { say: s, lang: "en-US" }, big: "🎧", sub: "Listen to the talk. Choose the pet.", opts: opt(p[0], PETS.map((x) => x[0])), ans: p[0], en: s }, "대화를 잘 듣고 친구가 키우는 동물을 골라요", s); }, w: 2 },
    { g: () => { const n = rp(NAMES), p = rp(PETS.filter((x) => x[1] !== "fish")), k = R(2, 4), c = rp(["black", "white", "brown"]); const txt = `${n} has ${NUM[k]} ${p[2]}. They are ${c}.`; const yes = Math.random() < 0.5, kk = yes ? k : k === 2 ? 3 : k - 1; return { ...ox("lv:estory2", `${n} has ${NUM[kk]} ${p[2]}.`, yes, pic(p[0].repeat(k), txt), { enMode: true, en: txt }), ko: "글을 읽고 문장이 맞으면 ⭕, 틀리면 ❌를 골라요" }; }, w: 2 },
    { g: () => { const w = rp(SIGHT_T); return { ...trace(w, "Trace the word.", `Trace the word. ${w}.`, { t: "lv:etraces", vlang: "en-US" }), ko: `자주 쓰는 낱말 ${w}을(를) 따라 써요`, en: w }; } },
    { g: () => { const f = rp(FRUITS), s = `I like ${f[2]}.`; return { ...speak("lv:esaylike", "Say the sentence.", s, "en-US", { big: pic(f[0], s), bk: "html", voice: `Say the sentence. ${s}`, vlang: "en-US", alt: [`I like ${f[2]}`] }), ko: "문장을 영어로 소리 내어 말해요" }; }, w: 2 },
    { g: () => { const n = rp(NAMES), f = rp(FRUITS), txt = `${n} likes ${f[2]}. ${cap(f[2])} are yummy.`; return E({ t: "lv:estory3", big: sent(txt), bk: "html", sub: `What does ${n} like?`, voice: `${txt} What does ${n} like?`, opts: opt(f[0], FRUITS.map((x) => x[0]), 3), ans: f[0], en: txt }, "글을 읽고 친구가 좋아하는 것을 골라요"); } }
  ]
];

// ═════ 28단계: 🎤 영어 말하기 더 많이(단계마다 2~3가지) ═════
const ANI_SAY: [string, string][] = [["🐱", "cat"], ["🐶", "dog"], ["🐷", "pig"], ["🦆", "duck"], ["🦁", "lion"], ["🐻", "bear"], ["🐮", "cow"], ["🐸", "frog"], ["🐟", "fish"], ["🐰", "rabbit"], ["🐵", "monkey"], ["🐯", "tiger"]];
const FEEL: [string, string][] = [["😊", "happy"], ["😢", "sad"], ["😠", "angry"], ["😴", "sleepy"], ["🍽️", "hungry"], ["🥶", "cold"], ["🥵", "hot"]];
const CAN_SAY: [string, string, string][] = [["🐦", "bird", "fly"], ["🐝", "bee", "fly"], ["🐟", "fish", "swim"], ["🐳", "whale", "swim"], ["🐸", "frog", "hop"], ["🐰", "rabbit", "hop"], ["🐵", "monkey", "climb"], ["🐶", "dog", "run"]];
const HEART: [string, string][] = [["❤️", "red"], ["💛", "yellow"], ["💚", "green"], ["💙", "blue"], ["💜", "purple"], ["🧡", "orange"]];
const NUMW = ["", "one", "two", "three", "four", "five"];
export const XE3: LRow[][] = [
  [
    { g: () => { const n = R(1, 5), e = rp(["🍎", "⭐", "🐶", "🎈", "🍓"]); return { ...speak("lv:esaynum", "How many? Say it in English.", NUMW[n], "en-US", { big: `<span class="spic">${e.repeat(n)}</span>`, bk: "html", voice: "How many? Say it in English.", vlang: "en-US", alt: [String(n)] }), ko: "몇 개인지 영어로 말해요 (one, two, three…)" }; }, w: 2 },
    { g: () => { const a = rp(ANI_SAY); return { ...speak("lv:esayani", "What animal is it? Say it.", a[1], "en-US", { big: a[0], voice: "What animal is it?", vlang: "en-US", alt: [`${an(a[1])} ${a[1]}`, `It's ${an(a[1])} ${a[1]}`, `It is ${an(a[1])} ${a[1]}`] }), ko: "어떤 동물인지 영어로 말해요" }; }, w: 2 }
  ],
  [
    { g: () => { const b = rp(BODY); return { ...speak("lv:esaybody", "What is it? Say it in English.", b[1], "en-US", { big: b[0], voice: "What is it? Say it in English.", vlang: "en-US", alt: [b[1].replace(/s$/, ""), `My ${b[1]}`] }), ko: "몸의 어느 곳인지 영어로 말해요" }; }, w: 2 },
    { g: () => { const f = rp(FEEL); return { ...speak("lv:esayfeel", "How do you feel? Say it.", f[1], "en-US", { big: f[0], voice: "How do you feel?", vlang: "en-US", alt: [`I am ${f[1]}`, `I'm ${f[1]}`] }), ko: "기분이 어떤지 영어로 말해요" }; }, w: 2 }
  ],
  [
    { g: () => { const c = rp(CAN_SAY), s = `${cap(an(c[1]))} ${c[1]} can ${c[2]}.`; return { ...speak("lv:esaycan", "Say the sentence.", s, "en-US", { big: pic(c[0], s), bk: "html", voice: `Say the sentence. ${s}`, vlang: "en-US", alt: [`${c[1]} can ${c[2]}`, `It can ${c[2]}`] }), ko: "문장을 영어로 따라 말해요" }; }, w: 2 },
    { g: () => { const f = rp(FEEL), s = `I am ${f[1]}.`; return { ...speak("lv:esayiam", "Say the sentence.", s, "en-US", { big: pic(f[0], s), bk: "html", voice: `Say the sentence. ${s}`, vlang: "en-US", alt: [`I'm ${f[1]}`] }), ko: "내 기분을 영어 문장으로 말해요" }; }, w: 2 }
  ],
  [
    { g: () => { const f = rp(FRUITS), s = `I want ${an(f[1])} ${f[1]}, please.`; return { ...speak("lv:esaywant", "Ask for it in English.", s, "en-US", { big: pic(f[0], s), bk: "html", voice: `Ask for it in English. ${s}`, vlang: "en-US", alt: [`I want ${an(f[1])} ${f[1]}`, `${cap(an(f[1]))} ${f[1]}, please`] }), ko: "갖고 싶은 것을 영어로 부탁해요" }; }, w: 2 },
    { g: () => { const c = rp(HEART), s = `I like ${c[1]}.`; return { ...speak("lv:esaylikec", "What color do you like? Say it.", s, "en-US", { big: pic(c[0], s), bk: "html", voice: `What color do you like? ${s}`, vlang: "en-US", alt: [`I like ${c[1]} color`] }), ko: "좋아하는 색깔을 영어 문장으로 말해요" }; } }
  ],
  [
    { g: () => { const p = rp(PETS), s = `I have ${p[1] === "fish" ? "a fish" : an(p[1]) + " " + p[1]}.`; return { ...speak("lv:esayhave", "Say the sentence.", s, "en-US", { big: pic(p[0], s), bk: "html", voice: `Say the sentence. ${s}`, vlang: "en-US", alt: [s.replace(/\.$/, "").replace("I have", "I've got")] }), ko: "내가 키우는 동물을 영어 문장으로 말해요" }; }, w: 2 },
    { g: () => { const a = rp(ANI_SAY), n = R(2, 5), pl = a[1] === "fish" ? "fish" : a[1] + "s", s = `I see ${NUMW[n]} ${pl}.`; return { ...speak("lv:esaysee", "Count and say.", s, "en-US", { big: pic(a[0].repeat(n), s), bk: "html", voice: `Count and say. ${s}`, vlang: "en-US", alt: [`${NUMW[n]} ${pl}`, `I see ${n} ${pl}`] }), ko: "몇 마리인지 세어서 영어 문장으로 말해요" }; } }
  ]
];
