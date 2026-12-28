/**
 * 🔥 도전 영어 1~4단계(68단계) — 기본을 잘하는 친구를 위한 '한 번 더 생각하는' 문제
 * - 단서를 둘 이상 모으거나, 순서를 거꾸로 따지거나, 들은 말을 기억해서 풀어요
 * - 문제 이름은 모두 eh… 로 시작해요(기본 문제와 겹치지 않아요)
 */
import { R, rp, sh } from "../core/util";
import { UPS, LOWS } from "../data/strokes";
import { josaL } from "../core/hangul";
import { DOT_PICS } from "../art/mathArt";
import { posScene, POS_EN, type Pos } from "../art/scene";
import { dots, findall, lab, match, slots, sort, speak, trace } from "./interactive";
import { type LRow, NB, NR, opt, ox, pick, sent } from "./lvkit";
import { ABC, an, cap, COLS, CVC, E, hear, K, kindW, L, NUM, OBJS, type P, pics, plainE, posQ, say2, thing, withPic, WD } from "./lveng";
import type { QOut } from "./types";

const note = (icon: string, ls: string[]) => `<span class="lvnote"><i>${icon}</i>${ls.map((x) => `<span>${x}</span>`).join("")}</span>`;
const story = (s: string) => `<span class="lvstory">${s}</span>`;
const koBox = (s: string) => `<b class="lvask ko">“${s}”</b>`;
const bigL = (c: string) => `<span class="lvletter">${c}</span>`;
const AZ = [..."abcdefghijklmnoprstuwy"];
const near = (i: number, no: string[], low = false) => (low ? LOWS : UPS).slice(Math.max(0, i - 3), i + 4).filter((x) => !no.includes(x));

// ══════════ 1단계 도전: 알파벳 ══════════
/** 세 그림의 첫 글자를 모으면 낱말이 돼요 */
const FIRST3: [string, string][] = [["cat", "🐱"], ["dog", "🐶"], ["pig", "🐷"], ["sun", "☀️"], ["bus", "🚌"], ["hat", "🎩"], ["box", "📦"], ["bed", "🛏️"], ["map", "🗺️"], ["cup", "☕"]].filter((x) => [...x[0]].every((c) => ABC.some((a) => a[0] === c))) as P[];
/** 두 낱말에 함께 들어 있는 글자는 하나뿐이에요 */
const BOTH: [string, string, string][] = [["cat", "cup", "c"], ["dog", "pig", "g"], ["sun", "bus", ""], ["hat", "ant", ""], ["fox", "box", ""], ["bed", "red", ""], ["bee", "bus", "b"], ["fish", "frog", "f"], ["duck", "key", "k"], ["hen", "sun", "n"], ["map", "cup", "p"], ["egg", "bed", "e"], ["moon", "box", "o"], ["star", "bus", "s"], ["tree", "hat", "t"], ["lion", "milk", ""], ["ball", "hat", "a"], ["duck", "bus", "u"]].filter((x) => x[2]) as [string, string, string][];
/** 글자 세기 [낱말, 그림, 글자, 몇 번] */
const CNTL: [string, string, string, number][] = [["banana", "🍌", "a", 3], ["apple", "🍎", "p", 2], ["bee", "🐝", "e", 2], ["egg", "🥚", "g", 2], ["balloon", "🎈", "o", 2], ["tomato", "🍅", "o", 2], ["rabbit", "🐰", "b", 2], ["cookie", "🍪", "o", 2], ["tree", "🌳", "e", 2], ["elephant", "🐘", "e", 2], ["pizza", "🍕", "z", 2], ["carrot", "🥕", "r", 2]];
/** 대문자 낱말 → 소문자 낱말(헷갈리는 글자가 하나씩 달라요) */
const CASEW: [string, string, string, string][] = [["🛏️", "bed", "deb", "bad"], ["🐶", "dog", "bog", "gob"], ["🐷", "pig", "qig", "big"], ["☕", "cup", "cuq", "cap"], ["🎩", "hat", "nat", "hot"], ["🌙", "moon", "noom", "noon"], ["🐟", "fish", "fihs", "dish"], ["🗺️", "map", "maq", "nap"], ["🦆", "duck", "buck", "dcuk"]];
const ABCU = ABC.filter((x) => !["ice cream", "ant", "gift", "watch", "queen"].includes(x[1]));

