/**
 * 과목별 연습 1~5단계 기록
 * - 과목마다 지금 고른 단계를 따로 기억해요(한글 hL · 수학 mL · 영어 lp 첫 칸).
 * - 승급 기준은 없어요. 언제든 아무 단계나 골라요.
 * - 단계마다 가장 좋은 기록: 0 아직 · 1 연습 중 · 2 습득(80점 이상) · 3 만점
 * 서버(앱스 스크립트)를 아직 새로 배포하지 않았어도 기록이 사라지지 않게 이 기기에도 함께 적어 둬요.
 */
import { N } from "../core/util";
import { LH0, LH_RE, LS0, LS_RE, LP0, LP_RE, LQ0, LQ_RE, type Player } from "./player";
import { LV_MAX, LV_SUBJ, type LvSubj } from "../quiz/levels";
import { LV_HARD } from "../quiz/levels";
import { addBonusPlay, addHints, giftItem, giveRandomSticker, giveSticker, stkLabel } from "./extras";
import { STK_BY } from "../data/stickers";
import { LV, SUBJ_BADGE } from "./rewards";

export const LV_PASS = 80;
/** 처음 습득했을 때 받는 포인트(연습장 절반 규칙과 상관없이 그대로) · 만점 더하기 · 과목 박사 */
export const LV_REWARD = LV.first, LV_PERFECT = LV.perfect, LV_ALL = LV.all;
export const LV_STK = SUBJ_BADGE;
/** 과학·예체능·코딩 단계 기록(lq): 앞 3칸은 고른 단계, 뒤 15칸은 단계별 기록 */
const Q_SUBJ: LvSubj[] = ["s", "a", "c"];
const isQ = (s: LvSubj) => Q_SUBJ.includes(s);
const QKEY = (id: string) => "kk-lq-" + id;
export function lqOf(p: Player): string {
  const a = LQ_RE.test(p.lq || "") ? p.lq : LQ0;
  let b = LQ0;
  try { const v = localStorage.getItem(QKEY(p.id)) || ""; if (LQ_RE.test(v)) b = v; } catch { /* */ }
  const head = [0, 1, 2].map((i) => (a[i] === "1" && b[i] !== "1" ? b[i] : a[i])).join("");
  const ch = head + [...a.slice(3)].map((c, i) => String(Math.max(+c, +b[i + 3]))).join("");
  if (ch !== p.lq) p.lq = ch;
  return ch;
}
function saveQ(p: Player, lq: string) {
  p.lq = lq;
  try { localStorage.setItem(QKEY(p.id), lq); } catch { /* */ }
}
const LKEY = (id: string) => "kk-lp-" + id;

