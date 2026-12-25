/**
 * 70단계: 예체능 다섯 단계(기본) — 1 색깔 놀이 · 2 음악 놀이 · 3 미술 탐험 · 4 몸으로 표현하기 · 5 예술가 도전
 * - 고르기만 하지 않고 손과 몸으로 직접 해요: 🖍️ 색칠하기 · ✏️ 그림 따라 그리기 · 🎹 연주하기 · 🤸 몸으로 해요
 * - 줄마다 선생님이 정한 주제 번호(ART_TOPICS)를 적어 두고, 빠진 주제가 없는지 테스트로 확인해요.
 * - 문제 이름: b = 기본, g = 도전 · 숫자 = 단계 · 다음 글자 = 약한 곳 분류(c 색 m 음악 t 만들기 g 몸)
 */
import { R, rp, sh } from "../core/util";
import { josa } from "../core/hangul";
import * as A from "../art/artArt";
import { swatch } from "../art/quizArt";
import { rhythmCard, SHAPE_PICS } from "../art/scene";
import { HALVES } from "../art/mathArt";
import { ART_GLYPH } from "../data/strokes";
import { NOTE_COL, NOTE_KO, NOTE_MIDI, TUNES } from "../data/tunes";
import { findall, keypad, lab, match, move, type Pad, paint, play, slots, sort, speak, trace } from "./interactive";
import { opt, pick } from "./lvkit";
import { askQ, L, maker, oxQ, type P, picQ, type SRow } from "./lvsci";
import { MASTER, masterPic } from "./masters";
import type { QOut } from "./types";

/** 단계마다 다루는 주제(선생님이 정한 그대로) */
export const ART_TOPICS: string[][] = [
  ["여러 가지 색깔 알아보기", "색칠하기", "선과 모양 그리기", "색깔 맞히기", "간단한 그림 따라 그리기"],
  ["악기 소리 알아맞히기", "동요 듣고 따라 부르기", "박수 치며 리듬 맞추기", "다양한 악기 알아보기", "음악에 맞춰 몸 움직이기"],
  ["동물과 사물 그리기", "색깔 섞기", "다양한 모양 만들기", "종이접기", "오리기와 붙이기", "나만의 작품 만들기"],
  ["음악에 맞춰 춤추기", "동작 따라 하기", "균형 잡기", "율동 배우기", "감정과 이야기를 몸으로 표현하기", "간단한 신체 놀이"],
  ["나만의 그림 완성하기", "명화 감상하기", "다양한 악기 연주하기", "리듬 만들기", "음악과 그림으로 이야기 표현하기", "나만의 작품 소개하기"]
];
export const ART_WAY: Record<string, string> = {};
const r = maker(ART_WAY);

// ── 함께 쓰는 도구 ──
export const order = (sub: string, cards: string[], o: { first?: boolean; inst?: string; wide?: boolean } = {}): QOut => { const q = slots("", "order", sub, cards.map((c, i) => (o.first && !i ? c : null)), o.first ? cards.slice(1) : cards, [], { wide: o.wide, ...(o.inst ? { big: "🎧" } : {}) }); return o.inst ? { ...q, x: { ...q.x, inst: o.inst } } : q; };
/** 소리를 듣고 고르기(보기는 글 · 그림) */
export const hear = (inst: string, sub: string, ans: string, opts: string[], long = false): QOut => ({ t: "", f: "listen", x: { inst }, big: "🎧", sub: `${sub}<small class="oxq">🔊를 누르면 다시 들려요</small>`, voice: sub.replace(/<[^>]*>/g, ""), opts, ans, long });
/** 그림 따라 그리기 */
export const draw = (g: string, sub: string): QOut => trace("@" + g, sub, sub.replace(/<[^>]*>/g, ""));
export const colDot = (n: string) => lab(swatch(A.HEX[n], 56), n);
export const BASIC = ["빨강", "주황", "노랑", "초록", "파랑", "보라", "분홍", "갈색", "검정"];
/** 악기 [그림, 이름, 소리가 비슷해서 함께 보기로 쓰지 않는 묶음] */
export const INS: Record<string, [string, string, string]> = {
  piano: [A.inPic("piano"), "피아노", "톡"], xylo: [A.inPic("xylo"), "실로폰", "톡"], guitar: [A.inPic("guitar"), "기타", "톡"], violin: [A.inPic("violin"), "바이올린", "길게"], recorder: [A.inPic("recorder"), "리코더", "길게"], trumpet: [A.inPic("trumpet"), "트럼펫", "길게"],
  drum: [A.inPic("drum"), "북", "북"], triangle: [A.inPic("triangle"), "트라이앵글", "칭"], tambourine: [A.inPic("tambourine"), "탬버린", "찰"], maraca: [A.inPic("maraca"), "마라카스", "찰"], castanets: [A.inPic("castanets"), "캐스터네츠", "딱"]
};
export const INK_ = Object.keys(INS);
export const iLab = (k: string) => lab(INS[k][0], INS[k][1]);
/** 소리가 비슷한 악기는 함께 나오지 않게 n개 고르기 */
export const farInst = (n: number, first = rp(INK_)): string[] => { const o = [first]; for (const k of sh(INK_)) if (o.length < n && !o.some((x) => INS[x][2] === INS[k][2])) o.push(k); return o; };
export const NPAD = (n: number, inst = "xylo", from = 0): Pad[] => NOTE_KO.slice(from, n).map((l, i) => ({ s: `note:${inst}:${NOTE_MIDI[from + i]}`, l: from + i === 7 ? "높은 도" : l, c: NOTE_COL[from + i] }));
export const BPAD: Pad[] = [{ s: "hit:kung", l: "쿵", c: "#ff9f8a", e: A.inPic("drum") }, { s: "hit:jjak", l: "짝", c: "#ffe28a", e: "👏" }, { s: "hit:ching", l: "칭", c: "#a9d8ff", e: A.inPic("triangle") }, { s: "hit:chal", l: "찰", c: "#c9b1ff", e: A.inPic("tambourine") }];
export const beatName = (ks: number[]) => ks.map((k) => BPAD[k].l).join(" ");
/** 노래의 앞부분을 건반 번호로 */
export const keysOf = (t: string, n: number) => TUNES[t].n.slice(0, n).map((x) => NOTE_MIDI.indexOf(x[0]));
export const songLab = (k: string) => lab(TUNES[k].e, TUNES[k].name);
/** 본보기대로 칠하기 */
export const colorBy = (p: A.PaintPic, cols: string[], extra: number): QOut => {
  const use = [...new Set(cols)], names = sh(pick(BASIC, use.length + extra, use));
  return paint("보기 그림과 똑같이 칠해요", p.regs.map((d) => ({ d })), A.pal(...names), cols.map((c) => names.indexOf(c)), { big: A.painted(p, cols), bk: "svg", over: p.over, ans: `${p.name} ${cols.join(" ")}` });
};
/** 번호대로 칠하기: tag 칸 글자 → 색 */
export const PAINT_AT: Record<string, [number, number][]> = { 집: [[100, 56], [100, 88], [100, 118], [62, 101], [138, 101]], 배: [[100, 131], [76, 78], [122, 80], [109, 18]], 나비: [[50, 58], [150, 58], [66, 122], [134, 122], [100, 90]], 열기구: [[66, 68], [100, 68], [134, 68], [100, 145]], 무지개: [[100, 69], [100, 91], [100, 113]], 로켓: [[100, 48], [100, 113], [63, 116], [137, 116], [100, 91], [100, 131]] };
export const freePaint = (p: A.PaintPic, sub: string): QOut => paint(sub, p.regs.map((d) => ({ d })), A.pal("빨강", "주황", "노랑", "초록", "파랑", "보라", "분홍", "갈색"), null, { over: p.over, ans: `나만의 ${p.name}` });