const H1: LRow[] = [
  { d: 1, g: () => { const i = R(1, 24), c = UPS[i]; return E({ t: "lv:ehbefore", big: sent(`? → ${c}`), bk: "html", opts: opt(UPS[i - 1], near(i, [c])), ans: UPS[i - 1], en: `${UPS[i - 1]}, ${c}` }, `What comes before ${c}?`, `${c}의 바로 앞에 오는 글자는?`); }, w: 2 },
  { d: 1, g: () => { const i = R(1, 24), a = UPS[i - 1], b = UPS[i + 1]; return E({ t: "lv:ehbetw", big: sent(`${a} → ? → ${b}`), bk: "html", opts: opt(UPS[i], near(i, [a, b])), ans: UPS[i], en: `${a}, ${UPS[i]}, ${b}` }, `What is between ${a} and ${b}?`, `${josaL(a, "과/와")} ${b} 사이에 있는 글자는?`); } },
  { d: 2, g: () => { const i = R(3, 25), q = [0, 1, 2, 3].map((k) => LOWS[i - k]); return E({ t: "lv:ehback", big: sent(`${q[0]} → ${q[1]} → ${q[2]} → ?`), bk: "html", opts: opt(q[3], near(i - 3, q.slice(0, 3), true).concat(LOWS[(i + 1) % 26], LOWS[(i + 7) % 26], LOWS[(i + 12) % 26])), ans: q[3], en: q.join(", ").toUpperCase() }, "Go back! What comes next?", "알파벳을 거꾸로 말하고 있어요. 다음에 올 글자는?", q.slice(0, 3).join(", ").toUpperCase() + "."); }, w: 2 },
  { d: 2, g: () => { const i = R(0, 20), low = Math.random() < 0.5, q = (low ? LOWS : UPS).slice(i, i + 5); return E(slots("lv:ehgap2", "tiles", "", q.map((c, k) => (k === 1 || k === 3 ? null : c)), [q[1], q[3]], pick((low ? LOWS : UPS).filter((c) => !q.includes(c)), 2)), "Fill in the two missing letters.", "알파벳 순서를 생각하며 빈칸 두 개를 채워요"); }, w: 2 },
  { d: 2, g: () => { const w = rp(CNTL); return E({ t: "lv:ehcount", big: withPic(w[1], w[0]), bk: "html", opts: ["1", "2", "3", "4"], ans: String(w[3]), en: w[0], x: NB }, `How many times do you see ${w[2].toUpperCase()}?`, `낱말 안에 ${josaL(w[2], "이/가")} 몇 번 나오나요?`); } },
  { d: 2, g: () => { const x = rp(CASEW); return E({ t: "lv:ehcase", big: withPic(x[0], x[1].toUpperCase()), bk: "html", opts: sh([x[1], x[2], x[3]]), ans: x[1], en: x[1], x: NB }, "Find the same word in small letters.", "대문자 낱말을 소문자로 바르게 쓴 것은?"); } },
  { d: 3, g: () => { const b = rp(BOTH), all = [...new Set([...b[0], ...b[1]])].filter((c) => c !== b[2]); return E({ t: "lv:ehboth", big: note("🔎", [b[0], b[1]]), bk: "html", opts: opt(b[2], all, 4), ans: b[2], en: b[2].toUpperCase() }, "Which letter is in both words?", "두 낱말에 모두 들어 있는 글자는?"); }, w: 2 },
  { d: 3, g: () => { const c = rp(["b", "c", "d", "f", "l", "m", "p", "r", "s", "t"]), hit = ABCU.filter((x) => x[0] === c), odd = rp(ABCU.filter((x) => x[0] !== c)); return E({ t: "lv:ehoddf", opts: sh([...pick(hit.length >= 2 ? hit : WD.filter((x) => x[1][0] === c).map((x) => [c, x[1], x[0]] as [string, string, string]), 2), odd]).map((x) => x[2]), ans: odd[2], en: odd[1] }, `Which one does not start with ${c.toUpperCase()}?`, `그림의 영어 이름을 말해 봐요. ${josaL(c.toUpperCase(), "으로/로")} 시작하지 않는 것은?`); }, w: 2 },
  { d: 3, g: () => { const [a, b] = pick(["b", "c", "d", "f", "p", "r", "s", "t"], 2), W = (c: string) => ABCU.filter((x) => x[0] === c).map((x) => x[2]); return E(sort("lv:ehsort", "", `${a.toUpperCase()}${a}`, `${b.toUpperCase()}${b}`, W(a), W(b), 4), "Sort by the first letter.", "그림의 영어 이름을 말하고, 첫 글자에 맞게 담아요"); } },
  { d: 3, g: () => { const cs = pick([...new Set(ABCU.map((x) => x[0]))], 4).map((c) => rp(ABCU.filter((x) => x[0] === c))); return E(match("lv:ehmatch", "", cs.map((x) => [x[2], x[0]] as P)), "Match the picture and the first letter.", "낱말이 안 보여요! 그림의 영어 이름을 떠올려 첫 글자를 찾아요"); } },
  { d: 3, g: () => { const w = rp(CVC), e = w[1][2]; return E({ t: "lv:ehlast", big: w[0], opts: opt(e, ["t", "g", "n", "s", "d", "x", "p", "b", "m"]), ans: e, en: w[1] }, "What is the last letter?", "그림의 영어 이름을 말해 봐요. 맨 끝 글자는?"); } },
  { d: 4, g: () => { const w = rp(FIRST3), ps = [...w[0]].map((c) => rp(ABC.filter((x) => x[0] === c && x[1] !== w[0] && !["ant", "gift", "watch"].includes(x[1])))); return E({ t: "lv:ehcode", big: pics(ps.map((x) => x[2])), bk: "html", opts: opt(w[0], FIRST3.map((x) => x[0])), ans: w[0], en: w[0], x: NR }, "Put the first letters together!", "세 그림의 첫 글자를 모으면 어떤 낱말이 될까요?"); }, w: 3 },
  { d: 4, g: () => { const q = pick(LOWS.map((_, i) => i), 4).sort((a, b) => a - b).map((i) => LOWS[i]); return E(slots("lv:ehabc", "order", "", q.map(() => null), q, []), "Put the letters in ABC order.", "글자가 띄엄띄엄 있어요. 알파벳 순서대로 놓아요"); }, w: 2 },
  { d: 4, g: () => { const p = rp(DOT_PICS.filter((x) => x.pts.length >= 8)), n = p.pts.length, i = R(8, 26 - n); return E(dots("lv:ehdots", "", p, LOWS.slice(i, i + n)), "Connect the dots.", `소문자 ${LOWS[i]}부터 순서대로 이어요. 가운데부터 시작해요!`); } },
  { d: 4, g: () => { const i = R(0, 22); return E(trace(UPS[i + 3], "", "", { t: "trace:ehnext" }), `${UPS[i]}, ${UPS[i + 1]}, ${UPS[i + 2]}, … What comes next?`, "다음에 올 대문자를 생각해서 써요"); }, w: 2 },
  { d: 5, g: () => { const c = rp(UPS.filter((x) => !"COSVWXZ".includes(x))); return E(trace(c.toLowerCase(), "", "", { t: "trace:ehlow", big: c }), "Write the small letter.", `대문자 ${c}의 소문자를 떠올려 써요`, c); } },
  { d: 5, g: () => { const w = rp(ABCU.filter((x) => !["yo-yo", "juice", "umbrella"].includes(x[1]))); return E(trace(w[0], "", "", { t: "trace:ehfirst", big: "🎧" }), "Listen and write the first letter.", "낱말을 듣고 첫 글자를 소문자로 써요", cap(w[1]) + "."); } },
  { d: 5, g: () => { const c = rp([...new Set(ABCU.map((x) => x[0]))].filter((x) => ABCU.filter((y) => y[0] === x).length > 1)), ws = WD.filter((x) => x[1][0] === c).map((x) => x[1]); return E(speak("lv:ehsay", "", ABCU.find((x) => x[0] === c)![1], "en-US", { big: bigL(c.toUpperCase() + c), bk: "html", alt: [...new Set([...ws, ...ABCU.filter((x) => x[0] === c).map((x) => x[1])])] }), `Say a word that starts with ${c.toUpperCase()}.`, `${josaL(c.toUpperCase(), "으로/로")} 시작하는 낱말을 하나 떠올려 말해요`); } }
];

// ══════════ 2단계 도전: 단어 ══════════
/** 끝소리가 같은 낱말 무리 */
const RHY: string[][] = [["cat", "hat", "bat"], ["dog", "frog", "log"], ["pig", "wig", "big"], ["sun", "run", "fun"], ["box", "fox"], ["bed", "red"], ["cake", "lake", "snake"], ["star", "car", "jar"], ["bee", "tree", "three"], ["ball", "tall", "wall"], ["moon", "spoon"], ["kite", "white"], ["bear", "pear"], ["duck", "truck"], ["pen", "hen", "ten"], ["king", "ring", "sing"], ["map", "cap", "nap"]];
/** 단서 모으기 [단서 셋(쉬운 영어), 답(그림·낱말), 오답(앞 단서 하나는 맞아요)] */
export const RID: [string, P, P[]][] = [
  ["It is big.|It is gray.|It has a long nose.", ["🐘", "elephant"], [["🐳", "whale"], ["🐻", "bear"], ["🐭", "mouse"]]], ["It is small.|It can fly.|It makes honey.", ["🐝", "bee"], [["🐜", "ant"], ["🐦", "bird"], ["🐸", "frog"]]],
  ["It is a fruit.|It is yellow.|It is long.", ["🍌", "banana"], [["🍋", "lemon"], ["🍎", "apple"], ["🥕", "carrot"]]], ["It is green.|It can jump.|It can swim.", ["🐸", "frog"], [["🐢", "turtle"], ["🐟", "fish"], ["🐰", "rabbit"]]],
  ["It can swim.|It has eight arms.|It is not a fish.", ["🐙", "octopus"], [["🐳", "whale"], ["🐟", "fish"], ["🦆", "duck"]]], ["It has long ears.|It can hop.|It likes carrots.", ["🐰", "rabbit"], [["🐸", "frog"], ["🐶", "dog"], ["🐴", "horse"]]],
  ["It is cold.|It is sweet.|You eat it.", ["🍦", "ice cream"], [["⛄", "snowman"], ["🍰", "cake"], ["🍞", "bread"]]], ["It is in the sky.|You see it at night.|It is big and round.", ["🌕", "moon"], [["☀️", "sun"], ["⭐", "star"], ["☁️", "cloud"]]],
  ["It has four legs.|It is not an animal.|You sit on it.", ["🪑", "chair"], [["🐴", "horse"], ["🐶", "dog"], ["🚲", "bicycle"]]], ["It is long.|You use it on a rainy day.|You open it.", ["☂️", "umbrella"], [["🧦", "sock"], ["📖", "book"], ["🎩", "hat"]]],
  ["It is black and white.|It has four legs.|It looks like a horse.", ["🦓", "zebra"], [["🐼", "panda"], ["🐧", "penguin"], ["🐮", "cow"]]], ["It is a bird.|It can swim.|It cannot fly.", ["🐧", "penguin"], [["🦆", "duck"], ["🐦", "bird"], ["🐳", "whale"]]],
  ["It is red.|It is a fruit.|It is very small.", ["🍓", "strawberry"], [["🍉", "watermelon"], ["🚒", "fire truck"], ["🍌", "banana"]]], ["It has two wheels.|You ride it.|It is not a car.", ["🚲", "bicycle"], [["🚌", "bus"], ["🐴", "horse"], ["🚗", "car"]]]
];
/** 첫 글자 바꾸기 [처음 낱말, 그림, 바꿀 글자, 새 낱말, 새 그림] */
const CHG: [string, string, string, string, string][] = [["cat", "🐱", "h", "hat", "🎩"], ["cat", "🐱", "b", "bat", "🦇"], ["box", "📦", "f", "fox", "🦊"], ["hen", "🐔", "p", "pen", "🖊️"], ["dog", "🐶", "f", "fog", "🌫️"], ["pen", "🖊️", "t", "ten", "🔟"], ["house", "🏠", "m", "mouse", "🐭"], ["sun", "☀️", "r", "run", "🏃"], ["bear", "🐻", "p", "pear", "🍐"], ["bed", "🛏️", "r", "red", "🟥"]];
const ANT: P[] = [["big", "small"], ["hot", "cold"], ["happy", "sad"], ["fast", "slow"], ["tall", "short"], ["up", "down"], ["open", "close"], ["day", "night"], ["new", "old"], ["yes", "no"], ["in", "out"], ["black", "white"]];
/** big · small · tall · short 는 뜻이 비슷해서 서로 오답으로 쓰지 않아요 */
const SIZEW = (x: P) => /^(big|tall)$/.test(x[0]);
/** 두 낱말이 만나 한 낱말 */
const COMP: [string, string, string, string, string][] = [["🌧️", "rain", "bow", "🌈", "rainbow"], ["☀️", "sun", "flower", "🌻", "sunflower"], ["❄️", "snow", "man", "⛄", "snowman"], ["☕", "cup", "cake", "🧁", "cupcake"], ["🧺", "basket", "ball", "🏀", "basketball"], ["🦶", "foot", "ball", "🏈", "football"], ["🍳", "pan", "cake", "🥞", "pancake"]];
/** 색깔이 뚜렷한 낱말(그림 없이 떠올려요) */
const COLW: Record<string, string[]> = { red: ["strawberry", "tomato", "fire truck"], yellow: ["banana", "lemon", "chick"], green: ["frog", "broccoli", "cucumber"], white: ["milk", "snow", "polar bear"], orange: ["carrot", "pumpkin"], black: ["night sky"] };
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
/** 큰 것부터 [영어, 그림] */
const SIZE: P[][] = [[["🐘", "elephant"], ["🐶", "dog"], ["🐜", "ant"]], [["🐳", "whale"], ["🐱", "cat"], ["🐝", "bee"]], [["✈️", "airplane"], ["🚗", "car"], ["🔑", "key"]], [["🏠", "house"], ["🪑", "chair"], ["🥄", "spoon"]], [["🦒", "giraffe"], ["🐰", "rabbit"], ["🐞", "ladybug"]]];
const W4 = WD.filter((x) => /^[a-z]{4,5}$/.test(x[1]) && new Set(x[1]).size >= 3);
const PLU: [string, string, string, string[]][] = [["🐱", "cat", "cats", ["cates", "catses"]], ["🍓", "strawberry", "strawberries", ["strawberrys", "strawberres"]], ["📦", "box", "boxes", ["boxs", "boxies"]], ["🚌", "bus", "buses", ["buss", "busies"]], ["🐶", "dog", "dogs", ["doges", "dogses"]]];
const ends = (t: string) => RHY.find((g) => g.includes(t))!;

