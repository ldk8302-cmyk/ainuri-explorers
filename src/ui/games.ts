/**
 * 미니게임 11가지 (한 판 약 1분 · 실패 없음 · 끝나면 포인트 + 스티커)
 * 🎪 오락실: 비눗방울 · 두더지 · 과일 받기 · 강아지 달리기 · 숲속 음악대(arcade.ts)
 * 🧩 생각 놀이터: 미로(maze.ts) · 다른 그림 · 숨은 그림 · 카드 짝 · 그림 퍼즐 · 그림 그리기(여기)
 * 놀이마다 탐험 지도를 일정 단계 깨야 열려요(game/unlock.ts) · 고르기 화면은 playMenu.ts
 */
import { cheer } from "../data/cheer";
import { FR, friendImg } from "../data/friends";
import { isWide } from "../wide";
import { esc, rp, sh, R } from "../core/util";
import { st, get, saveLocal, isBlueClass } from "../store";
import { saveMe } from "../api";
import { finishGame } from "../game/activity";
import { N } from "../core/util";
import { GAME_PT } from "../game/rewards";
import { music, sfx } from "../core/sound";
import { afterTalk, say, hush } from "../core/speech";
import { emojify } from "./emoji";
import { confetti, clearFx } from "./fx";
import { luckySticker, saveDrawing, GOAL, takeStkNews } from "../game/extras";
import { tierOf, TIER_NAME } from "../data/stickers";
import { STK_BY, stkPic } from "../data/stickers";
import { TOYS, TOY_KEYS, ANIMALS, lineArt } from "../art/toy";
import { ANIMAL_PAGES, COLOR_PAGES, colorUrl } from "../data/colorPages";
import { toyPic } from "../art/playPics";
import { josa } from "../core/hangul";
import { initMaze, mazeHtml, mountMaze, mazeAct, leaveMaze, mazeState, MAZES } from "./maze";
import { initArc, arcHtml, mountArc, leaveArc, arcState, ARCS, ARC, type ArcKind } from "./arcade";
import { SPOTS, type SpotPos } from "../data/spots";
import { SPOTS_MORE } from "../data/spotsMore";
import { HIDEAWAY, type Hideaway } from "../data/hideaway";
import { HIDE_REAL, type RealHide } from "../data/hideReal";
export { gamesMenu } from "./playMenu";

import { GAMES, type GameKind } from "./gameList";
export { GAMES, type GameKind };
const isArc = (k: string): k is ArcKind => ARCS.includes(k as ArcKind);

let G: any = null;
const timers: ReturnType<typeof setTimeout>[] = [];
const app = () => document.getElementById("app")!;
let onExit: () => void = () => {};
export const setGameExit = (f: () => void) => { onExit = f; };
export const gameState = () => G;
export { mazeState, arcState };

function clearTimers() { while (timers.length) { const t = timers.pop()!; clearTimeout(t); clearInterval(t); } }
const later = (f: () => void, ms: number) => { timers.push(setTimeout(f, ms)); };
/** 방금 한 말이 끝난 뒤에(놀이를 그만두면 하지 않아요) */
const said = (f: () => void, ms: number) => { const g = G; afterTalk(() => { if (G === g) f(); }, ms, 6000); };
const every = (f: () => void, ms: number) => { timers.push(setInterval(f, ms) as any); };

/** 게임 시작(티켓은 main 에서 확인) */
export function startGame(kind: GameKind) {
  clearTimers(); hush(); clearFx();
  st.hold = true;
  music("playroom");
  G = { kind, t0: Date.now(), done: false };
  const g = G, host = { later, win, alive: () => G === g };
  if (isArc(kind)) initArc(kind, host);
  else ({ spot: initSpot, hidden: initHidden, draw: initDraw, memory: initMemory, puzzle: initPuzzle, maze: () => initMaze(host) })[kind]();
  paint();
  say(INTRO[kind]);
}
/** 🔊 놀이를 열 때 하는 말 */
export const INTRO: Record<GameKind, string> = {
    spot: "두 그림에서 다른 곳을 찾아봐!", hidden: "숨어 있는 그림을 찾아봐!", draw: "멋진 그림을 그려 볼까?",
    memory: "같은 그림 카드 두 장을 찾아봐!", puzzle: "조각을 끌어서 그림을 맞춰 봐!", maze: "어떤 미로를 해 볼까? 하나 골라 봐!",
    bubble: "방울을 톡 터뜨려서 바다 친구를 꺼내 줘!", mole: "까꿍! 두더지를 톡톡 눌러 봐!", catch: "바구니를 밀어서 과일을 받아 봐!", run: "화면을 톡 누르면 강아지가 폴짝 뛰어!", band: "연주를 잘 듣고, 똑같이 눌러 봐!"
};

export function exitGame() { clearTimers(); if (G?.kind === "maze") leaveMaze(); leaveArc(); G = null; st.hold = false; onExit(); } // 53단계: 곡은 다음 화면이 정해요(놀이방 목록으로 가면 놀이방 곡이 끊기지 않고 이어져요)

