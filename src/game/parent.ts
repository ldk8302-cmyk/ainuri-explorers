import { evOn } from "./xmas";
import { BREAK_MIN, PLAY_MAX, PLAY_REFILL_MIN, STUDY_MAX_MIN } from "../config";

/**
 * 👨‍👩‍👧 부모님 설정(이 기기에 저장): 공부 시간 · 쉬는 시간 · 놀이방 횟수 · 놀이 기회가 다시 채워지는 시간
 * 정하지 않으면 config.ts 의 기본값을 써요.
 */
export interface ParentSet { study: number; brk: number; play: number; refill: number }
/** 무제한(공부 시간·놀이 횟수): 이 값이면 한도가 없어요 */
export const UNL = 999;
export const STUDY_OPTS = [20, 30, 40, 50, 60, 90, UNL];
/** 0 = 쉬지 않아요 */
export const BREAK_OPTS = [10, 15, 20, 30, 60, 0];
export const PLAY_OPTS = [0, 1, 2, 3, 4, 5, UNL];
/** 0 = 쓰자마자 바로 다시 채워져요 */
export const REFILL_OPTS = [10, 20, 30, 60, 0];
/** 놀이방 열기: "map" 탐험 지도 진행에 따라 · "all" 처음부터 모두 */
export const BOX_OPTS = ["map", "all"] as const;
const BXK = "kk-par-box";
export const boxMode = (): "map" | "all" => { try { return localStorage.getItem(BXK) === "all" ? "all" : "map"; } catch { return "map"; } };
export function setBoxMode(v: string): boolean { if (v !== "map" && v !== "all") return false; try { localStorage.setItem(BXK, v); } catch { /* */ } return true; }
export const unlimitedStudy = () => studyMax() >= UNL;
export const unlimitedPlay = () => playMax() >= UNL;
const KEY = "kk-par";
const DEF: ParentSet = { study: STUDY_MAX_MIN, brk: BREAK_MIN, play: PLAY_MAX, refill: PLAY_REFILL_MIN };
const OPTS: Record<keyof ParentSet, number[]> = { study: STUDY_OPTS, brk: BREAK_OPTS, play: PLAY_OPTS, refill: REFILL_OPTS };

export function parentSet(): ParentSet {
  let v: any = null;
  try { v = JSON.parse(localStorage.getItem(KEY) || "null"); } catch { v = null; }
  const o = { ...DEF };
  if (v && typeof v === "object") for (const k of Object.keys(DEF) as (keyof ParentSet)[]) if (OPTS[k].includes(Number(v[k]))) o[k] = Number(v[k]);
  return o;
}
/** 값 하나 바꾸기(고를 수 있는 값만) */
export function setParent(k: string, v: number): boolean {
  if (!(k in OPTS) || !OPTS[k as keyof ParentSet].includes(v)) return false;
  const o = parentSet();
  o[k as keyof ParentSet] = v;
  try { localStorage.setItem(KEY, JSON.stringify(o)); } catch { /* */ }
  return true;
}
export const studyMax = () => parentSet().study;
/** 쉬기 10분 전에 미리 알려 줘요(공부 시간이 짧으면 절반쯤) */
export const studyWarn = () => { const m = studyMax(); return m > 20 ? m - 10 : Math.ceil(m / 2); };
export const breakMin = () => parentSet().brk;
/** 🎄 이벤트 동안은 무제한. 부모님이 횟수를 따로 정했으면 그 값을 지켜요 */
export const playMax = () => { const n = parentSet().play; return n === DEF.play && evOn() ? UNL : n; };
export const refillMin = () => parentSet().refill;

/** 어른 확인 문제(곱셈): 아이 혼자서는 부모님 메뉴를 열기 어렵게 */
export function adultQ(rnd = Math.random): { a: number; b: number } {
  return { a: 3 + Math.floor(rnd() * 7), b: 4 + Math.floor(rnd() * 6) };
}