const H2: LRow[] = [
  { d: 1, g: () => { const g = rp(RHY), [a, b] = pick(g, 2), o = pick(RHY.filter((x) => x !== g && x[0].slice(-1) !== a.slice(-1)), 2).map((x) => rp(x)); return E({ t: "lv:ehrhy", big: sent(a), bk: "html", opts: sh([b, ...o]), ans: b, en: `${a}, ${b}` }, `Which word rhymes with “${a}”?`, `“${a}”처럼 끝나는 소리가 나는 낱말은?`); }, w: 2 },
  { d: 2, g: () => { const g = rp(RHY.filter((x) => x.length >= 3)), o = rp(rp(RHY.filter((x) => x !== g && x[0].slice(-1) !== g[0].slice(-1)))); return E({ t: "lv:ehrodd", opts: sh([...pick(g, 3), o]), ans: o, en: o }, "Which word does not rhyme?", "끝소리가 다른 낱말 하나를 찾아요"); } },
  { d: 2, g: () => { const x = rp(RID); return E({ t: "lv:ehrid", big: note("🕵️", x[0].split("|")), bk: "html", opts: sh([x[1], ...x[2]]).map(L), ans: L(x[1]), en: x[1][1], x: NR }, "What is it?", "단서 세 개에 모두 맞는 것을 찾아요", x[0].split("|").join(" ")); }, w: 3 },
  { d: 3, g: () => { const x = rp(RID); return hear("lv:ehridh", x[0].split("|").join(" "), "Listen. What is it?", "수수께끼를 끝까지 듣고 맞혀요", sh([x[1], ...x[2]]).map((y) => y[0]), x[1][0], { en: x[1][1] }); }, w: 2 },
  { d: 2, g: () => { const c = rp(CHG); return E({ t: "lv:ehchg", big: `<span class="spic">${c[1]}</span>${sent(`<b>${c[0][0]}</b>${c[0].slice(1)} → <b>${c[2]}</b>${c[0].slice(1)}`)}`, bk: "html", opts: opt(c[4], CHG.map((x) => x[4]), 4), ans: c[4], en: c[3] }, `Change ${c[0][0].toUpperCase()} to ${c[2].toUpperCase()}. What is the new word?`, `${c[0]}의 첫 글자를 ${josaL(c[2], "으로/로")} 바꾸면 무엇이 될까요?`); }, w: 2 },
  { d: 2, g: () => { const a = rp(ANT), f = Math.random() < 0.5, q = a[f ? 0 : 1], r = a[f ? 1 : 0]; return E({ t: "lv:ehant", big: sent(q), bk: "html", opts: opt(r, ANT.filter((x) => x !== a && !(SIZEW(x) && SIZEW(a))).flat(), 3), ans: r, en: `${q}, ${r}` }, `What is the opposite of “${q}”?`, `“${q}”의 반대말은?`); } },
  { d: 2, g: () => { const c = rp(COMP); return E({ t: "lv:ehcomp", big: `<span class="lvgrp"><span class="spic">${c[0]}</span></span>${sent(`${c[1]} + ${c[2]}`)}`, bk: "html", opts: opt(c[3], [...COMP.map((x) => x[3]), "🌙", "🐟", "🌳"]), ans: c[3], en: c[4] }, "Put the two words together.", "두 낱말을 이어 읽으면 무엇이 될까요?", `${c[1]}, ${c[2]}.`); } },
  { d: 3, g: () => { const k = rp(["red", "yellow", "green", "white"]), o = pick(Object.keys(COLW).filter((x) => x !== k), 2).map((x) => rp(COLW[x])), a = rp(COLW[k]); return E({ t: "lv:ehcolw", opts: sh([a, ...o]), ans: a, en: `${a}: ${k}` }, `Which one is ${k}?`, `그림이 없어요! 낱말을 읽고 떠올려 봐요. ${{ red: "빨간색", yellow: "노란색", green: "초록색", white: "하얀색" }[k]}인 것은?`); } },
  { d: 3, g: () => { const a = pick(WD.filter((x) => "aftc".includes(x[3])), 4), miss = a[3], three = a.slice(0, 3); return hear("lv:ehmem", three.map((x) => cap(x[1]) + ".").join(" "), "Which one did you not hear?", "세 낱말을 잘 기억해요. 나오지 않은 것은?", sh(a).map((x) => x[0]), miss[0], { en: miss[1] }); } },
  { d: 3, g: () => { const a = R(1, 5), b = R(1, 5), n = a + b; return E({ t: "lv:ehsum", big: sent(`${NUM[a]} + ${NUM[b]} = ?`), bk: "html", opts: opt(NUM[n], NUM.slice(Math.max(1, n - 3), n + 3)), ans: NUM[n], en: `${NUM[a]} and ${NUM[b]} is ${NUM[n]}` }, "Add the numbers.", "수 낱말을 읽고 더해서 영어로 답해요", `${NUM[a]} and ${NUM[b]}.`); } },
  { d: 3, g: () => { const w = rp(PLU), n = R(2, 4); return E({ t: "lv:ehplu", big: `<span class="spic">${w[0].repeat(n)}</span>${sent(`${NUM[n]} ____`)}`, bk: "html", opts: sh([w[2], w[1], w[3][0]]), ans: w[2], en: `${NUM[n]} ${w[2]}`, x: NB }, "Choose the right word.", "여러 개일 때 바르게 쓴 낱말은?"); } },
  { d: 3, g: () => { const i = R(0, 5), back = i > 0 && Math.random() < 0.5, ans = DAYS[back ? i - 1 : i + 1], q = DAYS[i]; return E({ t: "lv:ehday", big: sent(back ? `? → ${q}` : `${q} → ?`), bk: "html", opts: opt(ans, DAYS.filter((x) => x !== q)), ans, long: true, en: back ? `${ans}, ${q}` : `${q}, ${ans}` }, `What day is ${back ? "before" : "after"} ${q}?`, `${["월", "화", "수", "목", "금", "토", "일"][i]}요일의 ${back ? "전날" : "다음 날"}은?`); } },
  { d: 3, g: () => { const k = rp(["a", "f", "c", "t"]), nm = { a: "animals", f: "food", c: "clothes", t: "cars and trucks" }[k]!, ko = { a: "동물", f: "먹는 것", c: "옷", t: "탈것" }[k]!, hit = kindW(k).map((x) => x[1]); return E(findall("lv:ehfind", "", hit, pick(WD.filter((x) => "aftc".includes(x[3]) && !kindW(k).includes(x)).map((x) => x[1]), 4), 6, 3), `Read and find all the ${k === "t" ? "things you ride" : nm}.`, `그림이 없어요! 낱말만 읽고 ${ko}을 모두 찾아요`); } },
  { d: 4, g: () => { const s = rp(SIZE); return E(slots("lv:ehsize", "order", "", [null, null, null], s.map((x) => x[1]), []), "Put them in order: big to small.", "낱말을 읽고, 진짜 크기가 큰 것부터 놓아요"); } },
  { d: 4, g: () => { const w = rp(W4), ch = [...w[1]]; let m = sh(ch).join(""); for (let i = 0; i < 9 && m === w[1]; i++) m = sh(ch).join(""); return E({ t: "lv:ehmix", big: sent([...m].join(" ")), bk: "html", opts: opt(w[0], W4.filter((x) => [...x[1]].sort().join() !== [...ch].sort().join()).map((x) => x[0])), ans: w[0], en: w[1] }, "Mixed letters! What word is it?", "뒤섞인 글자를 바르게 놓으면 어떤 낱말일까요?"); } },
  { d: 4, g: () => { const w = rp(W4), ch = [...w[1]]; return E(slots("lv:ehspell", "tiles", "", ch.map(() => null), ch, pick(AZ.filter((c) => !ch.includes(c)), 2), { big: "🎧" }), "Listen and spell the word.", "그림 없이 듣고 낱말을 만들어요", `${cap(w[1])}. ${cap(w[1])}.`); }, w: 2 },
  { d: 4, g: () => { const w = rp(W4), ch = [...w[1]], ks = sh(ch.map((_, i) => i)).slice(0, 2).sort((a, b) => a - b); return E(slots("lv:ehmiss2", "tiles", "", ch.map((c, i) => (ks.includes(i) ? null : c)), ks.map((i) => ch[i]), pick(AZ.filter((c) => !ch.includes(c)), 2), { big: w[0] }), "Fill in the two missing letters.", "그림에 맞게 빈칸 두 개를 채워요"); } },
  { d: 5, g: () => { const w = rp(CVC); return E(trace(w[1], "", "", { big: "🎧", t: "trace:ehdict" }), "Listen and write the word.", "낱말을 듣고 스스로 써요", `${cap(w[1])}. ${cap(w[1])}.`); }, w: 2 },
  { d: 5, g: () => { const w = rp([["🐶", "dogs"], ["🐱", "cats"], ["🍎", "apples"], ["⭐", "stars"], ["🐝", "bees"], ["🐸", "frogs"], ["🚗", "cars"]] as P[]), n = R(2, 5); return E(speak("lv:ehsayn", "", `${NUM[n]} ${w[1]}`, "en-US", { big: w[0].repeat(n), alt: [`${n} ${w[1]}`] }), "How many? Say it in English.", "몇 개인지 세어 ‘two dogs’처럼 말해요"); } }
];

