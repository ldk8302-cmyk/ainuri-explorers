/**
 * 학습지형 문제(3단계)
 * 따라 쓰기 · 줄 긋기 · 순서 맞추기 · 글자 카드 · 분류하기 · 숫자 쓰기 · 모두 찾기 · 듣고 고르기
 * 모든 문제는 레벨(1~5)에 맞는 것만 나와요. 레벨표는 README에 있어요.
 */
import { R, rp, sh } from "../core/util";
import { cho, hasJong, josa } from "../core/hangul";
import { CONS, VOWS, DIGS, UPS } from "../data/strokes";
import { W, SO, AN, ANIM, CATW, catClash } from "./hangul";
import { OBJ } from "./math";
import { EW } from "./english";
import { HABIT, BIRTH, BUG, PLANT, FLOAT, MAG, LIVE, TEMP, LIGHT, FOOD, HOME, GROW, apartRows } from "./science";
import { INSTRS, PLAY, SPN, TEMPC, COLCAT, SAFE, NOTES } from "./arts";
import { INSTR, countRows, shape } from "../art/quizArt";
import type { Cat } from "./common";
import { DINO, EWORD, VEH, dlab, vlab } from "./fun";
import { DIALOGS, QA_PAIRS, HEAR } from "./talk";
import { dinoArt } from "../art/fun";
import { ACT, HERO, type Board, run, runRule, solve } from "./codeKit";
import type { DotPic } from "../art/mathArt";
import type { Fmt, Q, QOut, Subj } from "./types";

export const FMT_NAME: Record<Fmt, string> = {
  mc: "고르기", trace: "따라 쓰기", match: "줄 긋기", order: "순서 맞추기", tiles: "글자 카드", sort: "분류하기",
  keypad: "숫자 쓰기", findall: "모두 찾기", listen: "듣고 고르기", speak: "말하기", dots: "점 잇기", paint: "색칠하기", play: "연주하기", move: "몸으로 해요", code: "명령 놓기", anim: "애니메이션"
};
export const FMT_ICON: Record<Fmt, string> = {
  mc: "👆", trace: "✏️", match: "🔗", order: "🔢", tiles: "🧩", sort: "🧺", keypad: "🔟", findall: "🔍", listen: "👂", speak: "🎤", dots: "⭐", paint: "🖍️", play: "🎹", move: "🤸", code: "🤖", anim: "🎬"
};

export const CNAME: Record<string, string> = {
  "ㄱ": "기역", "ㄴ": "니은", "ㄷ": "디귿", "ㄹ": "리을", "ㅁ": "미음", "ㅂ": "비읍", "ㅅ": "시옷", "ㅇ": "이응", "ㅈ": "지읒", "ㅊ": "치읓", "ㅋ": "키읔", "ㅌ": "티읕", "ㅍ": "피읖", "ㅎ": "히읗",
  "ㅏ": "아", "ㅑ": "야", "ㅓ": "어", "ㅕ": "여", "ㅗ": "오", "ㅛ": "요", "ㅜ": "우", "ㅠ": "유", "ㅡ": "으", "ㅣ": "이"
};
export const NUM_KO = ["영", "일", "이", "삼", "사", "오", "육", "칠", "팔", "구"];
export const NW_KO = ["하나", "둘", "셋", "넷", "다섯", "여섯", "일곱", "여덟", "아홉", "열"];

type G = (d: number) => QOut;
interface Row { f: Fmt; lo: number; hi: number; g: G; w?: number } // w: 더 자주 나오게(기본 1)

export const lab = (e: string, w: string) => `<span class="lab"><span class="le">${e}</span><span class="lw">${w}</span></span>`;

// ── 70단계: 손과 몸으로 하는 형식 ──
/** 색칠하기 칸: d 모양 길 · at 글자 자리 · n 칸에 적힌 글자 */
export interface Reg { d: string; at?: [number, number]; n?: string }
/** 🖍️ 색칠하기. want: 칸마다 칠할 색 번호(free면 마음껏) · over: 칠한 위에 그리는 선(눈 · 무늬) */
export function paint(sub: string, regs: Reg[], pal: [string, string][], want: number[] | null, o: { big?: string; bk?: QOut["bk"]; over?: string; under?: string; ans: string; voice?: string; vb?: string }): QOut {
  return { t: "", f: "paint", x: { regs, pal, want: want || [], over: o.over || "", under: o.under || "", vb: o.vb || "0 0 200 160", ...(want ? {} : { free: 1 }) }, big: o.big || "", bk: o.bk, sub, voice: o.voice, opts: [], ans: o.ans };
}
export interface Pad { s: string; l: string; c: string; e?: string }
/** 누른 차례를 이어 들려줄 소리 말(연주를 마치면 내가 연주한 가락을 다시 들려줘요) */
export const tuneOf = (pads: Pad[], ks: number[], beat = 0): string => {
  const s = ks.map((k) => pads[k].s);
  return s.every((k) => k.startsWith("note:")) ? `seq:${s[0].split(":")[1]}:${beat || 0.26}:${s.map((k) => k.split(":")[2]).join(",")}` : `hits:${beat || 0.3}:${s.map((k) => (k.startsWith("hit:") ? k.slice(4) : "-")).join(",")}`;
};
/** 🎹 연주하기. need: 누를 차례(hide면 들은 뒤 외워서) · free: 마음껏 만들 칸 수 */
export function play(sub: string, pads: Pad[], need: number[] | null, o: { free?: number; hide?: boolean; inst?: string; ans: string; voice?: string; big?: string; bk?: QOut["bk"] }): QOut {
  return { t: "", f: "play", x: { pads, need: need || [], ...(o.free ? { free: o.free } : {}), ...(o.hide ? { hide: 1 } : {}), ...(need ? { inst: o.inst || tuneOf(pads, need, 0.42) } : {}) }, big: o.big || "", bk: o.bk, sub, voice: o.voice, opts: [], ans: o.ans };
}
/** 🤸 몸으로 해요. steps: [그림, 글] · sec: 동작 하나에 걸리는 시간 */
export function move(sub: string, steps: [string, string][], sec: number, o: { ans: string; voice?: string; beat?: string }): QOut {
  return { t: "", f: "move", x: { steps, sec, beat: o.beat || "" }, big: "", sub, voice: o.voice, opts: [], ans: o.ans };
}