/** 서버 기록과 기기 기록을 합쳐요(단계별 기록은 더 좋은 쪽, 영어 단계는 서버 쪽) */
export function lpOf(p: Player): string {
  const a = LP_RE.test(p.lp || "") ? p.lp : LP0;
  let b = LP0;
  try { const v = localStorage.getItem(LKEY(p.id)) || ""; if (LP_RE.test(v)) b = v; } catch { /* */ }
  const ch = (a[0] === "1" && b[0] !== "1" ? b[0] : a[0]) + [...a.slice(1)].map((c, i) => String(Math.max(+c, +b[i + 1]))).join("");
  if (ch !== p.lp) p.lp = ch;
  return ch;
}
function save(p: Player, lp: string) {
  p.lp = lp;
  try { localStorage.setItem(LKEY(p.id), lp); } catch { /* */ }
}
const idx = (s: LvSubj, lv: number) => isQ(s) ? 3 + Q_SUBJ.indexOf(s) * LV_MAX + (lv - 1) : 1 + LV_SUBJ.indexOf(s) * LV_MAX + (lv - 1);
// ── 🔥 도전(66단계): 기본과 따로 기억해요. 서버를 새로 배포하기 전에는 이 기기에만 남아요 ──
const H_SUBJ: LvSubj[] = ["h", "m", "e", "s", "a", "c"];
const HKEY = (id: string) => "kk-lh-" + id;
export const hasHard = (s: LvSubj) => !!LV_HARD[s];
export function lhOf(p: Player): string {
  const a = LH_RE.test(p.lh || "") ? p.lh : LH0;
  let b = LH0;
  try { const v = localStorage.getItem(HKEY(p.id)) || ""; if (LH_RE.test(v)) b = v; } catch { /* */ }
  return (p.lh = (b === LH0 ? a : b).slice(0, 6) + [...a.slice(6)].map((c, i) => String(Math.max(+c, +b[i + 6]))).join(""));
}
function saveH(p: Player, v: string) { p.lh = v; p.ts = Date.now(); try { localStorage.setItem(HKEY(p.id), v); } catch { /* */ } }
const hIdx = (s: LvSubj, lv: number) => 6 + H_SUBJ.indexOf(s) * LV_MAX + (lv - 1);
export const hardOn = (p: Player, s: LvSubj) => hasHard(s) && lhOf(p)[H_SUBJ.indexOf(s)] === "1";
export function setHard(p: Player, s: LvSubj, on: boolean) { if (!hasHard(s)) return; const h = lhOf(p), i = H_SUBJ.indexOf(s); saveH(p, h.slice(0, i) + (on ? "1" : "0") + h.slice(i + 1)); }
/** 🔥 도전 스티커 [그림, 이름] — 단계마다 하나, 다섯을 모두 모으면 챔피언. 도전 기록에서 바로 나와요(스티커 저장 칸 140개를 쓰지 않아요) */
export const HARD_STK: Partial<Record<LvSubj, [string, string][]>> = {
  h: [["🖍️", "자모음 용사"], ["🔎", "낱말 용사"], ["💬", "문장 용사"], ["📚", "이야기 용사"], ["🎤", "말하기 용사"], ["🦁", "국어 챔피언"]],
  m: [["💯", "숫자 용사"], ["➕", "연산 용사"], ["🔷", "도형 용사"], ["🧩", "규칙 용사"], ["🧠", "생각 용사"], ["🐲", "수학 챔피언"]],
  e: [["🔤", "알파벳 용사"], ["🍎", "영단어 용사"], ["✍️", "영문장 용사"], ["🗣️", "회화 용사"], ["📖", "읽기 용사"], ["🦅", "영어 챔피언"]],
  s: [["🌿", "자연 용사"], ["🧲", "신기 용사"], ["🌈", "원리 용사"], ["🧪", "실험 용사"], ["🚀", "우주 용사"], ["🦖", "과학 챔피언"]],
  a: [["🎨", "색깔 용사"], ["🎵", "음악 용사"], ["✂️", "미술 용사"], ["🤸", "몸짓 용사"], ["🌟", "예술 용사"], ["🦄", "예체능 챔피언"]],
  c: [["👣", "첫걸음 용사"], ["🔢", "순서 용사"], ["🔁", "반복 용사"], ["🧩", "해결 용사"], ["🎓", "코딩 용사"], ["🤖", "코딩 챔피언"]]
};
/** 이 과목에서 얻은 도전 스티커(여섯 칸) */
export const hardStk = (p: Player, s: LvSubj): boolean[] => { const a = [1, 2, 3, 4, 5].map((l) => gradeOf(p, s, l, true) >= 2); return [...a, a.every(Boolean)]; };
/** 도전 보상: 기본보다 두 배 넘게 커요 */
export const HARD_REWARD = LV.hardFirst, HARD_PERFECT = LV.hardPerfect, HARD_ALL = LV.hardAll;

