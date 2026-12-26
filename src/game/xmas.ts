/**
 * 🎄 크리스마스 선물 이벤트(67단계): 2026년 12월 24일 0시 ~ 26일 0시(한국 시각)
 * - 모든 친구가 꾸미기 아이템 · 스티커 · 놀이방 놀이를 마음껏 써 봐요
 * - 진짜 기록(p.own · p.eq · p.stk · 티켓)은 하나도 건드리지 않아요. 가진 것처럼 보여 주기만 해요
 *   그래서 26일 0시가 되면 되돌릴 것 없이 이벤트 전 모습 그대로 돌아와요(이벤트 동안 공부해서 진짜로 받은 것은 남아요)
 * - 이벤트 동안 입은 옷은 이 기기에만 따로 적어 두고(kk-xq-), 끝나면 지워요
 */
import { equip, isBasic, IT, type Item, RETIRED } from "../data/items";
import type { Player } from "./player";

export const EV_FROM = Date.parse("2026-12-24T00:00:00+09:00");
export const EV_TO = Date.parse("2026-12-26T00:00:00+09:00");
/** 자동 시험(VITE_EVENT=off)에서는 꺼 두고, 이벤트 시험만 kk-ev 로 켜요. 실제 사이트에는 영향이 없어요 */
const testOff = () => { if (import.meta.env?.VITE_EVENT !== "off") return false; try { return localStorage.getItem("kk-ev") !== "on"; } catch { return true; } };
export const evOn = (now = Date.now()) => now >= EV_FROM && now < EV_TO && !testOff();

const KEY = (id: string) => "kk-xq-" + id;
/** 이벤트 동안 입은 옷(안 갈아입었으면 null) */
function evEq(id: string): Record<string, string> | null {
  try {
    const o = JSON.parse(localStorage.getItem(KEY(id)) || "null");
    if (!o || typeof o !== "object") return null;
    const out: Record<string, string> = {};
    for (const s in o) { const it = IT[o[s]]; if (it && it.slot === s && !RETIRED.has(it.id)) out[s] = it.id; }
    return out;
  } catch { return null; }
}
/** 지금 보여 줄 차림: 이벤트 동안은 이벤트 옷, 아니면 진짜 옷 */
export const eqOf = (p: Player): Record<string, string> => (evOn() && evEq(p.id)) || p.eq;
/** 지금 쓸 수 있는 아이템인가요? */
export const owns = (p: Player, id: string) => isBasic(id) || p.own.includes(id) || (evOn() && !!IT[id] && !RETIRED.has(id));
/** 이벤트 옷 갈아입기: toggle 이면 입은 것을 다시 눌렀을 때 벗어요 → 입었으면 true */
export function evWear(p: Player, items: Item[], toggle = false): boolean {
  const eq = { ...eqOf(p) };
  let on = true;
  for (const it of items) if (toggle && eq[it.slot] === it.id) { delete eq[it.slot]; on = false; } else equip(eq, it);
  try { localStorage.setItem(KEY(p.id), JSON.stringify(eq)); } catch { /* */ }
  return on;
}
/** 이벤트가 끝난 뒤 이벤트 옷 기록을 지워요 → 갈아입었던 친구가 있으면 true */
export function evClean(): boolean {
  if (evOn() || Date.now() < EV_FROM) return false;
  let had = false;
  try { for (let i = localStorage.length - 1; i >= 0; i--) { const k = localStorage.key(i); if (k && k.startsWith("kk-xq-")) { localStorage.removeItem(k); had = true; } } } catch { /* */ }
  return had;
}
