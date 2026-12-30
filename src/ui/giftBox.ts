/**
 * 🎁 점수 화면의 선물 상자: 끝나고 "정말로 늘어난 것"만 세어 두었다가, 상자를 누르면 하나씩 보여 줘요
 * (글로 적은 목록이 아니라 앞뒤 기록을 견줘서, 보이는 선물 = 진짜 받은 선물이에요)
 */
import { get, st } from "../store";
import { saveMe } from "../api";
import { N } from "../core/util";
import { say } from "../core/speech";
import { sfx } from "../core/sound";
import { cheer } from "../data/cheer";
import { ITEMS } from "../data/items";
import { STK_BY, TIER_NAME, stkPic, tierOf } from "../data/stickers";
import { bonusPlay, TK_FULL } from "../game/extras";
import type { Player } from "../game/player";
import type { Result } from "../game/stage";
import type { Toy } from "../game/toybox";
import { claimable, claimGift } from "../game/unlock";
import { ico } from "../art/icons";
import { emojify } from "./emoji";
import { confetti } from "./fx";
import { pic } from "./quest";
import { thumb } from "./views";

const BOX = '<img src="art/quest/robot/rb-gift.webp" alt="" draggable="false">';
export interface Snap { pt: number; xp: number; tk: number; bh: number; play: number; stk: string[]; own: string[] }
export const snap = (p: Player): Snap => ({ pt: N(p.pt), xp: N(p.xp), tk: N(p.tk), bh: N(p.bh), play: bonusPlay(p.id), stk: [...p.stk], own: [...p.own] });
/** 받은 선물 하나: 그림 · 이름 · 어디에 있는지(big = 큰 칸) */
export interface Gift { k: string; art: string; t: string; sub: string; tier?: number; big?: boolean }
const item = (id: string, p: Player): Gift[] => { const i = ITEMS.find((x) => x.id === id); return i ? [{ k: "own", art: thumb(id, p), t: i.name, sub: "내 옷장에 있어요", big: true }] : []; };

/** 앞뒤 기록을 견줘 늘어난 것(작은 것부터 → 멋진 것이 마지막에) */
export function gains(b: Snap, p: Player, toy?: Toy): Gift[] {
  const a = snap(p), L: Gift[] = [], up = (k: "pt" | "xp" | "tk" | "bh" | "play", art: string, t: (n: number) => string, sub: string) => { const n = a[k] - b[k]; if (n > 0) L.push({ k, art, t: t(n), sub }); };
  up("pt", ico("coin", 56), (n) => `+${n}P`, `모두 ${a.pt}P 모았어요`);
  up("xp", ico("xp", 52), (n) => `+${n} XP`, "쑥쑥 자랐어요");
  up("bh", "💡", (n) => `힌트 ${n}개`, "문제 풀 때 써요");
  up("tk", "🎟️", (n) => `놀이 티켓 ${n}장`, "놀이방에서 써요");
  up("play", "⚡", (n) => `놀이 기회 ${n}번`, "놀이방에서 써요");
  if (toy) L.push({ k: "toy", art: pic(toy.pic), t: toy.name, sub: "놀이 상자에 있어요", big: true });
  for (const id of a.stk.slice(b.stk.length)) { const t = tierOf(id), s = STK_BY[id]; if (s) L.push({ k: "stk", art: stkPic(id), t: `${s[2]} 스티커`, sub: t >= 1 ? TIER_NAME[t] : "스티커북에 있어요", tier: Math.max(0, t), big: true }); }
  for (const id of a.own.filter((x) => !b.own.includes(x))) L.push(...item(id, p));
  return L;
}

let now: { L: Gift[]; r: Result } | null = null;
export const setGifts = (L: Gift[], r: Result) => { now = { L, r }; };
/** 상자 안에 든 수(도전 선물도 함께 꺼내요) */
const count = (p: Player) => (now?.L.length || 0) + claimable(p).length;

