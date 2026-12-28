/**
 * 영어 1~4단계(68단계) — 1 알파벳 · 2 단어 · 3 문장 · 4 회화 (5단계는 동화책 영어 문장 읽기: ui/readAloud.ts)
 * - 단계마다 듣기 · 읽기 · 쓰기 · 말하기가 모두 있어요
 * - 짧은 지시문은 영어로 읽어 주고, 아래에 한국어 도움말(ko)을 함께 보여 줘요
 * - 한국어 문장을 영어로 바꾸는 문제는 한국어로 물어요
 * - 문제 이름: ea… 알파벳 · ew… 단어 · es… 문장 · et… 회화 (도전 문제는 lvengH.ts)
 */
import { R, rp, sh } from "../core/util";
import { UPS, LOWS } from "../data/strokes";
import { countRows, swatch } from "../art/quizArt";
import { DOT_PICS } from "../art/mathArt";
import { INK, posScene, POS_EN, type Pos } from "../art/scene";
import { dots, findall, lab, match, slots, sort, speak, trace } from "./interactive";
import { type LRow, NR, opt, ox, pick, sent, NB, LN } from "./lvkit";
import { josaL } from "../core/hangul";
import { bubble } from "./fun";
import { ECOL, EW } from "./english";
import type { QOut } from "./types";

export type P = [string, string];
export const plainE = (s: string) => s.replace(/<[^>]*>/g, "").trim();
/** 영어 지시문 입히기: sub(영어) · ko(한국어 도움말) · say(지시문 뒤에 더 읽어 줄 말) */
export const E = (q: Partial<QOut> & { t: string }, sub: string, ko: string, say = ""): QOut =>
  ({ big: "", opts: [], ans: "", ...q, sub, voice: [plainE(sub), say].filter(Boolean).join(" "), vlang: "en-US", ko });
/** 듣고 고르기 */
export const hear = (t: string, say: string, sub: string, ko: string, opts: string[], ans: string, o: Partial<QOut> = {}): QOut =>
  E({ t, f: "listen", x: { say, lang: "en-US" }, big: "🎧", opts, ans, en: say, ...o }, sub, ko, say);
/** 한국어로 묻는 문제 */
export const K = (q: Partial<QOut> & { t: string; sub: string }, voice?: string): QOut => ({ big: "", opts: [], ans: "", ...q, voice: voice ?? plainE(q.sub) });
export const an = (w: string) => (/^[aeiou]/.test(w) ? "an" : "a");
export const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
export const L = (x: readonly [string, string, ...unknown[]]) => lab(x[0], x[1]);
export const pics = (es: readonly string[]) => `<span class="lvgrp">${es.map((e) => `<span class="spic">${e}</span>`).join("")}</span>`;
export const withPic = (e: string, s: string) => `<span class="spic">${e}</span>${sent(s)}`;
export const NUM = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const SX = (o: string[], n = 2) => sh(o).slice(0, n);

// ══════════ 1단계: 알파벳 ══════════
/** 글자마다 떠올리기 쉬운 낱말 [글자, 낱말, 그림] */
export const ABC: [string, string, string][] = [
  ["a", "apple", "🍎"], ["a", "ant", "🐜"], ["b", "ball", "⚽"], ["b", "bear", "🐻"], ["b", "bus", "🚌"], ["c", "cat", "🐱"], ["c", "cake", "🎂"], ["d", "dog", "🐶"], ["d", "duck", "🦆"],
  ["e", "egg", "🥚"], ["e", "elephant", "🐘"], ["f", "fish", "🐟"], ["f", "frog", "🐸"], ["g", "grapes", "🍇"], ["g", "gift", "🎁"], ["h", "hat", "🎩"], ["h", "horse", "🐴"],
  ["i", "ice cream", "🍦"], ["j", "juice", "🧃"], ["k", "key", "🔑"], ["k", "kite", "🪁"], ["l", "lion", "🦁"], ["l", "lemon", "🍋"], ["m", "moon", "🌙"], ["m", "monkey", "🐵"],
  ["n", "nose", "👃"], ["o", "octopus", "🐙"], ["o", "orange", "🍊"], ["p", "pig", "🐷"], ["p", "pizza", "🍕"], ["q", "queen", "👸"], ["r", "rabbit", "🐰"], ["r", "robot", "🤖"],
  ["s", "sun", "☀️"], ["s", "star", "⭐"], ["t", "tiger", "🐯"], ["t", "tomato", "🍅"], ["u", "umbrella", "☂️"], ["v", "violin", "🎻"], ["w", "watch", "⌚"], ["w", "whale", "🐳"], ["y", "yo-yo", "🪀"], ["z", "zebra", "🦓"]
];
const abc = () => rp(ABC), others = (c: string) => ABC.filter((x) => x[0] !== c);
const byLetter = (n: number) => { const s = sh([...new Set(ABC.map((x) => x[0]))]).slice(0, n); return s.map((c) => rp(ABC.filter((x) => x[0] === c))); };
/** 헷갈리기 쉬운 소문자 무리 */
export const CONF = ["bdpq", "mnuh", "vwy", "ceoa", "ijl", "tfr"];
const bigL = (c: string) => `<span class="lvletter">${c}</span>`;

