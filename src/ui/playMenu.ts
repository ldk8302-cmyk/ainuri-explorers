/** 🎡 놀이방 고르기 화면 — 놀이공원 간판 + 놀이 부스(놀이마다 진짜 놀이 장면을 미리 보여 줘요) */
import { playMax, refillMin } from "../game/parent";
import { boxOpen, BOX_COND, GAME_COND, TK_PRICE, condIcon, condSay, condTag, gameOpen, tkBuyOpen } from "../game/unlock";
import type { Player } from "../game/player";
import { N } from "../core/util";
import { TK_MAX } from "../config";
import { GAMES, ZONES, type GameKind } from "./gameList";
import { isWide } from "../wide";
import { TOYS, toysOf } from "../game/toybox";
import { ARCS, arcBest, type ArcKind } from "./arcade";

const Q = (p: string) => `art/quest/${p}.webp`, IT = (k: string) => `art/items/it-${k}.webp`, EM = (k: string) => `art/emoji/${k}.webp`, SC = (k: string) => `art/scenes/sc-${k}.webp`;
/** 그림 하나: [그림, 왼쪽%, 위%, 너비%, 움직임] */
type Pc = [string, number, number, number, string?];
const im = ([s, x, y, w, m]: Pc) => `<img src="${s}" alt="" loading="lazy" class="${m || ""}" style="left:${x}%;top:${y}%;width:${w}%">`;
const bub = (s: string, x: number, y: number, w: number, d: number) => `<span class="bub pvb" style="left:${x}%;top:${y}%;width:${w}%;animation-delay:${d}s"><img src="${s}" alt="" class="in"></span>`;
const bg = (s: string, pos = "50% 60%", size = "cover") => `<span class="pvbg" style="background-image:url(${s});background-position:${pos};background-size:${size}"></span>`;
const card = (s: string, r: number, x: number) => `<span class="pvc" style="left:${x}%;rotate:${r}deg"><img src="${s}" alt=""></span>`;
const PV: Record<GameKind, () => string> = {
  bubble: () => bg(Q("sea/under"), "50% 70%") + bub(Q("sea/octopus"), 6, 26, 30, 0) + bub(EM("1f420"), 37, 8, 25, 0.5) + bub(Q("sea/turtle"), 63, 34, 31, 0.9) + bub(IT("star"), 40, 58, 20, 1.3),
  mole: () => bg(Q("farm/hill"), "50% 75%") + im([Q("mine/mole"), 27, 12, 46, "pop"]) + im([Q("farm/bush"), 22, 60, 56]) + im([Q("farm/hay"), -12, 66, 40]) + im([Q("farm/crate"), 74, 68, 34]),
  catch: () => bg(Q("yum/forest"), "50% 40%") + im([IT("apple"), 14, 8, 18, "drop"]) + im([EM("1f34c"), 72, 14, 19, "drop d2"]) + im([Q("yum/bear"), 33, 26, 38]) + im([Q("market/mk-basket"), 34, 56, 34]),
  run: () => bg(Q("rainbow/rainhill"), "50% 70%") + im([IT("star"), 56, 10, 15, "bob"]) + im([IT("star"), 75, 22, 13, "bob d2"]) + im([Q("talk/act-run"), 8, 22, 46, "hop"]) + im([Q("farm/crate"), 66, 62, 28]),
  band: () => bg(SC("pz-concert"), "38% 52%", "150%") + `<b class="pvn">♪</b><b class="pvn d2">♫</b>`,
  maze: () => bg("art/maze/mz-candy-s.webp", "50% 35%"),
  spot: () => `<span class="pvh">${bg(SC("pz-whale"), "10% 0%", "330%")}</span><span class="pvh r">${bg("art/spot/sp-whale.webp", "10% 0%", "330%")}<i></i></span>`,
  hidden: () => bg(SC("hb-library"), "0% 100%", "190%") + im([EM("1f50d"), 46, 24, 46, "bob"]),
  memory: () => bg(SC("hb-toyroom"), "50% 30%", "260%") + card(EM("1f43c"), -12, 9) + card(EM("1f43c"), 10, 52) + card(Q("farm/nuri"), 0, 31),
  puzzle: () => `<span class="pvp">${[0, 1, 2, 3, 4, 5].map((i) => `<i style="background-image:url(${SC("pz-starcamp")});background-position:${(i % 3) * 50}% ${i < 3 ? 35 : 78}%"></i>`).join("")}</span>`,
  draw: () => `<span class="pvbg paper"></span>` + im([EM("1f308"), 10, 8, 58]) + im([EM("1f3a8"), 50, 34, 46]) + im([EM("1f58d"), 6, 50, 38, "bob"])
};
export const playPv = (k: GameKind) => PV[k]();
const bulbs = (n: number) => `<span class="bulbs" aria-hidden="true">${"<i></i>".repeat(n)}</span>`;
const head = (sub: string) => `<div class="fhead"><img class="fpark" src="${SC("hb-park")}" alt="">
  <div class="flags" aria-hidden="true">${"<i></i>".repeat(11)}</div>
  <div class="fsign">${bulbs(12)}<h2>신나는 놀이방${sub ? ` <small>${sub}</small>` : ""}</h2>${bulbs(12)}</div>
  <img class="fch c1" src="${Q("talk/act-run")}" alt=""><img class="fch c2" src="${Q("mine/mole")}" alt=""><img class="fch c3" src="${Q("farm/nuri-joy")}" alt=""></div>`;

