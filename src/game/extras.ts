/**
 * 4단계: 출석 도장 · 오늘의 목표 · 복습 문제 · 스티커 · 이벤트 티켓
 * 티켓은 하루 최대 3장(2단계 응원 1장 + 오늘의 목표 1장 + 이벤트 1장), 놀이는 한 번에 2번까지(20분마다 1번씩 다시 채워져요)
 */
import { evOn } from "./xmas";
import { today, N } from "../core/util";
import { josa } from "../core/hangul";
import type { Q } from "../quiz/types";
import { groupDone, randomSticker, STK_BY, STK_GROUP, tierOf, TIER_NAME } from "../data/stickers";
import { seasonOf, IT, ITEMS, RETIRED } from "../data/items";
import { BOX_PT, DUP_STK_PT, GIFT_PT, GIFT_PATH, goalPt, MIX_PT, STAMP, TOPIC_BADGE, type MixKind } from "./rewards";
import { itemOpen } from "./unlock";
import type { Player } from "./player";
import { TK_MAX } from "../config";
import { topicOf } from "../data/regions";
import { playMax, refillMin, UNL } from "./parent";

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

/** 스티커 주기(새 것이면 true). 묶음 하나를 다 모으면 완성 선물도 줘요 */
export function giveSticker(p: Player, id: string): boolean {
  if (!STK_BY[id] || p.stk.includes(id)) return false;
  p.stk.push(id);
  const g = STK_BY[id][3];
  if (g !== "special" && groupDone(p.stk, g)) {
    const gift = giftItem(p, 300);
    stkNews.push(`📒 ${STK_GROUP.find((x) => x[0] === g)?.[1] ?? ""} 스티커 다 모았어요! ${gift}${addBonusPlay(p.id) ? " + ⚡ +1" : ""}`);
  }
  return true;
}
// ── 12단계: 스티커 소식(묶음 완성) · 주제 박사 스티커 · 깜짝 상자 ──
let stkNews: string[] = [];
/** 쌓인 스티커 소식을 꺼내요(결과 화면에 보여 줘요) */
export function takeStkNews(): string[] { const a = stkNews; stkNews = []; return a; }
/** 스티커 이름(반짝 스티커는 ✨) */
export const stkLabel = (id: string) => { const t = tierOf(id); return `${t >= 1 ? `[${TIER_NAME[t]}] ` : ""}${STK_BY[id]?.[1] ?? ""} ${STK_BY[id]?.[2] ?? ""}`; };
/** 주제 연습 80점 이상 → 그 주제 박사 스티커(처음 한 번) */
export function masterSticker(p: Player, grp: string | undefined, sc: number): string | null {
  const id = grp ? TOPIC_BADGE[grp] ?? TOPIC_BADGE[topicOf(grp)] : undefined;
  if (!id || sc < 80 || !giveSticker(p, id)) return null;
  return `🏅 ${STK_BY[id][1]} ${STK_BY[id][2]} 스티커!`;
}
/** 깜짝 상자: 이벤트(100점·지역 클리어)가 있으면 하나 열어요. 하루 BOX_MAX개까지 */
export const BOX_MAX = 3;
const BXK = (id: string) => "kk-bx-" + id;
export function boxesLeft(id: string, t = today()): number {
  try { const o = JSON.parse(localStorage.getItem(BXK(id)) || "{}"); return o && o.d === t ? Math.max(0, BOX_MAX - (Number(o.n) || 0)) : BOX_MAX; } catch { return BOX_MAX; }
}
export function surpriseBox(p: Player, t = today(), rnd = Math.random): string | null {
  const left = boxesLeft(p.id, t);
  if (left <= 0) return null;
  try { localStorage.setItem(BXK(p.id), JSON.stringify({ d: t, n: BOX_MAX - left + 1 })); } catch { /* */ }
  const r = rnd();
  if (r < 0.45) { const id = luckySticker(p, 0, rnd); if (id) return `${stkLabel(id)} 스티커`; p.pt += BOX_PT.small; return `💰 ${BOX_PT.small}P`; }
  if (r < 0.7 && addHints(p, 1)) return "💡 힌트 +1";
  if (r < 0.87 || (r < 0.95 && bonusPlay(p.id) >= PLAY_BONUS_MAX)) { // 힌트나 놀이 기회가 벌써 가득이면 포인트로 줘요
    p.pt += BOX_PT.big; return `💰 ${BOX_PT.big}P`; }
  if (r < 0.95) { addBonusPlay(p.id); return "⚡ 놀이 기회 +1"; }
  return giftItem(p);
}
/** 스티커 하나 꼭 주기(큰 성취: 레벨 습득 · 도전 보스 · 도장판 완성) → 스티커 id */
export function giveRandomSticker(p: Player, minTier = 0): string {
  const id = randomSticker(p.stk, Math.random, minTier);
  if (giveSticker(p, id)) countSticker(p.id);
  else { p.pt += DUP_STK_PT; stkNews.push(`🧸 이미 있는 스티커라서 +${DUP_STK_PT}P도 받았어요`); } // 스티커를 거의 다 모은 친구
  return id;
}
// ── 28단계: 스티커는 처음엔 자주, 모을수록 드물게(하루 개수도 정해져요) ──
const SDK = (id: string) => "kk-sd-" + id;
function stkToday(id: string, t: string) { try { const o = JSON.parse(localStorage.getItem(SDK(id)) || "{}"); return o && o.d === t ? Number(o.n) || 0 : 0; } catch { return 0; } }
function countSticker(id: string, t = today()) { try { localStorage.setItem(SDK(id), JSON.stringify({ d: t, n: stkToday(id, t) + 1 })); } catch { /* */ } }
/** 하루에 뽑기로 받을 수 있는 스티커 수: 처음(20개 전) 6개 → 60개 전 5개 → 그 뒤 4개 */
export const stkDayCap = (n: number) => (n < 20 ? 6 : n < 60 ? 5 : 4);
/** 뽑기 확률: 12개까지는 꼭, 그 뒤로 조금씩 줄어 최소 45% */
export const stkChance = (n: number) => (n < 12 ? 1 : Math.max(0.45, 1 - (n - 12) / 100));
/** 운이 좋으면 스티커(작은 보상: 놀이 완성 · 오늘의 목표 · 깜짝 상자 · 도장판 중간) → id 또는 null */
export function luckySticker(p: Player, minTier = 0, rnd = Math.random, t = today()): string | null {
  const n = p.stk.length;
  if (stkToday(p.id, t) >= stkDayCap(n) || rnd() >= stkChance(n)) return null;
  const id = randomSticker(p.stk, rnd, minTier);
  if (!giveSticker(p, id)) return null;
  countSticker(p.id, t);
  return id;
}