const E1: LRow[] = [
  { d: 1, g: () => { const c = rp(UPS); return E(trace(c, "", "", { t: "trace:eaup" }), `Trace the letter ${c}.`, `대문자 ${c} 따라 쓰기`); }, w: 2 },
  { d: 1, g: () => { const c = rp(LOWS); return E(trace(c, "", "", { t: "trace:ealow" }), `Trace the small letter ${c}.`, `소문자 ${c} 따라 쓰기`); }, w: 2 },
  { d: 1, g: () => { const c = rp(UPS); return hear("lv:eahear", c, "Listen and choose the letter.", "잘 듣고 알맞은 대문자를 골라요", opt(c, UPS), c); }, w: 2 },
  { d: 1, g: () => { const c = rp(UPS), yes = Math.random() < 0.5, s = yes ? c : rp(UPS.filter((x) => x !== c)); return { ...ox("lv:eaox", `This is the letter ${s}.`, yes, bigL(c), { enMode: true }), ko: `이 글자는 ${josaL(s, "이에요/예요")}. 맞을까요?` }; } },
  { d: 2, g: () => { const c = rp(UPS); return E(trace(c + c.toLowerCase(), "", "", { t: "trace:pair" }), "Write the big letter and the small letter.", "대문자와 소문자를 나란히 써요", c); } },
  { d: 2, g: () => { const c = rp(LOWS); return hear("lv:eahlow", c.toUpperCase(), "Listen and choose the small letter.", "잘 듣고 알맞은 소문자를 골라요", opt(c, LOWS), c); } },
  { d: 2, g: () => E(match("lv:eacase", "", pick(UPS, 3).map((c) => [c, c.toLowerCase()] as P)), "Match the big and small letters.", "대문자와 소문자를 이어요") },
  { d: 2, g: () => { const c = rp(UPS), l = c.toLowerCase(), near = CONF.find((x) => x.includes(l)); return E({ t: "lv:eaul", big: bigL(c), bk: "html", opts: opt(l, [...new Set([...(near || ""), ...pick(LOWS, 4)])]), ans: l, en: c, x: NB }, "Find the small letter.", `대문자 ${c}의 소문자를 골라요`); } },
  { d: 2, g: () => { const l = rp(LOWS), c = l.toUpperCase(); return E({ t: "lv:ealu", big: bigL(l), bk: "html", opts: opt(c, UPS), ans: c, en: c, x: NB }, "Find the big letter.", `소문자 ${l}의 대문자를 골라요`); } },
  { d: 2, g: () => { const w = abc(), U = w[0].toUpperCase(), s = `${U} is for ${w[1]}.`; return hear("lv:eafor", s, "Listen and choose the picture.", "잘 듣고 알맞은 그림을 골라요", opt(w[2], others(w[0]).map((x) => x[2])), w[2]); } },
  { d: 2, g: () => { const w = abc(), U = w[0].toUpperCase(); return E(speak("lv:easay", "", w[1], "en-US", { big: `${bigL(U + w[0])}<span class="spic">${w[2]}</span>`, bk: "html", alt: [`${U} ${w[1]}`, `${U} is for ${w[1]}`] }), "Say it in English.", "그림을 보고 먼저 영어로 말해 봐요"); }, w: 2 },
  { d: 3, g: () => { const g = rp(CONF), t = rp([...g]), miss = [...g].filter((x) => x !== t); return E(findall("lv:eafind", "", [t, t.toUpperCase()], [...miss, ...miss.map((x) => x.toUpperCase())], 6, 2), `Find big ${t.toUpperCase()} and small ${t}.`, `모양이 비슷해도 속지 말고, ${josaL(t.toUpperCase(), "과/와")} ${josaL(t, "을/를")} 모두 찾아요`); } },
  { d: 3, g: () => { const up = pick(UPS, 3), lo = pick(LOWS.filter((x) => !up.includes(x.toUpperCase())), 3); return E(sort("lv:easort", "", "A B C 대문자", "a b c 소문자", up, lo, 6), "Big letters or small letters?", "대문자와 소문자를 나누어 담아요"); } },
  { d: 3, g: () => { const w = abc(); return E({ t: "lv:eafirst", big: withPic(w[2], "_" + w[1].slice(1)), bk: "html", opts: opt(w[0], LOWS), ans: w[0], en: w[1], x: LN }, "What is the first letter?", "낱말의 첫 글자를 골라요", cap(w[1]) + "."); }, w: 2 },
  { d: 3, g: () => { const w = abc(), U = w[0].toUpperCase(); return E({ t: "lv:eastart", big: bigL(U + w[0]), bk: "html", opts: sh([w, ...byLetter(6).filter((x) => x[0] !== w[0]).slice(0, 2)]).map((x) => lab(x[2], x[1])), ans: lab(w[2], w[1]), en: w[1], x: NR }, `Which one starts with ${U}?`, `${josaL(U, "으로/로")} 시작하는 낱말을 찾아요`); } },
  { d: 3, g: () => E(match("lv:eaabc", "", byLetter(3).map((x) => [x[0].toUpperCase() + x[0], lab(x[2], x[1])] as P)), "Match the letter and the word.", "첫 글자와 낱말을 이어요") },
  { d: 3, g: () => { const i = R(0, 22), q = UPS.slice(i, i + 4); return E({ t: "lv:eanext", big: sent(q.slice(0, 3).join(" → ") + " → ?"), bk: "html", opts: opt(q[3], [q[0], ...UPS.slice(Math.max(0, i - 2), i + 7).filter((x) => !q.slice(1, 3).includes(x))]), ans: q[3], en: q.join(", ") }, "What comes next?", "알파벳 순서에서 다음에 올 글자를 골라요", q.slice(0, 3).join(", ") + "."); } },
  { d: 4, g: () => { const i = R(0, 22), low = Math.random() < 0.5, q = (low ? LOWS : UPS).slice(i, i + 4), k = R(1, 2); return E(slots("lv:eamiss", "tiles", "", q.map((c, j) => (j === k ? null : c)), [q[k]], pick((low ? LOWS : UPS).filter((x) => !q.includes(x)), 2)), "Fill in the missing letter.", "알파벳 노래를 부르며 빠진 글자를 찾아요"); } },
  { d: 4, g: () => { const i = R(0, 22), q = UPS.slice(i, i + 4); return E(slots("lv:eaord", "order", "", [q[0], null, null, null], q.slice(1), []), "Put the letters in ABC order.", "알파벳 순서대로 놓아요"); } },
  { d: 4, g: () => { const p = rp(DOT_PICS), n = p.pts.length, i = R(0, Math.min(8, 26 - n)); return E(dots("lv:eadots", "", p, UPS.slice(i, i + n)), "Connect the dots.", `${UPS[i]}부터 알파벳 순서대로 이으면 그림이 나와요`); } },
  { d: 4, g: () => { const w = abc(); return E(trace(w[0], "", "", { big: w[2], t: "trace:eafirst" }), "Write the first letter.", "그림 낱말의 첫 글자를 소문자로 써요", cap(w[1]) + "."); } },
  { d: 5, g: () => { const c = rp(UPS); return E(trace(c, "", "", { big: "🎧", t: "trace:eahear" }), "Listen and write the big letter.", "잘 듣고 대문자를 써요", c); } }
];

// ══════════ 2단계: 단어 ══════════
export type W4 = (typeof EW)[number];
/** 눈으로 헷갈리는 짝(곰 인형·생쥐…)은 빼고 써요 */
export const WD: W4[] = EW.filter((x) => !["teddy bear", "snowman", "chicken", "rain", "snow", "sea", "cap", "glasses", "foot", "tooth"].includes(x[1]));
const KIND: Record<string, [string, string, string[]]> = { a: ["🐾 animals", "동물", ["a"]], f: ["🍎 food", "먹는 것", ["f", "v", "d"]], t: ["🚦 cars and more", "탈것", ["t"]], c: ["👕 clothes", "옷", ["c"]] };
export const kindW = (k: string) => WD.filter((x) => KIND[k][2].includes(x[3]));
/** 📚 수업에서 그림과 함께 배우는 낱말(src/data/lesson/e.ts) — 문제도 배운 낱말을 더 자주 내요 */
export const LEARN: Record<"a" | "f" | "t" | "c" | "o" | "b", string[]> = {
  a: ["dog", "cat", "rabbit", "lion", "elephant", "monkey", "bear", "pig", "bird"], f: ["apple", "banana", "grapes", "strawberry", "orange", "milk", "egg", "bread", "cake"],
  t: ["car", "bus", "train", "bicycle", "ship", "airplane"], c: ["shirt", "pants", "dress", "socks", "shoes", "gloves"], o: ["house", "book", "ball", "clock", "umbrella", "key", "bed", "pencil", "gift"], b: ["eyes", "ear", "nose", "mouth", "hand"]
};
const WDL = WD.filter((x) => Object.values(LEARN).flat().includes(x[1])), wds = () => (Math.random() < 0.75 ? WDL : WD), wd = () => rp(wds());
/** 같은 무리에서 오답을 고르되, 앞 글자가 같은 것은 빼요(그림만 보고 고르지 않고 낱말을 읽게) */
const wOpt = (w: W4, i: 0 | 1 | 2, n = 4) => { const p = WD.filter((x) => x[1] !== w[1]); return sh([w, ...pick(p, n - 1)]).map((x) => x[i]); };
const SHORT = WD.filter((x) => /^[a-z]{3,4}$/.test(x[1]));
/** 세 글자 낱말(소리 나는 대로 읽어요) */
export const CVC: P[] = [["🐱", "cat"], ["🐶", "dog"], ["🐷", "pig"], ["☀️", "sun"], ["🚌", "bus"], ["🎩", "hat"], ["🛏️", "bed"], ["📦", "box"], ["🦊", "fox"], ["🖊️", "pen"], ["🗺️", "map"], ["☕", "cup"], ["🐜", "ant"], ["🥚", "egg"]];
export const BODY: P[] = [["👀", "eyes"], ["👂", "ears"], ["👃", "nose"], ["👄", "mouth"], ["✋", "hand"], ["🦶", "foot"]];
const ABC26 = [..."abcdefghiklmnoprstuwy"];
const CNT: [string, string, string][] = [["🐶", "dog", "dogs"], ["🐱", "cat", "cats"], ["🍎", "apple", "apples"], ["⭐", "star", "stars"], ["🎈", "balloon", "balloons"], ["🐝", "bee", "bees"], ["🍌", "banana", "bananas"], ["🐸", "frog", "frogs"]];