/**
 * 🤖 명령 놓기: 명령 카드를 놓고 ▶ 출발을 누르면 주인공이 그대로 움직여요. 목적지에 닿으면 어떤 길이든 정답!
 * max: 놓을 수 있는 칸 · sol: 풀이 하나 · rep: 놓은 명령 전체를 되풀이 · fix: 이미 놓인 명령(틀린 곳을 바꿔요)
 * rule: 색 발판마다 방향 정하기(start 쪽으로 스스로 걸어요) · make: 아이가 판에 놓을 것(나만의 게임)
 */
export interface CodeX { b: Board; cards: string[]; max: number; sol: string[]; rep?: number; fix?: string[]; rule?: string[]; start?: string; make?: ("goal" | "get" | "wall")[]; free?: 1; hint?: string }
export function code(sub: string, x: CodeX, voice?: string): QOut {
  return { t: "", f: "code", x, big: "", sub, voice, opts: [], ans: `${x.b.hero}${x.b.me}>${x.b.goal}w${x.b.wall.join("/")}g${x.b.get.join("/")}${x.sol.join("")}${x.rep || ""}` };
}
/** 🎬 애니메이션. need: 본 차례대로 카드 놓기 · free: 주인공과 무대를 골라 마음껏 n칸 */
export interface AnimX { hero: string; scn: string; acts: string[]; need?: string[]; free?: number; rep?: number }
export function anim(sub: string, x: AnimX, voice?: string): QOut {
  return { t: "", f: "anim", x, big: "", sub, voice, opts: [], ans: x.need ? `${x.hero} ${x.need.join(" ")}` : `${sub} 마음껏 ${x.free}` };
}

// ── 공통 만들기 ──
/** 따라 쓰기. big: 그림(또는 🎧 듣고 쓰기), vlang: 읽어 줄 말의 언어 */
/** 답을 생각해서 쓰는 문제: 따라 쓰는 길에 답이 보이지 않게, 먼저 빈 칸에 써 봐요(👀 길 보기로 길을 켤 수 있어요) */
const BLIND = /^trace:(dict|hhone|hhdictj?|mhtens|ehear|eahear|eafirst|eskey|ehnext|ehlow|ehfirst|ehdict|ehbe|ehyn|mhear[23]?|mnext|mprev|count|mjoin|msum5?|mskip)$/;
export function trace(g: string, sub: string, voice: string, o: { big?: string; t?: string; vlang?: string } = {}): QOut {
  return { t: o.t || "trace", f: "trace", x: BLIND.test(o.t || "") ? { g, blind: true } : { g }, big: o.big || "", sub, voice, vlang: o.vlang, opts: [], ans: g };
}
/** 🎤 말하기: say 를 소리 내어 말하면 정답(alt: 다르게 말해도 되는 것)
 * 말할 내용은 먼저 읽어 주지 않아요 — 아이가 먼저 읽고, 🔊 버튼이나 정답 뒤에 들려주는 소리로 맞는지 확인해요 */
