/**
 * 4단계: 출석 도장 · 오늘의 목표 · 복습 문제 · 스티커 · 이벤트 티켓
 */
import { today } from "../core/util";
import type { Q } from "../quiz/types";
import { randomSticker, STK_BY } from "../data/stickers";
import { seasonOf } from "../data/items";
import type { Player } from "./player";

export const GOAL = 3;        // 오늘의 목표: 하루 3단계
const RV_MAX = 12;

// ── 날짜 ──
const dayStr = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export function prevDay(s: string) { const d = new Date(s + "T12:00:00"); d.setDate(d.getDate() - 1); return dayStr(d); }

/** 오늘까지 이어진 출석 일수 */
export function streakOf(att: string[], t = today()) {
  const set = new Set(att);
  let n = 0, d = t;
  while (set.has(d)) { n++; d = prevDay(d); }
  return n;
}

/** 스티커 주기(새 것이면 true) */
export function giveSticker(p: Player, id: string): boolean {
  if (!STK_BY[id] || p.stk.includes(id)) return false;
  p.stk.push(id);
  return true;
}
/** 보통 스티커 하나 뽑아 주기 → 스티커 id */
export function giveRandomSticker(p: Player): string {
  const id = randomSticker(p.stk);
  giveSticker(p, id);
  return id;
}

export interface Stamp { first: boolean; streak: number; lines: string[]; stk: string[] }
/** 오늘 처음 들어왔으면 출석 도장 */
export function stampToday(p: Player, t = today()): Stamp {
  if (p.att.includes(t)) return { first: false, streak: streakOf(p.att, t), lines: [], stk: [] };
  p.att = [...p.att, t].sort().slice(-60);
  const streak = streakOf(p.att, t);
  const lines: string[] = [], stk: string[] = [];
  p.tk = Math.min(99, p.tk + 1);
  lines.push("🎟️ 오늘 첫 출석! 미니게임 티켓 +1");
  if (streak === 3) { p.pt += 30; p.xp += 30; if (giveSticker(p, "x3")) stk.push("x3"); lines.push("🏅 3일 연속 출석! +30P"); }
  if (streak > 0 && streak % 7 === 0) { p.pt += 70; p.xp += 70; if (giveSticker(p, "x7")) stk.push("x7"); lines.push(`🏆 ${streak}일 연속 출석! +70P`); }
  const ss = seasonOf(new Date(t + "T12:00:00"));
  const sid = ss === "xmas" ? "xm" : ss === "newyear" ? "xn" : ss === "kids" ? "xk" : "";
  if (sid && giveSticker(p, sid)) { stk.push(sid); lines.push(`${STK_BY[sid][1]} ${STK_BY[sid][2]} 이벤트 스티커 선물!`); }
  p.ts = Date.now();
  return { first: true, streak, lines, stk };
}

/** 단계 하나 끝: 오늘의 목표 확인 */
export function goalStep(p: Player): string[] {
  p.dg = (p.dg || 0) + 1;
  if (p.dg >= GOAL && !p.gk) {
    p.gk = 1; p.pt += 30; p.xp += 30; p.tk = Math.min(99, p.tk + 1);
    const got = giveSticker(p, "xg") ? "xg" : giveRandomSticker(p);
    return [`🎯 오늘의 목표 달성! +30P · 티켓 +1 · ${STK_BY[got][1]} 스티커`];
  }
  return [];
}

// ── 복습 문제(이 기기에만 저장) ──
interface RvRow { d: string; q: Q }
const RVK = (id: string) => "kk-rv-" + id;
function rvLoad(id: string): RvRow[] {
  try { const a = JSON.parse(localStorage.getItem(RVK(id)) || "[]"); return Array.isArray(a) ? a.filter((r) => r && r.q && r.q.key && r.d) : []; } catch { return []; }
}
function rvSave(id: string, rows: RvRow[]) { try { localStorage.setItem(RVK(id), JSON.stringify(rows.slice(-RV_MAX))); } catch { /* */ } }
/** 틀린 문제 → 내일 복습 */
export function addReview(id: string, qs: Q[], t = today()) {
  if (!qs.length) return;
  const rows = rvLoad(id).filter((r) => !qs.some((q) => q.key === r.q.key));
  for (const q of qs) { const c = { ...q, rv: undefined }; if (JSON.stringify(c).length < 8000) rows.push({ d: t, q: c }); }
  rvSave(id, rows);
}
/** 오늘 낼 복습 문제(어제 이전에 틀린 것, 오래된 것부터) */
export function dueReview(id: string, t = today()): Q[] {
  return rvLoad(id).filter((r) => r.d < t).map((r) => r.q);
}
export function doneReview(id: string, key: string) { rvSave(id, rvLoad(id).filter((r) => r.q.key !== key)); }
export const reviewCount = (id: string, t = today()) => dueReview(id, t).length;

// ── 그림 갤러리(이 기기에만 저장 · 서버로 보내지 않아요) ──
const GK = (id: string) => "kk-gal-" + id;
export function gallery(id: string): string[] {
  try { const a = JSON.parse(localStorage.getItem(GK(id)) || "[]"); return Array.isArray(a) ? a.filter((s) => typeof s === "string" && s.startsWith("data:image/")) : []; } catch { return []; }
}
export function saveDrawing(id: string, url: string) {
  const a = [url, ...gallery(id)].slice(0, 12);
  for (let n = a.length; n > 0; n--) { try { localStorage.setItem(GK(id), JSON.stringify(a.slice(0, n))); return true; } catch { /* 저장 공간이 모자라면 오래된 것부터 빼요 */ } }
  return false;
}
export function delDrawing(id: string, i: number) { const a = gallery(id); a.splice(i, 1); try { localStorage.setItem(GK(id), JSON.stringify(a)); } catch { /* */ } }
