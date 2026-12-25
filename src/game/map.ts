/**
 * 탐험 지도 진행: 지역마다 0~4단계(rg = "4420…" 숫자 글자)
 * - 열린 섬(새싹·나침반·수정)은 아무 지역이나 골라서 풀어요
 * - 도전 섬은 앞 섬을 모두 깨야 열리고, 섬 안에서는 앞 지역을 깨야 다음 지역이 열려요
 * - pg 는 지금까지 통과한 단계 수의 합(꾸미기·놀이 열기와 순위에 써요)
 */
import { N } from "../core/util";
import { CHAPTERS, OPEN_CH, REG } from "../data/regions";

export const REG_N = REG.length;
type Prog = { rg?: string; pg?: number };

/** 지역별 통과 단계 수(예전 기록은 pg 로 앞에서부터 채워요) */
export function steps(p: Prog): number[] {
  const s = typeof p.rg === "string" ? p.rg : "";
  const pg = N(p.pg);
  if (/^[0-4]+$/.test(s)) return fillTo(REG.map((_, i) => Number(s[i] || 0)), pg); // pg 를 직접 올렸으면(예전 앱) 앞에서부터 채워요
  return REG.map((_, i) => Math.min(4, Math.max(0, pg - i * 4)));
}
/** pg 가 지역별 합보다 크면(예전 앱이 pg 만 올렸어요) 남는 만큼 앞 지역부터 채워요 */
export function fillTo(a: number[], pg: number): number[] {
  let extra = Math.max(0, Math.round(N(pg)) - total(a));
  const b = [...a];
  for (let i = 0; i < b.length && extra > 0; i++) { const add = Math.min(4 - b[i], extra); b[i] += add; extra -= add; }
  return b;
}
export const encode = (a: number[]) => a.map((v) => Math.max(0, Math.min(4, Math.round(N(v))))).join("").replace(/0+$/, "") || "0";
export const total = (a: number[]) => a.reduce((x, y) => x + y, 0);

/** 진행 저장: rg 와 pg 를 같이 맞춰요 */
export function setSteps(p: { rg: string; pg: number }, a: number[]) { p.rg = encode(a); p.pg = total(a); }
/** 두 기록을 합쳐요(지역마다 더 많이 간 쪽) */
export const mergeSteps = (a: number[], b: number[]) => a.map((v, i) => Math.max(v, b[i] || 0));

export const chDone = (a: number[], ch: number) => REG.every((r, i) => r.ch !== ch || a[i] >= 4);
/** 섬이 열렸나요? 열린 섬은 처음부터, 도전 섬은 앞의 섬을 모두 깨면 */
export function chOpen(a: number[], ch: number) {
  if (ch < OPEN_CH) return true;
  for (let c = 0; c < ch; c++) if (!chDone(a, c)) return false;
  return true;
}
/** 지역이 열렸나요? */
export function regOpen(a: number[], i: number) {
  const r = REG[i];
  if (!r || !chOpen(a, r.ch)) return false;
  if (!CHAPTERS[r.ch].hard) return true;
  return i === 0 || REG[i - 1].ch !== r.ch || a[i - 1] >= 4;
}
/** 잠긴 지역 안내 문구 */
export function lockReason(a: number[], i: number): string {
  const r = REG[i];
  if (!r) return "";
  if (!chOpen(a, r.ch)) {
    if (r.ch === OPEN_CH) return `열린 섬 ${OPEN_CH}개(${CHAPTERS.slice(0, OPEN_CH).map((c) => c.name).join("·")})를 모두 깨면 열려요`;
    return `‘${CHAPTERS[r.ch - 1].name}’을 모두 깨면 열려요`;
  }
  return `‘${REG[i - 1].name}’까지 깨면 열려요`;
}
/** 통과 점수 */
export const passOf = (i: number) => CHAPTERS[REG[i]?.ch ?? 0].pass;
export const isHard = (i: number) => !!CHAPTERS[REG[i]?.ch ?? 0]?.hard;

/** “모험 가기” 버튼이 갈 곳: 고른 지역 → 아직 다 못 깬 열린 지역(앞에서부터) → 모두 깼으면 -1 */
export function nextReg(a: number[], prefer = -1): number {
  if (prefer >= 0 && regOpen(a, prefer) && a[prefer] < 4) return prefer;
  for (let i = 0; i < REG_N; i++) if (regOpen(a, i) && a[i] < 4) return i;
  return -1;
}
/** 지금 보여 줄 섬: 아직 깨지 않은 열린 섬 중 처음(모두 깼으면 마지막) */
export function curCh(a: number[]): number {
  const i = nextReg(a);
  return i >= 0 ? REG[i].ch : CHAPTERS.length - 1;
}
