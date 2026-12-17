/** 탐험 지도 진행(pg)으로 열리는 것들: 꾸미기 아이템 · 놀이 상자 놀이 · 티켓 사기 */
import { REG } from "../data/regions";
import type { Item } from "../data/items";

/** 아이템 값에 따라 필요한 지도 단계 수 */
export function itemNeed(i: Pick<Item, "price" | "ss">): number {
  if (i.ss) return 0; // 계절 한정 아이템은 기간 동안 누구나
  const p = i.price;
  return p <= 80 ? 0 : p <= 100 ? 4 : p <= 120 ? 8 : p <= 150 ? 12 : p <= 200 ? 20 : p <= 260 ? 32 : 44;
}
export const itemOpen = (i: Pick<Item, "price" | "ss">, pg: number) => pg >= itemNeed(i);

/** 놀이 상자: 지도 1단계를 깨면 열려요 */
export const BOX_NEED = 1;
/** 놀이마다 필요한 지도 단계 수 */
export const GAME_NEED: Record<string, number> = {
  dino: 1, draw: 1, memory: 1, car: 3, balloon: 4, spot: 8, num: 10, dots: 12, simon: 16, hidden: 20, shadow: 28
};
export const gameOpen = (k: string, pg: number) => pg >= (GAME_NEED[k] ?? 0);
/** 티켓을 포인트로 사기: 첫 지역(4단계)을 깨면 */
export const TK_BUY_NEED = 4;
export const TK_PRICE = 60;

/** 지도 단계 수 n을 채우는 곳 이름: "무지개 마을 2단계" */
export function needPlace(n: number): string {
  if (n <= 0) return "";
  const r = Math.min(REG.length - 1, Math.floor((n - 1) / 4)), k = ((n - 1) % 4) + 1;
  return `${REG[r].name} ${k === 4 ? "보스" : k + "단계"}`;
}