export interface Stamp { first: boolean; streak: number; lines: string[]; stk: string[]; slot?: number }
/** 출석 도장판 7칸: 칸마다 선물이 달라요(왼쪽부터 채워요) */
export const STAMP_GIFTS: [string, string][] = STAMP.map((g) => [g.icon, g.name]);
/** 도장판에서 지금 채워진 칸 수(0~7) */
export const stampSlots = (ac: number) => (ac > 0 ? ((ac - 1) % 7) + 1 : 0);
/** 오늘 처음 들어왔으면 출석 도장 */
export function stampToday(p: Player, t = today()): Stamp {
  if (p.att.includes(t)) return { first: false, streak: streakOf(p.att, t), lines: [], stk: [] };
  if (!N(p.ac)) p.ac = p.att.length; // 예전 기록: 지금까지 출석한 날로 시작
  p.att = [...p.att, t].sort().slice(-60);
  p.ac = N(p.ac) + 1;
  const streak = streakOf(p.att, t);
  const lines: string[] = [], stk: string[] = [];
  // 도장판 칸 선물
  const slot = stampSlots(p.ac);
  const g = STAMP[slot - 1], got: string[] = [];
  if (g.pt) { p.pt += g.pt; got.push(`+${g.pt}P`); }
  if (g.bh) got.push(giveHints(p, g.bh));
  for (let i = 0; i < (g.tk || 0); i++) got.push(giveTicket(p));
  if (g.item) got.push(giftItem(p));
  if (g.stk) { const s = giveRandomSticker(p, g.item ? 1 : 0); stk.push(s); got.push(`${stkLabel(s)} 스티커`); }
  lines.push(slot === STAMP.length ? `🎉 사탕 7개 완성! ${got.join(" + ")}` : `${g.icon} → ${got.join(" · ")}`);
  // 연속 출석: 꾸준함 배지 스티커 + 작은 선물
  if (streak === 3) { if (giveSticker(p, "x3")) stk.push("x3"); lines.push(`🏅 3일 연속! 배지 + ${giveHints(p, 1)}`); }
  if (streak > 0 && streak % 7 === 0) { if (giveSticker(p, "x7")) stk.push("x7"); lines.push(`🏆 ${streak}일 연속! 배지 + ${giveTicket(p)}`); }
  lines.push(`🎯 오늘 ${"⭐".repeat(GOAL)} 모으면 🎟️!`);
  const ss = seasonOf(new Date(t + "T12:00:00"));
  const sid = ss === "xmas" ? "xm" : ss === "newyear" ? "xn" : ss === "kids" ? "xk" : "";
  if (sid && giveSticker(p, sid)) { stk.push(sid); lines.push(`${STK_BY[sid][1]} 이벤트 스티커!`); }
  lines.push(...takeStkNews());
  p.ts = Date.now();
  return { first: true, streak, lines, stk, slot };
}

