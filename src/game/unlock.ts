import { evOn } from "./xmas";
import { boxMode } from "./parent";
/** 탐험 지도 진행(pg)으로 열리는 것들: 꾸미기 아이템 · 놀이방 놀이 · 티켓 사기 */
import type { Item } from "../data/items";

/** 아이템 값에 따라 필요한 지도 단계 수 — 등급과 맞춰요
 *  기본(~110P): 0 · 4 · 8단계 / 특별(120~210P): 12 · 20단계 / 전설(220P~): 32 · 44단계 */
export function itemNeed(i: Pick<Item, "price" | "ss">): number {
  if (i.ss) return 0; // 계절 한정 아이템은 기간 동안 누구나
  const p = i.price;
  return p <= 80 ? 0 : p <= 100 ? 4 : p < 120 ? 8 : p <= 150 ? 12 : p < 220 ? 20 : p <= 260 ? 32 : 44;
}
export const itemOpen = (i: Pick<Item, "price" | "ss">, pg: number) => pg >= itemNeed(i);

/** 놀이방: 지도 1단계를 깨면 열려요 */
export const BOX_NEED = 1;
/** 놀이마다 필요한 지도 단계 수 */
export const GAME_NEED: Record<string, number> = {
  draw: 1, memory: 1, maze: 2, bubble: 4, puzzle: 6, spot: 8, mole: 10, catch: 12, band: 16, hidden: 20, run: 28
};
/** 부모님이 ‘처음부터 모두’를 고르면 탐험 지도와 상관없이 다 열려요 */
export const gameOpen = (k: string, pg: number) => evOn() || boxMode() === "all" || pg >= (GAME_NEED[k] ?? 0);
export const boxOpen = (pg: number) => evOn() || boxMode() === "all" || pg >= BOX_NEED;
/** 티켓을 포인트로 사기: 첫 지역(4단계)을 깨면 */
export const TK_BUY_NEED = 4;
export const TK_PRICE = 60;

/** 열리는 조건 안내: "12단계" (탐험 지도에서 모두 몇 단계를 통과해야 하는지 — 어느 지역이든 괜찮아요) */
export function needPlace(n: number): string {
  return n <= 0 ? "" : `${n}단계`;
}