export function speak(t: string, sub: string, sayText: string, lang: "ko-KR" | "en-US", o: { big?: string; bk?: QOut["bk"]; voice?: string; vlang?: string; alt?: string[] } = {}): QOut {
  return { t, f: "speak", x: { say: sayText, lang, alt: o.alt || [] }, big: o.big ?? "", bk: o.bk, sub, voice: o.voice, vlang: o.vlang, opts: [], ans: sayText };
}
export function match(t: string, sub: string, pairs: [string, string][], voice?: string, big = ""): QOut {
  const ord = sh(pairs.map((_, i) => i));
  const L = pairs.map((p) => p[0]), Rr = ord.map((i) => pairs[i][1]);
  const m = pairs.map((_, i) => ord.indexOf(i));
  return { t, f: "match", x: { L, R: Rr, m }, big, sub, voice, opts: [], ans: pairs.map((p) => p[0] + "=" + p[1]).join("|") };
}
/** 순서·글자 카드: slots 의 null 칸을 차례로 채워요 */
export function slots(t: string, f: "order" | "tiles", sub: string, slotsA: (string | null)[], need: string[], extra: string[], o: { big?: string; voice?: string; wide?: boolean; vlang?: string } = {}): QOut {
  const pool = sh([...need, ...extra]);
  return { t, f, x: { slots: slotsA, need, pool, wide: !!o.wide }, big: o.big ?? "", sub, voice: o.voice, vlang: o.vlang, opts: [], ans: need.join(" ") };
}
export function sort(t: string, sub: string, A: string, B: string, a: string[], b: string[], n: number, voice?: string): QOut {
  const k = Math.max(2, Math.min(Math.ceil(n / 2), a.length, b.length));
  const items: [string, number][] = sh([...sh(a).slice(0, k).map((x) => [x, 0] as [string, number]), ...sh(b).slice(0, n - k > b.length ? b.length : Math.max(2, n - k)).map((x) => [x, 1] as [string, number])]);
  return { t, f: "sort", x: { A, B, items }, big: "", sub, voice, opts: [], ans: items.map((i) => i[0] + i[1]).sort().join("|") };
}
export function findall(t: string, sub: string, hit: string[], miss: string[], n: number, nh: number, voice?: string): QOut {
  const h = sh(hit).slice(0, Math.min(nh, hit.length));
  const m = sh(miss).slice(0, n - h.length);
  const cells = sh([...h, ...m]);
  return { t, f: "findall", x: { cells, hit: cells.map((c, i) => (h.includes(c) ? i : -1)).filter((i) => i >= 0) }, big: "", sub, voice, opts: [], ans: h.slice().sort().join("|") };
}
export function keypad(t: string, sub: string, n: number, big: string, voice?: string, bk?: QOut["bk"]): QOut {
  return { t, f: "keypad", x: { n }, big, bk, sub, voice, opts: [], ans: String(n) };
}
/** ⭐ 점 잇기: 수를 차례로 톡톡 누르면 선이 이어지고, 다 이으면 그림이 나타나요 */
export function dots(t: string, sub: string, p: DotPic, labels: string[], voice?: string): QOut {
  return { t, f: "dots", x: { pts: p.pts, labels, name: p.name, e: p.e }, big: "", sub, voice, opts: [], ans: labels.join(" ") + p.name };
}
/** 바구니 이름(아이가 읽기 쉬운 말) */
const BASKET: Record<string, string> = {
  "물": "물속에 살아요", "하늘": "하늘을 날아요", "땅": "땅에서 걸어요", "알": "알을 낳아요", "새끼": "새끼를 낳아요",
  "곤충": "곤충이에요", "곤충아님": "곤충이 아니에요", "과일": "과일", "채소": "채소", "뜨는": "물에 떠요", "가라앉는": "가라앉아요",
  "붙는": "자석에 붙어요", "안붙는": "자석에 안 붙어요", "빛": "스스로 빛나요", "안빛": "빛을 못 내요", "생물": "살아 있어요", "무생물": "살아 있지 않아요",
  "뜨거운": "뜨거워요", "차가운": "차가워요", "따뜻한": "따뜻한 색", "시원한": "시원한 색", "안전": "안전한 행동", "위험": "위험한 행동"
};
/** 카테고리 두 묶음으로 분류 */
export function sortCats(t: string, grp: readonly Cat[], n: number) {
  const [a, b] = sh(grp).slice(0, 2);
  const A = a.items.map((x) => x[1]), B = b.items.map((x) => x[1]);
  const lb = (c: Cat, other: string[]) => c.items.filter((x) => !other.includes(x[1])).map((x) => lab(x[0], x[1]));
  const nm = (c: Cat) => `${c.icon} ${BASKET[c.name] || c.name}`;
  return sort(t, "카드를 알맞은 바구니에 나누어 담아요", nm(a), nm(b), lb(a, B), lb(b, A), n, `${BASKET[a.name] || a.name}, ${BASKET[b.name] || b.name}. 알맞은 바구니에 나누어 담아요`);
}

