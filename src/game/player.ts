import { cleanBk, decBk, joinBk, type Books } from "./books";
import { cleanName, N, today, weekId } from "../core/util";
import { applyItem, BASE, equip, isBasic, IT, PAL, unpackId, type Look } from "../data/items";
import { SEEN_LIMIT } from "../config";
import { STK_IDS } from "../data/stickers";
import { MAP_TOTAL } from "../data/regions";
import { decNu, fromXp } from "./grow";
import { encode, fillTo, steps, total } from "./map";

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
  fq: Record<string, [number, number]>; // 형식별 [처음 시도 정답, 푼 수]
  tk: number;   // 미니게임 티켓
  stk: string[]; // 모은 스티커
  att: string[]; // 출석한 날(최근 60일)
  dg: number;   // 오늘 끝낸 단계 수
  gk: number;   // 오늘의 목표 보상 받음
  rz: number;   // 점수 초기화한 시각(이보다 앞선 기록은 되살리지 않아요)
  bh: number;   // 모아 둔 보너스 힌트(출석·선생님 미션 보상)
  ac: number;   // 출석 도장 찍은 날 수(도장판 칸)
  gs: number;   // 받은 선생님 선물 번호(이 번호까지 받았어요)
  rg: string;   // 지역별 통과 단계 수(지역마다 0~4 숫자 한 글자). pg 는 이 합이에요
  bk: Books;    // 📖 다 읽은 책 → 별(다른 기기에서 읽은 것까지 · 이 기기 기록은 kk-bk-)
  lo: number;   // 🔓 예전 규칙(지도 단계 수)일 때의 지도 기록: 그때 열려 있던 상점 · 놀이는 계속 열어 둬요(새 친구는 0)
  nu: number;   // 누리가 밥·간식을 먹은 횟수(누리는 이만큼 자라요)
  ls: string;   // ⭐ 단계마다 모은 별(0~5): 기본 30칸 + 도전 30칸(과목 차례: 국어·수학·영어·과학·예체능·코딩)
  lh: string;   // 🔥 도전: [국어·수학·영어·과학·예체능·코딩 도전 켬 6칸] + 과목마다 1~5단계 기록 30칸
  lq: string;   // 과학·예체능·코딩 1~5단계: [과학·예체능·코딩 고른 단계 3칸] + 단계별 기록 15칸
  lp: string;   // 과목별 연습 1~5단계: [영어 고른 단계] + 한글·수학·영어 단계별 기록 15칸(0 아직 · 1 연습 중 · 2 습득 · 3 만점)
}
/** 과목별 연습 단계 기록의 처음 값 */
export const LP0 = "1" + "0".repeat(15);
export const LP_RE = /^[1-5][0-3]{15}$/;
export const LS0 = "0".repeat(60);
export const LS_RE = /^[0-5]{60}$/;
export const LH0 = "0".repeat(36);
export const LH_RE = /^[01]{6}[0-3]{30}$/;
export const LQ0 = "111" + "0".repeat(15);
export const LQ_RE = /^[1-5]{3}[0-3]{15}$/;

export const blank = (id = ""): Player => ({
  id, n: "", g: "m", xp: 0, pt: 0, stars: 0, hL: 1, mL: 1, hc: 0, ht: 0, mc: 0, mt: 0,
  q: { e: [0, 0], s: [0, 0], a: [0, 0] }, done: 0, pg: 0, own: [], eq: {}, bk: {}, ocol: "", seen: [],
  day: "", th: 0, tm: 0, tj: 0, ts: 0, wk: "", wx: 0, fq: {}, tk: 0, stk: [], att: [], dg: 0, gk: 0, rz: 0, bh: 0, ac: 0, gs: 0, rg: "0", lp: LP0, lq: LQ0, lh: LH0, ls: LS0, nu: 0, lo: 0
});

/** 진행 비교: 끝낸 단계 → 경험치 순서(초기화한 기록이 더 새것이면 그쪽이 이겨요) */
export const progress = (p: Pick<Player, "done" | "xp">) => N(p.done) * 1e9 + N(p.xp);
export const FMTS = ["mc", "trace", "match", "order", "tiles", "sort", "keypad", "findall", "listen", "speak", "dots", "paint", "play", "move", "code", "anim"];

const clampI = (v: unknown, lo: number, hi: number) => Math.max(lo, Math.min(hi, Math.round(N(v))));
const pair = (v: unknown): [number, number] => (Array.isArray(v) ? [clampI(v[0], 0, 1e7), clampI(v[1], 0, 1e7)] : [0, 0]);