function paint() {
  if (!G) return;
  const [, ic, nm] = GAMES.find((g) => g[0] === G.kind)!;
  let body = "";
  if (isArc(G.kind)) { app().innerHTML = emojify(`<div class="game g-${G.kind}">${arcHtml()}</div>`); mountArc(); return; }
  switch (G.kind as GameKind) {
    case "spot": body = spotHtml(); break;
    case "hidden": body = hiddenHtml(); break;
    case "draw": body = drawHtml(); break;
    case "memory": body = memoryHtml(); break;
    case "puzzle": body = puzzleHtml(); break;
    case "maze": app().innerHTML = emojify(`<div class="game g-maze">${mazeHtml()}</div>`); mountMaze(); return; // 전체 화면이라 위 막대도 따로
  }
  const zs = [...document.querySelectorAll<HTMLElement>(".gzoom .zb")].map((e) => [e.scrollLeft, e.scrollTop]);
  app().innerHTML = emojify(`<div class="game g-${G.kind}"><img class="gbg" src="${GBG[G.kind] || SCN(G.key)}" alt=""><div class="gtop"><span class="chip">${ic} ${nm}</span><span class="chip gst" id="gst">${status()}</span>${G.kind === "spot" || G.kind === "hidden" ? `<button class="gnext" data-act="g" data-arg="next:1">🔄 새 그림</button>` : ""}<button class="ghost gx" data-act="gquit" aria-label="그만하기">✕</button></div>${body}</div>`);
  if (G.kind === "draw") mountCanvas();
  if (G.kind === "puzzle") mountPuzzle();
  if (G.zoom) mountZoom(zs);
}
/** 놀이 뒤에 흐릿하게 까는 그림(장면 놀이는 그 장면을 그대로) */
const GBG: Record<string, string> = { memory: "art/scenes/sc-hb-toyroom.webp", draw: "art/quest/rainbow/color.webp" };
/** 🔍 41단계: 다른 그림·숨은 그림 크게 보기 — 손가락으로 밀어 보고, 두 그림은 함께 움직여요 */
function mountZoom(zs: number[][]) {
  const bs = [...document.querySelectorAll<HTMLElement>(".gzoom .zb")];
  bs.forEach((b, i) => {
    if (zs[i]) [b.scrollLeft, b.scrollTop] = zs[i];
    else if (G.zf) { b.scrollLeft = (b.scrollWidth - b.clientWidth) * G.zf[0]; b.scrollTop = (b.scrollHeight - b.clientHeight) * G.zf[1]; }
    b.addEventListener("scroll", () => bs.forEach((o) => { if (o !== b && (o.scrollLeft !== b.scrollLeft || o.scrollTop !== b.scrollTop)) { o.scrollLeft = b.scrollLeft; o.scrollTop = b.scrollTop; } }), { passive: true });
  });
}
const zoomBtn = () => `<button class="gzx" data-act="g" data-arg="zoom">✕ 작게 보기</button>`;
/** 그림 바탕을 누르면 크게(누른 곳부터 보여요) */
export function zoomAt(e: MouseEvent, el: HTMLElement) {
  if (!G || G.done || G.zoom || !(G.kind === "spot" || G.kind === "hidden")) return false;
  const r = el.getBoundingClientRect();
  G.zf = [Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))];
  G.zoom = true; sfx("tap"); paint();
  return true;
}
function status() {
  switch (G.kind as GameKind) {
    case "spot": return `찾은 곳 ${G.found.length}/${G.items.length}`;
    case "hidden": return `찾은 그림 ${G.found.length}/${G.targets.length}`;
    case "memory": return `짝 ${G.matched.length / 2}/${G.cards.length / 2}`;
    case "draw": return G.view === "pick" ? `밑그림 ${sketches().length}가지` : "마음껏 색칠해요";
    case "puzzle": return `${(G.order as number[]).filter((v, i) => v === i).length}/${G.order.length} 조각`;
    case "maze": return `미로 ${MAZES.length}가지`;
  }
  return "";
}
const setStatus = () => { const e = document.getElementById("gst"); if (e) e.textContent = status(); };

/** 다 했어요 → 보상 */
function win(extra = "") {
  if (!G || G.done) return;
  G.done = true;
  clearTimers();
  const p = get(st.me!);
  const pt = finishGame(p);
  const sid = luckySticker(p), news = takeStkNews(), tr = sid ? tierOf(sid) : 0;
  saveLocal(); saveMe().catch(() => {});
  sfx("fanfare");
  const s = sid ? STK_BY[sid] : null, tn = tr >= 1 ? TIER_NAME[tr] + " " : "";
  said(() => {
    app().innerHTML = emojify(`${confetti(40)}<div class="result gwin">
      ${isWide() ? `<span class="gwfr l" aria-hidden="true">${friendImg(FR.bigJump, 222)}${friendImg(FR.littleYay, 222)}</span><span class="gwfr r" aria-hidden="true">${friendImg(FR.puJump, 222)}${friendImg(FR.appleJump, 222)}</span>` : ""}
      <div class="cong">🎉 놀이 완성! 🎉</div>
      ${extra ? `<p class="msg">${extra}</p>` : ""}
      ${s ? `<div class="stkwin"><span class="stkbig t${tr}">${stkPic(s[0])}</span><b>${tr >= 1 ? `<span class="tierchip t${tr}">${TIER_NAME[tr]}</span> ` : ""}${esc(s[2])} 스티커를 받았어요!</b></div>` : ""}
      ${news.map((l) => `<p class="msg">${l}</p>`).join("")}
      <div class="pts">💰 +${pt}P</div>
      <p class="msg gwhy">${N(p.dg) ? `📚 오늘 공부 ${Math.min(GAME_PT.max, N(p.dg))}번 → 놀이 포인트가 커졌어요!` : "📚 공부를 먼저 하면 놀이 포인트가 더 커져요!"}</p>
      <button class="${s ? "pri big " : ""}wide" data-act="book">📒 스티커북 보기</button>
      ${G.kind === "spot" || G.kind === "hidden" ? `<button class="pri wide" data-act="gstart" data-arg="${G.kind}">🖼️ 새 그림으로 한 번 더!</button>` : ""}
      <button class="wide" data-act="games">🎮 다른 놀이 하기</button>
      <button class="ghost wide" data-act="home">🏠 홈으로</button>
    </div>`);
    say(cheer(s ? "sticker" : "game"));
  }, 700);
}