// ── 한글 ──
const H: Row[] = [
  { f: "trace", lo: 1, hi: 2, g: () => { const c = rp(CONS); return trace(c, `‘${c}’ 글자를 따라 써 봐요`, `${josa(CNAME[c], "을/를")} 따라 써 봐요`); } },
  { f: "trace", lo: 2, hi: 3, g: () => { const c = rp(VOWS); return trace(c, `‘${c}’ 글자를 따라 써 봐요`, `${josa(CNAME[c], "을/를")} 따라 써 봐요`); } },
  { f: "match", lo: 1, hi: 3, g: (d) => { const w = sh(W).slice(0, d >= 3 ? 4 : 3); return match("h:pw", "그림과 낱말을 이어요", w.map((x) => [x[0], x[1]])); } },
  {
    f: "tiles", lo: 2, hi: 4, g: (d) => {
      const w = rp(W.filter((x) => [...x[1]].length >= 2 && [...x[1]].length <= 3));
      const ch = [...w[1]], k = R(0, ch.length - 1);
      const others = sh([...new Set(W.flatMap((x) => [...x[1]]))].filter((c) => c !== ch[k])).slice(0, d >= 3 ? 3 : 2);
      return slots("h:blank", "tiles", "빈칸에 알맞은 글자 카드를 놓아요", ch.map((c, i) => (i === k ? null : c)), [ch[k]], others, { big: w[0], voice: "빈칸에 알맞은 글자를 찾아요" });
    }
  },
  {
    f: "tiles", lo: 4, hi: 5, g: (d) => {
      const w = rp(W.filter((x) => [...x[1]].length >= 2 && [...x[1]].length <= 4));
      const ch = [...w[1]];
      const others = sh([...new Set(W.flatMap((x) => [...x[1]]))].filter((c) => !ch.includes(c))).slice(0, d >= 5 ? 3 : 2);
      return slots("h:dict", "tiles", "🔊 잘 듣고 낱말을 만들어요 (받아쓰기)", ch.map(() => null), ch, others, { big: "🎧", voice: `받아쓰기! ${w[1]}. ${w[1]}` });
    }
  },
  {
    f: "sort", lo: 2, hi: 3, g: (d) => {
      const ks0 = sh(Object.keys(CATW).filter((k) => CATW[k].length >= 3));
      const ks = [ks0[0], ks0.slice(1).find((k) => !catClash(ks0[0], k))!];
      const wo = (k: string) => CATW[k].map((w) => W.find((x) => x[1] === w)).filter(Boolean).map((x) => lab(x![0], x![1]));
      const icon: Record<string, string> = { "과일": "🧺", "동물": "🐾", "탈것": "🛣️", "음식": "🍽️", "학용품": "✏️" };
      return sort("h:cat", `${josa(ks[0], "과/와")} ${josa(ks[1], "으로/로")} 나누어 담아요`, `${icon[ks[0]]} ${ks[0]}`, `${icon[ks[1]]} ${ks[1]}`, wo(ks[0]), wo(ks[1]), d >= 3 ? 6 : 4);
    }
  },
  {
    f: "sort", lo: 4, hi: 5, g: (d) => {
      const last = (w: string) => w[w.length - 1];
      const a = W.filter((x) => hasJong(last(x[1]))), b = W.filter((x) => !hasJong(last(x[1])));
      return sort("h:jong", "마지막 글자에 받침이 있는 낱말과 없는 낱말로 나누어요", "받침 있어요", "받침 없어요", a.map((x) => lab(x[0], x[1])), b.map((x) => lab(x[0], x[1])), d >= 5 ? 6 : 4);
    }
  },
  { f: "match", lo: 3, hi: 4, g: (d) => match("h:snd", "동물과 울음소리를 이어요", sh(ANIM).slice(0, d >= 4 ? 4 : 3).map((x) => [lab(x[0], x[1]), x[2]])) },
  { f: "match", lo: 4, hi: 5, g: (d) => match("h:anto", "뜻이 반대인 말끼리 이어요", sh(AN).slice(0, d >= 5 ? 4 : 3).map((x) => [x[0], x[1]] as [string, string])) },
  {
    f: "order", lo: 4, hi: 5, g: () => {
      const s = rp(SO);
      return slots("h:sent", "order", "낱말 카드를 차례대로 놓아 문장을 만들어요", s.map(() => null), s, [], { wide: true, voice: "낱말 카드를 차례대로 놓아 문장을 만들어요" });
    }
  },
  {
    f: "findall", lo: 2, hi: 4, g: (d) => {
      const by: Record<string, typeof W> = {};
      W.forEach((x) => { const c = cho(x[1][0]); (by[c] ||= []).push(x); });
      const c = rp(Object.keys(by).filter((k) => by[k].length >= 2));
      const hit = by[c].map((x) => lab(x[0], x[1])), miss = W.filter((x) => cho(x[1][0]) !== c).map((x) => lab(x[0], x[1]));
      return findall("h:cho", `‘${c}’ 소리로 시작하는 낱말을 모두 찾아요`, hit, miss, d >= 4 ? 9 : 6, 3, `${josa(CNAME[c], "으로/로")} 시작하는 낱말을 모두 찾아요`);
    }
  }
];