const E2: LRow[] = [
  { d: 1, g: () => { const w = wd(); return hear("lv:ewhear", w[1], "Listen and choose the picture.", "잘 듣고 알맞은 그림을 골라요", wOpt(w, 0), w[0]); }, w: 2 },
  { d: 1, g: () => { const w = wd(); return E({ t: "lv:ewpic", big: w[0], opts: wOpt(w, 1), ans: w[1], en: w[1] }, "What is this?", "그림에 맞는 영어 낱말을 골라요"); }, w: 2 },
  { d: 1, g: () => { const c = rp(ECOL); return E({ t: "lv:ewcol", big: swatch(c[2], 110), bk: "svg", opts: opt(c[0], ECOL.map((x) => x[0])), ans: c[0], en: c[0] }, "What color is it?", "무슨 색깔인지 영어로 골라요"); } },
  { d: 1, g: () => { const w = wd(), yes = Math.random() < 0.5, o = yes ? w : rp(WD.filter((x) => x !== w)); return { ...ox("lv:ewox", cap(o[1]) + ".", yes, w[0], { enMode: true }), ko: "낱말과 그림이 맞을까요?" }; } },
  { d: 2, g: () => { const w = wd(); return E({ t: "lv:ewread", big: sent(w[1]), bk: "html", opts: wOpt(w, 0), ans: w[0], en: w[1] }, "Read and choose the picture.", "낱말을 읽고 알맞은 그림을 골라요"); }, w: 2 },
  { d: 2, g: () => { const w = rp(SHORT); return hear("lv:ewhw", w[1], "Listen and choose the word.", "잘 듣고 들은 낱말을 골라요", opt(w[1], SHORT.map((x) => x[1])), w[1], { x: { say: w[1], lang: "en-US", nr: 1 } }); } },
  { d: 2, g: () => E(match("lv:ewmatch", "", pick(wds(), 3).map((x) => [x[0], x[1]] as P)), "Match the picture and the word.", "그림과 낱말을 이어요"), w: 2 },
  { d: 2, g: () => { const w = wd(); return K({ t: "lv:ewko", big: sent(w[1]), bk: "html", sub: "이 낱말의 뜻은 무엇일까요?", opts: wOpt(w, 2), ans: w[2], en: w[1] }); } },
  { d: 2, g: () => { const w = wd(); return E(speak("lv:ewsay", "", w[1], "en-US", { big: withPic(w[0], w[1]), bk: "html" }), "Read it out loud.", "먼저 큰 소리로 읽어 봐요"); }, w: 2 },
  { d: 2, g: () => { const b = rp(BODY); return hear("lv:ewbody", `Touch your ${b[1]}!`, "Listen and choose the picture.", "어디를 만지라고 했는지 잘 들어요", opt(b[0], BODY.map((x) => x[0])), b[0]); } },
  { d: 2, g: () => { const n = R(1, 10); return hear("lv:ewnumh", NUM[n], "Listen and choose the number.", "잘 듣고 알맞은 수를 골라요", opt(String(n), Array.from({ length: 10 }, (_, i) => String(i + 1))), String(n), { x: { say: NUM[n], lang: "en-US", ...NB } }); } },
  { d: 3, g: () => { const n = R(1, 10), w = rp(CNT); return E({ t: "lv:ewnum", big: countRows(w[0], n), bk: "html", opts: opt(NUM[n], NUM.slice(Math.max(1, n - 3), n + 4)), ans: NUM[n], en: `${NUM[n]} ${n === 1 ? w[1] : w[2]}` }, "How many?", "몇 개인지 세어 영어로 골라요"); } },
  { d: 3, g: () => { const cs = pick(ECOL.filter((c) => !["white", "gray"].includes(c[0])), 3); return E(match("lv:ewcolm", "", cs.map((c) => [swatch(c[2], 40), c[0]] as P)), "Match the colors and the words.", "색깔과 낱말을 이어요"); } },
  { d: 3, g: () => { const w = rp(SHORT); return E(trace(w[1], "", "", { big: w[0], t: "trace:eword" }), `Write the word. ${w[1]}`, "그림에 맞는 낱말을 따라 써요"); }, w: 2 },
  { d: 3, g: () => { const [a, b] = pick(Object.keys(KIND), 2); return E(sort("lv:ewsort", "", KIND[a][0], KIND[b][0], pick(kindW(a), 3).map(L), pick(kindW(b), 3).map(L), 6), "Sort the words.", `${KIND[a][1]}, ${KIND[b][1]}. 알맞은 바구니에 나누어 담아요`); } },
  { d: 3, g: () => { const k = rp(["a", "f", "c"]), o = pick(Object.keys(KIND).filter((x) => x !== k), 2); return E(findall("lv:ewfind", "", kindW(k).map(L), o.flatMap((x) => pick(kindW(x), 2).map(L)), 6, 3), `Find all the ${KIND[k][0].replace(/^\S+ /, "")}.`, `${KIND[k][1]} 낱말을 모두 찾아요`); } },
  { d: 3, g: () => { const k = rp(["a", "f", "t", "c"]), o = rp(Object.keys(KIND).filter((x) => x !== k)), a = pick(kindW(k), 3), b = rp(kindW(o)); return E({ t: "lv:ewodd", big: "🔎", opts: sh([...a, b]).map(L), ans: L(b), en: b[1] }, "Which one is different?", "나머지와 무리가 다른 하나를 골라요"); } },
  { d: 4, g: () => { const w = rp(CVC), k = R(0, 2), ch = [...w[1]]; return E(slots("lv:ewmiss", "tiles", "", ch.map((c, i) => (i === k ? null : c)), [ch[k]], pick(ABC26.filter((c) => !ch.includes(c)), 2), { big: w[0] }), "Fill in the missing letter.", "빠진 글자를 찾아 낱말을 완성해요", cap(w[1]) + "."); } },
  { d: 4, g: () => { const w = rp(CVC), ch = [...w[1]]; return E(slots("lv:ewspell", "tiles", "", ch.map(() => null), ch, pick(ABC26.filter((c) => !ch.includes(c)), 1), { big: w[0] }), "Spell the word.", "소리를 듣고 글자 카드로 낱말을 만들어요", cap(w[1]) + "."); }, w: 2 },
  { d: 5, g: () => { const w = wd(); return E(speak("lv:ewsayp", "", w[1], "en-US", { big: w[0], alt: [`It's ${an(w[1])} ${w[1]}`, `${an(w[1])} ${w[1]}`] }), "Say it in English.", "그림을 보고 혼자 영어로 말해요"); } }
];