// ═════════════ 1단계 색깔 놀이 ═════════════
/** 색 → 그 색인 것(누가 봐도 그 색인 것만) */
export const COLT: Record<string, P[]> = {
  빨강: [["🍓", "딸기"], ["🍎", "사과"], ["🍅", "토마토"], ["🚒", "소방차"], ["🍒", "체리"], ["🌹", "장미"]], 노랑: [["🍌", "바나나"], ["🍋", "레몬"], ["🐤", "병아리"], ["🌻", "해바라기"], ["🧀", "치즈"]],
  초록: [["🐸", "개구리"], ["🥦", "브로콜리"], ["🥒", "오이"], ["🍀", "토끼풀"], ["🌲", "소나무"]], 주황: [["🥕", "당근"], ["🍊", "귤"], ["🎃", "호박"], ["🦊", "여우"]],
  갈색: [["🐻", "곰"], ["🍫", "초콜릿"], ["🌰", "밤"], ["🥔", "감자"]], 분홍: [["🐷", "돼지"], ["🌸", "벚꽃"], ["🦩", "홍학"]], 보라: [["🍇", "포도"], ["🍆", "가지"]]
};
export const CN = Object.keys(COLT);
/** 비슷한 색(함께 보기로 쓰지 않아요) */
export const NEAR: Record<string, string[]> = { 빨강: ["분홍", "주황"], 분홍: ["빨강", "보라"], 주황: ["빨강", "노랑", "갈색"], 갈색: ["주황"], 노랑: ["주황"], 초록: [], 보라: ["분홍"] };
const farCol = (c: string) => CN.filter((x) => x !== c && !(NEAR[c] || []).includes(x));
const LINES: [string, string][] = [["곧은선", "곧은 선"], ["물결", "구불구불한 선"], ["지그재그", "뾰족뾰족한 선"], ["뱅글뱅글", "뱅글뱅글 도는 선"]];
export const linePic = (k: string, c = "#5c7cfa") => A.lineCard(ART_GLYPH[k], c);
const RIDC: [string, string][] = [["개구리와 풀잎에서 볼 수 있어요. 신호등에서는 건너가도 된다는 색이에요", "초록"], ["병아리와 바나나의 색이에요", "노랑"], ["잘 익은 딸기와 소방차의 색이에요", "빨강"], ["당근과 귤의 색이에요", "주황"], ["맑은 날의 바다를 그릴 때 많이 써요", "파랑"], ["포도송이와 가지의 색이에요", "보라"], ["아기 돼지와 벚꽃의 색이에요", "분홍"], ["초콜릿과 나무줄기의 색이에요", "갈색"]];
const WARM: P[] = [["🔥", "모닥불"], ["🌞", "해"], ["🍊", "귤"], ["🍓", "딸기"], ["🌶️", "고추"]], COOL: P[] = [["🌊", "바다"], ["🧊", "얼음"], ["🐳", "고래"], ["💧", "물방울"], ["💎", "파란 보석"]];
const L1: SRow[] = [
  r("b1cname", 0, 1, "크레파스 상자에서 똑같은 색을 찾아봐요. 종이에 이름이 적혀 있어요.", () => { const c = rp(BASIC); return { t: "", big: A.blob(A.HEX[c]), bk: "svg", sub: "이 물감은 무슨 색일까요?", opts: opt(c, BASIC.filter((x) => !(NEAR[c] || []).includes(x))), ans: c }; }),
  r("b1cfind", 0, 2, "하나씩 손가락으로 짚으며 진짜 색을 떠올려 봐요.", () => { const c = rp(CN.filter((x) => COLT[x].length >= 4)); return findall("", `<b>${c}</b>인 것을 모두 찾아요`, COLT[c].map(L), farCol(c).flatMap((x) => COLT[x]).map(L), 6, 3); }),
  r("b1cwarm", 0, 3, "만지면 따뜻할 것 같나요, 시원할 것 같나요? 색을 보고 느껴 봐요.", () => sort("", "따뜻한 색과 시원한 색을 나누어 담아요", "🔥 따뜻한 색", "🧊 시원한 색", WARM.map(L), COOL.map(L), 6)),
  r("b1cmatch", 0, 2, "물건을 크레파스로 그린다면 어떤 색을 꺼낼까요?", () => match("", "색과 그 색인 것을 이어요", (() => { const o: string[] = []; for (const c of sh(CN)) if (o.length < 3 && !o.some((x) => (NEAR[c] || []).includes(x))) o.push(c); return o; })().map((c) => { const x = rp(COLT[c]); return [colDot(c), L(x)] as P; }))),
  r("b1cshade", 0, 4, "가장 밝은 것(하양에 가까운 것)을 먼저 찾아요. 그다음 조금 더 진한 것을 찾아요.", () => { const s = rp([["#ffd6d6", "#ff9a9a", "#f0484e", "#a81e28"], ["#d6ecff", "#8cc6fb", "#2f8be0", "#12467f"], ["#d9f7df", "#8fe0a0", "#36ad50", "#14602a"]]); return order("연한 색부터 진한 색까지 차례로 놓아요", s.map((c) => lab(A.blob(c), ""))); }),
  r("b1cpaint", 1, 2, "보기 그림에서 색 하나를 고르고, 그 색이 칠해진 곳을 모두 찾아요.", () => { const p = rp(A.PAINTS.filter((x) => x.regs.length <= 5)); return colorBy(p, p.col, 1); }, 2),
  r("b1cpaint2", 1, 3, "보기와 내 그림을 위에서부터 한 칸씩 견주어 봐요.", () => { const p = rp(["집", "로켓", "로봇", "배", "나비", "자동차"].map(A.paintBy)), m = new Map(sh([...new Set(p.col)]).map((c, i, a) => [c, a[(i + 1) % a.length]])); return colorBy(p, p.col.map((c) => m.get(c)!), 1); }),
  r("b1ccode", 1, 3, "칸에 적힌 숫자를 읽고, 똑같은 숫자가 적힌 크레파스를 골라요.", () => { const n = rp(Object.keys(PAINT_AT)), p = A.paintBy(n), use = [...new Set(p.col)]; return paint("숫자와 같은 크레파스로 칠해요", p.regs.map((d, i) => ({ d, at: PAINT_AT[n][i], n: String(use.indexOf(p.col[i]) + 1) })), use.map((c, i) => [`${i + 1} ${c}`, A.HEX[c]] as P), p.col.map((c) => use.indexOf(c)), { over: p.over, ans: `숫자대로 ${n}` }); }),
  r("b1cpat", 1, 4, "처음부터 색 이름을 노래처럼 읽어 봐요. 어디서부터 똑같이 되풀이되나요?", () => { const c = pick(["빨강", "노랑", "파랑", "초록", "보라"], 3), u = rp([[c[0], c[1]], [c[0], c[0], c[1]], c]), all = [...Array(8)].map((_, i) => u[i % u.length]); return bandPaint("규칙에 맞게 빈칸을 칠해요", all, 5); }),
  r("b1cline", 2, 1, "선을 손가락으로 따라가 봐요. 손이 어떻게 움직이나요?", () => { const l = rp(LINES); return picQ(`<b>${l[1]}</b>은 어느 것일까요?`, linePic(l[0]), pick(LINES.filter((x) => x !== l), 2).map((x) => linePic(x[0]))); }),
  r("b1ctline", 2, 1, "숫자 1에서 시작해요. 천천히 끝까지 이어서 그어요.", () => { const g = rp(["곧은선", "비탈선", "물결", "지그재그", "뱅글뱅글", "산", "계단"]); return draw(g, `선을 따라 그려요 (${{ 곧은선: "쭉쭉 곧은 선", 비탈선: "주룩주룩 비", 물결: "출렁출렁 물결", 지그재그: "뾰족뾰족 톱니", 뱅글뱅글: "뱅글뱅글 달팽이 집", 산: "뾰족한 산", 계단: "한 칸씩 계단" }[g]})`); }, 2),
  r("b1ctshape", 2, 2, "점에서 출발해 한 바퀴 돌아서 다시 처음 자리로 와요.", () => { const g = rp(["동그라미", "세모", "네모", "하트", "별", "마름모"]); return draw(g, `${josa(g, "을/를")} 따라 그려요`); }, 2),
  r("b1clinem", 2, 2, "바늘이 지나간 자리나 물건의 모양을 떠올려 봐요.", () => match("", "선과 닮은 것을 이어요", pick([["물결", "🌊", "파도"], ["뱅글뱅글", "🐌", "달팽이 집"], ["산", "⛰️", "산"], ["무지개", "🌈", "무지개"]], 3).map((x) => [linePic(x[0]), lab(x[1], x[2])] as P))),
  r("b1crid", 3, 2, "🔊를 다시 듣고, 말한 것들을 머릿속에 그려 봐요. 모두 무슨 색인가요?", () => { const x = rp(RIDC); return { t: "", f: "listen", x: { say: `${x[0]}. 무슨 색일까요?`, lang: "ko-KR" }, big: "🎧", sub: "잘 듣고 무슨 색인지 맞혀요", voice: `${x[0]}. 무슨 색일까요?`, opts: opt(colDot(x[1]), BASIC.filter((c) => !(NEAR[x[1]] || []).includes(c)).map(colDot)), ans: colDot(x[1]) }; }),
  r("b1codd", 3, 2, "하나씩 진짜 색을 말해 봐요. 다른 색을 가진 친구가 하나 있어요.", () => { const c = rp(CN.filter((x) => COLT[x].length >= 3)), o = rp(COLT[rp(farCol(c))]), a = pick(COLT[c], 3); return { t: "", big: "🎨", sub: "색이 <b>다른</b> 하나는?", opts: sh([...a, o].map(L)), ans: L(o) }; }),
  r("b1cmany", 3, 3, "본 색은 손가락을 하나씩 접어 두고, 새 색이 나올 때만 세어요.", () => { const p = rp(A.PAINTS), n = new Set(p.col).size; return { ...keypad("", `${p.name} 그림에는 모두 몇 가지 색을 썼을까요?`, n, A.painted(p, p.col, true), undefined, "svg") }; }),
  r("b1ctpic", 4, 2, "큰 모양부터 차례로 그려요. 숫자가 그리는 차례예요.", () => { const g = rp(["해", "집", "물고기", "나무", "사과", "배", "눈사람", "무지개"]); return draw(g, `${josa(g, "을/를")} 따라 그려요`); }, 3),
  r("b1ctstep", 4, 3, "가장 큰 모양을 먼저 그리고, 작은 것은 나중에 그려요.", () => { const s = rp(A.DRAW_STEPS); return order(`${josa(s.name, "을/를")} 그리는 차례대로 놓아요`, s.s.map((x) => lab(A.stepPic(x), ""))); }),
  r("b1cox", 0, 1, "", oxQ([["노랑은 병아리의 색이에요.", true, "🐤"], ["바나나는 보라색이에요.", false, "🍌"], ["하늘에 뜬 무지개에는 여러 가지 색이 있어요.", true, "🌈"], ["크레파스를 다 쓰면 제자리에 꽂아요.", true, "🖍️"], ["빨강은 시원한 느낌이 나는 색이에요.", false, "🔴"], ["파랑은 바다를 그릴 때 어울려요.", true, "🌊"], ["색칠할 때는 꼭 한 가지 색만 써야 해요.", false, "🎨"], ["벽이나 책상에 색칠해도 괜찮아요.", false, "🖍️"]]))
];
/** 줄무늬 띠에서 앞은 칠해져 있고 뒤를 규칙대로 칠해요 */
export function bandPaint(sub: string, all: string[], shown: number): QOut {
  const c = A.cells(4, 2, 42), at = (i: number) => (i < 4 ? i : 11 - i), use = [...new Set(all)];
  const arrow = `<path d="M3 ${c[0].at[1] - 7}h8m-5 -5l5 5l-5 5M187 ${c[0].at[1] - 5}c11 8 11 34 0 42m7 0h-7v-7" fill="none" stroke="#d6246e" stroke-width="3" stroke-linecap="round"/>`;
  return paint(`${sub} <small class="oxq">왼쪽 위에서 시작해 ㄷ자로 돌아요</small>`, all.slice(shown).map((_, i) => ({ d: c[at(shown + i)].d })), A.pal(...use), all.slice(shown).map((x) => use.indexOf(x)), { under: arrow + all.slice(0, shown).map((x, i) => `<path d="${c[at(i)].d}" fill="${A.HEX[x]}" stroke="#5b4636" stroke-width="3"/>`).join(""), ans: all.join(" "), voice: sub.replace(/<[^>]*>/g, "") + ". 왼쪽 위에서 시작해 오른쪽으로 갔다가, 아래 줄은 거꾸로 돌아와요." });
}