// ── 수학 ──
const SHAPE_N = [0, 3, 4, 5];
const SHAPE_NAME: Record<number, string> = { 0: "동그라미", 3: "세모", 4: "네모", 5: "오각형" };
const dotsCard = (n: number) => `<span class="dotcard">${"●".repeat(n)}</span>`;
const M: Row[] = [
  { f: "trace", lo: 1, hi: 2, g: () => { const n = rp(DIGS); const j = josa(NUM_KO[+n], "을/를").slice(NUM_KO[+n].length); return trace(n, `숫자 ${n}${j} 따라 써 봐요`, `숫자 ${NUM_KO[+n]}${j} 따라 써 봐요`); } },
  // ✏️ 숫자 쓰기: 세어서 쓰기 · 듣고 쓰기 · 다음 수 쓰기 · 묶음과 낱개
  { f: "trace", lo: 1, hi: 3, g: () => { const o = rp(OBJ), n = R(1, 9); return trace(String(n), `${josa(o[1], "을/를")} 세어 보고 몇 ${o[2]}인지 숫자로 써요`, `${josa(o[1], "을/를")} 세어 보고 숫자로 써요`, { big: countRows(o[0], n), t: "m:tcnt" }); } },
  { f: "trace", lo: 2, hi: 4, g: (d) => { const n = R(1, d <= 2 ? 10 : 30); return trace(String(n), "잘 듣고 들은 수를 숫자로 써요", n <= 10 ? NW_KO[n - 1] : String(n), { big: "🎧", t: "m:thear" }); } },
  { f: "trace", lo: 2, hi: 5, g: (d) => { const n = R(1, d <= 3 ? 9 : 49), a = n + 1; return trace(String(a), `${n} 다음에 오는 수를 써요`, `${n} 다음에 오는 수를 써요`, { big: `${n} → ?`, t: "m:tnext" }); } },
  { f: "trace", lo: 3, hi: 5, g: () => { const t = R(1, 4), o = R(1, 9), n = t * 10 + o; return trace(String(n), `10개씩 묶음 ${t}개와 낱개 ${o}개는 몇일까요? 숫자로 써요`, `10개씩 묶음 ${t}개와 낱개 ${o}개는 몇일까요? 숫자로 써요`, { big: `📦×${t} + ●×${o}`, t: "m:ttens" }); } },
  {
    f: "keypad", lo: 1, hi: 3, g: (d) => {
      const o = rp(OBJ), n = R(d === 1 ? 2 : 4, d === 1 ? 7 : d === 2 ? 12 : 16);
      return keypad("m:cnt", `${josa(o[1], "은/는")} 모두 몇 ${o[2]}일까요? 숫자를 눌러요`, n, countRows(o[0], n), undefined, "html");
    }
  },
  {
    f: "keypad", lo: 3, hi: 5, g: (d) => {
      const plus = Math.random() < 0.55;
      let a = R(2, d >= 5 ? 15 : 9), b = R(1, d >= 5 ? 9 : 6);
      if (!plus && b > a) [a, b] = [b, a];
      const n = plus ? a + b : a - b;
      return keypad("m:calc", "계산해서 답을 숫자로 써요", n, `${a} ${plus ? "+" : "−"} ${b} = ?`, `${a} ${plus ? "더하기" : "빼기"} ${josa(String(b), "은/는")} 얼마일까요?`, "expr");
    }
  },
  {
    f: "order", lo: 2, hi: 5, g: (d) => {
      const k = d >= 4 ? 5 : 4, mx = d >= 4 ? 30 : 12;
      const set = new Set<number>(); while (set.size < k) set.add(R(1, mx));
      const asc = d < 5 || Math.random() < 0.5;
      const ns = [...set].sort((a, b) => (asc ? a - b : b - a)).map(String);
      return slots("m:ord", "order", asc ? "작은 수부터 차례로 놓아요" : "큰 수부터 차례로 놓아요", ns.map(() => null), ns, []);
    }
  },
  {
    f: "sort", lo: 2, hi: 3, g: (d) => {
      const all = sh([1, 2, 3, 4, 6, 7, 8, 9]);
      return sort("m:5", "5보다 작은 수와 5보다 큰 수로 나누어요", "5보다 작아요", "5보다 커요", all.filter((n) => n < 5).map(String), all.filter((n) => n > 5).map(String), d >= 3 ? 6 : 4);
    }
  },
  {
    f: "sort", lo: 4, hi: 5, g: (d) => {
      const all = sh([...Array(20)].map((_, i) => i + 1));
      return sort("m:even", "짝수(둘씩 짝이 맞는 수)와 홀수로 나누어요", "짝수", "홀수", all.filter((n) => n % 2 === 0).map(String), all.filter((n) => n % 2).map(String), d >= 5 ? 6 : 4);
    }
  },
  {
    f: "findall", lo: 1, hi: 3, g: (d) => {
      const n = rp(SHAPE_N);
      const cell = (k: number) => shape(k, 54);
      const hit = [...Array(4)].map(() => cell(n)).map((s, i) => s.replace("<svg", `<svg data-i="${i}"`));
      const miss = SHAPE_N.filter((k) => k !== n).flatMap((k) => [0, 1, 2].map((i) => cell(k).replace("<svg", `<svg data-i="${k}${i}"`)));
      return findall("m:shape", `${josa(SHAPE_NAME[n], "을/를")} 모두 찾아요`, hit, miss, d >= 3 ? 9 : 6, d >= 2 ? 3 : 2);
    }
  },
  { f: "match", lo: 1, hi: 3, g: (d) => { const s = new Set<number>(); while (s.size < (d >= 3 ? 4 : 3)) s.add(R(1, d >= 2 ? 9 : 6)); return match("m:dots", "숫자와 같은 개수를 이어요", [...s].map((n) => [String(n), dotsCard(n)])); } },
  {
    f: "match", lo: 3, hi: 5, g: (d) => {
      const s = new Map<number, string>();
      let g = 0;
      while (s.size < (d >= 4 ? 4 : 3) && g++ < 50) { const a = R(1, d >= 5 ? 9 : 6), b = R(1, d >= 5 ? 9 : 5); if (!s.has(a + b)) s.set(a + b, `${a} + ${b}`); }
      return match("m:sum", "식과 답을 이어요", [...s].map(([n, e]) => [e, String(n)]));
    }
  }
];