// ══════════ 3단계 도전: 문장 ══════════
/** 긴 문장 [한국어, 영어, 오답 둘(한두 군데만 달라요), 그림] */
const LONG: [string, string, [string, string], string][] = [
  ["나는 빨간 사과를 두 개 먹었어요.", "I ate two red apples.", ["I ate two green apples.", "I ate red two apples."], "🍎"], ["내 강아지는 작고 하얘요.", "My dog is small and white.", ["My dog is big and white.", "Your dog is small and white."], "🐶"],
  ["나는 고양이를 좋아하지 않아요.", "I don't like cats.", ["I like cats.", "Do you like cats?"], "🐱"], ["그는 빨리 달릴 수 있어요.", "He can run fast.", ["She can run fast.", "He can't run fast."], "🏃"],
  ["우리는 공원에서 놀아요.", "We play in the park.", ["They play in the park.", "We play at home."], "🌳"], ["나는 매일 이를 닦아요.", "I brush my teeth every day.", ["I wash my hands every day.", "He brushes his teeth every day."], "🦷"],
  ["고양이가 침대 아래에서 자고 있어요.", "The cat is sleeping under the bed.", ["The cat is sleeping on the bed.", "The cat is eating under the bed."], "🐱"], ["우리 언니는 노래를 잘해요.", "My sister sings well.", ["My brother sings well.", "My sister dances well."], "🎤"],
  ["나는 배가 고프지만 졸리지 않아요.", "I am hungry, but I am not sleepy.", ["I am sleepy, but I am not hungry.", "I am hungry and sleepy."], "🍽️"], ["나무에 새 세 마리가 있어요.", "There are three birds in the tree.", ["There is one bird in the tree.", "There are three birds under the tree."], "🌳"],
  ["나는 아침에 우유를 마셔요.", "I drink milk in the morning.", ["I drink milk at night.", "I drink water in the morning."], "🥛"], ["내 생일은 여름이에요.", "My birthday is in summer.", ["My birthday is in winter.", "Her birthday is in summer."], "🎂"],
  ["비가 와서 나는 집에 있어요.", "It is raining, so I stay home.", ["It is raining, so I go out.", "It is sunny, so I stay home."], "🌧️"], ["너는 수영할 수 있니?", "Can you swim?", ["You can swim.", "Can I swim?"], "🏊"],
  ["그녀는 새 가방이 있어요.", "She has a new bag.", ["She has an old bag.", "He has a new bag."], "🎒"], ["코끼리는 쥐보다 커요.", "An elephant is bigger than a mouse.", ["A mouse is bigger than an elephant.", "An elephant is smaller than a mouse."], "🐘"]
];
/** 카드로 만드는 문장 [한국어, 낱말들, 끼어든 카드, 그림] — 순서가 하나뿐이에요 */
const ORD: [string, string[], string, string][] = [
  ["나는 고양이를 좋아하지 않아요.", ["I", "don't", "like", "cats."], "is", "🐱"], ["너는 높이 뛸 수 있니?", ["Can", "you", "jump", "high?"], "am", "🦘"], ["그녀는 책을 읽고 있어요.", ["She", "is", "reading", "a", "book."], "are", "📖"],
  ["나는 빨간 공이 있어요.", ["I", "have", "a", "red", "ball."], "has", "🔴"], ["고양이가 상자 안에 있어요.", ["The", "cat", "is", "in", "a", "box."], "are", "📦"], ["우리는 공원에 가요.", ["We", "go", "to", "the", "park."], "am", "🌳"],
  ["이것은 내 새 가방이에요.", ["This", "is", "my", "new", "bag."], "are", "🎒"], ["나는 물을 마시고 싶어요.", ["I", "want", "to", "drink", "water."], "is", "💧"], ["그는 우리 형이에요.", ["He", "is", "my", "brother."], "are", "👦"], ["아이스크림 좋아하니?", ["Do", "you", "like", "ice cream?"], "is", "🍦"],
  ["우리 엄마는 요리를 잘해요.", ["My", "mom", "cooks", "very", "well."], "are", "👩‍🍳"], ["새는 날 수 있어요.", ["Birds", "can", "fly."], "is", "🐦"]
];
/** 누구 [그림, 알맞은 말, 문장(빈칸), 한국어] */
const PRON: [string, string, string][] = [["👦", "He", "is a boy."], ["👧", "She", "is a girl."], ["👵", "She", "is my grandma."], ["👨‍🚒", "He", "is a firefighter."], ["👸", "She", "is a princess."], ["🐶", "It", "is a dog."], ["🚗", "It", "is a car."], ["👧👦", "They", "are friends."], ["🐱🐱", "They", "are cats."], ["🤴", "He", "is a prince."]];
/** am · is · are */
const BE: [string, string, string][] = [["I ____ happy.", "am", "😊"], ["She ____ my mom.", "is", "👩"], ["We ____ friends.", "are", "👧👦"], ["The dogs ____ big.", "are", "🐶🐶"], ["The cat ____ small.", "is", "🐱"], ["You ____ my friend.", "are", "🤝"], ["He ____ tall.", "is", "👨"], ["I ____ six years old.", "am", "🎂"], ["They ____ cookies.", "are", "🍪🍪"], ["It ____ rainy.", "is", "🌧️"]].map((x) => x as [string, string, string]);
/** 하고 있는 일 [그림, 동사] */
const ING: P[] = [["🏃", "running"], ["🏊", "swimming"], ["😴", "sleeping"], ["💃", "dancing"], ["📖", "reading"], ["🎤", "singing"], ["🎨", "drawing"], ["🚴", "riding a bike"]];
/** 이어 주는 말 [문장(빈칸), 답, 뜻] */
const CONN: [string, string, string][] = [["I like apples, ____ I don't like milk.", "but", "사과는 좋아하지만 우유는 안 좋아해요"], ["I have a cat ____ a dog.", "and", "고양이와 강아지가 있어요"], ["The dog is small, ____ it is strong.", "but", "강아지는 작지만 힘이 세요"], ["Do you want milk ____ juice?", "or", "우유 줄까, 주스 줄까?"], ["I am tired, ____ I go to bed.", "so", "피곤해서 자러 가요"], ["Mom ____ Dad are at home.", "and", "엄마와 아빠가 집에 있어요"], ["Is it a cat ____ a dog?", "or", "고양이니, 강아지니?"], ["It is cold, ____ I wear a coat.", "so", "추워서 외투를 입어요"]];
/** 바르게 쓴 문장(첫 글자는 대문자, 끝에는 문장부호) */
const RIGHT: [string, string, string, string][] = [["😊", "I am happy.", "i am happy.", "I am happy"], ["🐱", "This is a cat.", "this is a cat.", "This is a cat"], ["🏊", "Can you swim?", "can you swim?", "Can you swim"], ["🍎", "I like apples.", "i like apples.", "I like apples"], ["☀️", "It is sunny.", "it is sunny.", "It is sunny"]];
/** 두 문장 읽고 추리하기 [글, 물음, 답, 오답들] */
const INF: [string, string, string, string[]][] = [
  ["Tom has two dogs. Mia has one cat.", "How many pets are there?", "three", ["two", "one", "four"]], ["The bag is red. The hat is blue.", "What is blue?", "the hat", ["the bag", "the ball", "the car"]], ["Amy is six. Ben is five.", "Who is older?", "Amy", ["Ben", "Tom", "Mia"]],
  ["The cat is on the bed. The dog is under the bed.", "What is under the bed?", "the dog", ["the cat", "the ball", "the bag"]], ["Sam likes milk. Lily likes juice.", "Who likes juice?", "Lily", ["Sam", "Tom", "Amy"]], ["It is cold. I see a snowman.", "What season is it?", "winter", ["summer", "spring", "fall"]],
  ["Mia had five apples. She ate two.", "How many apples does she have now?", "three", ["five", "two", "seven"]], ["Ben is taller than Tom. Tom is taller than Sam.", "Who is the shortest?", "Sam", ["Ben", "Tom", "Amy"]]
];
const PETS: P[] = [["🐱", "cat"], ["🐶", "dog"], ["🐰", "rabbit"]];

