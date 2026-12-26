/**
 * 🔓 무엇을 하면 무엇이 열리나요 — 꾸미기 아이템 · 놀이방 놀이 · 도전 선물
 * 조건은 "갈래:수" 글자 하나로 적어요(몇 단계가 아니라 아이가 아는 장소 · 할 일로 말해요):
 *  reg:0 지역 통과 · ch:0 섬 완성 · go:1 첫 모험 · book:3 다 읽은 책 · star:5 학습방 별 · man:3 만난 위인 · trip:5 나라 · 명소 카드 · day:7 출석한 날 · stk:10 모은 스티커
 * 예전에 "지도 몇 단계"로 이미 열려 있던 것은 p.lo(그때 지도 기록)로 계속 열어 둬요 — 다시 잠그지 않아요
 */
import { N } from "../core/util";
import { josa } from "../core/hangul";
import { evOn } from "./xmas";
import { boxMode } from "./parent";
import { booksOf } from "./books";
import { chDone, steps } from "./map";
import { starsOf } from "./levels";
import { LV_ALL } from "../quiz/levels";
import { GONE } from "./hub";
import { GIFT_PATH } from "./rewards";
import { CHAPTERS, REG } from "../data/regions";
import { ITEMS, RETIRED, type Item } from "../data/items";
import type { Player } from "./player";

export type CondKind = "reg" | "ch" | "go" | "book" | "star" | "man" | "trip" | "day" | "stk";
const cut = (c: string): [CondKind, number] => { const [k, n] = c.split(":"); return [k as CondKind, Number(n)]; };
/** 지금까지 [한 만큼, 해야 하는 만큼] */
export function condAt(p: Player, c: string): [number, number] {
  if (!c) return [0, 0];
  const [k, n] = cut(c), a = k === "reg" || k === "ch" ? steps(p) : [];
  switch (k) {
    case "reg": return [Math.min(4, a[n] || 0), 4];
    case "ch": return [chDone(a, n) ? 6 : REG.filter((r, i) => r.ch === n && a[i] >= 4).length, 6];
    case "go": return [Math.min(n, N(p.pg)), n];
    case "book": return [Math.min(n, Object.keys(booksOf(p)).filter((b) => !GONE.has(b)).length), n];
    case "star": return [Math.min(n, starSum(p)), n];
    case "man": return [Math.min(n, cardsOf(p.id).filter((x) => !x.includes(":")).length), n];
    case "trip": return [Math.min(n, cardsOf(p.id).filter((x) => /^(world|spot):/.test(x)).length), n];
    case "day": return [Math.min(n, Math.max(N(p.ac), p.att.length)), n];
    case "stk": return [Math.min(n, p.stk.length), n];
  }
}
export const condMet = (p: Player, c: string) => { const [a, b] = condAt(p, c); return a >= b; };
/** 학습방에서 모은 별 모두 */
export const starSum = (p: Player) => LV_ALL.reduce((s, x) => s + [1, 2, 3, 4, 5].reduce((t, l) => t + starsOf(p, x, l) + starsOf(p, x, l, true), 0), 0);
/** ⭐을 받은 카드(이 기기): 위인은 이름표 그대로, 나라 · 유명한 곳은 "world:" · "spot:"이 붙어요(topicCards.ts) */
const cardsOf = (id: string): string[] => { try { const a = JSON.parse(localStorage.getItem("kk-tc-" + id) || "[]"); return Array.isArray(a) ? a.filter((x) => typeof x === "string") : []; } catch { return []; } };

const IC: Record<CondKind, string> = { reg: "🗺️", ch: "🏝️", go: "🚀", book: "📖", star: "⭐", man: "👑", trip: "🌏", day: "📅", stk: "🧸" };
export const condIcon = (c: string) => { const [k, n] = cut(c); return k === "ch" ? CHAPTERS[n].icon : IC[k]; };
/** 짧은 이름표: "무지개 마을" · "책 3권" */
export function condTag(c: string): string {
  if (!c) return "";
  const [k, n] = cut(c);
  return { reg: () => REG[n].name, ch: () => CHAPTERS[n].name, go: () => "첫 모험", book: () => `책 ${n}권`, star: () => `별 ${n}개`, man: () => `위인 ${n}명`, trip: () => `여행 카드 ${n}장`, day: () => `출석 ${n}일`, stk: () => `스티커 ${n}개` }[k]();
}
/** "무지개 마을을 통과하면" · "책 3권을 다 읽으면" */
export function condSay(c: string): string {
  if (!c) return "";
  const [k, n] = cut(c), t = condTag(c);
  return { reg: () => `${josa(t, "을/를")} 통과하면`, ch: () => `${josa(t, "을/를")} 모두 통과하면`, go: () => "첫 모험을 마치면", book: () => `${t}을 다 읽으면`, star: () => `학습방에서 ${josa(t, "을/를")} 모으면`, man: () => `${t}을 만나면`, trip: () => `나라 · 명소 카드 ${n}장을 끝내면`, day: () => `${n}일 출석하면`, stk: () => `${josa(t, "을/를")} 모으면` }[k]();
}
/** 바로 하러 가기 버튼 [동작, 값, 글](출석은 내일 또 오면 되니까 없어요) */
export function condGo(p: Player, c: string): [string, string, string] | null {
  const [k, n] = cut(c);
  if (k === "reg") return ["reg", String(n), `🗺️ ${REG[n].name} 가기`];
  if (k === "ch") { const a = steps(p), i = REG.findIndex((r, j) => r.ch === n && a[j] < 4); return i < 0 ? null : ["reg", String(i), `🗺️ ${REG[i].name} 가기`]; }
  return { go: ["adventure", "", "🚀 모험 출발"], book: ["stories", "", "📖 책 읽으러 가기"], star: ["tab", "learn", "✏️ 학습방 가기"], man: ["topic", "great", "👑 위인 만나러 가기"], trip: ["topic", "world", "🌏 여행 떠나기"], day: null, stk: ["stkHelp", "", "🧸 스티커 얻는 법"] }[k as "go"] as [string, string, string] | null;
}