// ── ⭐ 별 다섯 개: 한 판(10문제)에서 80점을 넘을 때마다 하나 — 같은 단계에 새 문제가 많이 남아 있다는 걸 보여 줘요 ──
export const STAR_MAX = 5;
/** 별 다섯 개를 다 모았을 때 받는 포인트(기본 · 도전) — 희귀한 스티커도 함께 줘요 */
export const STAR_REWARD = LV.stars, STAR_REWARD_H = LV.hardStars;
const SKEY = (id: string) => "kk-ls-" + id;
const sIdx = (s: LvSubj, lv: number, hard: boolean) => (hard ? 30 : 0) + H_SUBJ.indexOf(s) * LV_MAX + (lv - 1);
function lsOf(p: Player): string {
  const a = LS_RE.test(p.ls || "") ? p.ls : LS0;
  let b = LS0;
  try { const v = localStorage.getItem(SKEY(p.id)) || ""; if (LS_RE.test(v)) b = v; } catch { /* */ }
  return (p.ls = [...a].map((c, i) => String(Math.max(+c, +b[i]))).join(""));
}
/** 이 단계에서 모은 별(0~5). 별이 생기기 전에 메달을 받은 단계는 별 1개부터 */
export const starsOf = (p: Player, s: LvSubj, lv: number, hard = false) => Math.max(+lsOf(p)[sIdx(s, clampLv(lv), hard)], gradeOf(p, s, lv, hard) >= 2 ? 1 : 0);
function addStar(p: Player, s: LvSubj, l: number, hard: boolean, had: number, sc: number, out: LvGain) {
  out.stars = had;
  if (sc < LV_PASS || had >= STAR_MAX) return;
  const n = had + 1, v = lsOf(p), i = sIdx(s, l, hard);
  p.ls = v.slice(0, i) + n + v.slice(i + 1);
  try { localStorage.setItem(SKEY(p.id), p.ls); } catch { /* */ }
  out.stars = n; out.star = true;
  if (n < STAR_MAX) { out.lines.push(`⭐ ${l}단계 별 ${n}/${STAR_MAX}`); return; }
  const pt = hard ? STAR_REWARD_H : STAR_REWARD;
  out.full = true; out.pt += pt; p.pt += pt;
  out.lines.push(`🌟 ${l}단계 별 다섯 개 완성! +${pt}P · ${stkLabel(giveRandomSticker(p, hard ? 2 : 1))}`);
}

/** 이 과목의 기록 문자열 · 저장 */
const recOf = (p: Player, s: LvSubj) => (isQ(s) ? lqOf(p) : lpOf(p));
const saveRec = (p: Player, s: LvSubj, v: string) => (isQ(s) ? saveQ(p, v) : save(p, v));
const clampLv = (lv: number) => Math.max(1, Math.min(LV_MAX, Math.round(N(lv)) || 1));

/** 지금 고른 단계 */
export function lvOf(p: Player, s: LvSubj): number {
  if (s === "h") return clampLv(p.hL);
  if (s === "m") return clampLv(p.mL);
  if (isQ(s)) return clampLv(+lqOf(p)[Q_SUBJ.indexOf(s)]);
  return clampLv(+lpOf(p)[0]);
}
export function setLv(p: Player, s: LvSubj, lv: number) {
  const v = clampLv(lv);
  if (s === "h") p.hL = v;
  else if (s === "m") p.mL = v;
  else if (isQ(s)) { const q = lqOf(p), i = Q_SUBJ.indexOf(s); saveQ(p, q.slice(0, i) + v + q.slice(i + 1)); }
  else { const lp = lpOf(p); save(p, v + lp.slice(1)); }
  p.ts = Date.now();
}
/** 단계 기록(0~3) */
export const gradeOf = (p: Player, s: LvSubj, lv: number, hard = false) => +(hard ? lhOf(p)[hIdx(s, clampLv(lv))] : recOf(p, s)[idx(s, clampLv(lv))]);
export const masteredCount = (p: Player, s: LvSubj, hard = false) => [1, 2, 3, 4, 5].filter((l) => gradeOf(p, s, l, hard) >= 2).length;

