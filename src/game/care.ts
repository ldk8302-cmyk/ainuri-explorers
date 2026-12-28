/**
 * 🍚 누리 돌보기: 밥 · 간식 · 화장실 · 놀이
 * - 배부름 · 화장실 · 신나요 세 칸은 시간이 지나면 줄어요(밥을 든든히 먹어도 네 시간쯤 지나면 배고파해요)
 * - 밥과 간식을 먹은 횟수만큼 자라요(src/game/grow.ts)
 * - 🤒 병: 간식을 하루 4개째 먹거나 · 화장실에 안 가고 5번 먹거나 · 놀지 않고 7번 먹으면 아파요. 바로 앞에서 미리 말해 줘요
 *   아프면 💉 주사를 맞고, 그 뒤 12시간 동안은 자라지 않아요
 * - 주말·방학처럼 오래 안 온 것만으로는 아프지 않아요(아이 탓이 아니니까요). 알일 때도 아프지 않아요
 * - 돌볼 때마다 ❤️ 하트, 10개를 모으면 🎟️ 티켓
 * 상태는 이 기기에만 저장해요. 자란 양(nu)과 포인트만 서버 기록이에요
 */
import { LS } from "../store";

export type Ill = "" | "snack" | "toilet" | "play";
export interface Care {
  f: number; c: number; j: number; t: number; poo: number; love: number; day: string; tk: number;
  hold: number; // 화장실에 다녀온 뒤 먹은 횟수
  lazy: number; // 마지막으로 논 뒤 먹은 횟수
  sn: number;   // 오늘 먹은 간식 수
  ill: Ill;     // 아픈 까닭(안 아프면 "")
  rest: number; // 주사 맞고 쉬는 시간이 끝나는 때(0 = 안 쉬어요)
}
export const LOVE_GOAL = 10;
/** 한 시간에 줄어드는 양 */
const RATE = { f: 20, j: 15, c: 8 };
const FLOOR = 5;
/** 하루에 받을 수 있는 하트 */
export const LOVE_DAY = 12;
export const MEAL = { price: 20, f: 45, c: 25 };
export const SNACK = { price: 10, f: 10, j: 10, c: 12 };
export const PLAY_J = 50;
/** 하루에 괜찮은 간식 수(하나 더 먹으면 배탈) */
export const SNACK_DAY = 3;
export const HOLD_MAX = 5;
export const LAZY_MAX = 7;
/** 주사 맞고 쉬는 시간(이동안 안 자라요) */
export const REST_MS = 12 * 3600000;
/** 간지럼(톡!)은 신나요 조금 */
export const TICKLE_J = 4;