/** 🖼️ 다른 그림으로 바꿔요(아직 하나도 못 찾았거나 그만하고 싶을 때) */
function anotherScene() { clearTimers(); G.zoom = false; (G.kind === "spot" ? initSpot : initHidden)(); sfx("tap"); paint(); }
/** 화면 동작 */
export function gAct(arg: string) {
  if (!G || G.done) return;
  const [k, v] = [arg.split(":")[0], arg.split(":").slice(1).join(":")];
  const n = Number(v);
  if (G.kind === "maze") { if (mazeAct(k, v)) paint(); return; }
  // 그림 퍼즐 조각은 "z:번호"라서 크게 보기 끄기는 "zoom"으로 이름을 나눴어요
  if (k === "zoom") { G.zoom = !G.zoom; G.zf = null; sfx("tap"); return paint(); }
  switch (G.kind as GameKind) {
    case "spot": if (k === "next") return anotherScene(); return spotTap(n);
    case "hidden": if (k === "next") return anotherScene(); return hiddenTap(n);
    case "memory": return memoryTap(n);
    case "draw": return drawAct(k, v);
    case "puzzle": if (k === "n") { if ([3, 4, 5].includes(n)) { PZ_N = n; initPuzzle(n); sfx("tap"); paint(); } return; } return puzzleTap(n);
  }
}