const H3: LRow[] = [
  { d: 1, g: () => { const x = rp(LONG); return K({ t: "lv:ehlong", big: x[3], sub: `${koBox(x[0])}영어로 바르게 바꾼 문장은?`, opts: sh([x[1], ...x[2]]), ans: x[1], long: true, en: x[1] }); }, w: 4 },
  { d: 1, g: () => { const x = rp(PRON); return E({ t: "lv:ehpron", big: withPic(x[0], `____ ${x[2]}`), bk: "html", opts: opt(x[1], ["He", "She", "It", "They"]), ans: x[1], en: `${x[1]} ${x[2]}` }, "Choose the right word.", "He 남자 · She 여자 · It 동물이나 물건 · They 여럿"); } },
  { d: 2, g: () => { const x = rp(BE); return E({ t: "lv:ehbe", big: withPic(x[2], x[0]), bk: "html", opts: ["am", "is", "are"], ans: x[1], en: x[0].replace("____", x[1]) }, "Am, is, or are?", "빈칸에 알맞은 말을 골라요"); }, w: 2 },
  { d: 2, g: () => { const x = rp(ING), who = x[1] === "dancing" ? "She" : rp(["He", "She"]); const o = pick(ING.filter((y) => y !== x), 2); return hear("lv:ehing", `${who} is ${x[1]}.`, "Listen. What is happening?", "지금 무엇을 하고 있는지 잘 들어요", sh([x, ...o]).map((y) => y[0]), x[0]); } },
  { d: 2, g: () => { const x = rp(RIGHT); return K({ t: "lv:ehright", big: x[0], sub: "바르게 쓴 문장은? 첫 글자와 끝을 잘 봐요", opts: sh([x[1], x[2], x[3]]), ans: x[1], long: true, x: NB, en: x[1] }); } },
  { d: 2, g: () => { const c = rp(CONN); return K({ t: "lv:ehconn", big: sent(c[0]), bk: "html", sub: `${koBox(c[2])}빈칸에 알맞은 말은?`, opts: ["and", "but", "or", "so"], ans: c[1], en: c[0].replace("____", c[1]) }); }, w: 2 },
  { d: 3, g: () => { const o = rp(OBJS), c = rp(COLS)[0], z = rp(["big", "small"] as const), z2 = z === "big" ? "small" : "big", c2 = rp(COLS.filter((x) => x[0] !== c))[0], o2 = rp(OBJS.filter((x) => x !== o)), a = thing(o, c, z), s = `It is a ${z} ${c} ${o}.`; return E({ t: "lv:ehthing", big: sent(s), bk: "html", opts: sh([a, thing(o, c, z2), thing(o, c2, z), thing(o2, c, z)]), ans: a, en: s }, "Read and choose the picture.", "크기, 색깔, 물건이 모두 맞아야 해요"); }, w: 2 },
  { d: 3, g: () => { const q = posQ(), others = q.ps.filter((x) => x !== q.p), o2 = rp(PETS.filter((x) => x[1] !== q.a[1])); return E({ t: "lv:ehpos", big: q.pic(q.p), bk: "svg", opts: sh([q.say(q.p), q.say(others[0]), q.say(q.p).replace(q.a[1], o2[1])]), ans: q.say(q.p), long: true, en: q.say(q.p) }, "Choose the right sentence.", "누가 어디에 있는지 모두 맞는 문장은?"); } },
  { d: 3, g: () => { const x = rp(INF); return E({ t: "lv:ehinf", big: story(x[0]), bk: "html", opts: sh([x[2], ...x[3]]), ans: x[2], en: x[2] }, x[1], "두 문장을 모두 읽고 생각해요", x[0]); }, w: 3 },
  { d: 3, g: () => { const x = rp(LONG), yes = Math.random() < 0.5; return { ...ox("lv:ehox", `${koBox(x[0])}두 문장의 뜻이 같을까요?`, yes, withPic(x[3], yes ? x[1] : rp(x[2]))), voice: `${x[0]} 두 문장의 뜻이 같을까요? 맞으면 동그라미, 틀리면 엑스를 골라요`, en: x[1] }; } },
  { d: 4, g: () => { const x = rp(ORD); return K(slots("lv:ehord", "order", `${koBox(x[0])}쓰지 않는 카드가 하나 있어요!`, x[1].map(() => null), x[1], [x[2]], { big: x[3], wide: true }), `${x[0]} 낱말 카드로 영어 문장을 만들어요. 쓰지 않는 카드가 하나 있어요`); }, w: 4 },
  { d: 4, g: () => { const x = rp(ORD.filter((y) => y[1].length <= 5)); return E(slots("lv:ehdict", "order", "", x[1].map(() => null), x[1], [], { big: "🎧", wide: true }), "Listen and make the sentence.", "문장을 잘 듣고, 들은 차례대로 카드를 놓아요", x[1].join(" ")); }, w: 2 },
  { d: 4, g: () => { const x = rp(ORD.filter((y) => y[1].length >= 5)), w = x[1], ks = sh(w.map((_, i) => i).slice(1)).slice(0, 2).sort((a, b) => a - b); return K(slots("lv:ehtile2", "tiles", `${koBox(x[0])}빈칸 두 개를 채워요`, w.map((y, i) => (ks.includes(i) ? null : y)), ks.map((i) => w[i]), [x[2]], { big: x[3], wide: true })); } },
  { d: 5, g: () => { const x = rp(BE); return { ...E(trace(x[1], "", "", { big: x[2], t: "trace:ehbe" }), x[0].replace("____", "___"), "am · is · are 가운데 알맞은 말을 생각해서 써요"), voice: "Write am, is, or are." }; } },
  { d: 5, g: () => { const x = rp(LONG.filter((y) => y[1].split(" ").length <= 5)); return K(speak("lv:ehsay3", `${koBox(x[0])}영어로 말해 봐요`, x[1], "en-US", { big: x[3], alt: [x[1].replace("don't", "do not")] })); } }
];