// ═════════════ 2단계 음악 놀이 ═════════════
export const HOW: [string, string][] = [["drum", "채로 둥둥 두드려요"], ["piano", "건반을 손가락으로 눌러요"], ["guitar", "줄을 튕겨요"], ["violin", "활로 줄을 문질러요"], ["trumpet", "입으로 후 불어요"], ["maraca", "손에 쥐고 흔들어요"], ["castanets", "손가락으로 딱딱 맞부딪쳐요"]];
const HIT = ["drum", "xylo", "triangle", "tambourine"], BLOW: P[] = [[A.inPic("trumpet"), "트럼펫"], ["🎷", "색소폰"], [A.inPic("recorder"), "리코더"]];
const TOOLS: P[] = [["✏️", "연필"], ["🥄", "숟가락"], ["🧢", "모자"], ["⚽", "공"], ["📚", "책"], ["🔑", "열쇠"]];
/** [소리, 장면 그림, 설명, 함께 보기로 쓸 (느낌이 확 다른) 장면들] */
const MOOD: [string, string, string, string[]][] = [["mel:sleep:piano:1.25:0.7", "sleep", "아기가 새근새근 잠들어요", ["race", "horse", "party"]], ["mel:joy:trumpet:0.62", "race", "운동회에서 힘차게 달려요", ["sleep", "rain", "stars"]]];
const MOODT: Record<string, string> = { sleep: "아기가 새근새근 잠들어요", race: "운동회에서 힘차게 달려요", horse: "말이 신나게 달려요", party: "생일잔치를 해요", rain: "비를 조용히 바라봐요", stars: "별을 가만히 보아요", elephant: "코끼리가 쿵쿵 걸어요", sled: "썰매를 타요" };
export const mood = (k: string, t = MOODT[k]) => lab(A.moodPic(k), t);
const LS = ["L", "S"];
export const rhythms = (len: number, n: number) => { const o = new Set<string>(); while (o.size < n) { const s = [...Array(len)].map(() => rp(LS)).join(""); if (o.size || !/^(.)\1+$/.test(s)) o.add(s); } return [...o]; };
const L2: SRow[] = [
  r("b2minst", 0, 1, "눈을 감고 다시 들어 봐요. 두드리는 소리인가요, 부는 소리인가요, 딸랑거리는 소리인가요?", () => { const k = farInst(3); return hear(k[0], "어떤 악기 소리일까요?", iLab(k[0]), sh(k).map(iLab)); }, 3),
  r("b2mfirst", 0, 4, "소리 하나가 끝날 때마다 손가락을 하나씩 펴요. 첫 번째 소리만 다시 떠올려 봐요.", () => { const k = farInst(4), i = R(0, 1); return hear(`multi:${k[0]},${k[1]}`, `악기 두 개를 들려줘요. <b>${i ? "두" : "첫"} 번째</b> 악기는 무엇일까요?`, iLab(k[i]), sh(k).map(iLab)); }),
  r("b2mhigh", 0, 3, "낮은 소리는 코끼리 발소리처럼 묵직하고, 높은 소리는 작은 새처럼 가늘어요.", () => { const lo = R(48, 53), hi = R(74, 79), f = Math.random() < 0.5, ask = Math.random() < 0.5; return hear(`then:seq:piano:0.5:${f ? `${hi},${hi}` : `${lo},${lo}`};seq:piano:0.5:${f ? `${lo},${lo}` : `${hi},${hi}`}`, `소리를 두 번 들려줘요. 더 <b>${ask ? "높은" : "낮은"}</b> 소리는?`, f === ask ? "첫 번째 소리" : "두 번째 소리", ["첫 번째 소리", "두 번째 소리"]); }),
  r("b2msong", 1, 2, "작은 소리로 따라 흥얼거려 봐요. 언제 들어 본 노래인가요?", () => { const s = pick(["star", "birth", "bell", "fly", "plane"], 3); return hear(`mel:${s[0]}`, "어떤 노래의 가락일까요?", songLab(s[0]), sh(s).map(songLab)); }, 2),
  r("b2msing", 1, 2, "처음에는 듣기만 하고, 두 번째에는 ‘라라라’ 하고 함께 불러요.", () => { const k = rp(["star", "plane", "fly", "bell"]); return move(`${TUNES[k].name} 가락을 듣고 ‘라라라’로 따라 불러요`, [["🎧", "귀를 쫑긋! 가락을 들어 봐요"], ["🎤", "‘라라라’ 하고 함께 불러요"]].map(([e, t]) => [A.actPic(e), t] as P), 9, { ans: TUNES[k].name, beat: `mel:${k}:piano:0.95` }); }),
  r("b2msingq", 1, 1, "노래를 듣는 친구가 되었다고 생각해 봐요. 어떻게 불러야 듣기 좋을까요?", askQ([["노래를 부르기 전에 하면 좋은 것은?", "숨을 크게 들이마셔요", "사탕을 입에 넣어요|입을 꾹 다물어요", "🎤"], ["친구와 함께 노래할 때는 어떻게 할까요?", "친구 소리를 들으며 맞춰요", "나만 아주 크게 소리쳐요|혼자 빨리 끝내요", "🤝"], ["잔잔한 자장가는 어떻게 부를까요?", "작고 부드럽게", "크고 씩씩하게|아주 빠르게", "🌙"], ["신나는 응원 노래는 어떻게 부를까요?", "크고 힘차게", "졸린 목소리로|속삭이듯이", "📣"], ["친구가 노래를 다 부르면 어떻게 할까요?", "박수를 쳐 줘요", "귀를 막아요|자리를 떠나요", "👏"]])),
  r("b2mcard", 2, 3, "소리를 들으며 ‘길게’ ‘짧게’ 하고 따라 말해 봐요. 분홍은 길게, 파랑은 짧게예요.", () => { const s = rhythms(3, 3); return hear(`rhy:${s[0]}`, "들은 리듬과 같은 카드는? 분홍은 길게, 파랑은 짧게!", rhythmCard(s[0]), sh(s).map(rhythmCard)); }, 2),
  r("b2mclap", 2, 2, "들을 때마다 손뼉을 함께 치면서 하나, 둘 세어요.", () => { const n = R(3, 7); return { ...keypad("", "손뼉 소리를 들으며 같이 쳐요. 모두 몇 번 쳤을까요?", n, "🎧"), x: { n, inst: `hits:0.5:${Array(n).fill("jjak").join(",")}` } }; }),
  r("b2mbeat", 2, 2, "입으로 먼저 ‘쿵 짝 짝’ 하고 읽은 다음, 그대로 눌러요.", () => { const u = rp([[0, 1], [0, 1, 1], [0, 0, 1], [0, 1, 0, 1, 1]]), n = [...Array(u.length > 3 ? 5 : 6)].map((_, i) => u[i % u.length]); return play("북은 쿵, 손뼉은 짝! 차례대로 연주해요", BPAD.slice(0, 2), n, { ans: beatName(n) }); }, 2),
  r("b2mhow", 3, 2, "그 악기를 들고 있다고 생각하고 손을 움직여 봐요. 어떻게 하면 소리가 날까요?", () => match("", "악기와 연주하는 방법을 이어요", pick(HOW, 3).map((x) => [iLab(x[0]), x[1]] as P))),
  r("b2msort", 3, 2, "연주하는 흉내를 내 봐요. 채나 손을 쓰나요, 입으로 바람을 부나요?", () => sort("", "연주하는 방법에 따라 나누어 담아요", "🥢 두드리거나 쳐요", "🌬️ 입으로 불어요", HIT.map(iLab), BLOW.map(L), 6)),
  r("b2mall", 3, 1, "음악 시간에 쓰는 물건인지 하나씩 생각해 봐요.", () => findall("", "소리를 내어 연주하는 악기를 모두 찾아요", INK_.map(iLab), TOOLS.map(L), 6, 3)),
  r("b2mname", 3, 1, "그림에서 건반, 줄, 부는 곳, 두드리는 곳 가운데 무엇이 보이나요?", () => { const k = rp(INK_); return { t: "", big: A.inPic(k, 150), bk: "svg", sub: "이 악기의 이름은 무엇일까요?", opts: opt(INS[k][1], INK_.map((x) => INS[x][1])), ans: INS[k][1] }; }),
  r("b2mxylo", 3, 3, "위에 있는 동그라미와 같은 색 건반을 왼쪽부터 하나씩 눌러요.", () => { const k = rp(["star", "plane", "bell"] as const), n = { star: 7, plane: 7, bell: 6 }[k]; return play(`실로폰으로 <b>${TUNES[k].name}</b>의 앞부분을 연주해요`, NPAD(k === "star" ? 6 : 5), keysOf(k, n), { ans: `${TUNES[k].name} 연주` }); }, 2),
  r("b2mmood", 4, 3, "음악을 들으며 눈을 감아 봐요. 몸이 살랑살랑 움직이나요, 쿵쿵 뛰고 싶나요?", () => { const m = rp(MOOD); return hear(m[0], "이 음악에 어울리는 모습은?", mood(m[1]), sh([m[1], ...pick(m[3], 2)]).map((k) => mood(k))); }),
  r("b2mfast", 4, 3, "음악에 맞춰 제자리에서 걸어 봐요. 발이 더 바쁜 쪽은 언제인가요?", () => { const k = rp(["star", "plane"]), f = Math.random() < 0.5, ask = Math.random() < 0.5, w = (v: number) => `seq:piano:${v}:${TUNES[k].n.slice(0, 7).map((x) => x[0]).join(",")}`; return hear(`then:${w(f ? 0.2 : 0.55)};${w(f ? 0.55 : 0.2)}`, `같은 노래를 두 번 들려줘요. 더 <b>${ask ? "빠른" : "느린"}</b> 노래는?`, f === ask ? "첫 번째 노래" : "두 번째 노래", ["첫 번째 노래", "두 번째 노래"]); }),
  r("b2gmove", 4, 2, "쿵 소리에 발, 짝 소리에 손! 천천히 맞춰 봐요.", () => { const s = rp([["쿵짝 걷기", [["허리에 손", "쿵! 쿵! 제자리에서 걸어요"], ["손뼉 치기", "짝! 짝! 손뼉을 쳐요"], ["만세", "두 팔을 높이 들고 흔들어요"]]], ["나무 춤", [["머리 위로 하트", "두 팔을 동그랗게 모아요"], ["옆으로 기울이기", "바람에 흔들흔들 기울여요"], ["두 팔 벌리기", "가지처럼 팔을 쭉 벌려요"]]]] as [string, P[]][]); return move("북소리에 맞춰 몸을 움직여요", s[1].map(([p, t]) => [A.posePic(p), t] as P), 5, { ans: s[0], beat: "hits:0.5:kung,jjak,kung,jjak,kung,jjak" }); }),
  r("b2mox", 3, 1, "", oxQ([["북은 두드려서 소리를 내요.", true, "🥁"], ["피아노에는 하얀 건반과 검은 건반이 있어요.", true, "🎹"], ["기타는 입으로 불어서 소리를 내요.", false, "🎸"], ["트럼펫은 줄을 튕겨서 소리를 내요.", false, "🎺"], ["바이올린에는 줄이 있어요.", true, "🎻"], ["여러 악기를 함께 연주하는 것을 합주라고 해요.", true, "🎶"], ["지휘자는 막대를 들고 연주를 이끌어요.", true, "🎼"], ["북을 세게 치면 소리가 작아져요.", false, "🥁"], ["친구가 연주할 때는 귀 기울여 들어요.", true, "👂"]]))
];

