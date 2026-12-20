/**
 * 20단계 영어(영어유치원 수준): 지시문은 영어(en-US)로 읽어 주고, 🇰🇷 버튼으로 한국어 도움말을 들어요.
 * - 파닉스(대·소문자, 첫소리, 단모음 CVC) · 주제 낱말 · 사이트 워드 · 문장 듣기 · 묻고 답하기
 */
import { R, rp, sh } from "../core/util";
import { crowd, posScene, POS_EN, INK, type Pos } from "../art/scene";
import { lab, slots, sort, findall } from "./interactive";
import { type LRow, pick, opt, sent, ox } from "./lvkit";
import type { QOut } from "./types";

const an = (w: string) => (/^[aeiou]/.test(w) ? "an" : "a");
/** 영어 지시문 문제: sub(영어) · voice(영어로 읽기) · ko(한국어 도움) */
const E = (q: QOut, ko: string, say = ""): QOut => ({ ...q, voice: q.voice ?? `${q.sub.replace(/<[^>]*>/g, "")}${say ? " " + say : ""}`, vlang: "en-US", ko });
const UP = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
/** 헷갈리는 소문자 무리 */
const CONF = ["bdpq", "mnu", "vwy", "ceo", "hkn"];
const FAM: [string, string][] = [["👩", "mom"], ["👨", "dad"], ["👶", "baby"], ["👵", "grandma"], ["👴", "grandpa"], ["👦", "brother"], ["👧", "sister"]];
const BODY: [string, string][] = [["👀", "eyes"], ["👂", "ear"], ["👃", "nose"], ["👄", "mouth"], ["✋", "hand"], ["🦶", "foot"], ["🦷", "tooth"]];
const WEATHER: [string, string][] = [["☀️", "sunny"], ["🌧️", "rainy"], ["❄️", "snowy"], ["💨", "windy"], ["☁️", "cloudy"]];
const CLOTHES: [string, string][] = [["👕", "shirt"], ["👟", "shoes"], ["🧦", "socks"], ["🧤", "gloves"], ["🧢", "cap"], ["👗", "dress"], ["👖", "pants"], ["🧣", "scarf"]];
const FEEL: [string, string][] = [["😊", "happy"], ["😢", "sad"], ["😠", "angry"], ["😨", "scared"], ["😴", "sleepy"], ["😲", "surprised"]];
const RIDE: [string, string][] = [["🚗", "car"], ["🚌", "bus"], ["✈️", "airplane"], ["🚲", "bike"], ["🚂", "train"], ["🚢", "ship"], ["🚕", "taxi"], ["🚁", "helicopter"]];
const FOOD: [string, string][] = [["🍎", "apple"], ["🍌", "banana"], ["🥕", "carrot"], ["🥚", "egg"], ["🍞", "bread"], ["🥛", "milk"], ["🍕", "pizza"], ["🧀", "cheese"]];
const ANIM: [string, string][] = [["🐱", "cat"], ["🐶", "dog"], ["🐷", "pig"], ["🐮", "cow"], ["🦆", "duck"], ["🐰", "rabbit"], ["🐻", "bear"], ["🐸", "frog"]];
const THEMES: { k: string; ko: string; w: [string, string][] }[] = [
  { k: "family", ko: "가족", w: FAM }, { k: "body", ko: "몸", w: BODY }, { k: "weather", ko: "날씨", w: WEATHER }, { k: "clothes", ko: "옷", w: CLOTHES },
  { k: "feelings", ko: "기분", w: FEEL }, { k: "transport", ko: "탈것", w: RIDE }, { k: "food", ko: "음식", w: FOOD }, { k: "animals", ko: "동물", w: ANIM }
];
const CVC: [string, string][] = [["🐱", "cat"], ["🐶", "dog"], ["🐷", "pig"], ["☀️", "sun"], ["🚌", "bus"], ["🎩", "hat"], ["🛏️", "bed"], ["📦", "box"], ["🥤", "cup"], ["🦊", "fox"], ["🐔", "hen"], ["🖊️", "pen"]];
const SIGHT = ["I", "the", "is", "can", "like", "see", "my", "go", "you", "and", "it", "we"];
/** 빈칸에 들어갈 사이트 워드가 하나뿐인 문장 */
const SBLANK: [string, string, string[]][] = [
  ["It ___ a dog.", "is", ["see", "can", "my"]], ["I ___ swim.", "can", ["is", "the", "my"]], ["This is ___ bag.", "my", ["is", "can", "see"]],
  ["___ am happy.", "I", ["My", "The", "Is"]], ["I ___ a bird.", "see", ["is", "my", "the"]], ["I ___ apples.", "like", ["is", "my", "the"]],
  ["Look at ___ sun.", "the", ["is", "can", "I"]], ["It is ___ cat.", "a", ["is", "can", "I"]]
];
const NUM = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"];
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const PLURAL: [string, string][] = [["🍎", "apples"], ["🍌", "bananas"], ["🍇", "grapes"], ["🍓", "strawberries"], ["🥕", "carrots"], ["🍪", "cookies"], ["🍊", "oranges"], ["🍩", "donuts"]];
const COUNT: [string, string, "yard" | "pond" | "sea" | "sky" | "room" | "table"][] = [["🐶", "dogs", "yard"], ["🐱", "cats", "yard"], ["🦆", "ducks", "pond"], ["🐟", "fish", "sea"], ["🦋", "butterflies", "sky"], ["🎈", "balloons", "sky"], ["⚽", "balls", "room"], ["🍎", "apples", "table"]];
const EANI: [string, string][] = [["🐱", "cat"], ["🐶", "dog"], ["🐰", "rabbit"], ["🦆", "duck"]];
const POS_REF: Record<"table" | "box", Pos[]> = { table: ["위", "아래", "옆"], box: ["안", "위", "옆"] };
const REF_KO = { table: "탁자", box: "상자" } as const;
/** 색깔 물건(직접 그린 SVG): 공 · 풍선 · 상자 */
const COLS: [string, string][] = [["red", "#ff5d6c"], ["blue", "#4d8dff"], ["yellow", "#ffd23f"], ["green", "#52b788"], ["pink", "#ff8fb8"], ["purple", "#a77bff"]];
const OBJ_SVG: Record<string, (c: string) => string> = {
  ball: (c) => `<circle cx="40" cy="40" r="28" fill="${c}" stroke="${INK}" stroke-width="3"/><path d="M14 34q26 14 52 0" fill="none" stroke="#fff" stroke-width="4"/>`,
  balloon: (c) => `<ellipse cx="40" cy="32" rx="22" ry="26" fill="${c}" stroke="${INK}" stroke-width="3"/><path d="M40 58q-6 8 2 16" fill="none" stroke="${INK}" stroke-width="2"/>`,
  box: (c) => `<path d="M12 32l12-14h44l-12 14z" fill="${c}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M56 32l12-14v34l-12 14z" fill="${c}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M56 32l12-14v34l-12 14z" fill="#000" opacity=".15"/><rect x="12" y="32" width="44" height="34" fill="${c}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M34 32v12" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`
};
const thing = (obj: string, col: string) => `<svg viewBox="0 0 80 80" width="72" height="72" role="img" aria-label="${col} ${obj}">${OBJ_SVG[obj](COLS.find((c) => c[0] === col)![1])}</svg>`;