// ── 영어 ──
const EASY = EW.filter((x) => x[1].length <= 5 && /^[a-z]+$/.test(x[1]));
const E: Row[] = [
  { f: "trace", lo: 1, hi: 3, g: () => { const c = rp(UPS); return trace(c, `대문자 ${c}${"LMNR".includes(c) ? "을" : "를"} 따라 써 봐요`, `대문자 ${c}${"LMNR".includes(c) ? "을" : "를"} 따라 써 봐요`); } },
  {
    f: "listen", lo: 1, hi: 5, g: (d) => {
      const w = rp(EW), pool = sh(EW.filter((x) => x[0] !== w[0] && !x[1].includes(w[1]) && !w[1].includes(x[1]))).slice(0, d >= 3 ? 3 : 2);
      return { t: "e:listen", f: "listen", x: { say: w[1], lang: "en-US" }, big: "🎧", sub: "잘 듣고 알맞은 그림을 골라요", voice: w[1], vlang: "en-US", opts: sh([w[0], ...pool.map((x) => x[0])]), ans: w[0], en: undefined };
    }
  },
  { f: "match", lo: 2, hi: 4, g: (d) => { const ls = sh(UPS).slice(0, d >= 3 ? 4 : 3); return match("e:case", "대문자와 소문자를 이어요", ls.map((c) => [c, c.toLowerCase()])); } },
  { f: "match", lo: 3, hi: 5, g: (d) => match("e:pw", "그림과 영어 낱말을 이어요", sh(EW).slice(0, d >= 4 ? 4 : 3).map((x) => [x[0], x[1]])) },
  {
    f: "tiles", lo: 4, hi: 5, g: (d) => {
      const w = rp(EASY), ch = [...w[1]];
      const extra = sh([..."abcdefghijklmnoprstuwy"].filter((c) => !ch.includes(c))).slice(0, 2);
      if (d >= 5) return slots("e:spell", "tiles", "그림을 보고 철자를 차례대로 놓아요", ch.map(() => null), ch, extra, { big: w[0], voice: w[1], vlang: "en-US" });
      const k = R(0, ch.length - 1);
      return slots("e:miss", "tiles", "빈칸에 알맞은 알파벳을 놓아요", ch.map((c, i) => (i === k ? null : c)), [ch[k]], extra, { big: w[0], voice: w[1], vlang: "en-US" });
    }
  },
  { f: "order", lo: 2, hi: 4, g: (d) => { const s = R(0, 26 - (d >= 3 ? 5 : 4)); const ls = UPS.slice(s, s + (d >= 3 ? 5 : 4)); return slots("e:abc", "order", "알파벳 순서대로 놓아요", ls.map(() => null), ls, []); } }
];

// ── 과학 ──
const SDAY = ["🌅 아침", "🌞 점심", "🌙 저녁"], SSEA = ["🌸 봄", "☀️ 여름", "🍁 가을", "❄️ 겨울"];
const growSeq = (g: string[]) => g.map((x) => { const [e, ...w] = x.split(" "); return lab(e, w.join(" ")); });
const S: Row[] = [
  { f: "sort", lo: 1, hi: 2, g: (d) => sortCats("s:sort1", rp([HABIT.slice(0, 2), PLANT, LIVE]), d >= 2 ? 6 : 4) },
  { f: "sort", lo: 3, hi: 5, g: (d) => sortCats("s:sort2", rp([BIRTH, BUG, FLOAT, MAG, TEMP, LIGHT]), d >= 4 ? 6 : 5) },
  { f: "match", lo: 1, hi: 3, g: (d) => match("s:food", "동물과 좋아하는 먹이를 이어요", apartRows(FOOD, d >= 3 ? 4 : 3).map((x) => [lab(x[0], x[1]), x[2]])) },
  { f: "match", lo: 2, hi: 5, g: (d) => match("s:home", "동물과 사는 곳을 이어요", apartRows(HOME, d >= 4 ? 4 : 3).map((x) => [lab(x[0], x[1]), x[2]])) },
  { f: "order", lo: 1, hi: 2, g: () => slots("s:day", "order", "하루의 순서대로 놓아요", SDAY.map(() => null), SDAY.map((x) => { const [e, w] = x.split(" "); return lab(e, w); }), []) },
  { f: "order", lo: 2, hi: 5, g: () => { const g = rp(GROW); return slots("s:grow", "order", `${josa(g[0], "이/가")} 자라는 순서대로 놓아요`, g[1].map(() => null), growSeq(g[1]), []); } },
  { f: "order", lo: 3, hi: 5, g: () => { const st = R(0, 3); const s = [...SSEA.slice(st), ...SSEA.slice(0, st)].map((x) => { const [e, w] = x.split(" "); return lab(e, w); }); return slots("s:season", "order", `${SSEA[st].split(" ")[1]}부터 계절 순서대로 놓아요`, [s[0], null, null, null], s.slice(1), []); } },
  {
    f: "findall", lo: 2, hi: 4, g: (d) => {
      const [a, b] = rp([LIVE, FLOAT, MAG]);
      return findall("s:find", `${a.q.replace("은?", "을 모두 찾아요").replace("는?", "를 모두 찾아요")}`, a.items.map((x) => lab(x[0], x[1])), b.items.map((x) => lab(x[0], x[1])), d >= 4 ? 8 : 6, 3);
    }
  }
];

