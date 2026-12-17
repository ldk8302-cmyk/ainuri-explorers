/**
 * 4단계: 출석 도장 · 오늘의 목표 · 복습 문제 · 스티커 · 이벤트 티켓
 * 티켓은 하루 최대 3장(2단계 응원 1장 + 오늘의 목표 1장 + 이벤트 1장), 놀이는 한 번에 2번까지(20분마다 1번씩 다시 채워져요)
 */
import { today } from "../core/util";
import type { Q } from "../quiz/types";
import { randomSticker, STK_BY } from "../data/stickers";
import { seasonOf } from "../data/items";
import type { Player } from "./player";
import { PLAY_MAX, PLAY_REFILL_MIN, TK_MAX } from "../config";

export const GOAL = 3;        // 오늘의 목표: 하루 3단계
export const WARM = 2;        // 2단계째에 응원 티켓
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
  lines.push(`📚 오늘도 공부 탐험 출발! 목표 ${GOAL}단계를 하면 놀이 티켓을 받아요`);
  if (streak === 3) { p.pt += 30; p.xp += 30; if (giveSticker(p, "x3")) stk.push("x3"); lines.push("🏅 3일 연속 출석! +30P"); }
  if (streak > 0 && streak % 7 === 0) { p.pt += 70; p.xp += 70; if (giveSticker(p, "x7")) stk.push("x7"); lines.push(`🏆 ${streak}일 연속 출석! +70P`); }
  const ss = seasonOf(new Date(t + "T12:00:00"));
  const sid = ss === "xmas" ? "xm" : ss === "newyear" ? "xn" : ss === "kids" ? "xk" : "";
  if (sid && giveSticker(p, sid)) { stk.push(sid); lines.push(`${STK_BY[sid][1]} ${STK_BY[sid][2]} 이벤트 스티커 선물!`); }
  p.ts = Date.now();
  return { first: true, streak, lines, stk };
}

/** 단계 하나 끝: 오늘의 목표 확인 */
export function goalStep(p: Player, t = today()): string[] {
  p.dg = (p.dg || 0) + 1;
  // 2단계째: 응원 티켓 1장(하루 1번)
  if (p.dg === WARM && !p.gk && warmTicket(p, t)) return ["🎟️ 2단계 완료! 응원 티켓 +1 (한 단계 더 하면 오늘의 목표 달성!)"];
  if (p.dg >= GOAL && !p.gk) {
    p.gk = 1; p.pt += 20; p.xp += 20; addTicket(p);
    const got = giveSticker(p, "xg") ? "xg" : giveRandomSticker(p);
    return [`🎯 오늘의 목표 달성! +20P · 티켓 +1 · ${STK_BY[got][1]} 스티커`];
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

// ── 미니게임 티켓 ──
/** 티켓 1장(최대 TK_MAX장까지 모아 둘 수 있어요) */
export function addTicket(p: Player) { p.tk = Math.min(TK_MAX, (p.tk || 0) + 1); }
const ETK = (id: string) => "kk-et-" + id;
const WTK = (id: string) => "kk-wt-" + id;
/** 2단계 응원 티켓: 하루 1장만. 받았으면 true */
export function warmTicket(p: Player, t = today()): boolean {
  try { if (localStorage.getItem(WTK(p.id)) === t) return false; localStorage.setItem(WTK(p.id), t); } catch { /* */ }
  addTicket(p);
  return true;
}
/** 이벤트(100점·레벨 업·지역 클리어) 티켓: 하루 1장만. 받았으면 true */
export function eventTicket(p: Player, t = today()): boolean {
  try { if (localStorage.getItem(ETK(p.id)) === t) return false; localStorage.setItem(ETK(p.id), t); } catch { /* 저장소가 없으면 그냥 줘요 */ }
  addTicket(p);
  return true;
}

// ── 놀이 기회: 한 번에 PLAY_MAX번, 쓴 기회는 PLAY_REFILL_MIN분 뒤에 1개씩 다시 채워져요(이 기기 기준) ──
const PLK = (id: string) => "kk-play-" + id;
const REFILL = PLAY_REFILL_MIN * 60_000;
function playLog(id: string, now: number): number[] {
  try { const a = JSON.parse(localStorage.getItem(PLK(id)) || "[]"); return Array.isArray(a) ? a.filter((x) => typeof x === "number" && x <= now && now - x < REFILL).sort((x, y) => x - y) : []; } catch { return []; }
}
/** 지금 남은 놀이 기회 */
export const playLeft = (id: string, now = Date.now()) => Math.max(0, PLAY_MAX - playLog(id, now).length);
/** 다음 기회가 채워질 때까지 남은 밀리초(가득 차 있으면 0) */
export function playWait(id: string, now = Date.now()) {
  const a = playLog(id, now);
  return a.length < PLAY_MAX ? 0 : Math.max(0, a[0] + REFILL - now);
}
/** 놀이 기회 1번 쓰기(없으면 false) */
export function usePlay(id: string, now = Date.now()): boolean {
  const a = playLog(id, now);
  if (a.length >= PLAY_MAX) return false;
  a.push(now);
  try { localStorage.setItem(PLK(id), JSON.stringify(a)); } catch { /* */ }
  return true;
}