// ══════════ 3단계: 문장(한국어 → 영어) ══════════
/** [한국어, 영어([ ] 안이 바꿔 볼 낱말), 바꾼 낱말 둘, 그림, 그림만 보고 고를 수 있으면 1] */
export const SEN: [string, string, string, string, 0 | 1][] = [
  ["나는 사과를 좋아해요.", "I like [apples].", "bananas|grapes", "🍎", 1], ["나는 강아지를 좋아해요.", "I like [dogs].", "cats|birds", "🐶", 1],
  ["나는 별을 봐요.", "I see a [star].", "tree|car", "⭐", 1], ["나는 새를 봐요.", "I see a [bird].", "bus|ball", "🐦", 1],
  ["나는 공이 있어요.", "I have a [ball].", "book|bag", "⚽", 1], ["나는 연이 있어요.", "I have a [kite].", "key|cake", "🪁", 1],
  ["나는 행복해요.", "I am [happy].", "sad|sleepy", "😊", 1], ["나는 배고파요.", "I am [hungry].", "angry|happy", "🍽️", 0], ["나는 졸려요.", "I am [sleepy].", "hungry|happy", "😴", 1],
  ["나는 여섯 살이에요.", "I am [six] years old.", "five|ten", "🎂", 0],
  ["나는 수영할 수 있어요.", "I can [swim].", "run|fly", "🏊", 1], ["나는 춤출 수 있어요.", "I can [dance].", "swim|draw", "💃", 1],
  ["이것은 책이에요.", "This is a [book].", "box|bed", "📖", 1], ["이것은 내 가방이에요.", "This is my [bag].", "ball|cup", "🎒", 1],
  ["그것은 빨간 자동차예요.", "It is a [red] car.", "blue|green", "🚗", 1], ["바나나는 노란색이에요.", "The banana is [yellow].", "purple|black", "🍌", 1],
  ["사자는 커요.", "The lion is [big].", "small|blue", "🦁", 0], ["쥐는 작아요.", "The mouse is [small].", "big|tall", "🐭", 0], ["해는 뜨거워요.", "The sun is [hot].", "cold|small", "☀️", 0],
  ["고양이가 상자 위에 있어요.", "The cat is [on] the box.", "in|under", "🐱", 0], ["공이 탁자 아래에 있어요.", "The ball is [under] the table.", "on|in", "⚽", 0],
  ["이분은 우리 엄마예요.", "She is my [mom].", "sister|grandma", "👩", 0], ["이분은 우리 아빠예요.", "He is my [dad].", "brother|grandpa", "👨", 0],
  ["나는 우유를 마시고 싶어요.", "I want some [milk].", "water|juice", "🥛", 0], ["우리 함께 놀자!", "Let's [play] together!", "sing|read", "🧸", 0], ["우리 집에 가자!", "Let's go [home]!", "up|out", "🏠", 0],
  ["손을 씻어요.", "Wash your [hands].", "feet|face", "🧼", 0], ["문을 열어 주세요.", "Open the [door], please.", "book|box", "🚪", 0],
  ["비가 와요.", "It is [rainy].", "sunny|snowy", "🌧️", 1], ["눈이 와요.", "It is [snowy].", "rainy|sunny", "❄️", 1],
  ["나는 빵을 먹어요.", "I eat [bread].", "rice|cake", "🍞", 1], ["나는 학교에 가요.", "I go to [school].", "bed|work", "🏫", 0],
  ["나는 노래하는 것을 좋아해요.", "I like to [sing].", "draw|swim", "🎤", 0], ["나는 할머니를 사랑해요.", "I love my [grandma].", "mom|sister", "👵", 0]
];
export const full = (s: string) => s.replace(/[[\]]/g, "");
export const swap = (s: string, w: string) => s.replace(/\[[^\]]*\]/, w);
export const keyOf = (s: string) => s.match(/\[([^\]]*)\]/)![1];
const blankOf = (s: string) => s.replace(/\[[^\]]*\]/, "____");
type Sen = (typeof SEN)[number];
const alts = (s: Sen) => s[2].split("|").map((w) => swap(s[1], w));
/** 뜻이 다른 문장: 문장 틀이 서로 달라 헷갈리지 않아요 */
const otherSen = (s: Sen, n: number) => pick(SEN.filter((x) => x !== s && x[3] !== s[3] && keyOf(x[1]) !== keyOf(s[1])), n);
const koBox = (s: string) => `<b class="lvask ko">“${s}”</b>`;
const SPIC = SEN.filter((x) => x[4]);
/** 색깔 물건(직접 그린 그림) */
export const COLS: P[] = [["red", "#ff5d6c"], ["blue", "#4d8dff"], ["yellow", "#ffd23f"], ["green", "#52b788"], ["pink", "#ff8fb8"], ["purple", "#a77bff"]];
const OBJ: Record<string, (c: string) => string> = {
  ball: (c) => `<circle cx="40" cy="40" r="28" fill="${c}" stroke="${INK}" stroke-width="3"/><path d="M14 34q26 14 52 0" fill="none" stroke="#fff" stroke-width="4"/>`,
  balloon: (c) => `<ellipse cx="40" cy="32" rx="22" ry="26" fill="${c}" stroke="${INK}" stroke-width="3"/><path d="M40 58q-6 8 2 16" fill="none" stroke="${INK}" stroke-width="2"/>`,
  box: (c) => `<path d="M12 32l12-14h44l-12 14z" fill="${c}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M56 32l12-14v34l-12 14z" fill="${c}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M56 32l12-14v34l-12 14z" fill="#000" opacity=".15"/><rect x="12" y="32" width="44" height="34" fill="${c}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`
};
/** big: 큰 것 / small: 작은 것(도전 문제) */
export const thing = (obj: string, col: string, size: "" | "big" | "small" = "") => { const k = size === "small" ? 0.45 : 1, m = 40 * (1 - k); return `<svg viewBox="0 0 80 80" width="72" height="72" role="img" aria-label="${size ? size + " " : ""}${col} ${obj}"><g transform="translate(${m} ${m}) scale(${k})">${OBJ[obj](COLS.find((c) => c[0] === col)![1])}</g></svg>`; };
export const OBJS = Object.keys(OBJ);
const PET: P[] = [["🐱", "cat"], ["🐶", "dog"], ["🐰", "rabbit"], ["🦆", "duck"]];
export const REF = { table: "탁자", box: "상자" } as const;
const REF_P: Record<"table" | "box", Pos[]> = { table: ["위", "아래", "옆"], box: ["안", "위", "옆"] };
const small = (s: string) => s.replace('width="320" height="200"', 'width="150" height="94"');
export const posQ = () => { const a = rp(PET), ref = rp(["table", "box"] as const), ps = REF_P[ref], p = rp(ps), say = (q: Pos) => `The ${a[1]} is ${POS_EN[q]} the ${ref}.`; return { a, ref, ps, p, say, pic: (q: Pos) => posScene(a[0], q, REF[ref]), mini: (q: Pos) => small(posScene(a[0], q, REF[ref])) }; };
const words = (s: string) => full(s).split(" ");

/** a star · the star · my star 는 모두 맞는 말이라, 빈칸이 이런 낱말이면 서로 오답으로 쓰지 않아요 */
const DET = /^(a|an|the|my|some)$/i;

