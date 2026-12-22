/**
 * 🍚 누리 돌보기(옛날 다마고치처럼): 공부로 모은 💰 포인트로 밥을 주고, 💩 똥을 치우고, 같이 놀아요
 * - 배부름·깨끗함·신나요 세 칸은 시간이 지나면 천천히 줄어요(하루쯤 지나면 배고파해요)
 * - 아무리 오래 안 와도 아프거나 사라지지 않아요. 조금 시무룩해질 뿐이에요(아이가 죄책감 느끼지 않게)
 * - 밥을 먹으면 조금 뒤 똥을 싸요(최대 3개). 치우기는 공짜예요
 * - 돌볼 때마다 ❤️ 사랑 하트, 하트 10개를 모으면 🎟️ 티켓 선물
 * 이 기기에만 저장해요(간식 상자처럼). 포인트만 서버 기록을 써요
 */
import { LS } from "../store";

export interface Care { f: number; c: number; j: number; t: number; pend: number; dg: number; poo: number; love: number; day: string; tk: number }
export const MAX_POO = 3;
export const LOVE_GOAL = 10;
/** 한 시간에 줄어드는 양: 배부름 4 · 신나요 5 · 깨끗함 2 (가장 낮아도 5) */
const RATE = { f: 4, j: 5, c: 2 };
const FLOOR = 5;
/** 밥 먹고 똥 싸기까지(아이가 바로 보고 재미있게) */
export const DIGEST_MS = 3 * 60 * 1000;
/** 하루에 받을 수 있는 하트(돈 안 드는 간지럼·치우기로 끝없이 모으지 않게) */
export const LOVE_DAY = 12;

export const FOODS = [
  { k: "apple", icon: "🍎", name: "사과", egg: "🌞", eggName: "햇볕", price: 10, f: 25, j: 0 },
  { k: "rice", icon: "🍙", name: "주먹밥", egg: "🧣", eggName: "담요", price: 20, f: 55, j: 0 },
  { k: "cake", icon: "🍰", name: "케이크", egg: "🔥", eggName: "모닥불", price: 40, f: 100, j: 15 }
];
export const PLAYS = [
  { k: "ball", icon: "⚽", name: "공놀이", egg: "🎵", eggName: "노래", price: 15, j: 45 }
];
/** 간지럼(톡!)은 공짜: 신나요 조금 */
export const TICKLE_J = 4;

const key = (id: string) => "kk-care-" + id;
const today = (now: number) => { const d = new Date(now); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const clamp = (v: number) => Math.max(FLOOR, Math.min(100, Math.round(v)));

export function fresh(now = Date.now()): Care { return { f: 80, c: 100, j: 80, t: now, pend: 0, dg: 0, poo: 0, love: 0, day: today(now), tk: 0 }; }

/** 지난 시간만큼 줄이고, 소화가 끝난 밥은 똥이 돼요 */
export function tick(s: Care, now = Date.now()): Care {
  const h = Math.max(0, now - s.t) / 3600000;
  s.f = clamp(s.f - RATE.f * h);
  s.j = clamp(s.j - RATE.j * h);
  while (s.pend > 0 && now - s.dg >= DIGEST_MS) {
    s.pend--; s.dg += DIGEST_MS;
    if (s.poo < MAX_POO) s.poo++;
  }
  s.c = clamp(s.c - RATE.c * h); // 똥 때문에 덜 깨끗한 건 cleanVal에서 따로 빼요
  s.t = now;
  if (s.day !== today(now)) { s.day = today(now); s.tk = 0; }
  return s;
}
/** 화면에 보이는 깨끗함: 똥 하나에 25씩 덜 깨끗해요 */
export const cleanVal = (s: Care) => clamp(s.c - s.poo * 25);

export function loadCare(id: string, now = Date.now()): Care {
  let s = fresh(now);
  try { const v = JSON.parse(LS.get(key(id)) || "null"); if (v && typeof v === "object") s = { ...s, ...v }; } catch { /* 처음처럼 */ }
  return tick(s, now);
}
export const saveCare = (id: string, s: Care) => LS.set(key(id), JSON.stringify(s));

/** 기분: 세 칸 중 가장 낮은 것으로 정해요 */
export type Mood = "happy" | "ok" | "sad";
export function mood(s: Care): Mood {
  const m = Math.min(s.f, cleanVal(s), s.j);
  return m >= 60 ? "happy" : m >= 30 ? "ok" : "sad";
}
/** 지금 누리가 가장 바라는 것 한 마디 */
export function wish(s: Care, egg: boolean): string {
  if (s.poo > 0) return egg ? "알 옆이 지저분해요. 💩 눌러서 치워 줄래요?" : "으앙, 똥 쌌어! 💩 눌러서 치워 줘!";
  if (s.f < 30) return egg ? "알이 차가워요… 따뜻하게 해 줄래요?" : "꼬르륵… 배고파. 밥 줄래?";
  if (s.j < 30) return egg ? "알이 심심해 보여요. 노래 불러 줄래요?" : "심심해… 같이 놀자!";
  if (s.f < 60) return egg ? "조금 더 따뜻하면 좋겠어요!" : "간식 먹고 싶다~";
  return egg ? "알이 기분 좋게 흔들거려요!" : "행복해! 고마워 💕";
}

/** 하트 하나 더(하루 한도 안에서). 10개가 모이면 티켓을 줘요: 받은 티켓 수를 돌려줘요 */
export function addLove(s: Care, n = 1): number {
  const room = Math.max(0, LOVE_DAY - s.tk);
  const add = Math.min(n, room);
  s.tk += add; s.love += add;
  let gift = 0;
  while (s.love >= LOVE_GOAL) { s.love -= LOVE_GOAL; gift++; }
  return gift;
}

export type CareResult = { ok: false; why: "money" | "full" | "none" } | { ok: true; gift: number };
/** 밥 주기(포인트 확인은 부르는 쪽에서 · 여기서는 상태만 바꿔요) */
export function feed(s: Care, k: string, pt: number, now = Date.now(), egg = false): CareResult {
  const fd = FOODS.find((x) => x.k === k); if (!fd) return { ok: false, why: "none" };
  if (pt < fd.price) return { ok: false, why: "money" };
  if (s.f >= 95) return { ok: false, why: "full" };
  s.f = clamp(s.f + fd.f); s.j = clamp(s.j + fd.j);
  if (!egg) { if (s.pend === 0) s.dg = now; s.pend = Math.min(MAX_POO, s.pend + 1); } // 알은 똥을 안 싸요
  return { ok: true, gift: addLove(s) };
}
export function play(s: Care, k: string, pt: number): CareResult {
  const g = PLAYS.find((x) => x.k === k); if (!g) return { ok: false, why: "none" };
  if (pt < g.price) return { ok: false, why: "money" };
  if (s.j >= 95) return { ok: false, why: "full" };
  s.j = clamp(s.j + g.j); s.f = clamp(s.f - 5);
  return { ok: true, gift: addLove(s) };
}
export function clean(s: Care): CareResult {
  if (s.poo <= 0) return { ok: false, why: "none" };
  s.poo--; if (s.poo === 0) s.c = 100;
  return { ok: true, gift: addLove(s) };
}
export function tickle(s: Care) { s.j = clamp(s.j + TICKLE_J); }