// ═════════════ 3단계 미술 탐험 ═════════════
export const MIXA: [string, string, string][] = [["빨강", "노랑", "주황"], ["노랑", "파랑", "초록"], ["빨강", "파랑", "보라"], ["빨강", "하양", "분홍"], ["파랑", "하양", "하늘색"], ["검정", "하양", "회색"]];
const and = (a: string, b: string) => `${josa(a, "과/와")} ${b}`;
export const PARTS: [string, string, string][] = [["🐰", "토끼", "길쭉한 귀"], ["🐘", "코끼리", "기다란 코"], ["🦒", "기린", "기다란 목"], ["🐢", "거북이", "둥근 등딱지"], ["🦁", "사자", "북슬북슬한 갈기"], ["🦔", "고슴도치", "뾰족한 가시"]];
const TOOL: [string, string, string][] = [["✂️", "가위", "종이를 잘라요"], ["🖌️", "붓", "물감을 칠해요"], ["📏", "자", "곧은 선을 그어요"], ["🧴", "풀", "종이를 붙여요"], ["🖍️", "크레파스", "색을 칠해요"], ["🧽", "스펀지", "물감을 콕콕 찍어요"]];
const CUTT: P[] = [["✂️", "가위"], ["🧴", "풀"], ["📄", "종이"]], NOCUT: P[] = [["🥁", "북"], ["⚽", "공"], ["🥄", "숟가락"], ["🎺", "트럼펫"], ["🔑", "열쇠"]];
const CUTS = HALVES;
const L3: SRow[] = [
  r("b3tpic", 0, 2, "숫자 1부터 천천히 그려요. 큰 모양을 먼저, 눈과 입은 나중에!", () => { const g = rp(["고양이", "나비", "자동차", "아이스크림", "꽃", "우산", "사과", "물고기"]); return draw(g, `${josa(g, "을/를")} 따라 그려요`); }, 3),
  r("b3tpart", 0, 1, "그 동물 흉내를 내 봐요. 어디를 가장 크게 표현하고 싶나요?", () => { const p = rp(PARTS); return { t: "", big: p[0], bk: "one", sub: `${josa(p[1], "을/를")} 그릴 때 꼭 그려야 하는 것은?`, opts: opt(p[2], PARTS.map((x) => x[2]), 3), ans: p[2], long: true }; }),
  r("b3tstep", 0, 3, "바탕이 되는 큰 모양이 먼저예요. 그 위에 무엇을 더했는지 견주어 봐요.", () => { const s = rp(A.DRAW_STEPS); return order(`${josa(s.name, "을/를")} 그리는 차례대로 놓아요`, s.s.map((x) => lab(A.stepPic(x), ""))); }),
  r("b3cmix", 1, 2, "물감 두 가지를 접시에 짜서 빙글빙글 섞는 모습을 떠올려 봐요.", () => { const m = rp(MIXA); return { t: "", big: A.mixPic(A.HEX[m[0]], A.HEX[m[1]]), bk: "svg", sub: `${josa(m[0], "과/와")} ${josa(m[1], "을/를")} 섞으면 무슨 색이 될까요?`, opts: opt(colDot(m[2]), [...MIXA.map((x) => x[2]), "갈색"].map(colDot)), ans: colDot(m[2]) }; }, 2),
  r("b3cmixm", 1, 3, "섞은 색을 보고, 그 속에 숨은 두 색을 찾아봐요. 하양을 섞으면 연해져요.", () => match("", "섞을 물감과 나오는 색을 이어요", pick(MIXA, 3).map((m) => [`${m[0]} + ${m[1]}`, colDot(m[2])] as P))),
  r("b3cmixp", 1, 4, "풍선 속 작은 점 두 개가 섞을 물감이에요. 섞으면 무슨 색이 될까요?", () => mixPaint(pick(MIXA.slice(0, 3), 3))),
  r("b3cmixr", 1, 3, "바라는 색을 만들려면 어떤 물감 두 가지가 필요한지 하나씩 섞어 상상해 봐요.", () => { const m = rp(MIXA.slice(0, 5)); return { t: "", big: A.blob(A.HEX[m[2]]), bk: "svg", sub: "이 색을 만들려면 무엇과 무엇을 섞을까요?", opts: opt(and(m[0], m[1]), MIXA.map((x) => and(x[0], x[1])), 3), ans: and(m[0], m[1]), long: true }; }),
  r("b3tshape", 2, 2, "그림에서 동그라미는 동그라미끼리, 세모는 세모끼리 짚으며 세어요.", () => { const p = rp(SHAPE_PICS), k = rp((Object.keys(p.parts) as (keyof typeof p.parts)[]).filter((x) => p.parts[x] > 0)); return keypad("", `${p.name} 그림에 ${josa(k, "은/는")} 몇 개 있을까요?`, p.parts[k], p.svg, undefined, "svg"); }),
  r("b3tmake", 2, 2, "물건의 테두리를 손가락으로 따라 그려 봐요. 뾰족한 곳이 있나요?", () => { const x = rp([["🏠", "집 지붕", "세모"], ["⚽", "축구공", "동그라미"], ["🚪", "문", "네모"], ["🍕", "피자 조각", "세모"], ["🍪", "쿠키", "동그라미"], ["🎁", "선물 상자", "네모"], ["📺", "텔레비전", "네모"], ["🎯", "과녁", "동그라미"]]); return { t: "", big: x[0], bk: "one", sub: `색종이로 ${josa(x[1], "을/를")} 만들어요. 어떤 모양이 필요할까요?`, opts: ["동그라미", "세모", "네모"], ans: x[2] }; }),
  r("b3tclay", 2, 3, "찰흙을 손바닥으로 굴리거나 눌러 보는 흉내를 내 봐요.", askQ([["찰흙을 손바닥으로 동글동글 굴리면?", "공 모양이 돼요", "납작한 종이가 돼요|뾰족한 가시가 돼요", "👐"], ["찰흙을 앞뒤로 길게 굴리면?", "긴 뱀 모양이 돼요", "네모난 상자가 돼요|공 모양이 돼요", "🐍"], ["찰흙 공을 손바닥으로 꾹 누르면?", "납작한 접시 모양이 돼요", "길쭉한 막대가 돼요|구멍 난 도넛이 돼요", "🍽️"], ["찰흙으로 눈사람을 만들려면 무엇이 필요할까요?", "큰 공과 작은 공", "긴 막대 두 개|납작한 접시 두 개", "⛄"], ["찰흙 놀이를 마치면 어떻게 할까요?", "손을 깨끗이 씻어요", "옷에 문질러 닦아요|그대로 간식을 먹어요", "🧼"]])),
  r("b3tfold", 3, 2, "진짜 색종이를 가져와 점선대로 접어 봐요! 두 끝이 딱 만나요.", () => { const f = rp(["세로", "가로", "비스듬히"] as A.Fold[]); return picQ("점선을 따라 접으면 어떤 모양이 될까요?", A.foldedPic(f), [f === "비스듬히" ? "가로" : "비스듬히", rp(["동그라미", "그대로"])].map(A.foldedPic), A.foldAsk(f), "svg"); }),
  r("b3torig", 3, 3, "아직 하나도 접지 않은 종이가 처음이에요. 완성된 모습은 맨 마지막이에요.", () => { const k = rp(Object.keys(A.ORIG)); return order(`${josa(k, "을/를")} 접는 차례대로 놓아요`, A.ORIG[k].s.map((_, i) => lab(A.origPic(k, i), ""))); }, 2),
  r("b3tcut", 4, 3, "거울처럼 양쪽이 똑같아져요. 반쪽을 옆으로 한 번 더 그려 봐요.", () => { const h = pick(CUTS, 3); return picQ("그린 선을 오려서 펼치면 어떤 모양이 나올까요?", A.cutOpen(h[0]), h.slice(1).map((x) => A.cutOpen(x)), A.cutAsk(h[0]), "svg"); }),
  r("b3tpaste", 4, 3, "맨 아래에 깔린 종이는 다른 종이에 가려져 있어요. 가려지지 않은 종이가 맨 위예요.", () => { const c = pick(["빨강", "노랑", "파랑", "초록", "보라"], 3), last = Math.random() < 0.5; return { t: "", big: A.layers(c, pick([0, 1, 2, 3, 4], 3)), bk: "svg", sub: `색종이 세 장을 붙였어요. <b>${last ? "맨 나중에" : "맨 먼저"}</b> 붙인 것은?`, opts: sh(c).map(colDot), ans: colDot(last ? c[2] : c[0]) }; }),
  r("b3ttool", 4, 1, "그 도구를 손에 들었다고 생각하고 흉내 내 봐요. 무엇을 하고 있나요?", () => match("", "도구와 하는 일을 이어요", pick(TOOL, 3).map((x) => [lab(x[0], x[1]), x[2]] as P))),
  r("b3tcutf", 4, 2, "종이를 자르고 붙이려면 책상 위에 무엇을 꺼내야 할까요?", () => findall("", "오리고 붙일 때 필요한 것을 모두 찾아요", CUTT.map(L), NOCUT.map(L), 6, 3)),
  r("b3tfree", 5, 2, "정답이 없어요! 마음에 드는 색을 마음껏 골라 칠해요.", () => freePaint(rp(A.PAINTS), "마음껏 칠해서 나만의 작품을 만들어요")),
  r("b3tox", 4, 1, "", oxQ([["가위는 앉아서 조심히 써요.", true, "✂️"], ["가위를 친구에게 줄 때는 손잡이 쪽을 내밀어요.", true, "✂️"], ["가위를 들고 뛰어다녀도 괜찮아요.", false, "✂️"], ["다 쓴 풀은 뚜껑을 꼭 닫아요.", true, "🧴"], ["붓은 쓰고 나서 물에 씻어요.", true, "🖌️"], ["색을 섞으면 새로운 색이 생겨요.", true, "🎨"], ["노랑과 파랑을 섞으면 빨강이 돼요.", false, "🎨"], ["남은 종이는 바닥에 그대로 둬요.", false, "📄"], ["친구 작품을 허락 없이 만지지 않아요.", true, "🖼️"]]))
];
/** 풍선마다 점 두 개(섞을 물감) → 섞은 색으로 칠하기 */
export function mixPaint(ms: [string, string, string][], sub = "풍선 속 두 물감을 섞은 색으로 칠해요"): QOut {
  const n = ms.length, X = (i: number) => (n === 3 ? [38, 100, 162][i] : [27, 76, 124, 173][i]), Y = (i: number) => (i % 2 ? 48 : 62), rr = n === 3 ? 30 : 23, res = sh(ms.map((m) => m[2]));
  return paint(sub, ms.map((_, i) => ({ d: `M${X(i)} ${Y(i) - rr}A${rr} ${rr} 0 1 1 ${X(i)} ${Y(i) + rr}A${rr} ${rr} 0 1 1 ${X(i)} ${Y(i) - rr}z` })), A.pal(...res), ms.map((m) => res.indexOf(m[2])), {
    under: ms.map((_, i) => `<path d="M${X(i)} ${Y(i) + rr}Q${X(i) + 8} 124 ${X(i)} 154" fill="none" stroke="#5b4636" stroke-width="2.5"/>`).join(""),
    over: ms.map((m, i) => `<circle cx="${X(i) - 8.5}" cy="${Y(i)}" r="8" fill="${A.HEX[m[0]]}" stroke="#5b4636" stroke-width="2"/><circle cx="${X(i) + 8.5}" cy="${Y(i)}" r="8" fill="${A.HEX[m[1]]}" stroke="#5b4636" stroke-width="2"/>`).join(""), ans: ms.map((m) => m[2]).join(" ")
  });
}

