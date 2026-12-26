/**
 * 🎁 91단계: 놀이 상자 — 이야기 모험에서 해 본 놀이가 장난감으로 모여요(언제든 다시 · 할 때마다 새 문제 · 쉬움/보통/어려움)
 * 모은 장난감은 탐험 지도 기록으로 정해져서 따로 저장하지 않고, 별 · 오늘 받은 포인트 횟수만 이 기기에 적어요
 */
import { evOn } from "./xmas";
import { TOYBOX } from "./rewards";
import { boxMode } from "./parent";
import { steps } from "./map";
import { giveRandomSticker } from "./extras";
import { today } from "../core/util";
import type { Player } from "./player";

export interface Toy { id: string; name: string; /** 그림 이름 */ pic: string; /** 처음 만나는 곳: 지역 · 몇 번째 이야기 */ at: [number, number] }
const T = (id: string, name: string, pic: string, r: number, e: number): Toy => ({ id, name, pic, at: [r, e] });
/** 섬 차례 · 만나는 차례 */
export const TOYS: Toy[] = [
  T("find", "쏙쏙 찾기", "strawberry", 0, 0), T("mix", "물감 섞기", "paint-red", 0, 1), T("match", "짝꿍 찾기", "key-star", 0, 2), T("sort", "바구니 나누기", "basket", 1, 1),
  T("trail", "수 징검다리", "bturtle", 2, 1), T("jump", "폴짝 뛰기", "lamb", 2, 2), T("band", "소리 따라 하기", "drum", 2, 3), T("light", "초록불 건너기", "light-green", 4, 0),
  T("pairs", "카드 뒤집기", "flower-joy", 6, 0), T("maze", "꼬불꼬불 미로", "hedge", 6, 2), T("clock", "시계 맞추기", "ck-clock", 7, 1),
  T("stars", "별자리 잇기", "star", 12, 3), T("off", "얼른 잠그기", "tap-on", 13, 1), T("place", "보물 선반", "cry-purple", 14, 1), T("chain", "끝말잇기 기차", "book-pop", 15, 2),
  T("memo", "보고 기억하기", "schoolbag", 18, 0), T("pay", "동전 내기", "mk-pig", 19, 0), T("code", "로봇 길 안내", "bolt", 22, 0),
  T("scale", "저울 맞추기", "scale", 25, 2), T("clue", "수수께끼 탐정", "otter", 25, 3), T("tens", "열 개씩 담기", "goldbag", 26, 0), T("test", "척척 실험실", "magnet", 27, 1), T("shadow", "그림자 놀이", "lantern", 27, 3), T("talk", "영어로 말해요", "parr", 28, 0),
  T("share", "똑같이 나누기", "onestar", 32, 1), T("dial", "숫자 자물쇠", "sm-lock", 32, 2), T("jig", "조각 그림", "bs-full", 35, 2)
];
export const TOY_BY: Record<string, Toy> = Object.fromEntries(TOYS.map((t) => [t.id, t]));
export const LV_NAME = ["쉬움", "보통", "어려움"];

/** 이야기를 끝까지 했으면 그 장난감이 생겨요(부모님이 '처음부터 모두'를 골랐거나 이벤트 날에는 모두 열려요) */
export const toyOpen = (p: Player, t: Toy) => evOn() || boxMode() === "all" || (steps(p)[t.at[0]] || 0) > t.at[1];
export const toysOf = (p: Player) => TOYS.filter((t) => toyOpen(p, t));
/** 이 이야기를 처음 끝내면 생기는 장난감 */
export const toyFrom = (ri: number, ep: number) => TOYS.find((t) => t.at[0] === ri && t.at[1] === ep);

interface Rec { s: Record<string, [number, number, number]>; d: string; n: number }
const KEY = (id: string) => "kk-tb-" + id;
function rec(id: string): Rec {
  try {
    const o = JSON.parse(localStorage.getItem(KEY(id)) || "{}"), s: Rec["s"] = {};
    for (const t of TOYS) { const v = o?.s?.[t.id]; if (Array.isArray(v)) s[t.id] = [0, 1, 2].map((i) => Math.max(0, Math.min(3, Math.floor(Number(v[i])) || 0))) as [number, number, number]; }
    return { s, d: typeof o?.d === "string" ? o.d : "", n: Math.max(0, Number(o?.n) || 0) };
  } catch { return { s: {}, d: "", n: 0 }; }
}
/** 단계마다 모은 별(0~3) */
export const toyStars = (id: string, toy: string): [number, number, number] => rec(id).s[toy] || [0, 0, 0];
export const isGold = (s: number[]) => s.every((n) => n >= 3);
/** 실수가 적을수록 별이 많아요(끝까지 하면 늘 하나는 받아요) */
export const starFor = (miss: number) => (miss <= 1 ? 3 : miss <= 4 ? 2 : 1);

/** 오늘의 장난감: 가진 것 가운데 날마다 하나(포인트 두 배) */
export function todayToy(p: Player, day = today()): string {
  const l = toysOf(p); if (l.length < 2) return "";
  const n = [...day].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 99991, 7);
  return l[n % l.length].id;
}
/** 포인트는 하루 여덟 판까지(별은 언제든 모아요) */
export const BOX_PAID = TOYBOX.perDay;
export interface BoxWin { stars: number; pt: number; best: boolean; gold: boolean; stk: string; capped: boolean }
export function toyDone(p: Player, toy: string, lv: number, miss: number, day = today()): BoxWin {
  const r = rec(p.id), was = r.s[toy] || [0, 0, 0], stars = starFor(miss), had = isGold(was), best = stars > was[lv];
  const now = [...was] as [number, number, number]; now[lv] = Math.max(was[lv], stars); r.s[toy] = now;
  if (r.d !== day) { r.d = day; r.n = 0; }
  const capped = r.n >= BOX_PAID; r.n++;
  const pt = capped ? 0 : TOYBOX.pt[lv] * (todayToy(p, day) === toy ? 2 : 1), gold = !had && isGold(now);
  p.pt += pt; p.xp += pt; p.wx += pt; p.ts = Date.now();
  const stk = gold ? giveRandomSticker(p, 1) : "";
  try { localStorage.setItem(KEY(p.id), JSON.stringify(r)); } catch { /* */ }
  return { stars, pt, best, gold, stk, capped };
}
