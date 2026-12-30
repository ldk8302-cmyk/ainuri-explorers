/** 본게임(탐험 지도) · 연습장 · 보물(놀이방·꾸미기) 사이를 이어 주는 것들 */
import { evOn } from "./xmas";
import { ITEMS, SETS, inShop } from "../data/items";
import { GAME_COND, gameOpen, itemOpen, boxOpen } from "./unlock";
import { giveHints } from "./extras";
import { booksOf } from "./books";
import { PRAC_GIFT, STAGE_MUL } from "./rewards";
import { N } from "../core/util";
import type { Player } from "./player";

/** 연습장 보상 비율: 본게임(탐험 지도)보다 포인트·경험치가 적어요 */
export const PRAC_RATE = STAGE_MUL.prac;
/** 연습 도장: 연습에서 70점을 넘으면 1개, 다 모으면 선물 */
export const PRAC_GOAL = 5;
export const PRAC_PASS = 70;

const PRK = (id: string) => "kk-prac-" + id;
export function pracStamps(id: string): number {
  try { return Math.max(0, Math.min(PRAC_GOAL, Number(localStorage.getItem(PRK(id))) || 0)); } catch { return 0; }
}
/** 연습 도장 찍기 → 결과에 보여 줄 줄 */
export function pracStamp(p: Player, sc: number): string[] {
  if (sc < PRAC_PASS) return [`✏️ 도장은 🎯 ${PRAC_PASS}점부터`];
  const n = pracStamps(p.id) + 1;
  if (n >= PRAC_GOAL) {
    try { localStorage.setItem(PRK(p.id), "0"); } catch { /* */ }
    p.pt = N(p.pt) + PRAC_GIFT.pt;
    return [`✏️ 연습 도장 ${PRAC_GOAL}개 완성! ${giveHints(p, PRAC_GIFT.bh)} · 💰 +${PRAC_GIFT.pt}P`];
  }
  try { localStorage.setItem(PRK(p.id), String(n)); } catch { /* */ }
  return [`✏️ 연습 도장 ${n}/${PRAC_GOAL}`];
}

/** 지금 포인트로 바로 살 수 있는 꾸미기 아이템 수 */
export function buyable(p: Player): number {
  if (evOn()) return 0; // 🎄 이벤트 동안은 사지 않아도 다 입어 봐요
  const pt = N(p.pt);
  return ITEMS.filter((i) => !p.own.includes(i.id) && inShop(i, p.own) && itemOpen(i, p) && i.price <= pt).length;
}
/** 열린 놀이 수 */
export const gamesOpenCount = (p: Player) => (!boxOpen(p) ? 0 : Object.keys(GAME_COND).filter((k) => gameOpen(k, p)).length);

const GSK = (id: string) => "kk-gseen-" + id;
/** 놀이방에 아직 안 본 새 놀이 수 */
export function newGames(p: Player): number {
  if (evOn()) return 0;
  let seen = 0;
  try { seen = Number(localStorage.getItem(GSK(p.id))) || 0; } catch { /* */ }
  return Math.max(0, gamesOpenCount(p) - seen);
}
export function seeGames(p: Player) {
  if (evOn()) return; // 이벤트로 잠깐 열린 놀이는 ‘봤어요’로 적지 않아요
  try { localStorage.setItem(GSK(p.id), String(gamesOpenCount(p))); } catch { /* */ }
}