// ══════════ 4단계 도전: 회화 ══════════
/** 그림을 보고 사실대로 대답하기 [그림, 묻는 말, 답, 오답 둘] */
const TRUE_A: [string, string, string, [string, string]][] = [
  ["🐱", "Is it a dog?", "No, it's a cat.", ["Yes, it is.", "No, it's a pig."]], ["🍌", "Is it red?", "No, it's yellow.", ["Yes, it is.", "No, it's blue."]], ["🌧️", "Is it sunny?", "No, it's rainy.", ["Yes, it is.", "No, it's snowy."]], ["😢", "Is she happy?", "No, she's sad.", ["Yes, she is.", "No, she's hungry."]],
  ["🐸", "Can it jump?", "Yes, it can.", ["No, it can't.", "Yes, it is."]], ["🐧", "Can it fly?", "No, it can't.", ["Yes, it can.", "No, it isn't."]], ["🐟", "Can it swim?", "Yes, it can.", ["No, it can't.", "Yes, it is."]], ["🍎🍎🍎", "Are there two apples?", "No, there are three.", ["Yes, there are.", "No, there are five."]], ["🌙", "Is it morning?", "No, it's night.", ["Yes, it is.", "No, it's lunch time."]]
];
/** 빈칸에 묻는 낱말 [묻는 말(빈칸), 대답, 답] */
const WHQ: [string, string, string][] = [["____ is your name?", "I'm Tom.", "What"], ["____ is she?", "She's my aunt.", "Who"], ["____ is my hat?", "It's on the chair.", "Where"], ["____ old are you?", "I'm seven.", "How"], ["____ is your birthday?", "It's in May.", "When"], ["____ is the dog?", "It's in the garden.", "Where"], ["____ is that man?", "He's my teacher.", "Who"], ["____ are you today?", "I'm great!", "How"], ["____ do you go to bed?", "At nine o'clock.", "When"], ["____ do you want?", "I want some water.", "What"], ["____ are you sad?", "Because I lost my toy.", "Why"], ["____ are you happy?", "Because it's my birthday.", "Why"]];
const WHKO: Record<string, string> = { What: "무엇", Who: "누구", Where: "어디", When: "언제", Why: "왜", How: "어떻게 · 얼마나" };
/** 다음에 할 말 [앞 대화 두 줄, 답, 오답 둘] */
const NEXT: [string, string, string, [string, string]][] = [
  ["Can I use your red crayon?", "Sure. Here you are.", "Thank you!", ["I'm six.", "Good night!"]], ["What's wrong?", "I can't find my shoes.", "Let's look for them.", ["Happy birthday!", "They are yummy."]], ["Do you like pizza?", "No, I don't.", "What do you like?", ["Here is your pizza.", "Good morning!"]],
  ["Happy birthday! This is for you.", "Wow! What is it?", "Open it!", ["I'm sorry.", "It's sunny."]], ["I'm cold.", "Do you want my coat?", "Yes, please.", ["It's a cat.", "I'm hot."]], ["Let's play soccer!", "Sorry, I'm sick today.", "Get well soon!", ["Good job!", "Nice to meet you."]], ["Look! It's raining.", "Oh no! My umbrella is at home.", "Let's use my umbrella.", ["Let's go swimming.", "It's very hot."]], ["Where are you going?", "I'm going to the library.", "Can I go with you?", ["It's a book.", "I'm in bed."]]
];
/** 짧은 대화 듣고 답하기 [대화(누가: 말), 물음, 답, 오답] */
const DLG: [string[], string, string, string[]][] = [
  [["Tom: Do you like apples?", "Mia: No, I like grapes."], "What does Mia like?", "🍇", ["🍎", "🍌", "🍓"]], [["Ben: Where is my ball?", "Amy: It's under the chair."], "What is Ben looking for?", "⚽", ["🪑", "🧸", "🎩"]], [["Mom: It's cold today.", "Lily: I will wear my coat."], "What will Lily wear?", "🧥", ["👕", "🩳", "👒"]],
  [["Sam: Let's go to the zoo!", "Mia: Great! I want to see a lion."], "What does Mia want to see?", "🦁", ["🐯", "🐘", "🐵"]], [["Amy: I'm thirsty.", "Tom: Do you want some water?"], "What will Amy drink?", "💧", ["🍞", "🍎", "🧦"]], [["Ben: How do you go to school?", "Lily: I go by bus."], "How does Lily go to school?", "🚌", ["🚗", "🚲", "✈️"]],
  [["Dad: What do you want to be?", "Sam: I want to be a cook."], "What does Sam want to be?", "👨‍🍳", ["👨‍🚒", "👨‍⚕️", "👮"]], [["Mia: Is this your cat?", "Ben: No, my pet is a rabbit."], "What pet does Ben have?", "🐰", ["🐱", "🐶", "🐦"]]
];
/** 네 줄 대화 */
const DL4: [string, string, string, string][] = [
  ["Hello! What's your name?", "I'm Lily. And you?", "I'm Tom. Nice to meet you!", "Nice to meet you, too!"], ["Mom, I'm hungry.", "What do you want to eat?", "I want a sandwich.", "Okay, here you are."], ["Where is my book?", "Is it on the desk?", "No, it isn't.", "Look! It's under the bed!"],
  ["Can you ride a bike?", "No, I can't.", "I can help you.", "Really? Thank you!"], ["Happy birthday, Ben!", "Thank you! What is in the box?", "It's a toy robot.", "Wow! I love robots!"]
];
/** 어울리지 않는 대답 찾기 [묻는 말, 알맞은 대답 셋, 어울리지 않는 대답] */
const NOTA: [string, string[], string][] = [
  ["How are you?", ["I'm good.", "I'm sleepy.", "I'm great!"], "I'm six years old."], ["What do you like?", ["I like dogs.", "I like pizza.", "I like music."], "I go to school."], ["What color is your bag?", ["It's red.", "It's blue.", "It's green."], "It's heavy."],
  ["Where is the cat?", ["In the box.", "On the bed.", "Under the desk."], "It's black."], ["Who is he?", ["He's my dad.", "He's Tom.", "He's my friend."], "He's hungry."], ["What can you do?", ["I can swim.", "I can sing.", "I can dance."], "I am a boy."], ["How is the weather?", ["It's sunny.", "It's windy.", "It's cold."], "It's Monday."]
];
/** 카드로 묻는 말 만들기 [대답, 묻는 말 카드, 끼어든 카드, 한국어] */
const MKQ: [string, string[], string, string][] = [
  ["I'm six years old.", ["How", "old", "are", "you?"], "is", "몇 살이니?"], ["Yes, I can swim.", ["Can", "you", "swim?"], "are", "수영할 수 있니?"], ["It's in the box.", ["Where", "is", "my", "ball?"], "are", "내 공은 어디 있니?"], ["Yes, I like dogs.", ["Do", "you", "like", "dogs?"], "is", "강아지 좋아하니?"],
  ["I'm drawing a cat.", ["What", "are", "you", "doing?"], "is", "뭐 하고 있니?"], ["My name is Mia.", ["What", "is", "your", "name?"], "are", "이름이 뭐니?"], ["It's three o'clock.", ["What", "time", "is", "it?"], "are", "몇 시니?"]
];
/** 이럴 땐 뭐라고 말할까요?(비슷한 말 가운데 가장 알맞은 것) */
const SIT: [string, string, string, [string, string]][] = [
  ["🤒", "친구가 아파서 누워 있어요", "Get well soon!", ["Good job!", "Happy birthday!"]], ["🚪", "친구 방에 들어가기 전에 물어봐요", "Can I come in?", ["Can I go home?", "Can you swim?"]], ["🙉", "말을 잘 못 들어서 다시 듣고 싶어요", "Can you say that again?", ["Be quiet, please.", "I know the answer."]],
  ["🥤", "주스를 더 마시고 싶어요", "Can I have more juice?", ["Do you like juice?", "I don't want juice."]], ["🏆", "친구가 달리기에서 이겼어요", "Congratulations!", ["I'm sorry.", "Get well soon!"]], ["🚻", "수업 중에 화장실에 가고 싶어요", "May I go to the bathroom?", ["May I eat lunch?", "Where is my book?"]], ["👟", "신발 끈을 혼자 못 묶겠어요", "Can you help me?", ["Can I help you?", "Do you like shoes?"]], ["😀", "내가 도와주었더니 친구가 고맙다고 해요", "You're welcome.", ["I'm sorry.", "Goodbye!"]]
];
const line = (s: string) => { const [n, ...r] = s.split(": "); return `<b>${n}:</b> ${r.join(": ")}`; };
const YN: [string, string, string][] = [["🐟", "Can a fish swim?", "Yes"], ["🐘", "Can an elephant fly?", "No"], ["🧊", "Is ice hot?", "No"], ["☀️", "Is the sun hot?", "Yes"], ["🐢", "Is a turtle fast?", "No"], ["🐜", "Is an ant small?", "Yes"], ["🐦", "Can a bird fly?", "Yes"], ["🍋", "Is a lemon blue?", "No"]];
const REF: Record<string, Pos[]> = { 탁자: ["위", "아래", "옆"], 상자: ["안", "위", "옆"] };
const small = (s: string) => s.replace('width="320" height="200"', 'width="150" height="94"');