const key = (id: string) => "kk-care-" + id;
const today = (now: number) => { const d = new Date(now); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const clamp = (v: number) => Math.max(FLOOR, Math.min(100, v)); // 반올림하지 않아요: 자주 볼 때마다 반올림하면 거의 안 줄어요

export function fresh(now = Date.now()): Care { return { f: 50, c: 100, j: 60, t: now, poo: 0, love: 0, day: today(now), tk: 0, hold: 0, lazy: 0, sn: 0, ill: "", rest: 0 }; }

/** 지난 시간만큼 줄여요. 먹고 나서 화장실에 오래 안 가면 실수해요(💩) */
export function tick(s: Care, now = Date.now()): Care {
  const h = Math.max(0, now - s.t) / 3600000;
  s.f = clamp(s.f - RATE.f * h);
  s.j = clamp(s.j - RATE.j * h);
  if (s.hold > 0) { s.c = clamp(s.c - RATE.c * h); if (s.c <= FLOOR) s.poo = 1; }
  s.t = now;
  if (s.day !== today(now)) { s.day = today(now); s.tk = 0; s.sn = 0; }
  if (s.rest && now >= s.rest) s.rest = 0;
  return s;
}

export function loadCare(id: string, now = Date.now()): Care {
  let s = fresh(now);
  try { const v = JSON.parse(LS.get(key(id)) || "null"); if (v && typeof v === "object") { s = { ...s, ...v }; s.poo = Math.min(1, s.poo || 0); } } catch { /* 처음처럼 */ }
  return tick(s, now);
}
export const saveCare = (id: string, s: Care) => LS.set(key(id), JSON.stringify(s));

/** 기분: 아프면 sick, 쉬는 중이면 rest, 아니면 세 칸 중 가장 낮은 것 */
export type Mood = "happy" | "ok" | "sad" | "sick" | "rest";
export function mood(s: Care): Mood {
  if (s.ill) return "sick";
  if (s.rest) return "rest";
  const m = Math.min(s.f, s.c, s.j);
  return m >= 60 ? "happy" : m >= 30 ? "ok" : "sad";
}
export const restHours = (s: Care, now = Date.now()) => (s.rest > now ? Math.ceil((s.rest - now) / 3600000) : 0);
/** 돌봄이 필요한지 */
export const needs = (s: Care) => !!s.ill || s.poo > 0 || s.f < 30 || s.c < 30 || s.j < 30 || s.hold >= HOLD_MAX - 1 || s.lazy >= LAZY_MAX - 1;
export const ILL_TXT: Record<Exclude<Ill, "">, [string, string]> = {
  snack: ["간식을 너무 많이 먹어서 배탈이 났어요", "간식은 하루에 세 개까지!"],
  toilet: ["화장실을 너무 오래 참아서 배가 아파요", "먹고 나면 화장실에 가요!"],
  play: ["놀지 않고 먹기만 해서 몸이 아파요", "매일 신나게 뛰어놀아요!"]
};
/** 🔊 아픈 까닭 · 주사 맞은 뒤에 읽어 주는 말 */
export const illSay = (k: Exclude<Ill, "">) => `누리가 아파요. ${ILL_TXT[k][0]}. ${ILL_TXT[k][1]}`;
export const SHOT_SAY = "잘 참았어요. 푹 쉬면 다 나아요. 쉬는 동안은 자라지 않아요.";
/** 지금 누리가 가장 바라는 것 한 마디 */
export function wish(s: Care, egg: boolean): string {
  if (s.ill) return "아야야… 몸이 아파. 주사 맞으러 가자 💉";
  if (egg) return s.f < 30 ? "알이 배고픈가 봐요. 밥을 줄까요?" : s.j < 30 ? "알이 심심해 보여요. 놀아 줄까요?" : "알이 기분 좋게 흔들거려요!";
  if (s.poo > 0) return "으앙, 실수했어! 화장실 데려가 줘! 🚽";
  if (s.hold >= HOLD_MAX - 1) return "배가 빵빵해! 더 먹기 전에 화장실 갈래! 🚽";
  if (s.lazy >= LAZY_MAX - 1) return "몸이 찌뿌둥해. 먹기 전에 같이 놀자! ⚽";
  if (s.f < 30) return "꼬르륵… 배고파. 밥 줄래?";
  if (s.c < 30) return "화장실 가고 싶어! 🚽";
  if (s.j < 30) return "심심해… 같이 놀자!";
  if (s.rest) return "콜콜… 푹 쉬고 있어. 다 나으면 다시 쑥쑥 자랄게!";
  if (s.f < 60) return "조금 출출한걸?";
  return "행복해! 고마워 💕";
}

/** 하트 하나 더(하루 한도 안에서). 10개가 모이면 받은 티켓 수를 돌려줘요 */
export function addLove(s: Care, n = 1): number {
  const add = Math.min(n, Math.max(0, LOVE_DAY - s.tk));
  s.tk += add; s.love += add;
  let gift = 0;
  while (s.love >= LOVE_GOAL) { s.love -= LOVE_GOAL; gift++; }
  return gift;
}

/** grow: 자란 양(0·1) · ill: 이번에 아파졌는지 · warn: 다음에 또 그러면 아파요 */
export type CareResult = { ok: false; why: "money" | "full" | "none" | "ill" | "rest" } | { ok: true; gift: number; grow: number; ill: Ill; warn: Ill };
const done = (s: Care, x: Partial<{ grow: number; ill: Ill; warn: Ill }> = {}): CareResult => ({ ok: true, gift: addLove(s), grow: 0, ill: "", warn: "", ...x });

/** 밥·간식 먹기(포인트 빼기와 자란 양 더하기는 부르는 쪽에서) */
export function eat(s: Care, kind: "meal" | "snack", pt: number, egg = false): CareResult {
  const snack = kind === "snack";
  if (s.ill) return { ok: false, why: "ill" };
  if (snack && s.rest) return { ok: false, why: "rest" };
  if (pt < (snack ? SNACK : MEAL).price) return { ok: false, why: "money" };
  if (!snack && s.f >= 80) return { ok: false, why: "full" };
  if (snack && egg && s.sn >= SNACK_DAY) return { ok: false, why: "full" };
  if (snack) { s.f = clamp(s.f + SNACK.f); s.j = clamp(s.j + SNACK.j); s.sn++; } else s.f = clamp(s.f + MEAL.f);
  const grow = s.rest ? 0 : 1;
  if (egg) return done(s, { grow }); // 알은 화장실에 안 가고 아프지도 않아요
  s.c = clamp(s.c - (snack ? SNACK : MEAL).c); s.hold++; s.lazy++;
  if (!s.rest) s.ill = s.sn > SNACK_DAY ? "snack" : s.hold >= HOLD_MAX ? "toilet" : s.lazy >= LAZY_MAX ? "play" : "";
  if (s.ill) return { ok: true, gift: 0, grow, ill: s.ill, warn: "" };
  return done(s, { grow, warn: snack && s.sn >= SNACK_DAY ? "snack" : s.hold >= HOLD_MAX - 1 ? "toilet" : s.lazy >= LAZY_MAX - 1 ? "play" : "" });
}
/** 놀기(공짜: 포인트가 없어서 못 놀아 아픈 일이 없게) */
export function play(s: Care): CareResult {
  if (s.ill) return { ok: false, why: "ill" };
  if (s.j >= 95 && !s.lazy) return { ok: false, why: "full" };
  s.j = clamp(s.j + PLAY_J); s.f = clamp(s.f - 5); s.lazy = 0;
  return done(s);
}
/** 화장실(공짜) */
export function toilet(s: Care): CareResult {
  if (s.ill) return { ok: false, why: "ill" };
  if (!s.hold && !s.poo && s.c >= 95) return { ok: false, why: "none" };
  s.c = 100; s.hold = 0; s.poo = 0;
  return done(s);
}
/** 💉 주사: 병이 낫고, 쉬는 동안은 안 자라요 */
export function shot(s: Care, now = Date.now()): boolean {
  if (!s.ill) return false;
  s.ill = ""; s.rest = now + REST_MS;
  s.hold = 0; s.lazy = 0; s.sn = 0; s.poo = 0; s.c = 100; s.f = Math.max(s.f, 40); s.j = Math.max(s.j, 40);
  return true;
}
export function tickle(s: Care) { s.j = clamp(s.j + TICKLE_J); }
