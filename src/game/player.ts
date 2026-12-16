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

const clampI = (v: unknown, lo: number, hi: number) => Math.max(lo, Math.min(hi, Math.round(N(v))));
const pair = (v: unknown): [number, number] => (Array.isArray(v) ? [clampI(v[0], 0, 1e7), clampI(v[1], 0, 1e7)] : [0, 0]);

/** 어떤 데이터가 와도 안전한 플레이어 문서로 바꿔요 */
export function normalize(id: string, raw: any): Player {
  const r = raw && typeof raw === "object" ? raw : {};
  const p = blank(id);
  p.n = cleanName(r.n);
  p.g = r.g === "f" ? "f" : "m";
  for (const k of ["xp", "pt", "stars", "hc", "ht", "mc", "mt", "done", "th", "tm", "tj", "ts", "wx"] as const) p[k] = clampI(r[k], 0, 1e13);
  p.hL = clampI(r.hL || 1, 1, 5); p.mL = clampI(r.mL || 1, 1, 5);
  p.pg = clampI(r.pg, 0, 24);
  const q = r.q && typeof r.q === "object" ? r.q : {};
  p.q = { e: pair(q.e), s: pair(q.s), a: pair(q.a) };
  p.own = Array.isArray(r.own) ? [...new Set(r.own.filter((x: unknown) => typeof x === "string" && IT[x as string]) as string[])] : [];
  p.eq = {};
  if (r.eq && typeof r.eq === "object") {
    for (const s in r.eq) {
      const item = IT[r.eq[s]];
      if (item && p.own.includes(item.id)) p.eq[item.slot] = item.id; // 왕관은 예전 ac 칸 → cr 칸으로 옮겨요
    }
  }
  p.ocol = PAL.includes(r.ocol) ? r.ocol : "";
  p.seen = Array.isArray(r.seen) ? r.seen.filter((x: unknown) => typeof x === "string" && (x as string).length < 40).slice(-SEEN_LIMIT) : [];
  p.day = typeof r.day === "string" ? r.day.slice(0, 10) : "";
  p.wk = typeof r.wk === "string" ? r.wk.slice(0, 10) : "";
  return p;
}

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