// ── 살짝 알려 주기: 탐험만 계속하면 놀이방으로 쉬어 가기 · 포인트가 쌓이면 꾸미기 ──
/** 탐험 모험을 이만큼 하는 동안 놀이방/꾸미기에 안 갔으면 한 번 알려 줘요 */
export const NUDGE_EVERY = 3;
/** 꾸미기 알림은 포인트가 이만큼 넘고 살 수 있는 것이 있을 때 */
export const NUDGE_PT = 150;
const NDK = (id: string) => "kk-nudge-" + id;
type NState = { g: number; s: number };
function nRead(id: string): NState {
  try { const o = JSON.parse(localStorage.getItem(NDK(id)) || "{}"); return { g: Number(o.g) || 0, s: Number(o.s) || 0 }; } catch { return { g: 0, s: 0 }; }
}
const nWrite = (id: string, o: NState) => { try { localStorage.setItem(NDK(id), JSON.stringify(o)); } catch { /* */ } };
/** 놀이방(g)·꾸미기(s)에 다녀오면 세기를 처음부터 */
export function visited(id: string, k: "g" | "s") { const o = nRead(id); o[k] = 0; nWrite(id, o); }
export interface Nudge { k: "g" | "s"; text: string; btn: string }
/** 탐험 모험 한 단계를 끝낼 때 불러요 → 알려 줄 말(없으면 null) */
export function nudgeAfterMap(p: Player, canPlay: boolean): Nudge | null {
  const o = nRead(p.id);
  o.g++; o.s++;
  let n: Nudge | null = null;
  const nb = buyable(p);
  if (o.s >= NUDGE_EVERY && N(p.pt) >= NUDGE_PT && nb > 0) {
    n = { k: "s", text: `포인트가 ${N(p.pt)}P나 모였어요! 👗 꾸미기에서 새 옷을 입어 볼까요? 지금 ${nb}개를 살 수 있어요`, btn: "👗 꾸미기 하러 가기" };
    o.s = 0;
  } else if (o.g >= NUDGE_EVERY && boxOpen(p) && canPlay) {
    n = { k: "g", text: `탐험을 ${o.g}번이나 했네요! 열심히 했으니 🎮 놀이방에서 잠깐 쉬어 갈까요?`, btn: "🎮 놀이방에서 쉬기" };
    o.g = 0;
  }
  nWrite(p.id, o);
  return n;
}

// ── 세트 효과: 세트 아이템을 모두 입고 있으면 특별한 힘이 생겨요 ──
export interface SetPower { icon: string; name: string; desc: string; hint?: number; pt?: number; xp?: number; boss?: number; stage?: number }
export const SET_POWER: Record<string, SetPower> = {
  princess: { icon: "👑", name: "공주의 지혜", desc: "단계마다 💡 힌트 +1", hint: 1 },
  astro: { icon: "🚀", name: "우주 부스터", desc: "포인트 +20%", pt: 0.2 },
  scuba: { icon: "🤿", name: "깊은 바다 숨", desc: "단계마다 💡 힌트 +1 · 경험치 +10%", hint: 1, xp: 0.1 },
  dino: { icon: "🦖", name: "공룡 파워", desc: "경험치 +20%", xp: 0.2 },
  fire: { icon: "🚒", name: "용감한 구조대", desc: "보스를 이기면 +30P 더", boss: 30 },
  fairy: { icon: "🧚", name: "요정 가루", desc: "단계를 끝낼 때마다 +5P", stage: 5 },
  xmas: { icon: "🎅", name: "산타의 선물", desc: "포인트 +20% · 💡 힌트 +1", pt: 0.2, hint: 1 },
  newyear: { icon: "🧧", name: "새해 복", desc: "포인트·경험치 +10%", pt: 0.1, xp: 0.1 }
};
/** 지금 입고 있는 세트의 효과들 */
export function powersOf(eq: Record<string, string>): (SetPower & { id: string })[] {
  const on = new Set(Object.values(eq));
  return SETS.filter((s) => s.items.every((id) => on.has(id)) && SET_POWER[s.id]).map((s) => ({ id: s.id, ...SET_POWER[s.id] }));
}

/** 책장에서 뺀 처음 그림책 12권: 예전에 읽은 기록이 남아 있어도 세지 않아요 */
export const GONE = new Set(["picnic", "sea", "party", "space", "rain", "farm", "garden", "beach", "winter", "town", "castle", "pond"]);
/** 다 읽은 책 수(이 기기 + 다른 기기에서 읽은 책, 책장에서 뺀 책은 빼고) — 홈 · 친구 창 · 리포트가 모두 이 수를 써요 */
export const readCount = (p: Pick<Player, "id" | "bk">) => Object.keys(booksOf(p)).filter((k) => !GONE.has(k)).length;