// ═════════════ 4단계 몸으로 표현하기 ═════════════
export const PN = Object.keys(A.POSES);
export const CLO = [0, 1, 2, 3, 4];
/** 좌우가 다른 동작(뒤집으면 다른 그림) */
export const ASYM = ["한 팔 들기", "한 발로 서기", "옆으로 기울이기", "비행기 자세", "발차기"];
export const MOVE: [string, string, string][] = [["🐰", "토끼", "깡충깡충 뛰어요"], ["🐍", "뱀", "구불구불 기어요"], ["🐧", "펭귄", "뒤뚱뒤뚱 걸어요"], ["🦋", "나비", "팔랑팔랑 날아요"], ["🐘", "코끼리", "쿵쿵 걸어요"], ["🐢", "거북이", "엉금엉금 기어요"], ["🦀", "게", "옆으로 옆으로 걸어요"]];
const FEEL: [A.Face, string, string][] = [["웃음", "기뻐요", "선물을 받았어요"], ["슬픔", "슬퍼요", "아끼던 풍선이 날아갔어요"], ["화남", "화나요", "내가 쌓은 탑을 누가 일부러 무너뜨렸어요"], ["놀람", "깜짝 놀랐어요", "등 뒤에서 갑자기 ‘와!’ 소리가 났어요"], ["졸림", "졸려요", "밤이 깊어 하품이 자꾸 나와요"], ["무서움", "무서워요", "방이 갑자기 깜깜해졌어요"]];
/** 표정이 서로 닮아서 한 문제에 하나만 써요 */
const FAR: A.Face[] = ["슬픔", "놀람", "무서움"];
const STORY: [string, [string, string][]][] = [["씨앗이 꽃이 되는 몸짓", [["쪼그려 앉기", "씨앗처럼 작게 웅크려요"], ["머리 위로 하트", "새싹처럼 두 손을 모아 올려요"], ["만세", "꽃처럼 두 팔을 활짝 펴요"]]], ["새가 나는 몸짓", [["쪼그려 앉기", "둥지에 앉아 있어요"], ["두 팔 벌리기", "날개를 활짝 펴요"], ["비행기 자세", "바람을 타고 날아요"]]]];
const OUT: P[] = [["🏃", "달리기"], ["⚽", "공차기"], ["🚴", "자전거 타기"], ["🏊", "헤엄치기"]], IN: P[] = [["📖", "책 읽기"], ["🧩", "퍼즐 맞추기"], ["🖍️", "그림 그리기"], ["😴", "낮잠 자기"], ["🎧", "음악 듣기"]];
const PLAYG: [string, string][] = [["숨바꼭질", "술래가 숨은 친구를 찾아요"], ["줄다리기", "두 편이 줄을 잡고 당겨요"], ["기차놀이", "앞 친구 어깨를 잡고 줄지어 가요"], ["얼음땡", "잡히기 전에 ‘얼음’ 하고 멈춰요"], ["사방치기", "그려 놓은 칸을 한 발로 뛰어요"]];
const beat4 = "hits:0.5:kung,jjak,kung,jjak,kung,jjak,kung";
/** 두 팔을 다 든 동작끼리는 말로 가리키기 어려워서 함께 보기로 쓰지 않아요 */
const UP = ["만세", "다리 벌리기", "폴짝 뛰기"];
const NOT = (n: string, k = 3) => pick(PN.filter((x) => x !== n && !(UP.includes(n) && UP.includes(x))), k);
const L4: SRow[] = [
  r("b4gdance", 0, 2, "북소리 쿵에 한 번씩! 그림과 똑같이 팔다리를 움직여요.", () => { const s = pick(["만세", "허리에 손", "손뼉 치기", "두 팔 벌리기", "머리 위로 하트", "다리 벌리기"], 4); return move("북소리에 맞춰 춤을 춰요", s.map((n) => [A.posePic(n), n + "!"] as P), 4, { ans: s.join(" "), beat: beat4 }); }, 2),
  r("b4gnext", 0, 3, "동작 이름을 노래처럼 말해 봐요. 몇 개가 되풀이되나요?", () => { const p = pick(["만세", "허리에 손", "두 팔 벌리기", "쪼그려 앉기", "발차기"], 3), u = rp([[p[0], p[1]], p, [p[0], p[0], p[1]]]), n = 5, a = u[n % u.length]; return picQ("춤 동작이 되풀이돼요. 다음 동작은?", A.posePic(a), p.filter((x) => x !== a).map((x) => A.posePic(x)), A.danceRow([...[...Array(n)].map((_, i) => u[i % u.length]), null]), "svg"); }),
  r("b4gfeel", 0, 2, "음악을 들으며 몸을 살살 흔들어 봐요. 어떤 춤이 나오나요?", () => { const slow = Math.random() < 0.5; return hear(slow ? "mel:sleep:violin:1.2:0.8" : "mel:joy:trumpet:0.6", "이 음악에는 어떤 춤이 어울릴까요?", slow ? "🌸 살랑살랑 부드러운 춤" : "🥁 폴짝폴짝 신나는 춤", ["🌸 살랑살랑 부드러운 춤", "🥁 폴짝폴짝 신나는 춤"], true); }),
  r("b4gsame", 1, 1, "팔이 어디에 있는지 먼저 보고, 다리도 살펴봐요.", () => { const n = rp(PN), c = sh(CLO); return picQ("위 친구와 <b>똑같은 동작</b>을 하는 친구는?", A.posePic(n, c[0]), NOT(n).map((x, i) => A.posePic(x, c[i + 1])), A.posePic(n, c[4]), "svg"); }, 2),
  r("b4gsay", 1, 2, "들은 대로 직접 몸으로 해 봐요. 그다음 내 모습과 같은 그림을 찾아요.", () => { const n = rp(PN); return { t: "", f: "listen", x: { say: `${n}. 이 동작을 하는 친구는 누구일까요?`, lang: "ko-KR" }, big: "🎧", sub: "잘 듣고 몸으로 해 본 다음, 맞는 그림을 골라요", voice: `${n}. 이 동작을 하는 친구는 누구일까요?`, opts: sh([n, ...NOT(n)]).map((x) => A.posePic(x)), ans: A.posePic(n) }; }, 2),
  r("b4gdo", 1, 2, "거울을 보듯 그림을 보고 그대로 따라 해요. 천천히 해도 괜찮아요.", () => { const s = pick(PN.filter((x) => x !== "차렷" && x !== "비행기 자세"), 3); return move("그림을 보고 똑같이 따라 해요", s.map((n) => [A.posePic(n), n + "!"] as P), 4, { ans: s.join(" ") }); }),
  r("b4gani", 1, 2, "그 동물이 되어 직접 움직여 봐요. 빠른가요, 느린가요?", () => match("", "동물과 움직이는 모습을 이어요", pick(MOVE, 3).map((x) => [lab(x[0], x[1]), x[2]] as P))),
  r("b4gone", 2, 1, "땅에 닿은 발을 세어 봐요. 발이 하나만 닿은 친구가 있어요.", () => { const n = rp(["한 발로 서기", "발차기", "비행기 자세"]); return picQ("<b>한 발로</b> 균형을 잡고 있는 친구는?", A.posePic(n), pick(["만세", "허리에 손", "두 팔 벌리기", "다리 벌리기", "쪼그려 앉기"], 3).map((x) => A.posePic(x))); }),
  r("b4gbal", 2, 3, "앞의 한 점을 바라보면 덜 흔들려요. 흔들리면 발을 내려도 돼요.", () => move("흔들흔들 균형 잡기에 도전해요", [["두 팔 벌리기", "두 팔을 옆으로 쭉 벌려요"], ["한 발로 서기", "한 발을 들고 그대로 버텨요"], ["비행기 자세", "비행기처럼 몸을 기울여요"]].map(([p, t]) => [A.posePic(p), t] as P), 6, { ans: "균형 잡기" })),
  r("b4gbalq", 2, 2, "직접 일어나서 해 봐요. 어떻게 할 때 덜 흔들리나요?", askQ([["한 발로 설 때 팔은 어떻게 하면 덜 흔들릴까요?", "옆으로 쭉 벌려요", "뒤로 감춰요|눈을 가려요", "🧍"], ["좁은 평균대 위를 걸을 때는 어떻게 할까요?", "앞을 보며 천천히 걸어요", "눈을 감고 뛰어요|뒤로 빨리 걸어요", "🤸"], ["두 발을 어떻게 하고 서면 더 튼튼할까요?", "어깨만큼 벌리고 서요", "딱 붙이고 까치발로 서요|한 발만 들고 서요", "🦶"], ["균형을 잃고 넘어질 것 같으면?", "두 발을 땅에 디뎌요", "친구를 세게 잡아당겨요|눈을 꼭 감아요", "😮"]])),
  r("b4gorder", 3, 4, "🔊를 다시 듣고, 말하는 차례대로 몸을 움직여 봐요.", () => { const s = pick(["만세", "허리에 손", "손뼉 치기", "두 팔 벌리기", "쪼그려 앉기", "폴짝 뛰기", "발차기"], 3), t = `먼저 ${s[0]}, 다음은 ${s[1]}, 마지막은 ${s[2]}`; return { ...order("율동 차례를 잘 듣고, 그대로 놓아요", s.map((x) => lab(A.posePic(x), ""))), voice: t + ". 들은 차례대로 놓아요", ans: s.join(" ") }; }),
  r("b4gyul", 3, 2, "노래를 부르며 동작을 이어 봐요. 틀려도 즐겁게!", () => { const s = rp([["별 율동", "star", [["머리 위로 하트", "머리 위에 큰 별을 만들어요"], ["만세", "두 손을 반짝반짝 흔들어요"], ["옆으로 기울이기", "옆으로 몸을 기울여요"]]], ["나비 율동", "fly", [["두 팔 벌리기", "나비처럼 날개를 펴요"], ["만세", "팔랑팔랑 위로 날아요"], ["쪼그려 앉기", "꽃 위에 살포시 앉아요"]]]] as [string, string, P[]][]); return move("노래에 맞춰 율동을 배워요", s[2].map(([p, t]) => [A.posePic(p), t] as P), 7, { ans: s[0], beat: `mel:${s[1]}:xylo:0.8` }); }),
  r("b4gface", 4, 1, "거울 앞에서 그 표정을 지어 봐요. 눈썹과 입이 어떻게 되나요?", () => { const f = rp(FEEL); return picQ(`<b>${f[2]}.</b><br>어떤 표정일까요?`, A.facePic(f[0]), pick(FEEL.filter((x) => x !== f && !(FAR.includes(f[0]) && FAR.includes(x[0]))), 2).map((x) => A.facePic(x[0]))); }, 2),
  r("b4gfacem", 4, 2, "표정을 하나씩 따라 지어 봐요. 그때 마음이 어땠나요?", () => match("", "표정과 마음을 이어요", pick([...FEEL.filter((x) => !FAR.includes(x[0])), rp(FEEL.filter((x) => FAR.includes(x[0])))], 3).map((x) => [A.facePic(x[0]), x[1]] as P))),
  r("b4gstory", 4, 3, "이야기를 몸으로 해 봐요. 가장 작은 모습에서 시작해 점점 커져요.", () => { const s = rp(STORY); return order(`${s[0]}이에요. 차례대로 놓아요`, s[1].map((x) => lab(A.posePic(x[0]), "")), {}); }),
  r("b4gact", 4, 2, "이야기 속 주인공이 되어 천천히 움직여요.", () => { const s = rp(STORY); return move(`${josa(s[0], "을/를")} 해 봐요`, s[1].map(([p, t]) => [A.posePic(p), t] as P), 5, { ans: s[0] }); }),
  r("b4gplay", 5, 2, "그 놀이를 할 때 친구들이 어떤 모습인지 떠올려 봐요.", () => match("", "놀이와 노는 방법을 이어요", pick(PLAYG, 3))),
  r("b4gsort", 5, 1, "그 일을 하는 흉내를 내 봐요. 숨이 차고 몸이 많이 움직이나요?", () => sort("", "몸을 많이 움직이는 놀이와 조용히 하는 놀이를 나누어요", "🏃 몸을 움직여요", "🤫 조용히 해요", OUT.map(L), IN.map(L), 6)),
  r("b4gox", 5, 1, "", oxQ([["운동하기 전에 준비 운동을 해요.", true, "🤸"], ["줄을 서서 차례를 지켜요.", true, "🧍"], ["친구를 밀면서 놀아요.", false, "😣"], ["땀을 흘린 다음에는 물을 마셔요.", true, "💧"], ["숨바꼭질할 때 찻길에 숨어요.", false, "🚗"], ["춤은 꼭 어른만 출 수 있어요.", false, "💃"], ["몸이 아프면 쉬어요.", true, "🤒"]]))
];