// ───────── 다른 그림 찾기 (그림책 장면 두 장) ─────────
// ───────── 40단계: 선생님이 만든 놀이방 장면(sc-hb 16 · sc-pz 12) ─────────
/** 그림 퍼즐 장면. 장면 이름과 그림은 모두 data/hideaway.ts 에 있어요(장면을 더하면 숨은그림 · 다른그림에 함께 나와요) */
const PZ: Record<string, string> = Object.fromEntries(["picnic", "bakery", "train", "whale", "penguin", "concert", "balloon", "dino", "pirate", "starcamp", "bee", "frog"].map((k) => [k, HIDEAWAY[k][0]]));
const SCN = (k: string) => (HIDE_REAL[k] || HIDEAWAY[k])?.[1] || "";
const scName = (k: string) => (HIDE_REAL[k] || HIDEAWAY[k])?.[0] || "";
/** 그 반에서 볼 수 있는 장면만(파랑새반 · 푸언니 책 그림은 파랑새반 · 토끼반에서만) */
const openScn = (l: string[]) => l.filter((k) => !HIDEAWAY[k][2] || isBlueClass());
/** 같은 그림이 되풀이되지 않게: 모든 그림을 한 번씩 볼 때까지 아직 안 본 그림만 골라요(친구마다 이 기기에 기억해요). first 에 적은 그림을 먼저 보여 줘요 */
export function nextScene(kind: string, l: string[], first: string[] = []): string {
  const K = "kk-seen-" + (st.me || ""); let all: Record<string, string[]> = {};
  try { all = JSON.parse(localStorage.getItem(K) || "{}") || {}; } catch { /* 저장 공간을 못 써도 놀이는 돼요 */ }
  let seen = Array.isArray(all[kind]) ? all[kind] : [];
  let left = l.filter((k) => !seen.includes(k));
  if (!left.length) { seen = seen.slice(-Math.min(3, l.length - 1)); left = l.filter((k) => !seen.includes(k)); }
  const k = rp(left.some((q) => first.includes(q)) ? left.filter((q) => first.includes(q)) : left);
  try { localStorage.setItem(K, JSON.stringify({ ...all, [kind]: [...seen, k] })); } catch { /* 위와 같아요 */ }
  return k;
}
// ───────── 다른 그림 찾기: 장면 그림을 직접 고친 그림(scripts/art/spots.py)에서 5군데만 골라 겹쳐요 ─────────
const SPOT_N = 5;
export const ALL_SPOTS: Record<string, SpotPos[]> = { ...SPOTS, ...SPOTS_MORE };
const apart = (a: SpotPos, b: SpotPos) => Math.hypot((a[1] - b[1]) / (a[3] + b[3]), (a[2] - b[2]) / (a[4] + b[4])) > 1;
/** 서로 겹치지 않는 5군데(한 번에 안 되면 다시 섞어 골라요) */
export function pickSpots(l: SpotPos[]): SpotPos[] {
  let best: SpotPos[] = [];
  for (let t = 0; t < 60 && best.length < SPOT_N; t++) { const o: SpotPos[] = []; for (const q of sh(l)) if (o.length < SPOT_N && o.every((z) => apart(z, q))) o.push(q); if (o.length > best.length) best = o; }
  return best;
}
function initSpot() {
  const key = nextScene("spot", openScn(Object.keys(ALL_SPOTS))), items = pickSpots(ALL_SPOTS[key]);
  Object.assign(G, { key, items, flip: Math.random() < 0.5, found: [] as number[], hint: -1 });
  hintLater("spot", () => (G.items as SpotPos[]).findIndex((_, i) => !G.found.includes(i)));
}
/** 40초 동안 못 찾으면 하나를 반짝 알려 주고, 찾으면 다시 40초를 세요 */
function hintLater(kind: GameKind, pick: () => number) {
  const g = G, n = (g.hn = (g.hn || 0) + 1);
  later(() => { if (G === g && g.kind === kind && !g.done && g.hn === n) { g.hint = pick(); paint(); } }, 40000);
}
function spotHtml() {
  const items = G.items as SpotPos[], B = `art/spot/sp-${G.key}.webp`;
  const hits = items.map(([nm, x, y, a, b], i) => { const w = Math.max(a * 1.15, 5), h = Math.max(b * 1.15, 5); return `<button class="sphit${G.found.includes(i) ? " found" : ""}${G.hint === i ? " hint" : ""}" style="left:${x - w}%;top:${y - h}%;width:${w * 2}%;height:${h * 2}%" data-act="g" data-arg="c:${i}" aria-label="${G.found.includes(i) ? nm : "그림 " + (i + 1)}"></button>`; }).join("");
  const panel = (side: "a" | "b") => { const alt = (side === "b") !== G.flip; return `<div class="spanel p${side}" data-zoom="1"><svg viewBox="0 0 100 100" class="book scn" role="img" aria-label="${scName(G.key)}"><image href="${SCN(G.key)}" width="100" height="100"/>${alt ? `<clipPath id="spc">${items.map(([, x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a * 1.06}" ry="${b * 1.06}"/>`).join("")}</clipPath><image href="${B}" width="100" height="100" clip-path="url(#spc)"/>` : ""}</svg>${hits}</div>`; };
  if (G.zoom) return `<div class="gzoom gzs" role="dialog" aria-label="크게 보기"><div class="gzt"><b>다른 곳 ${G.found.length}/${items.length}</b>${zoomBtn()}</div><div class="zb">${panel("a")}</div><div class="zb">${panel("b")}</div><p class="tiny">👆 손가락으로 밀면 두 그림이 같이 움직여요</p></div>`;
  return `<p class="gq">두 그림에서 <b>다른 곳 ${items.length}군데</b>를 찾아요!</p><div class="spots">${panel("a")}${panel("b")}</div><p class="tiny gtip">🔍 누르면 크게 · 40초 뒤 힌트 ✨</p>`;
}
function spotTap(i: number) {
  const items = G.items as SpotPos[]; if (!items[i] || G.found.includes(i)) return;
  G.found.push(i); sfx("pop"); if (G.hint === i) G.hint = -1;
  if (G.found.length === items.length) { G.zoom = false; paint(); win("다른 곳을 모두 찾았어요! 눈이 반짝반짝!"); return; }
  paint(); hintLater("spot", () => items.findIndex((_, k) => !G.found.includes(k)));
}

// ───────── 숨은 그림 찾기: 장면의 색과 결에 맞춰 그려 넣은 물건을 찾아요(scripts/art/hide_make.py → data/hideaway.ts) ─────────
const HIDE_N = 8;
/** 누르는 자리 반지름(그림 크기의 %) */
const hitR = (r: number) => Math.max(r * 1.1, 4.4);
/** 한 그림의 가운데가 다른 그림의 누르는 자리에 덮이지 않아요 */
export const hideApart = (a: Hideaway, b: Hideaway) => Math.hypot(a[2] - b[2], a[3] - b[3]) > Math.max(hitR(a[4]), hitR(b[4])) * 1.1;
export const pickHides = (l: Hideaway[]): Hideaway[] => sh(l).slice(0, HIDE_N);
function initHidden() {
  const real = Object.keys(HIDE_REAL), key = nextScene("hidden", [...real, ...openScn(Object.keys(HIDEAWAY))], real);
  const targets: RealHide[] = HIDE_REAL[key] ? sh(HIDE_REAL[key][2]).slice(0, HIDE_N) : pickHides(HIDEAWAY[key][3]).map(([n, c, x, y, r]) => [n, c, [[x, y, r]]]);
  Object.assign(G, { key, targets, items: targets.flatMap(([, , P], t) => P.map(([x, y, r]) => ({ t, x, y, r }))), found: [] as number[], hint: -1 });
  hintLater("hidden", hidLeft);
}
const hidLeft = () => (G.items as { t: number }[]).findIndex((it) => !G.found.includes(it.t));
/** 보기 그림: 진짜 숨은그림은 숨은 물건과 같은 쪽 · 같은 개수로 놓은 그림 */
const hidSrc = (c: string) => HIDE_REAL[G.key] ? `art/hide/real-${G.key.slice(1)}/${c}.webp` : `art/emoji/${c}.webp`;
function hiddenHtml() {
  const T = G.targets as RealHide[], real = !!HIDE_REAL[G.key], over = real ? "" : `<clipPath id="hdc">${T.map(([, , P]) => P.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r * 1.12}"/>`).join("")).join("")}</clipPath><image href="art/hide/hd-${G.key}.webp" width="100" height="100" clip-path="url(#hdc)"/>`;
  const field = `<div class="hfield" data-zoom="1"><svg viewBox="0 0 100 100" class="hscn" role="img" aria-label="${scName(G.key)}"><image href="${SCN(G.key)}" width="100" height="100"/>${over}</svg>${(G.items as any[]).map((it, i) => { const r = hitR(it.r), ok = G.found.includes(it.t); return `<button class="hit${ok ? " found" : ""}${G.hint === i ? " hint" : ""}" style="left:${(it.x - r).toFixed(1)}%;top:${(it.y - r).toFixed(1)}%;width:${(r * 2).toFixed(1)}%;height:${(r * 2).toFixed(1)}%" data-act="g" data-arg="i:${i}" aria-label="${ok ? T[it.t][0] : "그림 속 " + (i + 1)}"></button>`; }).join("")}</div>`;
  const targets = `<div class="htargets${real ? " real" : ""}">${T.map(([nm, c], t) => `<span class="ht${G.found.includes(t) ? " ok" : ""}"><span class="crop"><img src="${hidSrc(c)}" alt=""></span><small>${nm}</small></span>`).join("")}</div>`;
  if (G.zoom) return `<div class="gzoom gzh" role="dialog" aria-label="크게 보기"><div class="gzt"><b>찾은 그림 ${G.found.length}/${T.length}</b>${zoomBtn()}</div><div class="zb">${field}</div>${targets}</div>`;
  return `<p class="gq"><b>${scName(G.key)}</b>에 숨은 그림을 찾아요!</p>${field}${targets}<p class="tiny gtip">🔍 누르면 크게 · 40초 뒤 힌트 ✨</p>`;
}
function hiddenTap(i: number) {
  const it = G.items[i], T = G.targets as RealHide[];
  if (!it || G.found.includes(it.t)) return;
  G.found.push(it.t); sfx("pop"); say(cheer("found")); G.hint = -1;
  if (G.found.length === T.length) { G.zoom = false; paint(); win("숨은 그림을 모두 찾았어요! 명탐정이에요!"); return; }
  paint(); hintLater("hidden", hidLeft);
}

// ───────── 카드 짝 맞추기 ─────────
function initMemory() {
  const e = sh(ANIMALS).slice(0, 6);
  Object.assign(G, { cards: sh([...e, ...e]), open: [] as number[], matched: [] as number[], busy: false, moves: 0 });
}
const CARD_BACK = `<img src="art/quest/farm/nuri.webp" alt="">`;
function memoryHtml() {
  return `<p class="gq">카드를 두 장씩 뒤집어 <b>같은 그림</b>을 찾아요!</p>
    <div class="mgrid">${G.cards.map((c: string, i: number) => {
      const up = G.open.includes(i) || G.matched.includes(i);
      return `<button class="mcard${up ? " up" : ""}${G.matched.includes(i) ? " ok" : ""}" data-act="g" data-arg="m:${i}" aria-label="${up ? TOYS[c].n : "카드"}"><span class="back">${CARD_BACK}</span><span class="front">${toyPic(c, 70)}<small>${TOYS[c].n}</small></span></button>`;
    }).join("")}</div>`;
}
function memoryTap(i: number) {
  if (G.busy || G.open.includes(i) || G.matched.includes(i)) return;
  G.open.push(i); sfx("tap");
  if (G.open.length === 2) {
    G.moves++;
    const [a, b] = G.open;
    if (G.cards[a] === G.cards[b]) {
      G.matched.push(a, b); G.open = []; sfx("pop"); say(cheer("pair"));
      paint(); setStatus();
      if (G.matched.length === G.cards.length) win(`${G.moves}번 만에 모두 찾았어요!`);
      return;
    }
    G.busy = true;
    paint();
    later(() => { if (!G) return; G.open = []; G.busy = false; paint(); }, 850);
    return;
  }
  paint();
}

// ───────── 그림 그리기 (밑그림 128가지 · 채우기 · 무지개 붓 · 되돌리기) ─────────
const PENS = ["#e63946", "#ff6b6b", "#ff9f1c", "#ffd23f", "#fff3a3", "#b5e48c", "#52b788", "#2a9d8f", "#8ecae6", "#3a86ff", "#9b6bff", "#ff8fb8", "#ffd6e0", "#f4c9a3", "#a0703f", "#8d99ae", "#2b2d42", "#ffffff"];
const RAINBOW = "rainbow";
/** img 가 있으면 그린 선 그림(투명 webp), 없으면 SVG 선 */
export interface Sketch { id: string; n: string; cat: string; vb: string; inner: string; img?: string }
let SKETCHES: Sketch[] | null = null;
/** 밑그림 목록: 그림책 장면 16 + 동물 25 + 그림 친구 87가지 */
export function sketches(): Sketch[] {
  if (SKETCHES) return SKETCHES;
  SKETCHES = [
    ...COLOR_PAGES.map(([k, n]) => ({ id: "c:" + k, n, cat: "장면", vb: "", inner: "", img: colorUrl(k) })),
    ...ANIMAL_PAGES.map(([k, n]) => ({ id: "a:" + k, n, cat: "동물", vb: "", inner: "", img: colorUrl("a-" + k) })),
    ...TOY_KEYS.filter((k) => TOYS[k].cat !== "동물").map((k) => ({ id: "t:" + k, n: TOYS[k].n, cat: TOYS[k].cat, vb: "-4 -4 108 108", inner: lineArt(TOYS[k].d(TOYS[k].pal[0])) }))
  ];
  return SKETCHES;
}
export const SK_CATS = ["장면", "동물", "바다", "곤충", "음식", "자연", "탈것", "물건"];
/** 🔊 색칠할 그림을 골랐을 때 */
export const paintSay = (n: string) => `${josa(n, "을/를")} 색칠해 볼까?`;
const skOf = (id: string) => sketches().find((s) => s.id === id) || sketches()[0];
function initDraw() { Object.assign(G, { view: "pick", cat: "장면", tpl: "", col: PENS[3], tool: "fill", size: 10, saved: false, hue: 0 }); }
function drawHtml() {
  if (G.view === "pick") {
    const list = sketches().filter((s) => s.cat === G.cat);
    return `<p class="gq">어떤 그림을 색칠할까요? <small>(${sketches().length}가지)</small></p>
      <div class="skcats">${SK_CATS.map((c) => `<button class="skcat${G.cat === c ? " on" : ""}" data-act="g" data-arg="k:${c}">${c}</button>`).join("")}</div>
      <div class="skgrid">${list.map((s) => `<button class="sk" data-act="g" data-arg="t:${s.id}" aria-label="${s.n}">${lineHtml(s, "")}<small>${s.n}</small></button>`).join("")}</div>`;
  }
  const s = skOf(G.tpl);
  const tools: [string, string, string][] = [["fill", "💧", "채우기"], ["brush", "🖍️", "크레파스"], ["rainbow", "🌈", "무지개"], ["erase", "🧽", "지우개"]];
  return `<p class="gq"><b>${s.n}</b> 색칠하기 <small>${G.tool === "fill" ? "칸을 톡! 누르면 색이 채워져요" : G.tool === "erase" ? "문질러서 지워요" : "손가락으로 그려요"}</small></p>
    <div class="dpad"><canvas id="dcv" width="640" height="640" aria-label="그림판"></canvas>${lineHtml(s, "tpl")}</div>
    <div class="dtools">${tools.map(([k, ic, nm]) => `<button class="dtool${G.tool === k ? " on" : ""}" data-act="g" data-arg="o:${k}">${ic}<small>${nm}</small></button>`).join("")}<button class="dtool" data-act="g" data-arg="x:undo">↩️<small>되돌리기</small></button></div>
    <div class="pens">${PENS.map((c) => `<button class="pen${G.tool !== "erase" && G.tool !== "rainbow" && G.col === c ? " on" : ""}" style="--c:${c}" data-act="g" data-arg="c:${c}" aria-label="색"></button>`).join("")}</div>
    <div class="sizes">${[5, 10, 20].map((z) => `<button class="sz${G.size === z ? " on" : ""}" data-act="g" data-arg="s:${z}" aria-label="굵기 ${z}"><i style="width:${z * 0.9 + 4}px;height:${z * 0.9 + 4}px"></i></button>`).join("")}
      <button class="ghost" data-act="g" data-arg="x:pick">🔄 새 그림</button><button class="ghost" data-act="g" data-arg="x:clear">🗑️ 처음부터</button></div>
    <button class="pri big wide" data-act="g" data-arg="x:save">💾 다 그렸어요! 갤러리에 저장</button>
    <p class="tiny">그림은 이 기기 갤러리에만 저장돼요 (서버로 보내지 않아요)</p>`;
}
let ink: ImageData | null = null;
let undo: ImageData[] = [];
/** 밑그림 선(벽) 지도: 채우기가 선을 넘지 않게 */
let wall: Uint8Array | null = null, lineImg: HTMLImageElement | null = null, wallFor = "";
const lineHtml = (s: Sketch, c: string) => s.img ? `<img src="${s.img}" class="${c}" alt="" draggable="false"${c ? "" : ' loading="lazy"'}>` : `<svg viewBox="${s.vb}" class="${c}" aria-hidden="true">${s.inner}</svg>`;
const lineUrl = (s: Sketch, px: number) => s.img || "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${s.vb}" width="${px}" height="${px}"><rect x="-10" y="-10" width="130" height="130" fill="#fff"/>${s.inner}</svg>`);
function loadWall(s: Sketch) {
  if (wallFor === s.id && wall) return;
  wall = null; wallFor = s.id;
  const img = new Image();
  img.onload = () => {
    if (wallFor !== s.id) return;
    lineImg = img;
    const m = document.createElement("canvas"); m.width = 640; m.height = 640;
    const c = m.getContext("2d"); if (!c) return;
    c.fillStyle = "#fff"; c.fillRect(0, 0, 640, 640); c.drawImage(img, 0, 0, 640, 640);
    let d: Uint8ClampedArray;
    try { d = c.getImageData(0, 0, 640, 640).data; } catch { return; }
    const w = new Uint8Array(640 * 640);
    for (let i = 0; i < w.length; i++) { const r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2]; w[i] = r * 0.3 + g * 0.59 + b * 0.11 < 150 ? 1 : 0; }
    wall = w;
  };
  img.src = lineUrl(s, 640);
}
const hex = (h: string) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const hsl = (h: number) => `hsl(${Math.round(h) % 360} 90% 62%)`;
/** 채우기: 선으로 둘러싸인 칸을 한 번에 칠해요 */
function floodFill(c: CanvasRenderingContext2D, x: number, y: number, col: string) {
  if (!wall) return false;
  const W = 640;
  let sx = Math.floor(x), sy = Math.floor(y);
  if (sx < 0 || sy < 0 || sx >= W || sy >= W) return false;
  // 선 위를 눌렀으면 바로 옆 칸을 칠해요(작은 칸도 쉽게)
  for (let r = 1; r <= 9 && wall[sy * W + sx]; r++) for (let k = 0; k < 16; k++) { const nx = Math.round(x + Math.cos((k * Math.PI) / 8) * r), ny = Math.round(y + Math.sin((k * Math.PI) / 8) * r); if (nx >= 0 && ny >= 0 && nx < W && ny < W && !wall[ny * W + nx]) { sx = nx; sy = ny; break; } }
  if (wall[sy * W + sx]) return false;
  const img = c.getImageData(0, 0, W, W), d = img.data, [r, g, b] = hex(col);
  const done = new Uint8Array(W * W), stack = [sy * W + sx];
  done[sy * W + sx] = 1;
  while (stack.length) {
    const p = stack.pop()!, px = p % W, py = (p - px) / W;
    d[p * 4] = r; d[p * 4 + 1] = g; d[p * 4 + 2] = b; d[p * 4 + 3] = 255;
    if (px > 0 && !done[p - 1] && !wall[p - 1]) { done[p - 1] = 1; stack.push(p - 1); }
    if (px < W - 1 && !done[p + 1] && !wall[p + 1]) { done[p + 1] = 1; stack.push(p + 1); }
    if (py > 0 && !done[p - W] && !wall[p - W]) { done[p - W] = 1; stack.push(p - W); }
    if (py < W - 1 && !done[p + W] && !wall[p + W]) { done[p + W] = 1; stack.push(p + W); }
  }
  // 선 바로 밑까지 3px 더 칠해 틈이 안 보이게(선이 위에 덮여요)
  for (let k = 0; k < 3; k++) {
    const add: number[] = [];
    for (let p = 0; p < W * W; p++) {
      if (done[p] || !wall[p]) continue;
      const px = p % W;
      if ((px > 0 && done[p - 1]) || (px < W - 1 && done[p + 1]) || (p >= W && done[p - W]) || (p < W * W - W && done[p + W])) add.push(p);
    }
    for (const p of add) { done[p] = 1; d[p * 4] = r; d[p * 4 + 1] = g; d[p * 4 + 2] = b; d[p * 4 + 3] = 255; }
  }
  c.putImageData(img, 0, 0);
  return true;
}
function mountCanvas() {
  const cv = document.getElementById("dcv") as HTMLCanvasElement | null;
  if (!cv) return;
  const c = cv.getContext("2d", { willReadFrequently: true } as any) as CanvasRenderingContext2D | null;
  if (!c) return;
  loadWall(skOf(G.tpl));
  if (ink && G.keep) c.putImageData(ink, 0, 0); else { c.fillStyle = "#fff"; c.fillRect(0, 0, 640, 640); }
  G.keep = true;
  let last: [number, number] | null = null, pid = -1;
  const pos = (e: PointerEvent): [number, number] => { const r = cv.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * 640, ((e.clientY - r.top) / r.height) * 640]; };
  const snap = () => { try { undo.push(c.getImageData(0, 0, 640, 640)); if (undo.length > 8) undo.shift(); } catch { /* */ } };
  const dot = (a: [number, number], b: [number, number]) => {
    if (G.tool === "rainbow") G.hue += 6;
    c.strokeStyle = G.tool === "erase" ? "#fff" : G.tool === "rainbow" ? hsl(G.hue) : G.col; c.lineWidth = G.size * (G.tool === "erase" ? 3 : 2); c.lineCap = "round"; c.lineJoin = "round";
    c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke();
  };
  cv.addEventListener("pointerdown", (e) => {
    e.preventDefault(); snap();
    if (G.tool === "fill") { const p = pos(e); if (floodFill(c, p[0], p[1], G.col)) { sfx("pop"); ink = c.getImageData(0, 0, 640, 640); } else undo.pop(); return; }
    pid = e.pointerId; try { cv.setPointerCapture(e.pointerId); } catch { /* */ } last = pos(e); dot(last, last);
  });
  cv.addEventListener("pointermove", (e) => { if (!last || e.pointerId !== pid) return; const p = pos(e); dot(last, p); last = p; });
  const up = () => { if (last) { last = null; ink = c.getImageData(0, 0, 640, 640); } };
  cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
}
function drawAct(k: string, v: string) {
  if (k === "k") { G.cat = v; sfx("tap"); return paint(); }
  if (k === "t") { G.tpl = v; G.view = "paint"; G.keep = false; ink = null; undo = []; sfx("pop"); say(paintSay(skOf(v).n)); paint(); window.scrollTo(0, 0); return; }
  if (k === "c") { G.col = v; if (G.tool === "erase" || G.tool === "rainbow") G.tool = "brush"; sfx("tap"); return paint(); }
  if (k === "o") { G.tool = v; sfx("tap"); return paint(); }
  if (k === "s") { G.size = Number(v) || 10; if (G.tool === "fill") G.tool = "brush"; return paint(); }
  if (k === "x" && v === "pick") { G.view = "pick"; G.keep = false; ink = null; undo = []; paint(); window.scrollTo(0, 0); return; }
  if (k === "x" && v === "undo") { const u = undo.pop(); if (u) { ink = u; G.keep = true; sfx("tap"); } return paint(); }
  if (k === "x" && v === "clear") { G.keep = false; ink = null; undo = []; return paint(); }
  if (k === "x" && v === "save") return saveArt();
}
/** 색칠 + 밑그림 선을 한 장으로 합쳐서 갤러리에 */
function saveArt() {
  const cv = document.getElementById("dcv") as HTMLCanvasElement | null;
  if (!cv || G.saving) return;
  G.saving = true;
  const out = document.createElement("canvas"); out.width = 320; out.height = 320;
  const c = out.getContext("2d")!;
  c.drawImage(cv, 0, 0, 320, 320);
  const done = () => {
    let url = "";
    try { url = out.toDataURL("image/jpeg", 0.82); } catch { /* */ }
    if (url) saveDrawing(st.me!, url);
    ink = null; undo = [];
    win("멋진 그림이 갤러리에 저장됐어요!");
  };
  const put = (img: HTMLImageElement) => { try { c.globalCompositeOperation = "multiply"; c.drawImage(img, 0, 0, 320, 320); c.globalCompositeOperation = "source-over"; } catch { /* */ } done(); };
  if (lineImg && wallFor === G.tpl) return put(lineImg);
  const img = new Image();
  img.onload = () => put(img);
  img.onerror = done;
  img.src = lineUrl(skOf(G.tpl), 320);
}