// ── 예체능 ──
const INST_MAP: Record<string, [string, string]> = {
  piano: ["🎹", "피아노"], drum: ["🥁", "북"], xylo: [INSTR.xylo, "실로폰"], triangle: [INSTR.triangle, "트라이앵글"], tambourine: [INSTR.tambourine, "탬버린"], trumpet: ["🎺", "트럼펫"]
};
const instLab = (k: string) => `<span class="lab"><span class="le">${INST_MAP[k][0].replace(/width="130" height="130"/, 'width="56" height="56"')}</span><span class="lw">${INST_MAP[k][1]}</span></span>`;
const A: Row[] = [
  {
    f: "listen", lo: 1, hi: 5, g: (d) => {
      const ks = Object.keys(INST_MAP), k = rp(ks);
      const opts = sh([k, ...sh(ks.filter((x) => x !== k)).slice(0, d >= 3 ? 3 : 2)]);
      return { t: "a:inst", f: "listen", x: { inst: k }, big: "🎧", sub: "어떤 악기 소리일까요? 🔊를 눌러 다시 들어요", voice: "어떤 악기 소리일까요?", opts: opts.map(instLab), ans: instLab(k), long: false };
    }
  },
  {
    f: "findall", lo: 1, hi: 3, g: (d) => {
      const c = rp(COLCAT.filter((x) => x.items.length >= 3));
      const miss = COLCAT.filter((x) => x !== c).flatMap((x) => x.items);
      return findall("a:col", `${c.name}인 것을 모두 찾아요`, c.items.map((x) => lab(x[0], x[1])), miss.map((x) => lab(x[0], x[1])), d >= 3 ? 9 : 6, 3);
    }
  },
  { f: "match", lo: 2, hi: 4, g: (d) => match("a:sport", "운동과 필요한 물건을 이어요", apartRows(SPN, d >= 3 ? 4 : 3).map((x) => [lab(x[0], x[1]), x[2]])) },
  { f: "match", lo: 3, hi: 5, g: (d) => match("a:play", "악기와 소리 내는 방법을 이어요", sh(PLAY).slice(0, d >= 4 ? 4 : 3).map((x) => [x[0].startsWith("<svg") ? x[1] : lab(x[0], x[1]), x[2]])) },
  { f: "sort", lo: 2, hi: 4, g: () => sortCats("a:warm", TEMPC, 6) },
  { f: "sort", lo: 3, hi: 5, g: (d) => sortCats("a:safe", SAFE, d >= 4 ? 6 : 4) },
  { f: "order", lo: 2, hi: 5, g: (d) => { const k = d >= 4 ? 7 : d >= 3 ? 5 : 4, ns = NOTES.slice(0, k); return slots("a:notes", "order", "‘도’부터 음 이름을 차례로 놓아요", ns.map(() => null), ns, []); } },
  { f: "match", lo: 1, hi: 2, g: () => match("a:instm", "악기 그림과 이름을 이어요", sh(INSTRS.filter((x) => !x[0].startsWith("<svg"))).slice(0, 3).map((x) => [x[0], x[1]])) }
];

export const GENX: Record<Subj, Row[]> = { h: H, m: M, e: E, s: S, a: A, c: [] };

/** 레벨에 맞는 학습지형 문제 하나(avoid 형식은 되도록 피해요) */
export function genIx(s: Subj, d: number, avoid: string[] = []): QOut | null {
  const rows = GENX[s].filter((r) => d >= r.lo && d <= r.hi);
  if (!rows.length) return null;
  const fresh = rows.filter((r) => !avoid.includes(r.f));
  const cand = fresh.length ? fresh : rows;
  const r = rp(cand.flatMap((x) => Array(x.w || 1).fill(x) as Row[]));
  return r.g(d);
}