/** 어떤 데이터가 와도 안전한 플레이어 문서로 바꿔요 */
export function normalize(id: string, raw: any): Player {
  const r = raw && typeof raw === "object" ? raw : {};
  const p = blank(id);
  p.n = cleanName(r.n);
  p.g = r.g === "f" ? "f" : "m";
  for (const k of ["xp", "pt", "stars", "hc", "ht", "mc", "mt", "done", "th", "tm", "tj", "ts", "wx", "dg", "gk", "rz"] as const) p[k] = clampI(r[k], 0, 1e13);
  // 누리: 이 기기 기록 → 서버 기록(eq.nu) → 예전 기록이면 경험치로 키운 만큼 이어서
  p.nu = clampI(typeof r.nu === "number" ? r.nu : decNu(r.eq?.nu) ?? fromXp(p.xp), 0, 1e6);
  p.hL = clampI(r.hL || 1, 1, 5); p.mL = clampI(r.mL || 1, 1, 5);
  p.pg = clampI(r.pg, 0, MAP_TOTAL);
  p.lo = clampI(typeof r.lo === "number" ? r.lo : decNu(typeof r.eq?.zo === "string" ? r.eq.zo.replace(/^l_/, "n_") : null) ?? p.pg, 0, MAP_TOTAL);
  // 지역별 진행(예전 기록은 pg 로 앞에서부터 채워요)
  const sg = fillTo(steps({ rg: typeof r.rg === "string" ? r.rg.slice(0, 60) : "", pg: p.pg }), p.pg);
  p.rg = encode(sg); p.pg = total(sg);
  const q = r.q && typeof r.q === "object" ? r.q : {};
  p.q = { e: pair(q.e), s: pair(q.s), a: pair(q.a) };
  p.own = Array.isArray(r.own) ? [...new Set(r.own.filter((x: unknown) => typeof x === "string" && IT[x as string]) as string[])] : [];
  p.eq = {};
  if (r.eq && typeof r.eq === "object") {
    for (const s in r.eq) {
      const item = IT[unpackId(r.eq[s])];
      if (item && (isBasic(item.id) || p.own.includes(item.id))) p.eq[item.slot] = item.id; // 왕관은 예전 ac 칸 → cr 칸으로 옮겨요
    }
  }
  p.bk = joinBk(cleanBk(r.bk), decBk(r.eq?.zb)); // 이 기기 기록 · 서버 기록(eq.zb)
  p.ocol = PAL.includes(r.ocol) ? r.ocol : "";
  p.seen = Array.isArray(r.seen) ? r.seen.filter((x: unknown) => typeof x === "string" && (x as string).length < 40).slice(-SEEN_LIMIT) : [];
  p.day = typeof r.day === "string" ? r.day.slice(0, 10) : "";
  p.wk = typeof r.wk === "string" ? r.wk.slice(0, 10) : "";
  p.tk = clampI(r.tk, 0, 99);
  p.bh = clampI(r.bh, 0, 20);
  p.ac = clampI(r.ac, 0, 100000);
  p.gs = clampI(r.gs, 0, 1e13);
  p.lp = typeof r.lp === "string" && LP_RE.test(r.lp) ? r.lp : LP0;
  p.lh = typeof r.lh === "string" && LH_RE.test(r.lh) ? r.lh : LH0;
  p.ls = typeof r.ls === "string" && LS_RE.test(r.ls) ? r.ls : LS0;
  p.lq = typeof r.lq === "string" && LQ_RE.test(r.lq) ? r.lq : LQ0;
  const fq = r.fq && typeof r.fq === "object" ? r.fq : {};
  for (const f of FMTS) if (Array.isArray(fq[f])) p.fq[f] = pair(fq[f]);
  p.stk = Array.isArray(r.stk) ? [...new Set(r.stk.filter((x: unknown) => typeof x === "string" && STK_IDS.has(x as string)) as string[])] : [];
  p.att = Array.isArray(r.att) ? [...new Set(r.att.filter((x: unknown) => typeof x === "string" && /^\d{4}-\d{2}-\d{2}$/.test(x as string)) as string[])].sort().slice(-60) : [];
  return p;
}

export function lookOf(p: Player, preview?: string | null): Look {
  return lookWith(p, preview && IT[preview] ? [preview] : []);
}

/** 미리 입어 보기: 같이 못 쓰는 아이템은 벗기고 보여 줘요 */
export function lookWith(p: Player, extra: string[]): Look {
  const eq: Record<string, string> = {};
  for (const s in p.eq) { const it = IT[p.eq[s]]; if (it && owns(p, it.id)) eq[s] = it.id; }
  for (const id of extra) if (IT[id]) equip(eq, IT[id]);
  const c: Look = { ...BASE[p.g] };
  for (const s in eq) applyItem(c, IT[eq[s]]);
  // 내가 고른 옷 색은 내 옷에만(미리 보는 옷은 원래 색)
  const pvOt = extra.some((id) => IT[id]?.slot === "ot");
  // 40단계: 옷 색깔 바꾸기는 없앴어요(예전에 고른 색은 쓰지 않아요)
  void pvOt;
  return c;
}

/** 순위 점수: 누적 경험치 + 별 */
export const rankScore = (p: Player) => N(p.xp) + N(p.stars) * 10;

/** 날짜가 바뀌면 선생님 미션 초기화, 주가 바뀌면 주간 성장 초기화 */
export function rollDay(p: Player) {
  const t = today();
  if (p.day !== t) { p.day = t; p.th = 0; p.tm = 0; p.tj = 0; p.dg = 0; p.gk = 0; }
  const w = weekId();
  if (p.wk !== w) { p.wk = w; p.wx = 0; }
}
export const missionState = (p: Player) => {
  const t = today();
  return { th: p.day === t && !!p.th, tm: p.day === t && !!p.tm, tj: p.day === t && !!p.tj };
};

/** 가진 아이템인가요?(기본 옷은 모두 가지고 있어요) */
export const owns = (p: Player, id: string) => isBasic(id) || p.own.includes(id);

/** 처음 시도 정답률 */
export function accuracy(p: Player) {
  const pc = (c: number, t: number) => (t ? Math.round((c / t) * 100) : -1);
  return { h: pc(p.hc, p.ht), m: pc(p.mc, p.mt), e: pc(p.q.e[0], p.q.e[1]), s: pc(p.q.s[0], p.q.s[1]), a: pc(p.q.a[0], p.q.a[1]) };
}
/** 과목마다 푼 문제 수 */
export const tryCount = (p: Player) => ({ h: N(p.ht), m: N(p.mt), e: N(p.q.e[1]), s: N(p.q.s[1]), a: N(p.q.a[1]) });
export const totalTries = (p: Player) => p.ht + p.mt + p.q.e[1] + p.q.s[1] + p.q.a[1];