// ───────── 그림 퍼즐 (조각을 끌어서 자리 바꾸기 · 두 개를 눌러도 돼요) ─────────
let PZ_N = 3; // 고른 크기(3×3 · 4×4 · 5×5)를 기억해요
function initPuzzle(n = PZ_N) {
  const key = rp(Object.keys(PZ));
  let order = sh([...Array(n * n).keys()]);
  while (order.every((v, i) => v === i)) order = sh(order);
  Object.assign(G, { key, n, order, sel: -1, moves: 0 });
}
const puzzleDone = () => (G.order as number[]).every((v, i) => v === i);
function puzzleHtml() {
  const n: number = G.n, done = puzzleDone(), u = SCN(G.key);
  const sizes = [3, 4, 5].map((k) => `<button class="pzsize${k === n ? " on" : ""}" data-act="g" data-arg="n:${k}">${k}×${k}${k === 3 ? " 쉬움" : k === 4 ? " 보통" : " 어려움"}</button>`).join("");
  return `<div class="pzsizes">${sizes}</div><p class="gq">${done ? `<b>${scName(G.key)}</b> 완성!` : "조각을 <b>끌어서</b> 제자리에 놓아요!"}</p>
    <div class="pzwrap"><div class="pzgrid${done ? " done" : ""}" style="--n:${n}">${(G.order as number[]).map((t, p) => {
      const cx = t % n, cy = Math.floor(t / n);
      return `<button class="pz pzimg${G.sel === p ? " sel" : ""}${t === p ? " ok" : ""}" data-act="g" data-arg="z:${p}" aria-label="조각 ${p + 1}" style="background-image:url(${u});background-size:${n * 100}% ${n * 100}%;background-position:${n > 1 ? (cx * 100) / (n - 1) : 0}% ${n > 1 ? (cy * 100) / (n - 1) : 0}%"></button>`;
    }).join("")}</div>
    <div class="pzpeek"><small>완성 그림</small><img src="${u}" width="96" height="96" alt="" class="pzthumb"></div></div>`;
}
/** 제자리에 맞은 조각은 딱 붙어서 움직이지 않아요 */
const pzFixed = (p: number) => (G.order as number[])[p] === p;
/** 눌러서 바꾸기(끌기가 어려운 친구 · 키보드용): 조각 → 바꿀 자리 */
function puzzleTap(p: number) {
  if (puzzleDone() || pzFixed(p)) return;
  if (G.sel < 0) { G.sel = p; sfx("tap"); return paint(); }
  if (G.sel === p) { G.sel = -1; return paint(); }
  puzzleSwap(G.sel, p);
}
const pzEl = (p: number) => document.querySelector<HTMLElement>(`.pz[data-arg="z:${p}"]`);
/** a 자리와 b 자리의 조각을 바꾸고, 지금 보이는 곳에서 새 자리로 미끄러져 들어가요 */
function puzzleSwap(a: number, b: number) {
  const o = G.order as number[], ra = pzEl(a)?.getBoundingClientRect(), rb = pzEl(b)?.getBoundingClientRect();
  [o[a], o[b]] = [o[b], o[a]];
  G.sel = -1; G.moves++;
  const hit = [a, b].filter(pzFixed);
  sfx(hit.length ? "pop" : "tap");
  paint(); setStatus();
  pzSlide(b, ra, 6); pzSlide(a, rb, 5);
  for (const p of hit) pzEl(p)?.classList.add("snap");
  if (puzzleDone()) { say(cheer("draw")); said(() => win(`${G!.moves}번 만에 그림 퍼즐 완성!`), 1100); }
}
function pzSlide(p: number, from: DOMRect | undefined, z: number) {
  const e = pzEl(p); if (!e || !from || !e.animate) return;
  const r = e.getBoundingClientRect(), dx = from.left + from.width / 2 - r.left - r.width / 2, dy = from.top + from.height / 2 - r.top - r.height / 2;
  e.animate([{ transform: `translate(${dx}px, ${dy}px) scale(${from.width / r.width})`, zIndex: z }, { transform: "none", zIndex: z }], { duration: 190, easing: "cubic-bezier(.2,.9,.3,1.15)" });
}
/** 조각 끌기: 손가락을 따라오고, 놓을 자리가 반짝여요. 놓으면 그 자리 조각과 바뀌어요 */
function mountPuzzle() {
  const grid = document.querySelector<HTMLElement>(".pzgrid"); if (!grid || puzzleDone()) return;
  let el: HTMLElement | null = null, from = -1, pid = -1, x0 = 0, y0 = 0, moved = false, aim = -1;
  const at = (x: number, y: number) => {
    const r = grid.getBoundingClientRect(), n: number = G.n, cx = Math.floor(((x - r.left) / r.width) * n), cy = Math.floor(((y - r.top) / r.height) * n);
    return cx < 0 || cy < 0 || cx >= n || cy >= n ? -1 : cy * n + cx;
  };
  const setAim = (p: number) => { if (p === aim) return; pzEl(aim)?.classList.remove("aim"); aim = p; pzEl(aim)?.classList.add("aim"); };
  grid.addEventListener("pointerdown", (e) => {
    moved = false;
    const b = (e.target as HTMLElement).closest<HTMLElement>(".pz"); if (!b || pid >= 0 || e.button > 0) return;
    const p = Number(b.dataset.arg!.slice(2)); if (pzFixed(p)) return;
    el = b; from = p; pid = e.pointerId; x0 = e.clientX; y0 = e.clientY;
    try { b.setPointerCapture(pid); } catch { /* */ }
  });
  grid.addEventListener("pointermove", (e) => {
    if (!el || e.pointerId !== pid) return;
    const dx = e.clientX - x0, dy = e.clientY - y0;
    if (!moved) { if (Math.hypot(dx, dy) < 7) return; moved = true; sfx("tap"); document.querySelector(".pz.sel")?.classList.remove("sel"); G.sel = -1; el.classList.add("drag"); }
    el.style.transform = `translate(${dx}px, ${dy}px) scale(1.08)`;
    const p = at(e.clientX, e.clientY); setAim(p >= 0 && p !== from && !pzFixed(p) ? p : -1);
  });
  const end = (e: PointerEvent, drop: boolean) => {
    if (!el || e.pointerId !== pid) return;
    const b = el, a = from, t = aim; el = null; pid = -1; setAim(-1);
    if (!moved) return; // 그냥 누른 것: 눌러서 바꾸기로 이어져요
    if (drop && t >= 0) return puzzleSwap(a, t);
    const r = b.getBoundingClientRect(); b.classList.remove("drag"); b.style.transform = ""; pzSlide(a, r, 6); // 제자리로 돌아가요
  };
  grid.addEventListener("pointerup", (e) => end(e, true));
  grid.addEventListener("pointercancel", (e) => end(e, false));
  grid.addEventListener("click", (e) => { if (moved) { moved = false; e.stopPropagation(); e.preventDefault(); } }, true); // 끌고 난 뒤의 누르기는 세지 않아요
}