const E3: LRow[] = [
  { d: 1, g: () => { const s = rp(SPIC), o = otherSen(s, 6).filter((x) => x[4]).slice(0, 2); return hear("lv:eshear", full(s[1]), "Listen and choose the picture.", "문장을 잘 듣고 알맞은 그림을 골라요", sh([s[3], ...(o.length < 2 ? pick(SPIC.filter((x) => x[3] !== s[3]), 2) : o).map((x) => x[3])]), s[3]); } },
  { d: 1, g: () => { const s = rp(SEN); return K({ t: "lv:escho", big: s[3], sub: `${koBox(s[0])}영어로 알맞은 문장은?`, opts: sh([full(s[1]), ...otherSen(s, 2).map((x) => full(x[1]))]), ans: full(s[1]), long: true, en: full(s[1]) }); }, w: 2 },
  { d: 2, g: () => { const s = rp(SEN); return K({ t: "lv:eskey", big: s[3], sub: `${koBox(s[0])}한 낱말만 달라요. 알맞은 문장은?`, opts: sh([full(s[1]), ...alts(s)]), ans: full(s[1]), long: true, en: full(s[1]) }); }, w: 2 },
  { d: 2, g: () => { const s = rp(SEN); return K({ t: "lv:esmean", big: withPic("💬", full(s[1])), bk: "html", sub: "이 문장의 뜻은 무엇일까요?", opts: sh([s[0], ...otherSen(s, 2).map((x) => x[0])]), ans: s[0], long: true, en: full(s[1]) }); }, w: 2 },
  { d: 2, g: () => { const s = rp(SEN), yes = Math.random() < 0.5; return { ...ox("lv:esox", `${koBox(s[0])}두 문장의 뜻이 같을까요?`, yes, withPic(s[3], yes ? full(s[1]) : rp(alts(s)))), voice: `${s[0]} 두 문장의 뜻이 같을까요? 맞으면 동그라미, 틀리면 엑스를 골라요`, en: full(s[1]) }; } },
  { d: 2, g: () => { const s = rp(SEN); return E(speak("lv:essay", "", full(s[1]), "en-US", { big: withPic(s[3], full(s[1])), bk: "html" }), "Read it out loud.", s[0]); }, w: 2 },
  { d: 2, g: () => { const n = R(2, 5), w = rp(CNT), m = rp([n - 1, n + 1].filter((x) => x > 0)), o = rp(CNT.filter((x) => x !== w)), s = `I see ${NUM[n]} ${w[2]}.`; return E({ t: "lv:esnum", big: sent(s), bk: "html", opts: sh([w[0].repeat(n), w[0].repeat(m), o[0].repeat(n)]), ans: w[0].repeat(n), en: s }, "Read and choose the picture.", "문장을 읽고 알맞은 그림을 골라요"); } },
  { d: 2, g: () => { const q = posQ(); return hear("lv:espos", q.say(q.p), "Listen and choose the picture.", "어디에 있는지 잘 들어요", sh(q.ps.map(q.mini)), q.mini(q.p)); } },
  { d: 3, g: () => { const s = rp(SEN); return K({ t: "lv:esblank", big: withPic(s[3], blankOf(s[1])), bk: "html", sub: `${koBox(s[0])}빈칸에 알맞은 낱말은?`, opts: sh([keyOf(s[1]), ...s[2].split("|")]), ans: keyOf(s[1]), en: full(s[1]) }); }, w: 2 },
  { d: 3, g: () => { const s = rp(SPIC); return E({ t: "lv:espic", big: s[3], opts: sh([full(s[1]), ...alts(s)]), ans: full(s[1]), long: true, en: full(s[1]) }, "Choose the right sentence.", "그림에 맞는 문장을 골라요"); } },
  { d: 3, g: () => { const obj = rp(OBJS), col = rp(COLS)[0], s = `It is ${an(col)} ${col} ${obj}.`, o = rp(OBJS.filter((x) => x !== obj)), c = pick(COLS.map((x) => x[0]).filter((x) => x !== col), 2), a = thing(obj, col); return E({ t: "lv:escol", big: sent(s), bk: "html", opts: sh([a, thing(obj, c[0]), thing(o, col), thing(o, c[1])]), ans: a, en: s }, "Read and choose the picture.", "색깔과 물건을 모두 살펴요"); } },
  { d: 3, g: () => { const a = pick(SEN.filter((x) => x[0].length <= 13), 12).filter((x, i, l) => l.findIndex((y) => y[1].split(" ").slice(0, 2).join() === x[1].split(" ").slice(0, 2).join()) === i).slice(0, 3); return K(match("lv:esmatch", "뜻이 같은 문장끼리 이어요", a.map((x) => [x[0], full(x[1])] as P))); } },
  { d: 3, g: () => { const w = rp(WD.filter((x) => "aftdo".includes(x[3]) && !["grapes", "milk", "bread", "cheese", "rice", "corn", "ice cream", "scissors", "sheep"].includes(x[1]))), a = an(w[1]); return E({ t: "lv:esan", big: withPic(w[0], `It is ___ ${w[1]}.`), bk: "html", opts: ["a", "an"], ans: a, en: `It is ${a} ${w[1]}.`, x: NB }, "Choose a or an.", "a, e, i, o, u 소리로 시작하는 낱말 앞에는 an을 써요"); } },
  { d: 4, g: () => { const s = rp(SEN.filter((x) => words(x[1]).length <= 4)), w = words(s[1]); return K(slots("lv:esord", "order", `${koBox(s[0])}낱말 카드를 차례대로 놓아요`, w.map(() => null), w, [], { big: s[3], wide: true, voice: `${s[0]} 낱말 카드를 차례대로 놓아 영어 문장을 만들어요` }), `${s[0]} 낱말 카드를 차례대로 놓아 영어 문장을 만들어요`); }, w: 3 },
  { d: 4, g: () => { const s = rp(SEN.filter((x) => words(x[1]).length >= 4)), w = words(s[1]), k = R(0, w.length - 1); return K(slots("lv:estile", "tiles", `${koBox(s[0])}빈칸에 들어갈 낱말 카드는?`, w.map((x, i) => (i === k ? null : x)), [w[k]], pick(["I", "is", "like", "the", "my", "can", "see"].filter((x) => !(DET.test(w[k]) && DET.test(x)) && !w.map((y) => y.toLowerCase()).includes(x.toLowerCase())), 2), { big: s[3], wide: true })); } },
  { d: 5, g: () => { const s = rp(SEN.filter((x) => /^[a-z]{2,4}$/.test(keyOf(x[1])))), k = keyOf(s[1]); return K(trace(k, `${koBox(s[0])}<b class="lvq">${blankOf(s[1])}</b><br>빈칸의 낱말을 써요`, `${s[0]} 빈칸에 들어갈 영어 낱말을 써요`, { big: s[3], t: "trace:eskey" }), `${s[0]} 빈칸에 들어갈 영어 낱말을 써요`); } },
  { d: 5, g: () => { const s = rp(SEN.filter((x) => words(x[1]).length <= 4)); return K(speak("lv:essayk", `${koBox(s[0])}영어로 말해 봐요`, full(s[1]), "en-US", { big: s[3], alt: [full(s[1]).replace(/I am/, "I'm").replace(/It is/, "It's").replace(/She is/, "She's").replace(/He is/, "He's")] })); } }
];