/** 학습지형 문제 검사 */
type P2 = [string, string];
export function validateIx(q: Q): string | null {
  const x = q.x;
  if (!q.sub) return "질문 없음";
  switch (q.f) {
    case "trace": return x && typeof x.g === "string" ? null : "글자 없음";
    case "match": return x && x.L.length >= 2 && x.L.length === x.R.length && new Set(x.L).size === x.L.length && new Set(x.R).size === x.R.length && x.m.every((j: number) => j >= 0 && j < x.R.length) ? null : "줄 긋기";
    case "order": case "tiles": {
      if (!x || !x.need.length) return "카드 없음";
      const blanks = x.slots.filter((v: unknown) => v === null).length;
      if (blanks !== x.need.length) return "빈칸 수";
      const pool = [...x.pool];
      for (const n of x.need) { const i = pool.indexOf(n); if (i < 0) return "카드 모자람"; pool.splice(i, 1); }
      return null;
    }
    case "sort": return x && x.items.length >= 3 && x.items.some((i: [string, number]) => i[1] === 0) && x.items.some((i: [string, number]) => i[1] === 1) && new Set(x.items.map((i: [string, number]) => i[0])).size === x.items.length ? null : "분류";
    case "keypad": return x && Number.isInteger(x.n) && x.n >= 0 && x.n < 10000 ? null : "숫자";
    case "dots": return x && x.pts.length >= 6 && x.pts.length === x.labels.length && new Set(x.labels).size === x.labels.length ? null : "점 잇기";
    case "findall": return x && x.hit.length >= 1 && x.hit.length < x.cells.length && new Set(x.cells).size === x.cells.length ? null : "찾기";
    case "speak": return x && typeof x.say === "string" && x.say && /^(ko|en)-/.test(x.lang || "") ? null : "말하기";
    case "paint": return x && x.regs?.length >= 2 && x.pal?.length >= 2 && new Set(x.pal.map((c: P2) => c[1])).size === x.pal.length && (x.free || (x.want.length === x.regs.length && x.want.every((k: number) => k >= 0 && k < x.pal.length))) ? null : "색칠";
    case "play": return x && x.pads?.length >= 2 && (x.free ? x.free >= 3 : x.need?.length >= 3 && x.need.every((k: number) => k >= 0 && k < x.pads.length)) ? null : "연주";
    case "move": return x && x.steps?.length >= 2 && x.sec >= 1.5 ? null : "움직이기";
    case "code": {
      if (!x || x.cards.length < 2 || new Set(x.cards).size !== x.cards.length || !x.sol.length) return "명령";
      if (x.make) return x.make.length >= 2 ? null : "만들기";
      if (!x.sol.every((c: string) => x.cards.includes(c) || x.fix?.includes(c)) || x.sol.length > x.max) return "명령 카드";
      if (x.rule) return runRule(x.b, x.start, Object.fromEntries(x.rule.map((c: string, i: number) => [c, x.sol[i]]))).ok ? null : "규칙 풀이";
      if (x.fix && (x.fix.length !== x.sol.length || run(x.b, x.fix).ok)) return "고칠 곳";
      return solve(x.b, ["R", "L", "U", "D", "JR", "JL", "JU", "JD"]).length && run(x.b, x.sol, x.rep).ok ? null : "풀이";
    }
    case "anim": return x && HERO[x.hero as "robot"] && x.acts.length >= 3 && new Set(x.acts).size === x.acts.length && x.acts.every((a: string) => ACT[a]) && (x.free ? x.free >= 3 : x.need?.length >= 2 && x.need.every((a: string) => x.acts.includes(a))) ? null : "애니메이션";
    case "listen": return q.opts.includes(q.ans) && q.opts.length >= 2 && new Set(q.opts).size === q.opts.length ? null : "듣기";
  }
  return null;
}

// ── 5단계: 공룡·탈것 학습지형 문제 ──
GENX.h.push({ f: "match", lo: 3, hi: 5, g: (d) => match("h:dino", "공룡 그림과 이름을 이어요", sh(DINO).slice(0, d >= 4 ? 4 : 3).map((x) => [dinoArt(x.k, 64, "공룡"), x.n] as [string, string])) });
GENX.s.push({ f: "sort", lo: 2, hi: 5, g: (d) => sort("s:deat", "공룡을 먹이에 따라 나누어 담아요", "🥩 고기를 먹어요", "🌿 풀을 먹어요", DINO.filter((x) => x.eat === "고기").map(dlab), DINO.filter((x) => x.eat === "풀").map(dlab), d >= 4 ? 6 : 4, "고기를 먹는 공룡과 풀을 먹는 공룡으로 나누어 담아요") });
GENX.s.push({ f: "sort", lo: 1, hi: 3, g: (d) => sort("s:veh", "탈것을 다니는 곳에 따라 나누어 담아요", "🛣️ 땅에서 달려요", "☁️ 하늘을 날아요", VEH.filter((x) => x.at === "땅").map(vlab), VEH.filter((x) => x.at === "하늘").map(vlab), d >= 2 ? 6 : 4, "땅에서 달리는 것과 하늘을 나는 것으로 나누어 담아요") });
GENX.e.push({ f: "match", lo: 3, hi: 5, g: (d) => match("e:toy", "그림과 영어 낱말을 이어요", sh(EWORD).slice(0, d >= 4 ? 4 : 3).map((x) => [x[0], x[1]] as [string, string])) });

// ── 영어 기초 회화(학습지형): 더 자주 나와요 ──
GENX.e.push({ f: "order", lo: 3, hi: 5, w: 2, g: (d) => {
  const dl = rp(DIALOGS).slice(0, d >= 4 ? 4 : 3);
  return slots("e:dlg", "order", "대화 순서대로 카드를 놓아요", [dl[0], ...dl.slice(1).map(() => null)], dl.slice(1), [], { wide: true, voice: dl.map((x) => x.replace(/^\S+\s/, "").replace(/[가-힣]+/g, "")).join(" "), vlang: "en-US" });
} });
GENX.e.push({ f: "match", lo: 2, hi: 5, w: 2, g: (d) => match("e:qa", "말과 알맞은 대답을 이어요", sh(QA_PAIRS).slice(0, d >= 4 ? 4 : 3)) });
GENX.e.push({ f: "listen", lo: 1, hi: 3, w: 2, g: (d) => {
  const h = rp(HEAR), wrong = sh(HEAR.filter((x) => x !== h)).slice(0, d >= 3 ? 3 : 2).map((x) => x[1]);
  return { t: "e:hear", f: "listen", x: { say: h[0], lang: "en-US" }, big: "🎧", sub: "잘 듣고 알맞은 장면을 골라요", voice: h[0], vlang: "en-US", opts: sh([h[1], ...wrong]), ans: h[1], en: h[0] };
} });