/** 무대 가운데 상자 + 버튼(어디를 눌러도 열려요) · 열고 난 뒤에는 받은 것 한 줄 */
export function giftBtn(p: Player) {
  const L = now?.L || [], n = count(p), v = (k: string) => L.find((x) => x.k === k)?.t;
  if (!n) return "";
  const more = L.filter((x) => x.k !== "pt" && x.k !== "xp").length + claimable(p).length;
  return `<button class="rgift" data-act="rgift" aria-label="선물 받기, 선물 ${n}개"><span class="gbx">${BOX}<i>${n}</i></span><b class="gt">🎁 선물 받기</b>
      <span class="rwds">${v("pt") ? `<span class="rwd pt">${ico("coin", 24)} ${v("pt")}</span>` : ""}${v("xp") ? `<span class="rwd xp">${ico("xp", 20)} ${v("xp")}</span>` : ""}${more ? `<span class="rwd">🎁 ${more}개</span>` : ""}</span></button>
    <div class="rsheet" id="rsheet" role="dialog" aria-label="받은 선물" hidden></div>`;
}

const cards = (L: Gift[]) => L.map((g, i) => `<div class="gc g-${g.k}${g.big ? " big" : ""}${g.tier ? " t" + g.tier : ""}" style="--i:${i}"><span class="gp">${g.art}</span><b>${g.t}</b><small>${g.sub}</small></div>`).join("");
function sheet() {
  const { L, r } = now!, why = r.lines.filter((l) => !/상점에서 (받아요|기다려요)/.test(l)), ev = !!r.ev?.length && !r.noTk;
  return `<div class="gsh"><h2>🎉 선물 ${L.length}개를 받았어요!</h2><div class="gcs">${cards(L)}</div>
    ${r.levelUp ? `<button data-act="cert">📜 인증서 보기</button>` : ""}
    ${why.length || ev ? `<details class="gwhy"><summary>어떻게 받았을까요?</summary>${why.length ? `<ul class="bonus">${why.map((l) => `<li>${l}</li>`).join("")}</ul>` : ""}
      ${ev ? `<div class="evbox">${r.ev!.join(" · ")}<br>${r.tk ? "🎟️ +1" : r.tkFull ? `🎟️ ${TK_FULL}` : "🎟️ 오늘은 이미 받았어요"}${r.box ? `<div class="boxopen"><span class="gbox">🎁</span> 깜짝 상자: <b>${r.box}</b></div>` : ""}</div>` : ""}</details>` : ""}
    <button class="pri big gok" data-act="rgift">좋아요!</button></div>`;
}
/** 상자 열기(흔들흔들 → 펑! → 하나씩) · 다시 누르면 닫기 */
export function toggleGifts() {
  const e = document.getElementById("rsheet"), root = document.querySelector(".rs2");
  if (!e || !root || !now) return;
  if (!e.hidden) { e.hidden = true; sfx("tap"); return; }
  const again = root.classList.contains("got"), p = get(st.me!);
  e.hidden = false;
  if (again) { e.className = "rsheet again"; e.innerHTML = emojify(sheet()); return; }
  // 🏅 해내서 기다리던 도전 선물도 이 상자에서 바로 받아요
  const won = claimable(p).filter((i) => claimGift(p, i.id));
  if (won.length) { now.L.push(...won.flatMap((i) => item(i.id, p))); saveMe().catch(() => {}); }
  e.className = "rsheet shake"; e.innerHTML = `<div class="gopen">${BOX}</div>`; sfx("pop");
  const live = () => document.getElementById("rsheet") === e && !e.hidden, L = now.L;
  setTimeout(() => {
    root.classList.add("got");
    if (!live()) return;
    e.className = "rsheet out"; e.innerHTML = emojify(confetti(60) + sheet()); sfx("fanfare"); say(cheer("gift"));
    L.forEach((g, i) => setTimeout(() => { if (!live()) return; sfx(g.k === "pt" ? "coin" : g.big ? "sparkle" : "pop"); const c = e.querySelectorAll<HTMLElement>(".gc")[i], b = c?.closest<HTMLElement>(".gsh"); if (b && c.offsetTop + c.offsetHeight > b.clientHeight + b.scrollTop - 90) b.scrollTo({ top: c.offsetTop + c.offsetHeight - b.clientHeight + 100, behavior: "smooth" }); }, 350 + i * 320));
  }, 900);
}