const H4: LRow[] = [
  { d: 1, g: () => { const x = rp(TRUE_A); return E({ t: "lv:ehtrue", big: say2(x[1], x[0]), bk: "html", opts: sh([x[2], ...x[3]]), ans: x[2], long: true, en: x[2] }, "Look at the picture and answer.", "그림을 잘 보고 사실대로 대답해요", x[1]); }, w: 3 },
  { d: 1, g: () => { const x = rp(SIT); return K({ t: "lv:ehsit", big: x[0], sub: `${x[1]}. 영어로 뭐라고 말할까요?`, opts: sh([x[2], ...x[3]]), ans: x[2], long: true, en: x[2] }); }, w: 2 },
  { d: 2, g: () => { const x = rp(WHQ); return E({ t: "lv:ehwh", big: note("💬", [`A: ${x[0]}`, `B: ${x[1]}`]), bk: "html", opts: opt(x[2], x[2] === "Who" || x[2] === "Where" ? ["When", "Why", "Who", "Where"].filter((w) => w !== x[2]) : Object.keys(WHKO), 4), ans: x[2], en: `${x[0].replace("____", x[2])} ${x[1]}` }, "Choose the question word.", "대답을 먼저 읽고, 무엇을 물었는지 찾아요", x[1]); }, w: 3 },
  { d: 2, g: () => { const x = rp(NOTA); return E({ t: "lv:ehnot", big: say2(x[0]), bk: "html", opts: sh([...x[1], x[2]]), ans: x[2], long: true, en: x[0] }, "Which is not a good answer?", "셋은 알맞은 대답이에요. 어울리지 않는 대답은?", x[0]); }, w: 2 },
  { d: 2, g: () => { const ref = rp(["탁자", "상자"] as const), p = rp(REF[ref]), a = rp(PETS), s = `Where is the ${a[1]}? It's ${POS_EN[p]} the ${ref === "탁자" ? "table" : "box"}.`; return hear("lv:ehwhere", s, "Listen and choose the picture.", "묻고 답하는 말을 끝까지 들어요", sh(REF[ref].map((q) => small(posScene(a[0], q, ref)))), small(posScene(a[0], p, ref))); } },
  { d: 3, g: () => { const x = rp(NEXT); return E({ t: "lv:ehnext", big: note("💬", [`A: ${x[0]}`, `B: ${x[1]}`, "A: ____"]), bk: "html", opts: sh([x[2], ...x[3]]), ans: x[2], long: true, en: x[2] }, "What comes next?", "대화를 읽고, A가 이어서 할 말을 골라요", `${x[0]} ${x[1]}`); }, w: 3 },
  { d: 3, g: () => { const x = rp(DLG); return E({ t: "lv:ehdlg", big: note("👂", x[0].map(line)), bk: "html", opts: sh([x[2], ...x[3]]), ans: x[2], en: x[0].map((y) => y.split(": ")[1]).join(" ") }, x[1], "대화를 읽고 물음에 답해요", x[0].map((y) => y.split(": ")[1]).join(" ")); }, w: 2 },
  { d: 3, g: () => { const x = rp(DLG); return hear("lv:ehdlgh", `${x[0].map((y) => y.split(": ")[1]).join(" ")} ${x[1]}`, x[1], "대화를 끝까지 듣고 물음에 답해요", sh([x[2], ...x[3]]), x[2]); }, w: 2 },
  { d: 3, g: () => { const ws = pick(["What", "Who", "Where", "When", "Why"], 4); return K(match("lv:ehwhm", "묻는 낱말과 뜻을 이어요", ws.map((w) => [w, WHKO[w]] as P))); } },
  { d: 4, g: () => { const x = rp(DL4); return E(slots("lv:ehdord", "order", "", [x[0], null, null, null], x.slice(1), [], { wide: true }), "Put the talk in order.", "네 마디 대화가 자연스럽게 이어지게 놓아요"); }, w: 2 },
  { d: 4, g: () => { const x = rp(MKQ); return E(slots("lv:ehmkq", "order", "", x[1].map(() => null), x[1], [x[2]], { wide: true, big: "🙋" }), `Make the question. A: “${x[0]}”`, `“${x[3]}” 대답을 보고 묻는 말을 만들어요. 쓰지 않는 카드가 하나 있어요`); }, w: 3 },
  { d: 4, g: () => { const x = rp(YN); return E(trace(x[2], "", "", { big: x[0], t: "trace:ehyn" }), x[1], "Yes와 No 가운데 알맞은 대답을 생각해서 써요"); }, w: 2 },
  { d: 5, g: () => { const x = rp(TRUE_A); return E(speak("lv:ehans", "", x[2], "en-US", { big: say2(x[1], x[0]), bk: "html", alt: [x[2].replace(/^(Yes|No), /, ""), x[2].split(",")[0]] }), "Answer the question.", "그림을 보고 영어로 대답해요", x[1]); } },
  { d: 5, g: () => { const x = rp(MKQ); return K(speak("lv:ehask", `${koBox(x[3])}영어로 물어봐요`, x[1].join(" "), "en-US", { big: "🙋", alt: [x[1].join(" ").replace("What is", "What's").replace("Where is", "Where's")] })); }, w: 2 }
];