// ══════════ 4단계: 회화(묻고 답하기) ══════════
/** [묻는 말, 뜻, 대답, 어울리지 않는 대답 둘, 그림, 대답의 뜻] */
export const QA: [string, string, string, [string, string], string, string][] = [
  ["How are you?", "잘 지내니?", "I'm good, thank you.", ["It's blue.", "She is my mom."], "😊", "잘 지내, 고마워."],
  ["What's your name?", "이름이 뭐니?", "My name is Mia.", ["I'm five years old.", "It's a ball."], "🙋", "내 이름은 미아야."],
  ["How old are you?", "몇 살이니?", "I'm six years old.", ["I'm fine.", "It's sunny."], "🎂", "여섯 살이야."],
  ["What color is it?", "무슨 색이니?", "It's red.", ["I'm happy.", "Two apples."], "🍎", "빨간색이야."],
  ["What is this?", "이것은 뭐니?", "It's a cat.", ["I'm a boy.", "Yes, I can."], "🐱", "고양이야."],
  ["How many dogs?", "강아지가 몇 마리니?", "Two dogs.", ["I like dogs.", "It's a cat."], "🐶🐶", "두 마리야."],
  ["Do you like ice cream?", "아이스크림 좋아하니?", "Yes, I do.", ["It's a dog.", "I'm seven."], "🍦", "응, 좋아해."],
  ["Can you swim?", "수영할 수 있니?", "Yes, I can.", ["It's my bag.", "I'm Tom."], "🏊", "응, 할 수 있어."],
  ["How is the weather?", "날씨가 어때?", "It's rainy.", ["He's my dad.", "It's a bag."], "🌧️", "비가 와."],
  ["Where is the ball?", "공이 어디 있니?", "It's under the table.", ["It's yellow.", "I like balls."], "⚽", "탁자 아래에 있어."],
  ["Who is she?", "그분은 누구니?", "She's my grandma.", ["It's a book.", "I'm fine."], "👵", "우리 할머니야."],
  ["What do you want?", "무엇을 줄까?", "I want some juice.", ["I'm six.", "Good night!"], "🧃", "주스 주세요."],
  ["How do you feel?", "기분이 어때?", "I'm sad.", ["It's Monday.", "Two cats."], "😢", "슬퍼."],
  ["What are you doing?", "뭐 하고 있니?", "I'm drawing.", ["It's a pencil.", "I'm five."], "🎨", "그림 그리고 있어."],
  ["Let's play!", "같이 놀자!", "Okay!", ["I'm Tom.", "It's red."], "⚽", "좋아!"],
  ["Here you are.", "여기 있어.", "Thank you!", ["Good night!", "I'm sorry."], "🎁", "고마워!"],
  ["Thank you!", "고마워!", "You're welcome.", ["Good morning!", "I'm hungry."], "🙏", "천만에."],
  ["I'm sorry.", "미안해.", "That's okay.", ["Happy birthday!", "It's sunny."], "🙇", "괜찮아."],
  ["Goodbye!", "잘 가!", "See you!", ["Hello!", "I'm fine."], "👋", "또 만나!"],
  ["Nice to meet you.", "만나서 반가워.", "Nice to meet you, too.", ["Good night!", "It's blue."], "🤝", "나도 반가워."],
  ["Are you hungry?", "배고프니?", "Yes, I am.", ["It's a bag.", "I'm Mia."], "🍽️", "응, 배고파."],
  ["What time is it?", "몇 시니?", "It's three o'clock.", ["Three apples.", "I'm three."], "🕒", "세 시야."],
  ["Is this your bag?", "이거 네 가방이니?", "Yes, it is.", ["I'm fine.", "Three bags."], "🎒", "응, 내 거야."],
  ["What day is it?", "무슨 요일이니?", "It's Sunday.", ["I'm six.", "It's a cat."], "📅", "일요일이야."]
];
/** [이럴 때, 영어 말, 어울리지 않는 말 둘, 그림] */
export const SAY: [string, string, [string, string], string][] = [
  ["아침에 선생님을 만났어요", "Good morning!", ["Good night!", "I'm sorry."], "🌅"], ["잠자리에 들어요", "Good night!", ["Good morning!", "Hello!"], "🌙"],
  ["선물을 받았어요", "Thank you!", ["I'm sorry.", "Goodbye!"], "🎁"], ["친구 발을 밟았어요", "I'm sorry.", ["Thank you!", "Let's play!"], "🙇"],
  ["친구와 헤어져요", "Goodbye!", ["Hello!", "Thank you!"], "👋"], ["친구 생일이에요", "Happy birthday!", ["Good night!", "I'm sorry."], "🎂"],
  ["친구와 놀고 싶어요", "Let's play!", ["Good night!", "Goodbye!"], "🧸"], ["물이 마시고 싶어요", "Water, please.", ["Good morning!", "I'm sorry."], "💧"],
  ["도움이 필요해요", "Help me, please.", ["Happy birthday!", "Good night!"], "🙋"], ["친구가 그림을 잘 그렸어요", "Good job!", ["I'm sorry.", "Goodbye!"], "👍"],
  ["새 친구를 처음 만났어요", "Nice to meet you.", ["Good night!", "Goodbye!"], "🤝"], ["친구에게 물건을 건네줘요", "Here you are.", ["Good night!", "I'm sorry."], "🤲"]
];
/** 교실에서 듣는 말 [영어, 뜻, 그림] */
export const CMD: [string, string, string][] = [
  ["Sit down, please.", "앉으세요", "🪑"], ["Open your book.", "책을 펴요", "📖"], ["Wash your hands.", "손을 씻어요", "🧼"], ["Raise your hand.", "손을 들어요", "✋"],
  ["Be quiet, please.", "조용히 해요", "🤫"], ["Listen carefully.", "잘 들어요", "👂"], ["Look at me.", "나를 봐요", "👀"], ["Clap your hands.", "손뼉을 쳐요", "👏"], ["Clean up, please.", "정리해요", "🧹"]
];
const WHO: [string, string][] = [["🧒", "Tom"], ["👧", "Mia"], ["👦", "Ben"], ["👩‍🏫", "Teacher"]];
export const say2 = (q: string, ctx = "") => bubble(rp(WHO), q, ctx);
/** 짧은 대화 세 줄 */
export const DL3: [string, string, string, string][] = [
  ["Hi! What's your name?", "I'm Amy.", "Nice to meet you, Amy!", "👋"], ["Do you want some juice?", "Yes, please.", "Here you are.", "🧃"], ["Let's play ball!", "Okay! Where?", "In the park!", "⚽"],
  ["What is this?", "It's a gift for you.", "Wow! Thank you!", "🎁"], ["How are you?", "I'm sick today.", "Get well soon!", "🤒"], ["Where is my hat?", "It's on the bed.", "Oh, I see it!", "🎩"], ["What time is it?", "It's nine o'clock.", "Oh, bedtime!", "🌙"]
];
/** 기분을 묻는 두 말은 서로의 뜻 · 대답이 되기도 해서 함께 내지 않아요 */
const FEELQ = (x: (typeof QA)[number]) => /^How (are you|do you feel)\?$/.test(x[0]);
const uniqA = QA.filter((x, i, a) => !/^(Yes|Okay|Thank)/.test(x[2]) && a.findIndex((y) => y[2] === x[2]) === i);
const WEA: P[] = [["☀️", "sunny"], ["🌧️", "rainy"], ["❄️", "snowy"], ["☁️", "cloudy"]], FEEL: P[] = [["😊", "happy"], ["😢", "sad"], ["😠", "angry"], ["😴", "sleepy"], ["🤒", "sick"]];
/** 빈칸이 하나뿐인 대답 [묻는 말, 대답(빈칸), 정답, 오답들, 그림] */
const ABL: [string, string, string, string[], string][] = [
  ["What's your name?", "My ____ is Mia.", "name", ["ball", "cat"], "🙋"], ["How old are you?", "I'm ____ years old.", "six", ["red", "fine"], "🎂"], ["Can you swim?", "Yes, I ____.", "can", ["red", "my"], "🏊"],
  ["What is this?", "It's a ____.", "cat", ["six", "happy"], "🐱"], ["Who is she?", "She's my ____.", "grandma", ["red", "rainy"], "👵"], ["What color is it?", "It's ____.", "red", ["six", "mom"], "🍎"],
  ["How is the weather?", "It's ____.", "rainy", ["my", "dog"], "🌧️"], ["What do you want?", "I ____ some juice.", "want", ["am", "is"], "🧃"], ["Where is the ball?", "It's ____ the table.", "under", ["red", "want"], "⚽"], ["Thank you!", "You're ____.", "welcome", ["sorry", "night"], "🙏"]
];