/** 단계 하나 끝: 오늘의 목표 확인 */
export function goalStep(p: Player, t = today(), noTk = false): string[] {
  p.dg = (p.dg || 0) + 1;
  if (noTk) return []; // 찍어서 푼 단계: 단계 수는 세지만 티켓은 없어요
  // 2단계째: 응원 티켓 1장(하루 1번)
  const had = N(p.tk);
  if (p.dg === WARM && !p.gk && warmTicket(p, t)) return [`🎟️ 2단계 완료! 응원 ${N(p.tk) > had ? "티켓 +1" : TK_FULL} (한 단계 더 하면 오늘의 목표 달성!)`];
  if (p.dg >= GOAL && !p.gk) {
    const pt = goalPt(streakOf(p.att, t)); p.gk = 1; p.pt += pt; p.xp += pt; const tk = giveTicket(p);
    const got = giveSticker(p, "xg") ? "xg" : luckySticker(p);
    return [`🎯 오늘 목표 달성! +${pt}P · ${tk}${got ? ` · ${STK_BY[got][1]}` : ""}`];
  }
  return [];
}

// ── 🌈 골고루 보너스: 하루에 서로 다른 공부를 할수록 커져요 ──
const MXK = (id: string) => "kk-mix-" + id;
export const MIX_NAME: Record<MixKind, [string, string]> = { map: ["🗺️", "모험"], learn: ["✏️", "학습방"], book: ["📖", "책"], aloud: ["🎤", "말하기"], cards: ["👑", "위인"] };
/** 오늘 한 공부 갈래 */
export function mixToday(id: string, t = today()): MixKind[] {
  try { const o = JSON.parse(localStorage.getItem(MXK(id)) || "{}"); return o && o.d === t && Array.isArray(o.k) ? o.k.filter((k: string) => k in MIX_NAME) : []; } catch { return []; }
}
export function mixBonus(p: Player, k: MixKind, t = today()): string[] {
  const L = mixToday(p.id, t);
  if (L.includes(k)) return [];
  L.push(k);
  try { localStorage.setItem(MXK(p.id), JSON.stringify({ d: t, k: L })); } catch { return []; }
  const pt = MIX_PT[L.length] ?? 0;
  if (!pt) return [];
  p.pt += pt; p.xp += pt;
  return [`🌈 골고루 ${L.length}가지! ${L.map((x) => MIX_NAME[x][0]).join("")} +${pt}P`];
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
export const BH_MAX = 20;
/** 보너스 힌트(선생님 힌트를 다 쓰면 이걸로 더 받아요) */
export function addHints(p: Player, n: number): number { const b = p.bh || 0; p.bh = Math.max(b, Math.min(BH_MAX, b + n)); return p.bh - b; }
/** 힌트를 주고 결과에 보여 줄 말(가득이라 못 받으면 못 받았다고 말해요: 보이는 선물 = 진짜 받는 선물) */
export function giveHints(p: Player, n: number): string { const k = addHints(p, n); return k ? `💡 힌트 +${k}` : "💡 힌트는 벌써 가득해요"; }
/** 꾸미기 선물: 지금 열려 있고 아직 없는 아이템 하나(값이 싼 것 위주). 없으면 포인트 */
export function giftItem(p: Player, cap = 150): string {
  const L = ITEMS.filter((i) => !i.ss && !RETIRED.has(i.id) && !GIFT_PATH[i.id] && !p.own.includes(i.id) && (cap > 150 || itemOpen(i, p)) && i.price <= cap);
  if (!L.length) { const v = cap > 150 ? GIFT_PT.big : GIFT_PT.small; p.pt += v; return `💰 ${v}P`; }
  // 특별 선물(도전 섬)은 비싼 아이템 위주
  L.sort((a, b) => (cap > 150 ? b.price - a.price : a.price - b.price));
  const pick = L[Math.floor(Math.random() * Math.min(L.length, 6))];
  p.own.push(pick.id);
  return `🎁 꾸미기 선물 ‘${IT[pick.id].name}’`;
}
/** 부모님 선물로 TK_MAX 장보다 많이 가진 친구의 티켓은 줄이지 않아요 */
export function addTicket(p: Player): boolean { const n = p.tk || 0; p.tk = Math.max(n, Math.min(TK_MAX, n + 1)); return p.tk > n; }
/** 티켓이 벌써 가득일 때 */
export const TK_FULL = "티켓은 벌써 가득해요";
/** 티켓 1장을 주고 결과에 보여 줄 말(가득이면 +1이라고 하지 않아요) */
export const giveTicket = (p: Player): string => (addTicket(p) ? "🎟️ 티켓 +1" : `🎟️ ${TK_FULL}`);
/** 티켓이 한 장도 없을 때: 지금 어떻게 하면 받을 수 있는지(오늘 이미 받은 길은 말하지 않아요) */
export function ticketTip(p: Player, buy = false): string {
  const n = N(p.dg), how = !p.gk ? `공부를 ${n < WARM && !gotToday(WTK(p.id)) ? WARM - n : Math.max(1, GOAL - n)}번 더 하면`
    : !p.th || !p.tm ? "선생님 미션을 90점 넘게 하면" : !gotToday(ETK(p.id)) ? "탐험 지도에서 100점을 받으면" : "";
  return `🎟️ 티켓이 필요해요! ${how ? `${how} 받을 수 있어요` : "내일 공부하면 또 받을 수 있어요"}${buy ? ". 포인트로 살 수도 있어요" : ""}`;
}
const ETK = (id: string) => "kk-et-" + id;
const WTK = (id: string) => "kk-wt-" + id;
const gotToday = (k: string, t = today()) => { try { return localStorage.getItem(k) === t; } catch { return false; } };
/** 2단계 응원 티켓: 하루 1장만. 받았으면 true */
export function warmTicket(p: Player, t = today()): boolean {
  try { if (localStorage.getItem(WTK(p.id)) === t) return false; localStorage.setItem(WTK(p.id), t); } catch { /* */ }
  addTicket(p);
  return true;
}
/** 이벤트(100점·지역 클리어) 티켓: 하루 1장만. 받았으면 true */
export function eventTicket(p: Player, t = today()): boolean {
  try { if (localStorage.getItem(ETK(p.id)) === t) return false; localStorage.setItem(ETK(p.id), t); } catch { /* 저장소가 없으면 그냥 줘요 */ }
  addTicket(p);
  return true;
}

// ── 놀이 기회: 한 번에 playMax()번(부모님이 정해요), 쓴 기회는 refillMin()분 뒤에 1개씩 다시 채워져요(이 기기 기준) ──
const PLK = (id: string) => "kk-play-" + id;
const REFILL = () => refillMin() * 60_000;
function playLog(id: string, now: number): number[] {
  try { const a = JSON.parse(localStorage.getItem(PLK(id)) || "[]"); return Array.isArray(a) ? a.filter((x) => typeof x === "number" && now - x < REFILL()).sort((x, y) => x - y) : []; } catch { return []; }
}
// ── 보너스 놀이 기회: 높은 점수 연속 · 섬 클리어(20분 충전과 따로, 최대 PLAY_BONUS_MAX개) ──
export const PLAY_BONUS_MAX = 3;
const PBK = (id: string) => "kk-pb-" + id;
export const bonusPlay = (id: string) => { try { return Math.max(0, Math.min(PLAY_BONUS_MAX, Number(localStorage.getItem(PBK(id))) || 0)); } catch { return 0; } };
function setBonus(id: string, n: number) { try { localStorage.setItem(PBK(id), String(Math.max(0, Math.min(PLAY_BONUS_MAX, n)))); } catch { /* */ } }
/** 보너스 놀이 기회 하나(가득이라 못 받으면 false) */
export function addBonusPlay(id: string): boolean { const n = bonusPlay(id); setBonus(id, n + 1); return bonusPlay(id) > n; }
/** 90점 이상을 2번 연속으로 받으면 true(그리고 다시 0부터 세요) */
export const HIGH_SCORE = 90;
const HSK = (id: string) => "kk-hs-" + id;
export function highStreak(id: string, sc: number): boolean {
  let n = 0;
  try { n = Number(localStorage.getItem(HSK(id))) || 0; } catch { /* */ }
  n = sc >= HIGH_SCORE ? n + 1 : 0;
  const hit = n >= 2;
  try { localStorage.setItem(HSK(id), String(hit ? 0 : n)); } catch { /* */ }
  return hit;
}
/** 지금 남은 놀이 기회(보너스 포함) */
export const playLeft = (id: string, now = Date.now()) => id === "__op" ? Math.max(1, playMax()) : playMax() <= 0 ? 0 : Math.max(0, playMax() - playLog(id, now).length) + bonusPlay(id);
/** 다음 기회가 채워질 때까지 남은 밀리초(기회가 있으면 0) */
export function playWait(id: string, now = Date.now()) {
  const a = playLog(id, now);
  if (playMax() <= 0) return 0;
  return a.length < playMax() || bonusPlay(id) > 0 ? 0 : Math.max(0, (a[0] ?? now) + REFILL() - now);
}
/**
 * 부모님이 놀이 횟수를 늘렸을 때: 늘어난 칸은 빈 칸으로 시작해서 채우기 시간마다 1개씩 채워져요
 * (예: 2/2 → 5번으로 늘리면 2/5, 그다음 채우기 시간마다 3/5 → 4/5 → 5/5)
 */
export function growPlay(id: string, from: number, to: number, now = Date.now()) {
  if (to <= from || to >= 999 || from <= 0 || REFILL() <= 0) return;
  const a = playLog(id, now);
  // 이미 채워지길 기다리는 칸이 있으면 그 뒤에 줄을 서요
  const t0 = a.length ? Math.max(now, Math.max(...a) + REFILL()) : now;
  for (let j = 0; j < to - from; j++) a.push(t0 + j * REFILL());
  try { localStorage.setItem(PLK(id), JSON.stringify(a)); } catch { /* */ }
}
/** 놀이를 시작하기 바로 앞의 놀이 기회를 기억해 둬요. 돌려받은 함수를 부르면 그때로 되돌려요(잘못 눌러 바로 그만뒀을 때) */
export function keepPlay(id: string): () => void {
  const read = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } }, ks = [PLK(id), PBK(id)], was = ks.map(read);
  return () => ks.forEach((k, i) => { try { if (was[i] === null) localStorage.removeItem(k); else localStorage.setItem(k, was[i]!); } catch { /* */ } });
}
/** 놀이 기회 1번 쓰기(없으면 false). 20분 충전 기회를 먼저 쓰고, 다 쓰면 보너스 기회를 써요 */
export function usePlay(id: string, now = Date.now()): boolean {
  if (id === "__op") return true; // 🛠️ 관리자는 놀이 횟수 제한 없이
  if (evOn(now) && playMax() >= UNL) return true; // 🎄 이벤트 동안 논 것은 세지 않아요
  const a = playLog(id, now);
  if (playMax() <= 0) return false; // 부모님이 놀이방을 쉬게 했어요
  if (a.length >= playMax()) { const b = bonusPlay(id); if (b <= 0) return false; setBonus(id, b - 1); return true; }
  a.push(now);
  try { localStorage.setItem(PLK(id), JSON.stringify(a)); } catch { /* */ }
  return true;
}