// ═════════════ 5단계 예술가 도전 ═════════════
const INTRO: [string, string, string][] = [["무지개 물고기", "제 그림의 제목은 무지개 물고기예요", "🐟"], ["우리 집", "저는 우리 가족이 사는 집을 그렸어요", "🏠"], ["씽씽 자동차", "빨간색 자동차가 씽씽 달려요", "🚗"], ["우주 로켓", "이 로켓을 타고 달나라에 가고 싶어요", "🚀"], ["봄 나비", "나비가 꽃밭에서 춤을 춰요", "🦋"]];
const SAYQ: [string, string, string, string][] = [["🖼️", "내 그림을 친구들에게 소개할 때 가장 먼저 할 말은?", "제 그림의 제목은 봄 소풍이에요", "배가 고파요|저 그림은 별로예요"], ["👏", "친구가 작품을 보여 주면 어떻게 말할까요?", "색이 정말 예쁘다!", "하나도 안 멋져|내 것만 봐"], ["🎨", "어떤 마음으로 그렸는지 소개하는 말은?", "바다가 보고 싶어서 그렸어요", "연필은 길어요|점심에 김밥을 먹었어요"], ["🙋", "무엇으로 만들었는지 소개하는 말은?", "나뭇잎을 붙여서 만들었어요", "오늘은 비가 와요|저는 여섯 살이에요"]];
const MSTORY: [string, string, string, string[]][] = [["mel:sleep:violin:1.3:0.7", "stars", "달님이 뜬 조용한 밤", ["sled", "party", "race"]], ["mel:bell:xylo:0.75", "sled", "썰매를 타고 신나게 달리는 길", ["sleep", "rain", "stars"]], ["mel:joy:trumpet:0.7", "party", "모두 모여 축하하는 잔치", ["sleep", "rain", "stars"]]];
const SOUNDP: [string, string, string, string][] = [["hits:0.18:chik,chik,chik,chik,chik,chik,chik,chik,chik,chik", "rain", "보슬보슬 비", "마라카스"], ["hits:0.7:kung,kung,kung,kung", "elephant", "쿵쿵 걷는 코끼리", "북"], ["hits:0.75:ching,ching,ching", "stars", "반짝이는 별", "트라이앵글"], ["hits:0.25:ttak,ttak,ttak,ttak,ttak,ttak,ttak", "horse", "다그닥 달리는 말", "캐스터네츠"]];
const PIC4: Record<string, P[]> = { 비: [["☁️", "먹구름이 몰려와요"], ["🌧️", "비가 주룩주룩 내려요"], ["🌈", "비가 그치고 무지개가 떠요"]], 생일: [["🎁", "선물을 준비해요"], ["🎂", "촛불을 후 불어요"], ["🎉", "다 함께 춤을 춰요"]], 농부: [["🌱", "씨앗을 심어요"], ["💧", "물을 줘요"], ["🌻", "꽃이 활짝 피어요"]] };
/** 네모와 색으로 꾸민 그림(몬드리안처럼) */
function mondri(sub: string): QOut {
  const M = rp([["M20 8H92V76H20z", "M92 8H180V44H92z", "M92 44H180V112H92z", "M20 76H92V152H20z", "M92 112H180V152H92z"], ["M20 8H128V84H20z", "M128 8H180V56H128z", "M128 56H180V152H128z", "M20 84H76V152H20z", "M76 84H128V152H76z"]]);
  const C = ["빨강", "파랑", "노랑"], base = sh(C), cols = [base[0], base[1], base[2], base[1], base[0]];
  const pic: A.PaintPic = { name: "네모", e: "", regs: M, over: `<g fill="none" stroke="#2b2b35" stroke-width="7">${M.map((d) => `<path d="${d}"/>`).join("")}</g>`, col: cols };
  return paint(sub, M.map((d) => ({ d })), A.pal(...C), cols.map((c) => C.indexOf(c)), { big: A.painted(pic, cols), bk: "svg", over: pic.over, ans: "네모 그림 " + cols.join(" ") });
}
const mShort = MASTER.filter((m) => !m.hard);
const L5: SRow[] = [
  r("b5tfree", 0, 1, "정답이 없어요! 내가 좋아하는 색으로 끝까지 칠해요.", () => freePaint(rp(A.PAINTS), "내 마음대로 칠해서 그림을 완성해요"), 2),
  r("b5tdraw", 0, 3, "숫자 차례대로 그려요. 천천히 그리면 더 멋진 그림이 돼요.", () => { const g = rp(["로켓", "자동차", "나비", "고양이", "꽃", "아이스크림"]); return draw(g, `${josa(g, "을/를")} 멋지게 그려서 완성해요`); }),
  r("b5thalf", 0, 4, "가운데 선이 거울이에요. 왼쪽이 두 칸 나가면 오른쪽도 두 칸 나가요.", () => { const h = rp(["하트", "집", "꽃병"]); return { ...draw("반쪽" + h, `오른쪽 반을 그려서 ${josa(h, "을/를")} 완성해요`), ans: "반쪽 " + h }; }),
  r("b5cart", 1, 2, "그림을 천천히 살펴봐요. 무엇이 가장 크게 그려져 있나요?", () => { const m = rp(mShort); return { t: "", big: masterPic(m), bk: "svg", sub: m.see[0], opts: sh([m.see[1], ...m.see[2].split("|")]), ans: m.see[1], long: true }; }, 2),
  r("b5cartn", 1, 3, "그림 속에 무엇이 보이는지 말해 봐요. 제목 안에 그것이 들어 있어요.", () => { const m = rp(mShort); return { t: "", big: masterPic(m), bk: "svg", sub: "이 그림에 어울리는 제목은?", opts: sh([m.name, ...pick(mShort.filter((x) => x !== m).map((x) => x.name), 2)]), ans: m.name, long: true }; }),
  r("b5cartm", 1, 3, "그림마다 가장 눈에 띄는 것을 먼저 찾고, 제목과 견주어 봐요.", () => match("", "그림과 제목을 이어요", pick(mShort, 3).map((m) => [masterPic(m, true), m.name] as P))),
  r("b5cartp", 1, 3, "보기 그림을 보고 큰 칸부터 차례로 칠해 봐요.", () => mondri("보기처럼 네모와 색으로 꾸민 그림을 칠해요")),
  r("b5msong", 2, 3, "동그라미 색과 같은 건반을 왼쪽부터 눌러요. 노래가 들리나요?", () => { const k = rp(["star", "plane", "bell", "fly"]), inst = rp(["piano", "xylo", "guitar"]); const N = { piano: "피아노로", xylo: "실로폰으로", guitar: "기타로" }[inst]; return play(`${N} <b>${TUNES[k].name}</b>의 앞부분을 연주해요`, NPAD(k === "star" ? 6 : 5, inst), keysOf(k, 7), { ans: `${INS[inst][1]} ${TUNES[k].name}` }); }, 2),
  r("b5minst", 2, 2, "소리가 뚝뚝 끊기나요, 길게 이어지나요? 다시 들어 봐요.", () => { const k = farInst(4); return hear(k[0], "무대 뒤에서 들리는 악기는 무엇일까요?", iLab(k[0]), sh(k).map(iLab)); }),
  r("b5morder", 2, 4, "악기 이름을 들은 차례대로 소리 내어 말해 봐요.", () => { const k = farInst(3); return order("악기 세 개가 차례로 소리를 내요. 들은 차례대로 놓아요", k.map(iLab), { inst: `multi:${k.join(",")}` }); }),
  r("b5mfree", 3, 1, "정답이 없어요! 쿵, 짝, 칭을 마음대로 섞어 봐요.", () => play("나만의 리듬을 만들어요. 여덟 칸을 채워요", BPAD, null, { free: 8, ans: "나만의 리듬" }), 2),
  r("b5mfreem", 3, 2, "정답이 없어요! 높은 음과 낮은 음을 섞으면 더 재미있어요.", () => play("나만의 가락을 만들어요. 여덟 칸을 채워요", NPAD(8), null, { free: 8, ans: "나만의 가락" })),
  r("b5mrule", 3, 4, "처음부터 소리 내어 읽어 봐요. 똑같은 묶음이 어디서 다시 시작하나요?", () => { const u = rp([[0, 1, 1], [0, 0, 1], [0, 1, 2], [1, 1, 2]]), n = 3 * u.length; const full = [...Array(n)].map((_, i) => u[i % 3]), a = beatName(full.slice(6)); const w = pick([[0, 1, 1], [0, 0, 1], [0, 1, 2], [1, 1, 2], [1, 0, 1]].filter((x) => x.join() !== u.join()).map(beatName), 2); return { t: "", big: `<div class="beatq">${full.slice(0, 6).map((k) => `<i>${BPAD[k].l}</i>`).join("")}<b>?</b></div>`, bk: "html", sub: "리듬이 되풀이돼요. 물음표에 올 리듬은?", opts: sh([a, ...w]), ans: a, x: { inst: `hits:0.4:${full.slice(0, 6).map((k) => BPAD[k].s.slice(4)).join(",")}` } }; }),
  r("b5mstory", 4, 2, "음악이 빠른가요, 느린가요? 듣고 떠오르는 장면을 말해 봐요.", () => { const m = rp(MSTORY); return hear(m[0], "이 음악으로 그림책을 만들어요. 어울리는 장면은?", mood(m[1], m[2]), sh([mood(m[1], m[2]), ...pick(m[3], 2).map((k) => mood(k))])); }),
  r("b5msnd", 4, 3, "소리를 입으로 흉내 내 봐요. 무엇이 떠오르나요?", () => { const s = rp(SOUNDP); return hear(s[0], "이 소리는 이야기 속 무엇을 나타낼까요?", mood(s[1], s[2]), opt(mood(s[1], s[2]), SOUNDP.map((x) => mood(x[1], x[2])), 3)); }),
  r("b5tstory", 4, 2, "이야기의 시작을 먼저 찾고, 그다음에 어떻게 될지 생각해요.", () => { const k = rp(Object.keys(PIC4)); return order("그림으로 이야기를 만들어요. 차례대로 놓아요", PIC4[k].map(L)); }),
  r("b5tintro", 5, 2, "작품을 보는 친구가 궁금해할 것을 생각해 봐요. 제목, 재료, 그린 까닭이에요.", () => { const s = rp(SAYQ); return { t: "", big: s[0], bk: "one", sub: s[1], opts: sh([s[2], ...s[3].split("|")]), ans: s[2], long: true }; }),
  r("b5tsay", 5, 3, "허리를 펴고, 친구들을 보며 또박또박 말해요.", () => { const s = rp(INTRO); return speak("", "내 작품을 소개해요. 큰 소리로 따라 말해요", s[1], "ko-KR", { big: s[2], bk: "one", voice: `따라 말해요. ${s[1]}` }); }, 2),
  r("b5tox", 5, 1, "", oxQ([["미술관에서는 그림을 눈으로만 봐요.", true, "🖼️"], ["작품을 소개할 때는 친구들을 보며 말해요.", true, "🙋"], ["연주회에서는 큰 소리로 떠들어요.", false, "🎻"], ["내 그림에는 내 이름을 적어 둘 수 있어요.", true, "✏️"], ["하늘은 꼭 파란색으로만 칠해야 해요.", false, "🎨"], ["친구 작품과 내 작품은 달라도 괜찮아요.", true, "🤝"], ["그림을 그리는 사람을 화가라고 해요.", true, "🎨"], ["음악을 만드는 사람을 요리사라고 해요.", false, "🎼"]]))
];
export const ART: SRow[][] = [L1, L2, L3, L4, L5];