// ── 🛍️ 포인트로 사는 아이템: 값이 비쌀수록 더 먼 곳을 통과해야 열려요 ──
/** 80P인데 처음부터 열어 두는 것(그 아래 값은 모두 처음부터) — 종류마다 서너 가지는 바로 고를 수 있게 */
export const START80 = new Set(["h_long", "h_pig", "o_snavy", "o_spink", "o_sorange", "o_fsky", "o_flav", "o_basket", "d_bear", "d_car", "d_pu_basic", "e_ko1", "t_bunny", "a_glass"]);
/** 기본(~110P): 처음 · 무지개 마을 · 냠냠 숲 · 동물 농장 / 특별(120~210P): 반짝 바닷가 · 새싹 섬 / 전설(220P~): 나침반 섬 · 수정 섬 */
export function itemCond(i: Pick<Item, "id" | "price" | "ss">): string {
  if (i.ss) return ""; // 계절 한정 아이템은 기간 동안 누구나
  const p = i.price;
  return p < 80 || START80.has(i.id) ? "" : p <= 80 ? "reg:0" : p <= 100 ? "reg:1" : p < 120 ? "reg:2" : p <= 150 ? "reg:3" : p < 220 ? "ch:0" : p <= 260 ? "ch:1" : "ch:2";
}
/** 열리는 차례(정렬할 때) */
export const COND_ORDER = ["", "reg:0", "reg:1", "reg:2", "reg:3", "ch:0", "ch:1", "ch:2"];
/** 예전 규칙(지도 단계 수) — 그때 이미 열려 있던 것을 지켜 줄 때만 써요 */
const oldNeed = (i: Pick<Item, "price">) => { const p = i.price; return p <= 80 ? 0 : p <= 100 ? 4 : p < 120 ? 8 : p <= 150 ? 12 : p < 220 ? 20 : p <= 260 ? 32 : 44; };
const kept = (i: Pick<Item, "price">, p: Player) => N(p.lo) > 0 && N(p.lo) >= oldNeed(i);
/** 도전 선물: 포인트가 아니라 해낸 일로 받는 아이템 → 조건(아니면 "") */
export const giftCond = (id: string) => GIFT_PATH[id] ?? "";
/** 포인트로 살 수 있나요? (도전 선물은 예전에 이미 열려 있던 친구만 포인트로도 살 수 있어요) */
export const itemOpen = (i: Pick<Item, "id" | "price" | "ss">, p: Player) => kept(i, p) || (!giftCond(i.id) && condMet(p, itemCond(i)));

// ── 🏅 도전 선물 ──
/** 다 해내서 지금 받을 수 있는 선물 */
export const claimable = (p: Player): Item[] => (evOn() ? [] : ITEMS.filter((i) => giftCond(i.id) && !p.own.includes(i.id) && !RETIRED.has(i.id) && condMet(p, giftCond(i.id))));
export function claimGift(p: Player, id: string): Item | null {
  const it = claimable(p).find((i) => i.id === id);
  if (!it) return null;
  p.own.push(id); p.ts = Date.now();
  return it;
}
const GNK = (id: string) => "kk-gn-" + id;
/** 새로 받을 수 있게 된 선물 알림(하나에 한 번만) */
export function giftNews(p: Player): string[] {
  const L = claimable(p); let told: string[] = [];
  try { const a = JSON.parse(localStorage.getItem(GNK(p.id)) || "[]"); if (Array.isArray(a)) told = a; } catch { /* */ }
  const nw = L.filter((i) => !told.includes(i.id));
  if (!nw.length) return [];
  try { localStorage.setItem(GNK(p.id), JSON.stringify([...told, ...nw.map((i) => i.id)])); } catch { /* */ }
  return nw.length > 2 ? [`🏅 도전 선물 ${nw.length}개가 상점에서 기다려요!`] : nw.map((i) => `🏅 ‘${i.name}’ 선물이 열렸어요! 상점에서 받아요`);
}

// ── 🎮 놀이방 ──
/** 놀이방: 첫 모험을 마치면 열려요 */
export const BOX_COND = "go:1";
/** 놀이마다 여는 길: 모험 · 책 · 학습방을 골고루 하면 하나씩 열려요 */
export const GAME_COND: Record<string, string> = {
  draw: "go:1", memory: "go:1", bubble: "book:1", maze: "reg:0", spot: "star:3", puzzle: "reg:1", mole: "reg:2", catch: "book:3", band: "star:10", hidden: "ch:0", run: "book:5"
};
const OLD_GAME: Record<string, number> = { draw: 1, memory: 1, maze: 2, bubble: 4, puzzle: 6, spot: 8, mole: 10, catch: 12, band: 16, hidden: 20, run: 28 };
/** 부모님이 ‘처음부터 모두’를 고르면 상관없이 다 열려요 */
export const boxOpen = (p: Player) => evOn() || boxMode() === "all" || condMet(p, BOX_COND);
export const gameOpen = (k: string, p: Player) => evOn() || boxMode() === "all" || (N(p.lo) > 0 && N(p.lo) >= (OLD_GAME[k] ?? 0)) || condMet(p, GAME_COND[k] ?? "");
/** 티켓을 포인트로 사기 */
export const TK_COND = "reg:0";
export const tkBuyOpen = (p: Player) => N(p.lo) >= 4 || condMet(p, TK_COND);
export const TK_PRICE = 60;