export const XE: LRow[][] = [
  // 1단계: 대·소문자
  [
    { g: () => { const L = rp([...UP]), yes = Math.random() < 0.5, said = yes ? L : rp([...UP].filter((x) => x !== L)); return { ...ox("lv:eox1", `This is the letter ${said}.`, yes, `<span class="lvletter">${L}</span>`, { enMode: true }), ko: `이 글자는 ${said}예요. 맞으면 ⭕, 틀리면 ❌를 골라요` }; } },
    { g: () => { const up = pick([...UP], 3), lo = pick([..."abcdefghijklmnopqrstuvwxyz"].filter((x) => !up.includes(x.toUpperCase())), 3); return E(sort("lv:esortL", "Big letters or small letters?", "ABC 대문자", "abc 소문자", up, lo, 6), "대문자와 소문자를 나누어 담아요"); } },
    { g: () => { const g = rp(CONF), t = rp([...g]), miss = [...g].filter((x) => x !== t); return E(findall("lv:efindL", `Find all the letter ${t}.`, [t, t.toUpperCase()], [...miss, ...miss.map((x) => x.toUpperCase())], 6, 2), `${t} 글자(대문자·소문자)를 모두 찾아요`); } }
  ],
  // 2단계: 첫소리 · 주제 낱말
  [
    { g: () => { const th = rp(THEMES.filter((x) => x.k !== "feelings" && x.k !== "weather")), w = rp(th.w); return E({ t: "lv:etheme", big: w[0], sub: "What is this?", opts: opt(w[1], th.w.map((x) => x[1])), ans: w[1], en: w[1] }, `${th.ko} 그림이에요. 알맞은 영어 낱말을 골라요`); }, w: 2 },
    { g: () => { const th = rp(THEMES), w = rp(th.w); return E({ t: "lv:ethemeL", f: "listen", x: { say: w[1], lang: "en-US" }, big: "🎧", sub: "Listen and choose the picture.", opts: opt(w[0], th.w.map((x) => x[0])), ans: w[0] }, "잘 듣고 알맞은 그림을 골라요", w[1]); } },
    { g: () => { const POOL = ANIM.concat(FOOD.filter((x) => !["milk", "bread", "cheese"].includes(x[1]))), w = rp(POOL), yes = Math.random() < 0.5, nm = yes ? w[1] : rp(POOL.filter((x) => x[1] !== w[1]))[1]; return { ...ox("lv:eox2", `It is ${an(nm)} ${nm}.`, yes, w[0], { enMode: true }), ko: "그림과 낱말이 맞으면 ⭕, 틀리면 ❌를 골라요" }; } },
    { g: () => { const [a, b] = pick([..."bcdfmpst"], 2); const all = [...ANIM, ...FOOD, ...CLOTHES, ...RIDE, ...CVC]; const A = all.filter((x) => x[1][0] === a), B = all.filter((x) => x[1][0] === b); if (A.length < 2 || B.length < 2) return E(sort("lv:esortF", "Sort by the first sound.", "c", "p", [...new Set(all.filter((x) => x[1][0] === "c").map((x) => lab(x[0], x[1])))], [...new Set(all.filter((x) => x[1][0] === "p").map((x) => lab(x[0], x[1])))], 4), "첫소리가 같은 것끼리 나누어 담아요"); return E(sort("lv:esortF", "Sort by the first sound.", a, b, [...new Set(A.map((x) => lab(x[0], x[1])))], [...new Set(B.map((x) => lab(x[0], x[1])))], 4), "첫소리가 같은 것끼리 나누어 담아요"); } }
  ],
  // 3단계: CVC 단모음 · 사이트 워드
  [
    { g: () => { const w = rp(CVC), v = w[1][1], shown = w[1][0] + "_" + w[1][2]; return E({ t: "lv:evow", big: `<span class="spic">${w[0]}</span>${sent(shown)}`, bk: "html", sub: "Fill in the missing letter.", voice: `Fill in the missing letter. ${w[1]}`, opts: opt(v, [..."aeiou"]), ans: v, en: w[1] }, "빈칸에 들어갈 모음을 골라요"); } },
    { g: () => { const s = rp(SIGHT.filter((x) => x !== "I")); return E({ t: "lv:esight", f: "listen", x: { say: s, lang: "en-US" }, big: "🎧", sub: "Listen and choose the word.", opts: opt(s, SIGHT.filter((x) => x !== "I")), ans: s }, "잘 듣고 들은 낱말을 골라요", s); } },
    { g: () => { const b = rp(SBLANK); return E({ t: "lv:esblank", big: sent(b[0].replace("___", "____")), bk: "html", sub: "Choose the word for the blank.", voice: "Choose the word for the blank.", opts: sh([b[1], ...b[2]]), ans: b[1], en: b[0].replace("___", b[1]) }, "빈칸에 알맞은 낱말을 골라요"); } },
    { g: () => { const w = rp(CVC), yes = Math.random() < 0.5, nm = yes ? w[1] : rp(CVC.filter((x) => x[1] !== w[1]))[1]; return { ...ox("lv:eox3", `This is ${an(nm)} ${nm}.`, yes, w[0], { enMode: true }), ko: "그림과 낱말이 맞으면 ⭕, 틀리면 ❌를 골라요" }; } }
  ],
  // 4단계: 문장 듣기(장면) · 수 세기 · 11~20
  [
    {
      g: () => {
        const a = rp(EANI), ref = rp(["table", "box"] as const), ps = POS_REF[ref], p = rp(ps);
        const s = `The ${a[1]} is ${POS_EN[p]} the ${ref}.`;
        const mk = (q: Pos) => posScene(a[0], q, REF_KO[ref]).replace('width="320" height="200"', 'width="150" height="94"');
        return E({ t: "lv:escene", f: "listen", x: { say: s, lang: "en-US" }, big: "🎧", sub: "Listen and choose the picture.", opts: sh(ps.map(mk)), ans: mk(p), en: s }, "문장을 잘 듣고 알맞은 그림을 골라요", s);
      }, w: 2
    },
    { g: () => { const c = rp(COUNT), n = R(2, 9), big = crowd(c[2], [[c[0], n]], `${n} ${c[1]}`); const A = (k: number) => cap(NUM[k]); return E({ t: "lv:ecount", big, bk: "svg", sub: `How many ${c[1]}?`, opts: sh([A(n), A(n + 1), A(n - 1 || n + 2)]), ans: A(n), en: `${A(n)} ${c[1]}.` }, "몇 개(마리)인지 세어서 알맞은 수를 골라요"); } },
    { g: () => { const n = R(11, 20); return E({ t: "lv:enum20", f: "listen", x: { say: NUM[n], lang: "en-US" }, big: "🎧", sub: "Listen and choose the number.", opts: opt(String(n), Array.from({ length: 10 }, (_, i) => String(i + 11))), ans: String(n) }, "잘 듣고 알맞은 숫자를 골라요", NUM[n]); } },
    { g: () => { const a = rp(EANI), ref = rp(["table", "box"] as const), ps = POS_REF[ref], p = rp(ps), yes = Math.random() < 0.5, q = yes ? p : rp(ps.filter((x) => x !== p)); return { ...ox("lv:eox4", `The ${a[1]} is ${POS_EN[q]} the ${ref}.`, yes, posScene(a[0], p, REF_KO[ref]), { enMode: true }), ko: `그림과 문장이 맞으면 ⭕, 틀리면 ❌를 골라요` }; } }
  ],
  // 5단계: 문장 · 묻고 답하기
  [
    { g: () => { const w = rp(PLURAL), s = `I like ${w[1]}.`; return E({ t: "lv:elike", f: "listen", x: { say: s, lang: "en-US" }, big: "🎧", sub: "Listen and choose the picture.", opts: opt(w[0], PLURAL.map((x) => x[0])), ans: w[0], en: s }, "문장을 잘 듣고 알맞은 그림을 골라요", s); } },
    {
      g: () => {
        const obj = rp(Object.keys(OBJ_SVG)), col = rp(COLS)[0], s = `It is ${an(col)} ${col} ${obj}.`;
        const otherObj = rp(Object.keys(OBJ_SVG).filter((x) => x !== obj)), otherCol = pick(COLS.map((c) => c[0]).filter((c) => c !== col), 2);
        const cand = [thing(obj, col), thing(obj, otherCol[0]), thing(otherObj, col), thing(otherObj, otherCol[1])];
        return E({ t: "lv:ecolobj", big: sent(s), bk: "html", sub: "Read and choose the picture.", voice: `Read and choose the picture. ${s}`, opts: sh(cand), ans: cand[0], en: s }, "문장을 읽고 알맞은 그림을 골라요");
      }
    },
    { g: () => { const f = rp(FEEL.filter((x) => x[1] !== "surprised")), A = (x: string) => `I am ${x}.`; return E({ t: "lv:efeel", big: f[0], sub: "How do you feel?", opts: opt(A(f[1]), FEEL.map((x) => A(x[1])), 3), ans: A(f[1]), long: true, en: A(f[1]) }, "기분이 어때요? 알맞은 대답을 골라요"); } },
    { g: () => { const w = rp(WEATHER), A = (x: string) => `It is ${x}.`; return E({ t: "lv:eweather", big: w[0], sub: "How is the weather?", opts: opt(A(w[1]), WEATHER.map((x) => A(x[1])), 3), ans: A(w[1]), long: true, en: A(w[1]) }, "날씨가 어때요? 알맞은 대답을 골라요"); } },
    { g: () => { const w = rp(PLURAL.slice(0, 4)), n = R(2, 5), yes = Math.random() < 0.5, m = yes ? n : n === 2 ? 3 : n + rp([-1, 1]); const s = `I see ${NUM[m]} ${w[1]}.`; return { ...ox("lv:eox5", s, yes, `<span class="cgrid"><span class="crow">${Array(n).fill(`<i>${w[0]}</i>`).join("")}</span></span>`, { enMode: true }), ko: "그림과 문장이 맞으면 ⭕, 틀리면 ❌를 골라요" }; } },
    { g: () => { const w = rp(PLURAL), ws = ["I", "like", w[1] + "."]; return E(slots("lv:esent2", "order", "Put the words in order.", [null, null, null], ws, [rp(["see", "is", "my"])], { big: w[0], wide: true, voice: `Put the words in order. I like ${w[1]}.`, vlang: "en-US" }), "낱말 카드를 차례대로 놓아 문장을 만들어요"); } }
  ]
];
export const _lv20e = { THEMES, CVC, SBLANK, SIGHT, CONF };