const E4: LRow[] = [
  { d: 1, g: () => { const c = rp(CMD); return hear("lv:etcmd", c[0], "Listen and choose the picture.", "선생님 말을 잘 듣고 알맞은 그림을 골라요", opt(c[2], CMD.map((x) => x[2])), c[2]); } },
  { d: 1, g: () => { const s = rp(SAY); return K({ t: "lv:etsay", big: s[3], sub: `${s[0]}. 영어로 뭐라고 말할까요?`, opts: sh([s[1], ...s[2]]), ans: s[1], en: s[1], long: true }); }, w: 2 },
  { d: 1, g: () => { const [e, a, b] = rp([["🌅", "Good morning!", "Good night!"], ["🌙", "Good night!", "Good morning!"], ["👋", "Hello!", "Good night!"], ["🎂", "Happy birthday!", "Goodbye!"]]), yes = Math.random() < 0.5; return { ...ox("lv:etox", `“${yes ? a : b}”`, yes, e, { enMode: true }), ko: "그림과 어울리는 인사일까요?" }; } },
  { d: 2, g: () => { const q = rp(QA); return E({ t: "lv:etrep", big: say2(q[0], q[4]), bk: "html", opts: sh([q[2], ...q[3]]), ans: q[2], long: true, en: q[2] }, "Choose the right answer.", `“${q[1]}” 알맞은 대답을 골라요`, q[0]); }, w: 3 },
  { d: 2, g: () => { const q = rp(QA); return K({ t: "lv:etmean", big: say2(q[0]), bk: "html", sub: "무슨 뜻일까요?", opts: sh([q[1], ...pick(QA.filter((x) => x !== q && !(FEELQ(x) && FEELQ(q))).map((x) => x[1]), 2)]), ans: q[1], en: q[0] }); } },
  { d: 2, g: () => { const c = rp(CMD); return K({ t: "lv:etcmdm", big: bubble(["👩‍🏫", "Teacher"], c[0]), bk: "html", sub: "선생님이 뭐라고 하셨을까요?", opts: opt(c[1], CMD.map((x) => x[1]), 3), ans: c[1], en: c[0] }); } },
  { d: 2, g: () => { const w = rp(WEA); return E({ t: "lv:etwea", big: w[0], opts: opt(`It's ${w[1]}.`, WEA.map((x) => `It's ${x[1]}.`)), ans: `It's ${w[1]}.`, en: `It's ${w[1]}.` }, "How is the weather?", "날씨가 어때요?"); } },
  { d: 2, g: () => { const w = rp(FEEL); return E({ t: "lv:etfeel", big: w[0], opts: opt(`I'm ${w[1]}.`, FEEL.map((x) => `I'm ${x[1]}.`)), ans: `I'm ${w[1]}.`, en: `I'm ${w[1]}.` }, "How do you feel?", "기분이 어때요?"); } },
  { d: 2, g: () => { const n = R(2, 6), w = rp(CNT), A = (k: number) => `${cap(NUM[k])} ${w[2]}.`; return E({ t: "lv:ethow", big: countRows(w[0], n), bk: "html", opts: sh([A(n), A(n + 1), A(n === 2 ? 4 : n - 1)]), ans: A(n), en: A(n) }, `How many ${w[2]}?`, "몇 개인지 세어서 대답해요"); } },
  { d: 2, g: () => { const q = rp(QA); return E(speak("lv:etans", "", q[2], "en-US", { big: say2(q[0], sent(q[2])), bk: "html" }), "Listen and answer.", `“${q[5]}” 대답을 먼저 읽어 봐요`, q[0]); }, w: 2 },
  { d: 3, g: () => { const q = rp(QA); return hear("lv:ethear", q[0], "Listen and choose the answer.", "묻는 말을 잘 듣고 알맞은 대답을 골라요", sh([q[2], ...q[3]]), q[2], { long: true, en: `${q[0]} ${q[2]}` }); }, w: 2 },
  { d: 3, g: () => { const b = rp(ABL); return E({ t: "lv:etbl", big: say2(b[0], sent(b[1])), bk: "html", opts: sh([b[2], ...b[3]]), ans: b[2], en: b[1].replace("____", b[2]) }, "Choose the missing word.", "대답의 빈칸에 알맞은 낱말을 골라요", b[0]); } },
  { d: 3, g: () => { const no = rp(["How are you?", "How do you feel?"]); return E(match("lv:etmatch", "", pick(uniqA.filter((x) => x[0].length <= 21 && x[0] !== no), 3).map((x) => [x[0], x[2]] as P)), "Match the question and the answer.", "묻는 말과 대답을 이어요"); }, w: 2 },
  { d: 3, g: () => { const s = rp(SAY.filter((x) => x[1].length <= 12)); const w = s[1].replace(/[^a-zA-Z' ]/g, "").split(" "); return K(slots("lv:etbuild", "order", `${s[0]}. 카드를 놓아 영어로 말해요`, w.map(() => null), w, pick(["cat", "red", "book"], 1), { big: s[3], wide: true })); } },
  { d: 4, g: () => { const qs = uniqA.filter((x) => /\?$/.test(x[0])), hd = (x: string) => x.split(" ").slice(0, 2).join(" "), an2 = (x: string) => (x.match(/^(It's|I'm|She's)/) || [x])[0], q = rp(qs), o = pick(qs.filter((x) => hd(x[0]) !== hd(q[0]) && an2(x[2]) !== an2(q[2])), 2); return E({ t: "lv:etq", big: say2(q[2], q[4]), bk: "html", opts: sh([q[0], ...o.map((x) => x[0])]), ans: q[0], long: true, en: `${q[0]} ${q[2]}` }, "Choose the question.", `“${q[5]}” 어떤 말에 대한 대답일까요?`, q[2]); } },
  { d: 4, g: () => { const d = rp(DL3); return E(slots("lv:etord", "order", "", [d[0], null, null], [d[1], d[2]], [], { wide: true, big: d[3] }), "Put the talk in order.", "대화가 이어지게 차례대로 놓아요"); } },
  { d: 4, g: () => { const w = rp([["Hi", "👋", "안녕!"], ["Yes", "👍", "네!"], ["No", "🙅", "아니요!"], ["Bye", "👋", "잘 가!"], ["Okay", "👌", "좋아!"]]); return K(trace(w[0], `“${w[2]}” 영어로 써요 · ${w[0]}`, `${w[2]} 영어로 써요`, { big: w[1], t: "trace:etw" })); } },
  { d: 5, g: () => { const s = rp(SAY); return K(speak("lv:etsays", `${s[0]}. 영어로 말해 봐요`, s[1], "en-US", { big: s[3], alt: s[1] === "I'm sorry." ? ["Sorry", "I am sorry"] : s[1] === "Goodbye!" ? ["Bye", "Bye bye", "See you"] : s[1] === "Thank you!" ? ["Thanks"] : [] })); } },
  { d: 5, g: () => { const q = rp(uniqA.filter((x) => x[2].split(" ").length >= 3 && x[2].split(" ").length <= 5)), w = q[2].split(" "); return E(slots("lv:etmake", "order", "", w.map(() => null), w, [], { wide: true, big: q[4] }), q[0], `“${q[5]}” 낱말 카드로 대답을 만들어요`); } }
];

/** 5단계는 동화책 읽기라 문제로는 4단계를 써요(주제 놀이 등에서 5단계를 부를 때) */
export const ENG: LRow[][] = [E1, E2, E3, E4, E4];

/** 문제마다 푸는 방법(선생님 힌트) — 답은 말하지 않아요 */
export const ENG_WAY: Record<string, string> = {
  eahear: "🔊를 다시 듣고 입으로 따라 말해 봐요. 알파벳 노래를 부르며 그 소리가 나오는 곳에서 멈춰요!", eahlow: "먼저 대문자를 떠올려 봐요. 그다음 짝이 되는 작은 글자를 찾아요!", eacase: "모양이 똑같이 생긴 짝부터 먼저 이어 봐요!",
  eaul: "대문자를 손가락으로 써 보고, 작게 줄이면 어떤 모양일지 생각해요!", ealu: "작은 글자의 이름을 소리 내어 말해 봐요. 이름이 같은 큰 글자를 찾아요!", eafor: "낱말의 맨 앞소리를 잘 들어 봐요. 그림의 영어 이름을 하나씩 말해 봐요!",
  easay: "선생님 소리를 다시 듣고, 입을 크게 벌려 똑같이 말해 봐요!", eafind: "동그라미가 왼쪽인지 오른쪽인지, 막대가 위인지 아래인지 꼼꼼히 봐요!", easort: "키가 크고 네모 칸을 꽉 채우면 대문자, 작고 둥글면 소문자가 많아요!",
  eafirst: "낱말을 천천히 말해 봐요. 입에서 맨 처음 나오는 소리는 어떤 글자일까요?", eastart: "그림의 이름을 하나씩 읽고, 맨 앞 글자만 살펴봐요!", eaabc: "그림의 영어 이름을 말하고 첫 글자를 찾아 이어요!", eanext: "알파벳 노래를 앞에서부터 불러 봐요. 다음에 저절로 나오는 글자예요!",
  eamiss: "앞 글자부터 노래하듯 읽다가, 빈칸에서 나오는 글자를 찾아요!", eaord: "첫 글자에서부터 알파벳 노래를 이어 불러 봐요!", eadots: "알파벳 노래를 부르며 다음 글자를 하나씩 찾아요!",
  ewhear: "🔊를 다시 듣고, 그림을 하나씩 영어로 말해 보며 견주어 봐요!", ewpic: "그림의 이름을 영어로 말해 봐요. 맨 앞 글자가 같은 낱말을 먼저 찾아요!", ewcol: "그 색의 물건을 떠올려 봐요. 사과, 바나나, 나뭇잎은 영어로 무슨 색인가요?", ewread: "첫 글자 소리부터 천천히 이어서 읽어 봐요!",
  ewhw: "🔊를 다시 듣고, 첫소리와 끝소리가 모두 같은 낱말을 찾아요!", ewmatch: "아는 낱말부터 먼저 이으면 남은 것도 쉬워져요!", ewko: "낱말을 소리 내어 읽으면 어떤 그림이 떠오르나요?", ewsay: "선생님 소리를 다시 듣고 똑같이 말해 봐요!", ewbody: "내 몸을 하나씩 짚으며 영어로 말해 봐요!",
  ewnumh: "one부터 차례로 손가락을 펴며 세어 봐요!", ewnum: "하나씩 짚으며 one, two, three… 하고 세어요!", ewcolm: "아는 색깔부터 먼저 이어 봐요!", ewsort: "낱말을 하나씩 읽고 어느 무리인지 생각해요!", ewfind: "그림을 하나씩 보며 그 무리에 들어가는지 생각해요!", ewodd: "세 가지는 같은 무리예요. 혼자 다른 것을 찾아요!",
  ewmiss: "낱말을 천천히 말하며 빈칸 자리에서 나는 소리를 찾아요!", ewspell: "낱말을 아주 천천히 말해 봐요. 처음, 가운데, 끝소리를 하나씩 찾아요!", ewsayp: "아는 만큼 말해도 좋아요. 첫소리부터 떠올려 봐요!",
  eshear: "문장에서 아는 낱말 하나만 잡아도 그림을 찾을 수 있어요!", escho: "한국어 문장에서 중요한 낱말을 영어로 떠올려 보고, 그 낱말이 있는 문장을 찾아요!", eskey: "세 문장에서 서로 다른 낱말만 견주어 봐요!", esmean: "아는 낱말부터 뜻을 떠올리고, 앞에서부터 이어 봐요!",
  essay: "선생님 소리를 다시 듣고, 낱말을 이어서 말해 봐요!", esnum: "먼저 수 낱말을 읽고, 무엇인지 읽어요!", espos: "on은 위, under는 아래, in은 안, next to는 옆이에요. 어떤 말이 들렸나요?", esblank: "빈칸 자리의 한국어 낱말을 찾고, 영어로 말해 봐요!", espic: "세 문장에서 서로 다른 낱말만 읽어 보고 그림과 맞춰 봐요!",
  escol: "먼저 색깔 낱말을, 그다음 물건 낱말을 읽어요!", esmatch: "문장의 마지막 낱말 뜻을 먼저 찾아봐요!", esan: "낱말의 맨 앞 글자를 봐요. a, e, i, o, u 가운데 하나인가요?", esord: "영어는 ‘누가’가 맨 앞에 와요. 마침표가 붙은 카드는 맨 끝이에요!", estile: "문장을 소리 내어 읽으며 빈칸에서 빠진 말을 찾아요!", essayk: "‘누가’부터 말하고, 아는 낱말을 이어 봐요!",
  etcmd: "선생님 말에서 아는 낱말 하나를 찾아봐요. book, hands 같은 낱말이 들리나요?", etsay: "그때 한국어로는 뭐라고 말하나요? 같은 뜻의 영어를 찾아요!", etrep: "무엇을 묻는지 먼저 생각해요. 이름, 나이, 색깔 가운데 무엇인가요?", etmean: "맨 앞의 묻는 낱말을 봐요. What은 무엇, Who는 누구, Where는 어디예요!", etcmdm: "아는 낱말 하나만 찾아도 뜻을 짐작할 수 있어요!",
  etwea: "하늘에서 무엇이 보이나요? 그림의 날씨를 영어로 떠올려 봐요!", etfeel: "얼굴 표정을 똑같이 지어 봐요. 어떤 기분인가요?", ethow: "하나씩 짚으며 one, two… 하고 세어요!", etans: "대답을 다시 듣고 똑같이 말해 봐요!", ethear: "🔊를 다시 듣고, 무엇을 묻는지 첫 낱말을 잘 들어요!", etbl: "빈칸에 낱말을 하나씩 넣어 소리 내어 읽어 봐요. 어느 것이 자연스럽나요?",
  etmatch: "묻는 말의 첫 낱말을 봐요. How old는 나이, Who는 사람을 물어요!", etbuild: "그때 하는 영어 인사를 떠올리고, 첫 낱말부터 놓아요!", etq: "대답을 읽고, 무엇을 물었을 때 하는 말인지 생각해요!", etord: "첫 말에 대답이 되는 카드를 먼저 놓아요!", etsays: "그때 한국어로 하는 말을 떠올리고 영어로 바꿔 봐요!", etmake: "큰 글자로 시작하는 카드가 맨 앞, 마침표가 붙은 카드가 맨 끝이에요!"
};