/** tk: 티켓, left: 남은 놀이 기회, wait: 다음 기회까지 남은 밀리초 */
export function gamesMenu(p: Player, left = playMax(), wait = 0) {
  const tk = N(p.tk), pt = N(p.pt);
  const PM = playMax(), open = boxOpen(p), unl = PM >= 999, rest = open && left <= 0;
  const mins = Math.max(1, Math.ceil(wait / 60_000));
  const booth = (k: GameKind, i: number) => {
    const nm = GAMES.find((g) => g[0] === k)![2], art = `<span class="gi art pv" aria-hidden="true">${PV[k]()}</span>`, ok = open && gameOpen(k, p);
    if (!ok) return `<button class="gbtn off lockd t${i % 6}" ${open ? `data-act="glock" data-arg="${k}"` : ""} aria-disabled="true">${art}<b>${nm}</b><small class="gwant">🔒${open ? ` ${condIcon(GAME_COND[k])} ${condTag(GAME_COND[k])}` : ""}</small></button>`;
    const free = k === "draw", off = left <= 0 || (!free && tk <= 0), best = ARCS.includes(k as ArcKind) ? arcBest(k as ArcKind) : 0;
    return `<button class="gbtn${off ? " off" : ""} t${i % 6}" data-act="gstart" data-arg="${k}" ${off ? 'aria-disabled="true"' : ""}>${art}<b>${nm}</b>${free ? '<em class="free">무료</em>' : best ? `<em class="best">🏆 ${k === "band" ? best + 1 : best}</em>` : ""}</button>`;
  };
  const zones = ZONES.map(([ic, nm, ks], z) => {
    // 열린 놀이가 먼저
    const l = [...ks].sort((a, b) => Number(!gameOpen(a, p)) - Number(!gameOpen(b, p)));
    return `<h3 class="fzone z${z}"><span>${ic} ${nm}</span></h3><div class="glist z${z}">${l.map((k, i) => booth(k, i + z * 2)).join("")}</div>`;
  }).join("");
  if (!open) return `<div class="gmenu fun">${head("🔒 잠겨 있어요")}<div class="restnote">🔒 🚀 <b>${condSay(BOX_COND)}</b> 열려요!</div>
    <button class="pri big wide" data-act="adventure">🚀 모험 출발!</button>${zones}</div>`;
  const pips = unl ? "" : [...Array(Math.min(12, Math.max(PM, left)))].map((_, i) => `<i class="${i < left ? "on" : ""}"></i>`).join("");
  const buy = tkBuyOpen(p) ? `<button class="tkbuy" data-act="buyTk" ${pt < TK_PRICE || tk >= TK_MAX ? 'disabled aria-disabled="true"' : ""} aria-label="티켓 사기 ${TK_PRICE}포인트">${tk >= TK_MAX ? "가득!" : `＋ ${TK_PRICE}P`}</button>` : "";
  return `<div class="gmenu fun">${head("")}
    <div class="fbar"><div class="ftk"><span>🎟️ 티켓 ${tk}장</span>${buy}</div>
      <div class="pchance"><b>⚡ 놀이 기회</b>${unl ? "<em>♾️ 무제한</em>" : `<span class="pips" role="img" aria-label="${left}번 남았어요">${pips}</span>`}</div></div>
    ${rest && !PM ? `<div class="restnote">👨‍👩‍👧 부모님이 놀이방을 쉬게 했어요</div>` : rest ? `<div class="restnote">⏰ <b>${mins}분 뒤</b>에 또 놀아요!</div>` : tk ? "" : `<p class="restnote gnotk">🎟️ 0 · 📚 공부하면 🎟️ 받아요!</p>`}
    ${rest ? `<button class="pri big wide" data-act="adventure">🚀 모험 출발!</button>` : ""}
    ${isWide() ? "" : `<button class="tbgo" data-act="toys"><span aria-hidden="true">🎁</span><b>놀이 상자</b><em>이야기 놀이</em></button>`}
    ${zones}
    ${isWide() ? `<h3 class="fzone z2"><span>🎁 놀이 상자</span></h3><button class="tbgo" data-act="toys"><img src="art/friends/st-box.webp" alt=""><span><b>모은 장난감 <i>${toysOf(p).length}</i>/${TOYS.length}</b><em>이야기 놀이를 또 해요!</em></span><u aria-hidden="true">›</u></button>` : ""}
    ${!unl && PM && refillMin() ? `<p class="tiny">⚡ 놀이 기회는 ${refillMin()}분마다 1번 채워져요</p>` : ""}</div>`;
}
