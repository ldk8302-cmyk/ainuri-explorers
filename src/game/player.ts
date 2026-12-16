import { cleanName, N, today, weekId } from "../core/util";
import { applyItem, BASE, IT, PAL, type Look } from "../data/items";
import { SEEN_LIMIT } from "../config";

export interface Player {
  id: string; n: string; g: "m" | "f";
  xp: number; pt: number; stars: number;
  hL: number; mL: number;
  hc: number; ht: number; mc: number; mt: number;
  q: { e: [number, number]; s: [number, number]; a: [number, number] };
  done: number; pg: number;
  own: string[]; eq: Record<string, string>; ocol: string;
  seen: string[];
  day: string; th: number; tm: number; tj: number;
  ts: number;   // 마지막 수정 시각(내 기록 보호용)
  wk: string;   // 이번 주
  wx: number;   // 이번 주에 얻은 경험치(성장왕)
}

export const blank = (id = ""): Player => ({
  id, n: "", g: "m", xp: 0, pt: 0, stars: 0, hL: 1, mL: 1, hc: 0, ht: 0, mc: 0, mt: 0,
  q: { e: [0, 0], s: [0, 0], a: [0, 0] }, done: 0, pg: 0, own: [], eq: {}, ocol: "", seen: [],
  day: "", th: 0, tm: 0, tj: 0, ts: 0, wk: "", wx: 0
});
export function lookOf(p: Player, preview?: string | null): Look {
  const c: Look = { ...BASE[p.g] };
  for (const s in p.eq) { const it = IT[p.eq[s]]; if (it && p.own.includes(it.id)) applyItem(c, it); }
  if (p.ocol) c.oc = p.ocol;
  if (preview && IT[preview]) applyItem(c, IT[preview]);
  return c;
}

/** 순위 점수: 누적 경험치 + 별 */
export const rankScore = (p: Player) => N(p.xp) + N(p.stars) * 10;

/** 날짜가 바뀌면 선생님 미션 초기화, 주가 바뀌면 주간 성장 초기화 */
export function rollDay(p: Player) {
  const t = today();
  if (p.day !== t) { p.day = t; p.th = 0; p.tm = 0; p.tj = 0; }
  const w = weekId();
  if (p.wk !== w) { p.wk = w; p.wx = 0; }
}
export const missionState = (p: Player) => {
  const t = today();
  return { th: p.day === t && !!p.th, tm: p.day === t && !!p.tm, tj: p.day === t && !!p.tj };
};

/** 처음 시도 정답률 */
export function accuracy(p: Player) {
  const pc = (c: number, t: number) => (t ? Math.round((c / t) * 100) : -1);
  return { h: pc(p.hc, p.ht), m: pc(p.mc, p.mt), e: pc(p.q.e[0], p.q.e[1]), s: pc(p.q.s[0], p.q.s[1]), a: pc(p.q.a[0], p.q.a[1]) };
}
export const totalTries = (p: Player) => p.ht + p.mt + p.q.e[1] + p.q.s[1] + p.q.a[1];