export interface LvGain { lines: string[]; first: boolean; perfect: boolean; all: boolean; grade: number; pt: number; /** 모은 별 · 이번에 하나 더 받았는지 · 방금 다섯 개를 다 모았는지 */ stars?: number; star?: boolean; full?: boolean }
/** 단계 연습을 끝냈을 때: 기록 올리기 + 처음 습득 보상 */
export function recordLv(p: Player, s: LvSubj, lv: number, sc: number, hard = false): LvGain {
  const h = hard && hasHard(s), l = clampLv(lv), had = starsOf(p, s, l, h), out = h ? recordHard(p, s, l, sc) : recordBase(p, s, l, sc);
  addStar(p, s, l, h, had, sc, out);
  return out;
}
function recordBase(p: Player, s: LvSubj, lv: number, sc: number): LvGain {
  const l = clampLv(lv), lp = recOf(p, s), i = idx(s, l), old = +lp[i];
  const g = sc >= 100 ? 3 : sc >= LV_PASS ? 2 : 1;
  const out: LvGain = { lines: [], first: false, perfect: false, all: false, grade: Math.max(old, g), pt: 0 };
  if (g > old) saveRec(p, s, lp.slice(0, i) + g + lp.slice(i + 1));
  if (g >= 2 && old < 2) {
    out.first = true;
    out.pt += LV_REWARD;
    const st = giveRandomSticker(p, l >= 4 ? 1 : 0);
    const bh = addHints(p, 1);
    out.lines.push(`🏅 ${l}단계 습득! +${LV_REWARD}P · ${stkLabel(st)}${bh ? " · 💡 +1" : ""}`);
    if (masteredCount(p, s) === LV_MAX) {
      out.all = true;
      out.pt += LV_ALL;
      if (giveSticker(p, LV_STK[s])) out.lines.push(`🎓 5단계 모두 습득! ${STK_BY[LV_STK[s]][1]} +${LV_ALL}P`);
      else out.lines.push(`🎓 5단계 모두 습득! +${LV_ALL}P`);
    }
  }
  if (g === 3 && old < 3) { out.perfect = true; out.pt += LV_PERFECT; out.lines.push(`👑 ${l}단계 만점 왕관! +${LV_PERFECT}P`); }
  if (!out.first && !out.perfect) {
    if (g >= 2) out.lines.push(`👏 ${l}단계 새 문제도 잘 풀었어요!`);
    else out.lines.push(old >= 2 ? `🌱 ${l}단계는 이미 습득했어요. 천천히 다시 해 봐도 좋아요` : `🌱 ${LV_PASS}점을 넘으면 ${l}단계 메달을 받아요. 조금만 더 힘내요!`);
  }
  p.pt += out.pt;
  return out;
}
/** 🔥 도전 단계를 끝냈을 때: 도전 스티커 + 희귀한 스티커 + 큰 포인트 + 힌트 2개 */
function recordHard(p: Player, s: LvSubj, l: number, sc: number): LvGain {
  const old = gradeOf(p, s, l, true), g = sc >= 100 ? 3 : sc >= LV_PASS ? 2 : 1;
  const out: LvGain = { lines: [], first: false, perfect: false, all: false, grade: Math.max(old, g), pt: 0 };
  if (g > old) { const h = lhOf(p), i = hIdx(s, l); saveH(p, h.slice(0, i) + g + h.slice(i + 1)); }
  const K = HARD_STK[s];
  if (g >= 2 && old < 2) {
    out.first = true; out.pt += HARD_REWARD;
    const bh = addHints(p, 2);
    if (K) out.lines.push(`🔥 도전 스티커 ${K[l - 1][0]} ${K[l - 1][1]}!`);
    out.lines.push(`🔥 ${l}단계 도전 성공! +${HARD_REWARD}P · ${stkLabel(giveRandomSticker(p, 2))} ${bh ? ` · 💡 +${bh}` : ""}`);
    if (masteredCount(p, s, true) === LV_MAX) {
      out.all = true; out.pt += HARD_ALL; const more = addBonusPlay(p.id);
      out.lines.push(`🏆 도전 다섯 단계 모두 성공! ${K ? K[5][0] + " " + K[5][1] + " 스티커 · " : ""}+${HARD_ALL}P · ${giftItem(p, 400)}${more ? " · ⚡ 놀이 +1" : ""}`);
    }
  }
  if (g === 3 && old < 3) { out.perfect = true; out.pt += HARD_PERFECT; out.lines.push(`👑 ${l}단계 도전 만점! +${HARD_PERFECT}P`); }
  if (!out.first && !out.perfect) out.lines.push(g >= 2 ? `🔥 ${l}단계 도전 다시 성공!` : old >= 2 ? "🔥 어려운 문제도 끝까지 풀었어요!" : `🔥 어려운 문제에 도전한 것만으로도 멋져요! ${LV_PASS}점을 넘으면 도전 스티커를 받아요`);
  p.pt += out.pt;
  return out;
}
