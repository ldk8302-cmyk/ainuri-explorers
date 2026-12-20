/**
 * 과목별 연습 1~5단계 기록
 * - 과목마다 지금 고른 단계를 따로 기억해요(한글 hL · 수학 mL · 영어 lp 첫 칸).
 * - 승급 기준은 없어요. 언제든 아무 단계나 골라요.
 * - 단계마다 가장 좋은 기록: 0 아직 · 1 연습 중 · 2 습득(80점 이상) · 3 만점
 * 서버(앱스 스크립트)를 아직 새로 배포하지 않았어도 기록이 사라지지 않게 이 기기에도 함께 적어 둬요.
 */
import { N } from "../core/util";
import { LP0, LP_RE, LQ0, LQ_RE, type Player } from "./player";
import { LV_MAX, LV_SUBJ, type LvSubj } from "../quiz/levels";
import { giveRandomSticker, giveSticker } from "./extras";
import { STK_BY } from "../data/stickers";

export const LV_PASS = 80;
/** 처음 습득했을 때 받는 포인트(연습장 절반 규칙과 상관없이 그대로) · 만점 더하기 · 과목 박사 */
export const LV_REWARD = 30, LV_PERFECT = 20, LV_ALL = 100;
export const LV_STK: Record<LvSubj, string> = { h: "xh", m: "xq", e: "xe", s: "xz", a: "xa", c: "xr" };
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
export const gradeOf = (p: Player, s: LvSubj, lv: number) => +recOf(p, s)[idx(s, clampLv(lv))];
export const masteredCount = (p: Player, s: LvSubj) => [1, 2, 3, 4, 5].filter((l) => gradeOf(p, s, l) >= 2).length;

export interface LvGain { lines: string[]; first: boolean; perfect: boolean; all: boolean; grade: number; pt: number }
/** 단계 연습을 끝냈을 때: 기록 올리기 + 처음 습득 보상 */
export function recordLv(p: Player, s: LvSubj, lv: number, sc: number): LvGain {
  const l = clampLv(lv), lp = recOf(p, s), i = idx(s, l), old = +lp[i];
  const g = sc >= 100 ? 3 : sc >= LV_PASS ? 2 : 1;
  const out: LvGain = { lines: [], first: false, perfect: false, all: false, grade: Math.max(old, g), pt: 0 };
  if (g > old) saveRec(p, s, lp.slice(0, i) + g + lp.slice(i + 1));
  if (g >= 2 && old < 2) {
    out.first = true;
    out.pt += LV_REWARD;
    const st = giveRandomSticker(p);
    p.bh = Math.min(20, N(p.bh) + 1);
    out.lines.push(`🏅 ${l}단계 습득! 메달을 받았어요 +${LV_REWARD}P · ${STK_BY[st]?.[1] ?? "🧸"} 스티커 · 💡 힌트 +1`);
    if (masteredCount(p, s) === LV_MAX) {
      out.all = true;
      out.pt += LV_ALL;
      if (giveSticker(p, LV_STK[s])) out.lines.push(`🎓 1~5단계를 모두 습득했어요! ‘${STK_BY[LV_STK[s]][2]}’ 특별 스티커 +${LV_ALL}P`);
      else out.lines.push(`🎓 1~5단계를 모두 습득했어요! +${LV_ALL}P`);
    }
  }
  if (g === 3 && old < 3) { out.perfect = true; out.pt += LV_PERFECT; out.lines.push(`👑 ${l}단계 만점 왕관! +${LV_PERFECT}P`); }
  if (!out.first && !out.perfect) {
    if (g >= 2) out.lines.push(`⭐ ${l}단계 복습 완료! 실력이 단단해지고 있어요`);
    else out.lines.push(old >= 2 ? `🌱 ${l}단계는 이미 습득했어요. 천천히 다시 해 봐도 좋아요` : `🌱 ${LV_PASS}점을 넘으면 ${l}단계 메달을 받아요. 조금만 더 힘내요!`);
  }
  p.pt += out.pt;
  return out;
}