/** 도전 영어 문제 은행. 5단계(읽기)는 더 긴 문장을 읽는 화면이에요 */
export const ENG_H: LRow[][] = [H1, H2, H3, H4, H4];
export const _lvengH = { BOTH, CNTL, RHY, DAYS, BE, CONN, SIT, plainE, lab };

export const ENG_WAY_H: Record<string, string> = {
  ehbefore: "A부터 노래를 부르다가 그 글자가 나오면 멈춰요. 바로 앞에 부른 글자가 무엇이었나요?", ehbetw: "앞 글자에서부터 노래를 이어 불러 봐요!", ehback: "먼저 앞으로 노래를 불러 순서를 확인하고, 거꾸로 짚어 봐요!", ehgap2: "빈칸은 잠깐 건너뛰지 말고, 노래를 부르며 하나씩 채워요!",
  ehcount: "낱말을 한 글자씩 손가락으로 짚으며 세어 봐요!", ehcase: "대문자를 하나씩 소문자로 바꿔 봐요. b와 d, p와 q를 조심해요!", ehboth: "첫 낱말의 글자를 하나씩 짚으며, 둘째 낱말에도 있는지 찾아요!", ehoddf: "그림마다 영어 이름을 소리 내어 말해 봐요. 첫소리가 다른 것이 있어요!",
  ehsort: "그림의 영어 이름을 먼저 말하고 첫소리를 들어 봐요!", ehmatch: "아는 그림부터 이어요. 영어 이름의 첫소리가 어떤 글자일까요?", ehlast: "낱말을 천천히 말하고, 입이 마지막에 내는 소리를 들어 봐요!", ehcode: "그림마다 첫 글자를 하나씩 적어 봐요. 왼쪽부터 이어 읽어요!", ehord: "‘누가’나 묻는 말이 맨 앞이에요. 마침표가 붙은 카드는 맨 끝이에요!", ehabc: "글자마다 노래에서 어디쯤 나오는지 떠올려 봐요. 가장 먼저 나오는 글자부터 놓아요!", ehdots: "노래를 처음부터 불러서 시작하는 글자까지 와 봐요!", ehsay: "그 글자로 시작하는 동물이나 음식을 떠올려 봐요!",
  ehrhy: "낱말을 소리 내어 읽고 끝소리를 길게 늘여 봐요!", ehrodd: "하나씩 읽으며 끝소리를 견주어 봐요. 셋은 끝이 똑같이 들려요!", ehrid: "보기마다 단서를 하나씩 맞춰 봐요. 하나라도 틀리면 지워요!", ehridh: "🔊를 다시 듣고, 단서에 안 맞는 그림부터 지워요!", ehchg: "뒤쪽 글자는 그대로예요. 새 첫소리를 붙여 읽어 봐요!", ehant: "뜻을 먼저 떠올리고, 그 반대를 한국어로 생각한 다음 영어를 찾아요!",
  ehcomp: "두 낱말의 뜻을 각각 떠올리고, 이어서 빨리 읽어 봐요!", ehcolw: "낱말을 읽고 눈을 감고 진짜 모습을 떠올려 봐요!", ehmem: "🔊를 다시 들으며 나온 그림에 손가락을 올려 봐요!", ehsum: "수 낱말만큼 손가락을 펴고 모두 세어 봐요!", ehplu: "여러 개일 때는 끝이 달라져요. x나 s로 끝나는 낱말은 조금 더 길어져요!", ehday: "한 주의 첫날부터 영어로 차례대로 말해 봐요!", ehfind: "낱말을 하나씩 소리 내어 읽고 그림을 떠올려요!",
  ehsize: "진짜로 옆에 서 있다고 생각해 봐요. 가장 큰 것은 무엇인가요?", ehmix: "글자를 보고 만들 수 있는 낱말을 그림마다 맞춰 봐요. 첫 글자부터 찾아요!", ehspell: "🔊를 다시 듣고, 첫소리부터 하나씩 놓아요!", ehmiss2: "낱말을 천천히 말하며 빈칸 자리의 소리를 찾아요!", ehsayn: "먼저 수를 말하고, 여러 개니까 낱말 끝에 s 소리를 붙여요!",
  ehlong: "세 문장에서 서로 다른 낱말을 찾아, 한국어 문장과 하나씩 맞춰 봐요!", ehpron: "한 명인지 여럿인지, 사람인지 아닌지 먼저 살펴요!", ehbe: "I는 am, 여럿과 you는 are, 나머지 하나는 is와 짝이에요!", ehing: "ing로 끝나는 낱말이 하고 있는 일이에요. 다시 들어 봐요!", ehright: "영어 문장은 큰 글자로 시작하고, 끝에 점이나 물음표가 있어요!", ehconn: "and는 그리고, but은 하지만, or는 또는, so는 그래서예요!",
  ehthing: "크기, 색깔, 물건을 하나씩 따져서 안 맞는 그림을 지워요!", ehpos: "누가 있는지 먼저 보고, 그다음 자리를 나타내는 말을 봐요!", ehinf: "문장을 하나씩 읽고 그림을 그리듯 떠올려 봐요. 물음을 다시 읽어요!", ehox: "한 낱말씩 짚으며 한국어 문장과 견주어요. 한 곳만 달라도 다른 뜻이에요!", ehdict: "🔊를 다시 듣고 첫 낱말부터 하나씩 놓아요!", ehtile2: "빈칸에 카드를 넣어 문장을 끝까지 읽어 봐요!", ehsay3: "‘누가’부터 말하고, 할 일을 이어 말해요!",
  ehtrue: "그림이 물음과 같은지 다른지 먼저 정해요. 다르면 진짜 답을 찾아요!", ehsit: "그때 한국어로는 뭐라고 할까요? 아는 낱말이 있는 보기를 찾아요!", ehwh: "대답이 사람인지, 곳인지, 때인지, 까닭인지 먼저 봐요!", ehnot: "보기마다 물음 뒤에 이어 읽어 봐요. 다른 것을 묻는 말에 대한 대답이 하나 있어요!", ehwhere: "마지막에 나오는 자리 말을 잘 들어요. on 위, in 안, under 아래, next to 옆이에요!", ehnext: "앞의 두 마디를 다시 읽고, 내가 A라면 뭐라고 할지 생각해요!",
  ehdlg: "물음을 먼저 읽고, 그 친구가 한 말을 찾아요!", ehdlgh: "🔊를 다시 듣고, 마지막에 무엇을 묻는지 잘 들어요!", ehwhm: "아는 물음부터 떠올려 봐요. What's this? Who are you? 무엇을 묻는 말이었나요?", ehdord: "물음 뒤에는 대답이 와요. 첫 말의 대답부터 찾아요!", ehmkq: "묻는 낱말이나 Can, Do가 맨 앞이에요. 물음표 카드는 맨 끝이에요!", ehans: "그림을 보고 Yes인지 No인지 먼저 정해요!", ehask: "묻는 낱말부터 시작해요. 무엇은 What, 어디는 Where예요!"
};
