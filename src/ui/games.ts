/**
 * 미니게임 13가지 (한 판 약 1분 · 실패 없음 · 끝나면 포인트 + 스티커)
 * 다른 그림 찾기 · 숨은 그림 찾기 · 그림 그리기 · 카드 짝 맞추기 · 풍선 터뜨리기 · 점 잇기 · 공룡 박사 · 탈것 박사
 * · 숫자 징검다리 · 따라 하기 · 그림자 짝 찾기 · 그림 퍼즐 · 미로 찾기(maze.ts)
 * 놀이마다 탐험 지도를 일정 단계 깨야 열려요(game/unlock.ts)
 */
import { evOn } from "../game/xmas";
import { esc, rp, sh, R } from "../core/util";
import { st, get, saveLocal } from "../store";
import { saveMe } from "../api";
import { music, sfx } from "../core/sound";
import { say, hush } from "../core/speech";
import { emojify, paintedEmoji, emojiKey } from "./emoji";
import { confetti, clearFx } from "./fx";
import { luckySticker, saveDrawing, GOAL, takeStkNews } from "../game/extras";
import { tierOf, TIER_NAME } from "../data/stickers";
import { playMax, refillMin } from "../game/parent";
import { STK_BY, stkPic } from "../data/stickers";
import { DINO, FRIENDS, VEH, drawn } from "../quiz/fun";
import { TOYS, TOY_KEYS, ANIMALS, INK, pen, lineArt } from "../art/toy";
import { BOOKS, BOOK_KEYS, bookInner, type Spot } from "../art/storybook";
import { bookPainted, bookPaintedInner, bookPaintedBg } from "../art/bookPainted";
import { toyPic, toyPicAt, toySil, dinoPic, vehPic } from "../art/playPics";
import { josa, callName } from "../core/hangul";
import { boxOpen, BOX_NEED, GAME_NEED, TK_BUY_NEED, TK_PRICE, gameOpen, needPlace } from "../game/unlock";
import { TK_MAX } from "../config";
import { initMaze, mazeHtml, mountMaze, mazeAct, leaveMaze, mazeState, mazeIcon, MAZES } from "./maze";

import { GAMES, type GameKind } from "./gameList";
export { GAMES, type GameKind };
const REWARD = 20;
/** 놀이 고르기 화면의 그림(그림책 그림) */
const GICON: Record<GameKind, () => string> = {
  dino: () => dinoPic("trex", 54, "공룡"), car: () => toyPic("car", 50), spot: () => toyPic("owl", 50), hidden: () => toyPic("fox", 50), memory: () => toyPic("bunny", 50),
  balloon: () => balloonSvg("#ff5c8a"), dots: () => toyPic("star", 50), num: () => toyPic("frog", 50), simon: () => toyPic("bell", 50), shadow: () => toySil("penguin", 50),
  puzzle: () => bookPainted("picnic", 48, "book mini"), draw: () => toyPic("palette", 50), maze: mazeIcon
};

let G: any = null;
const timers: ReturnType<typeof setTimeout>[] = [];
const app = () => document.getElementById("app")!;
let onExit: () => void = () => {};
export const setGameExit = (f: () => void) => { onExit = f; };
export const gameState = () => G;
export { mazeState };

function clearTimers() { while (timers.length) { const t = timers.pop()!; clearTimeout(t); clearInterval(t); } }
const later = (f: () => void, ms: number) => { timers.push(setTimeout(f, ms)); };
const every = (f: () => void, ms: number) => { timers.push(setInterval(f, ms) as any); };

/** 게임 고르기 화면 */
/** tk: 티켓, left: 남은 놀이 기회, wait: 다음 기회까지 남은 밀리초 */
export function gamesMenu(tk: number, left = playMax(), wait = 0, pg = 99, pt = 0) {
  const PM = playMax(), EV = evOn();
  const mins = Math.max(1, Math.ceil(wait / 60_000));
  if (!boxOpen(pg)) return `<div class="card gmenu"><h2>🎮 놀이방 <small>🔒 잠겨 있어요</small></h2>
    <div class="restnote">🔒 🗺️ <b>${needPlace(BOX_NEED)}</b> 통과하면 열려요!</div>
    <button class="pri big wide" data-act="adventure">🚀 모험 출발!</button>
    <div class="glist">${GAMES.map(([k, , nm]) => `<button class="gbtn off lockd" aria-disabled="true"><span class="gi art">${GICON[k]()}</span><b>${nm}</b><small>🔒</small></button>`).join("")}</div></div>`;
  const buy = pg >= TK_BUY_NEED
    ? `<button class="tkbuy" data-act="buyTk" ${pt < TK_PRICE || tk >= TK_MAX ? 'disabled aria-disabled="true"' : ""}>🎟️ 티켓 사기 <b>${TK_PRICE}P</b>${tk >= TK_MAX ? " (가득 찼어요)" : ""}</button>`
    : "";
  const unl = PM >= 999;
  const pips = unl ? "" : [...Array(Math.min(12, Math.max(PM, left)))].map((_, i) => `<i class="${i < left ? "on" : ""}"></i>`).join("");
  return `<div class="card gmenu"><h2>🎮 놀이방 <small>${EV ? "🎄 티켓 없이 놀아요" : `🎟️ 티켓 ${tk}장`}</small></h2>
    <div class="pchance"><b>⚡ 놀이 기회</b><span class="pips">${pips}</span><em>${unl ? "♾️ 무제한" : `${left}/${PM}`}</em></div>
    ${left <= 0 && !PM ? `<div class="restnote">👨‍👩‍👧 부모님이 놀이방을 쉬게 했어요</div><button class="pri big wide" data-act="adventure">🚀 모험 출발!</button>`
      : left <= 0
      ? `<div class="restnote">⏰ <b>${mins}분 뒤</b>에 또 놀아요!</div><button class="pri big wide" data-act="adventure">🚀 모험 출발!</button>`
      : tk || EV ? "" : `<p class="sub gnotk">🎟️ 0 · 📚 공부하면 🎟️ 받아요!</p>`}
    ${!unl && PM && refillMin() ? `<p class="tiny">⚡ ${refillMin()}분마다 1번 채워져요</p>` : ""}
    ${EV ? "" : buy}
    <div class="glist">${[...GAMES].sort((a, b) => Number(!gameOpen(a[0], pg)) - Number(!gameOpen(b[0], pg)) || (GAME_NEED[a[0]] - GAME_NEED[b[0]]) * Number(!gameOpen(a[0], pg))).map(([k, ic, nm, d]) => {
      if (!gameOpen(k, pg)) return `<button class="gbtn off lockd" data-act="glock" data-arg="${k}" aria-disabled="true"><span class="gi art">${GICON[k]()}</span><b>${nm}</b><small>🔒 ${needPlace(GAME_NEED[k])}</small></button>`;
      const free = k === "draw", off = left <= 0 || (!free && !EV && tk <= 0);
      return `<button class="gbtn${off ? " off" : ""}" data-act="gstart" data-arg="${k}" ${off ? 'aria-disabled="true"' : ""}><span class="gi art">${GICON[k]()}</span><b>${nm}</b>${free ? '<em class="free">무료</em>' : ""}</button>`;
    }).join("")}</div></div>`;
}

/** 게임 시작(티켓은 main 에서 확인) */
export function startGame(kind: GameKind) {
  clearTimers(); hush(); clearFx();
  st.hold = true;
  music("playroom");
  G = { kind, t0: Date.now(), done: false };
  ({ spot: initSpot, hidden: initHidden, draw: initDraw, memory: initMemory, balloon: initBalloon, dots: initDots, dino: initGuess, car: initGuess, num: initNum, simon: initSimon, shadow: initShadow, puzzle: initPuzzle, maze: () => { const g = G; initMaze({ later, win, alive: () => G === g }); } } as Record<GameKind, () => void>)[kind]();
  paint();
  const intro: Record<GameKind, string> = {
    spot: "위아래 그림에서 다른 곳을 찾아봐!", hidden: "숨어 있는 그림을 찾아봐!", draw: "멋진 그림을 그려 볼까?",
    memory: "같은 그림 카드 두 장을 찾아봐!", balloon: "풍선을 톡톡 터뜨려 봐!", dots: "1번부터 차례대로 점을 이어 봐!",
    dino: "공룡 박사 놀이! 공룡 이름을 맞혀 봐!", car: "탈것 박사 놀이! 자동차 이름을 맞혀 봐!",
    num: "개구리가 1부터 차례로 돌을 밟고 건너가요!", simon: "반짝이는 순서를 잘 보고 똑같이 눌러 봐!", shadow: "까만 그림자는 누구일까? 주인을 찾아 봐!", puzzle: "조각을 바꿔서 그림을 맞춰 봐!", maze: "어떤 미로를 해 볼까? 하나 골라 봐!"
  };
  say(intro[kind]);
}

export function exitGame() { clearTimers(); if (G?.kind === "maze") leaveMaze(); G = null; st.hold = false; onExit(); } // 53단계: 곡은 다음 화면이 정해요(놀이방 목록으로 가면 놀이방 곡이 끊기지 않고 이어져요)

function paint() {
  if (!G) return;
  const [, ic, nm] = GAMES.find((g) => g[0] === G.kind)!;
  let body = "";
  switch (G.kind as GameKind) {
    case "spot": body = spotHtml(); break;
    case "hidden": body = hiddenHtml(); break;
    case "draw": body = drawHtml(); break;
    case "memory": body = memoryHtml(); break;
    case "balloon": body = balloonHtml(); break;
    case "dots": body = dotsHtml(); break;
    case "dino": case "car": body = guessHtml(); break;
    case "num": body = numHtml(); break;
    case "simon": body = simonHtml(); break;
    case "shadow": body = shadowHtml(); break;
    case "puzzle": body = puzzleHtml(); break;
    case "maze": app().innerHTML = emojify(`<div class="game g-maze">${mazeHtml()}</div>`); mountMaze(); return; // 전체 화면이라 위 막대도 따로
  }
  const zs = [...document.querySelectorAll<HTMLElement>(".gzoom .zb")].map((e) => [e.scrollLeft, e.scrollTop]);
  app().innerHTML = emojify(`<div class="game g-${G.kind}"><div class="gtop"><span class="chip">${ic} ${nm}</span><span class="chip gst" id="gst">${status()}</span><button class="ghost gx" data-act="gquit" aria-label="그만하기">✕</button></div>${body}</div>`);
  if (G.kind === "draw") mountCanvas();
  if (G.zoom) mountZoom(zs);
}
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
    case "spot": return `찾은 곳 ${G.found.length}/${spotDiffN()}`;
    case "hidden": return `찾은 그림 ${G.found.length}/${G.targets.length}`;
    case "memory": return `짝 ${G.matched.length / 2}/${G.cards.length / 2}`;
    case "balloon": return `🎈 ${G.popped}개 · ${Math.max(0, Math.ceil((G.end - Date.now()) / 1000))}초`;
    case "dots": return `${Math.min(G.next, G.pts.length)}/${G.pts.length}`;
    case "draw": return G.view === "pick" ? `밑그림 ${sketches().length}가지` : "마음껏 색칠해요";
    case "puzzle": return `${(G.order as number[]).filter((v, i) => v === i).length}/${G.order.length} 조각`;
    case "dino": case "car": return `맞힌 것 ${G.r}/${G.rounds.length}`;
    case "num": return `${Math.min(G.next - 1, G.n)}/${G.n}`;
    case "simon": return `${G.len}/${SIMON_MAX}개 기억`;
    case "shadow": return `찾은 짝 ${G.r}/${G.rounds.length}`;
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
  p.pt += REWARD; p.xp += REWARD; p.ts = Date.now();
  const sid = luckySticker(p), news = takeStkNews(), tr = sid ? tierOf(sid) : 0;
  saveLocal(); saveMe().catch(() => {});
  sfx("fanfare");
  const s = sid ? STK_BY[sid] : null, tn = tr >= 1 ? TIER_NAME[tr] + " " : "";
  later(() => {
    app().innerHTML = emojify(`${confetti(40)}<div class="result gwin">
      <div class="cong">🎉 놀이 완성! 🎉</div>
      ${extra ? `<p class="msg">${extra}</p>` : ""}
      ${s ? `<div class="stkwin"><span class="stkbig t${tr}">${stkPic(s[0])}</span><b>${tr >= 1 ? `<span class="tierchip t${tr}">${TIER_NAME[tr]}</span> ` : ""}${esc(s[2])} 스티커를 받았어요!</b></div>` : ""}
      ${news.map((l) => `<p class="msg">${l}</p>`).join("")}
      <div class="pts">💰 +${REWARD}P</div>
      <button class="${s ? "pri big " : ""}wide" data-act="book">📒 스티커북 보기</button>
      <button class="wide" data-act="games">🎮 다른 놀이 하기</button>
      <button class="ghost wide" data-act="gquit">🏠 홈으로</button>
    </div>`);
    say(s ? `우와! ${tn}${s[2]} 스티커를 받았어요!` : `놀이 완성! ${REWARD}포인트를 받았어요!`);
  }, 700);
}

/** 화면 동작 */
export function gAct(arg: string) {
  if (!G || G.done) return;
  const [k, v] = [arg.split(":")[0], arg.split(":").slice(1).join(":")];
  const n = Number(v);
  if (G.kind === "maze") { if (mazeAct(k, v)) paint(); return; }
  // 그림 퍼즐 조각은 "z:번호"라서 크게 보기 끄기는 "zoom"으로 이름을 나눴어요
  if (k === "zoom") { G.zoom = !G.zoom; G.zf = null; sfx("tap"); return paint(); }
  switch (G.kind as GameKind) {
    case "spot": return spotTap(n);
    case "hidden": return hiddenTap(n);
    case "memory": return memoryTap(n);
    case "balloon": return balloonTap(n);
    case "dots": return dotsTap(n);
    case "draw": return drawAct(k, v);
    case "dino": case "car": return guessTap(n);
    case "num": return numTap(n);
    case "simon": return simonTap(n);
    case "shadow": return shadowTap(n);
    case "puzzle": if (k === "n") { if ([3, 4, 5].includes(n)) { PZ_N = n; initPuzzle(n); sfx("tap"); paint(); } return; } return puzzleTap(n);
  }
}

// ───────── 다른 그림 찾기 (그림책 장면 두 장) ─────────
/** 다른 곳 만들기: 색 바꾸기 · 없애기 · 다른 그림으로 바꾸기 */
// ───────── 40단계: 선생님이 만든 놀이방 장면(sc-hb 16 · sc-pz 12) ─────────
const HB: Record<string, string> = { toyroom: "장난감 방", market: "시장 골목", fruit: "과일 가게", playground: "놀이터", library: "도서관", kitchen: "부엌", reef: "바닷속 산호초", mushroom: "버섯 마을", garden: "꽃 정원", snowtown: "눈 마을", space: "우주 정거장", farmyard: "농장", camp: "캠핑장", zoo: "동물원", park: "공원", rainstreet: "비 오는 거리" };
const PZ: Record<string, string> = { picnic: "곰 가족 소풍", bakery: "토끼 빵집", train: "동물 기차", whale: "고래와 바다 친구", penguin: "펭귄 썰매", concert: "숲속 음악회", balloon: "열기구 여행", dino: "아기 공룡 섬", pirate: "강아지 해적선", starcamp: "별빛 캠핑", bee: "꿀벌 꽃밭", frog: "개구리 연못" };
const SCN = (k: string) => (k in HB ? `art/scenes/sc-hb-${k}.webp` : `art/scenes/sc-pz-${k}.webp`);
const scName = (k: string) => HB[k] || PZ[k] || "";
/** 그린 그림이 있는 장난감만(숨기기·바꾸기에 써요) */
let PIC_TOYS: string[] = [];
const picToys = () => (PIC_TOYS.length ? PIC_TOYS : (PIC_TOYS = TOY_KEYS.filter((k) => /\.webp/.test(toyPic(k, 10)))));
/** 겹치지 않게 자리 고르기(가장자리는 피해요) */
function spread(n: number, minD: number) {
  const out: { x: number; y: number }[] = [];
  for (let t = 0; out.length < n && t < 900; t++) {
    const x = R(10, 90), y = R(12, 88);
    if (out.every((q) => Math.hypot(q.x - x, q.y - y) >= minD)) out.push({ x, y });
  }
  return out;
}

// ───────── 다른 그림 찾기: 같은 장면 위에 친구들을 얹고, 아래 그림만 5~7군데를 바꿔요 ─────────
type SpotX = { k: string; x: number; y: number; s: number; r: number; m: string };
function spotItem(it: SpotX, side: "a" | "b") {
  if (side === "b" && it.m === "gone") return "";
  const m = side === "b" ? it.m : "";
  const z = it.s * (m === "big" ? 1.45 : m === "small" ? 0.62 : 1);
  const k = side === "b" && m === "swap" ? (it as any).k2 : it.k;
  const flip = m === "flip" ? ` transform="translate(${(2 * it.x).toFixed(1)} 0) scale(-1 1)"` : "";
  const f = m === "color" ? ' style="filter:hue-rotate(150deg) saturate(1.4)"' : "";
  return `<g transform="rotate(${it.r} ${it.x} ${it.y})"><g${flip}><image href="${picUrlOf(k)}" x="${(it.x - z / 2).toFixed(1)}" y="${(it.y - z / 2).toFixed(1)}" width="${z.toFixed(1)}" height="${z.toFixed(1)}"${f}/></g></g>`;
}
const picUrlOf = (k: string) => (toyPic(k, 10).match(/src="([^"]+)"/) || ["", ""])[1];
function initSpot() {
  const key = rp(Object.keys(PZ).concat(Object.keys(HB))), toys = sh(picToys());
  const nd = R(5, 7), nDecoy = R(4, 6), pos = spread(nd + nDecoy, 17);
  const MODES = ["gone", "color", "flip", "big", "small", "swap", "color", "gone"];
  const items: SpotX[] = pos.map((q, i) => ({ k: toys[i], x: q.x, y: q.y, s: R(9, 13), r: R(-15, 15), m: i < nd ? rp(MODES) : "" }));
  for (const it of items) if (it.m === "swap") (it as any).k2 = toys[toys.length - 1 - items.indexOf(it)];
  Object.assign(G, { key, items, found: [] as number[], hint: -1 });
  later(() => { if (G?.kind === "spot" && !G.done) { G.hint = (G.items as SpotX[]).findIndex((it, i) => it.m && !G.found.includes(i)); paint(); } }, 40000);
}
const spotDiffN = () => (G.items as SpotX[]).filter((it) => it.m).length;
function spotHtml() {
  const items = G.items as SpotX[];
  const hits = () => items.map((it, i) => `<button class="sphit${G.found.includes(i) ? " found" : ""}${G.hint === i ? " hint" : ""}" style="left:${it.x - it.s * 0.75}%;top:${it.y - it.s * 0.75}%;width:${it.s * 1.5}%;height:${it.s * 1.5}%" data-act="g" data-arg="c:${i}" aria-label="그림 ${i + 1}"></button>`).join("");
  const panel = (side: "a" | "b") => `<div class="spanel p${side}" data-zoom="1"><svg viewBox="0 0 100 100" class="book scn" role="img" aria-label="${scName(G.key)}"><image href="${SCN(G.key)}" x="0" y="0" width="100" height="100" preserveAspectRatio="xMidYMid slice"/>${items.map((it) => spotItem(it, side)).join("")}</svg>${hits()}</div>`;
  if (G.zoom) return `<div class="gzoom gzs" role="dialog" aria-label="크게 보기"><div class="gzt"><b>다른 곳 ${G.found.length}/${spotDiffN()}</b>${zoomBtn()}</div><div class="zb">${panel("a")}</div><div class="zb">${panel("b")}</div><p class="tiny">👆 손가락으로 밀면 두 그림이 같이 움직여요</p></div>`;
  return `<p class="gq">위·아래 그림에서 <b>다른 곳 ${spotDiffN()}군데</b>를 찾아 눌러요!</p><div class="spots">${panel("a")}${panel("b")}</div><p class="tiny">🔍 누르면 크게 · 🖼️ ${scName(G.key)} · 40초 뒤 힌트 ✨</p>`;
}
function spotTap(i: number) {
  if (G.found.includes(i)) return;
  if ((G.items as SpotX[])[i]?.m) {
    G.found.push(i); sfx("pop");
    if (G.hint === i) G.hint = -1;
    paint();
    if (G.found.length === spotDiffN()) { G.zoom = false; paint(); } if (G.found.length === spotDiffN()) win("다른 곳을 모두 찾았어요! 눈이 반짝반짝!");
  } else {
    sfx("tap");
    document.querySelectorAll(`.sphit[data-arg="c:${i}"]`).forEach((e) => { e.classList.remove("nope"); void (e as HTMLElement).offsetWidth; e.classList.add("nope"); });
  }
}

// ───────── 숨은 그림 찾기: 물건이 가득한 장면에 6~8개를 작게, 색을 섞어 숨겨요 ─────────
function initHidden() {
  const key = rp(Object.keys(HB)), n = R(6, 8), targets = sh(picToys()).slice(0, n);
  const pos = spread(n, 20);
  const items = targets.map((k, t) => ({ k, x: pos[t].x, y: pos[t].y, r: R(-40, 40), s: R(6, 8), o: R(70, 85) / 100, t }));
  Object.assign(G, { key, targets, items, found: [] as number[], hint: -1 });
  later(() => { if (G?.kind === "hidden" && !G.done) { G.hint = (G.items as any[]).findIndex((it) => !G.found.includes(it.t)); paint(); } }, 40000);
}
function hiddenHtml() {
  const art = G.items.map((it: any) => `<g transform="rotate(${it.r} ${it.x} ${it.y})" opacity="${it.o}" style="filter:saturate(.7) contrast(.9)">${toyPicAt(it.k, it.x, it.y, it.s, 0, false, 1.1)}</g>`).join("");
  const field = `<div class="hfield" data-zoom="1"><svg viewBox="0 0 100 100" class="book scn" aria-hidden="true"><image href="${SCN(G.key)}" x="0" y="0" width="100" height="100" preserveAspectRatio="xMidYMid slice"/>${art}</svg>${G.items.map((it: any, i: number) => `<button class="hit${G.found.includes(it.t) ? " found" : ""}${G.hint === i ? " hint" : ""}" style="left:${(it.x - 6).toFixed(1)}%;top:${(it.y - 6).toFixed(1)}%;width:12%;height:12%" data-act="g" data-arg="i:${i}" aria-label="숨은 그림"></button>`).join("")}</div>`;
  const targets = `<div class="htargets">${G.targets.map((k: string, t: number) => `<span class="ht${G.found.includes(t) ? " ok" : ""}">${toyPic(k, 40)}${G.found.includes(t) ? "<i>✔</i>" : ""}</span>`).join("")}</div>`;
  if (G.zoom) return `<div class="gzoom gzh" role="dialog" aria-label="크게 보기"><div class="gzt"><b>찾은 그림 ${G.found.length}/${G.targets.length}</b>${zoomBtn()}</div><div class="zb">${field}</div>${targets}</div>`;
  return `<p class="gq">아래 그림 <b>${G.targets.length}개</b>가 숨어 있어요. 찾아서 눌러요!</p>
    ${field}
    <p class="tiny">🔍 누르면 크게 · 🖼️ ${scName(G.key)} · 40초 뒤 힌트 ✨</p>
    ${targets}`;
}
function hiddenTap(i: number) {
  const it = G.items[i];
  if (!it) return;
  if (!G.found.includes(it.t)) {
    G.found.push(it.t); sfx("pop"); say(`${TOYS[it.k].n} 찾았다!`);
    if (G.hint === i) G.hint = -1;
    paint();
    if (G.found.length === G.targets.length) { G.zoom = false; paint(); } if (G.found.length === G.targets.length) win("숨은 그림을 모두 찾았어요! 명탐정이에요!");
  } else sfx("tap");
}

// ───────── 카드 짝 맞추기 ─────────
function initMemory() {
  const e = sh(ANIMALS).slice(0, 6);
  Object.assign(G, { cards: sh([...e, ...e]), open: [] as number[], matched: [] as number[], busy: false, moves: 0 });
}
const CARD_BACK = `<svg viewBox="0 0 60 80" class="cback" aria-hidden="true"><rect x="3" y="3" width="54" height="74" rx="9" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 3" opacity=".8"/><path d="${pen.star5(30, 40, 13, 6)}" fill="#ffe066" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/><circle cx="14" cy="16" r="3" fill="#fff" opacity=".7"/><circle cx="46" cy="64" r="3" fill="#fff" opacity=".7"/><circle cx="46" cy="16" r="2" fill="#fff" opacity=".6"/><circle cx="14" cy="64" r="2" fill="#fff" opacity=".6"/></svg>`;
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
      G.matched.push(a, b); G.open = []; sfx("pop"); say(`${TOYS[G.cards[a]].n} 짝!`);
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

// ───────── 풍선 터뜨리기 (가끔 반짝 별 풍선 +3) ─────────
const BCOL = ["#ff5c8a", "#4cc9f0", "#ffd23f", "#52b788", "#9b6bff", "#ff9f1c"];
function initBalloon() {
  Object.assign(G, { popped: 0, end: Date.now() + 30000, id: 0 });
  every(spawn, 650);
  every(() => { setStatus(); if (Date.now() >= G.end) { win(`풍선을 ${G.popped}개나 터뜨렸어요!`); } }, 250);
  later(spawn, 100);
}
const balloonSvg = (c: string, gold = false) => `<svg viewBox="0 0 60 92" width="66" height="100" aria-hidden="true"><path d="M30 66Q26 76 33 84Q38 88 32 92" stroke="#7a6e8f" stroke-width="1.6" fill="none"/>
  <ellipse cx="30" cy="31" rx="25" ry="30" fill="${c}" stroke="${INK}" stroke-width="2.6"/><path d="M25 60L35 60L30 67Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <ellipse cx="20" cy="18" rx="6" ry="10" fill="#fff" fill-opacity=".5" transform="rotate(-20 20 18)"/><circle cx="36" cy="12" r="2.4" fill="#fff" fill-opacity=".6"/>
  ${gold ? `<path d="${pen.star5(30, 32, 13, 6)}" fill="#fff" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>` : `<circle cx="23" cy="32" r="2.6" fill="${INK}"/><circle cx="37" cy="32" r="2.6" fill="${INK}"/><path d="M25 40q5 4 10 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="18" cy="38" rx="3" ry="2" fill="#ff8fab" opacity=".7"/><ellipse cx="42" cy="38" rx="3" ry="2" fill="#ff8fab" opacity=".7"/>`}</svg>`;
const BAL_BG = `<svg class="bsky" viewBox="0 0 100 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  ${[[18, 24, 1], [74, 52, 0.8], [30, 92, 0.7], [84, 120, 0.9]].map(([x, y, s]) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-14 6Q-22 6 -20 -1Q-18 -7 -10 -6Q-8 -16 2 -14Q10 -20 16 -10Q24 -10 22 -2Q22 6 14 6Z" fill="#fff" opacity=".9" stroke="#cfe6f7" stroke-width="1.4"/>`).join("")}
  <path d="M-2 146Q25 136 50 146T102 144V162H-2Z" fill="#b7e4c7" stroke="${INK}" stroke-width="1.4"/><path d="M-2 152Q30 146 60 152T102 150V162H-2Z" fill="#95d5b2"/></svg>`;
function balloonHtml() { return `<p class="gq">올라가는 풍선을 <b>톡톡</b> 눌러 터뜨려요! <small>⭐ 별 풍선은 3개!</small></p><div class="bfield" id="bfield">${BAL_BG}</div>`; }
function spawn() {
  const f = document.getElementById("bfield");
  if (!f || !G || G.done) return;
  const id = ++G.id, el = document.createElement("button"), gold = id % 9 === 0;
  el.className = "bal" + (gold ? " gold" : ""); el.dataset.act = "g"; el.dataset.arg = "b:" + id;
  el.style.left = R(2, 78) + "%"; el.style.animationDuration = (R(42, 60) / 10).toFixed(1) + "s";
  el.innerHTML = balloonSvg(gold ? "#ffd23f" : rp(BCOL), gold);
  el.addEventListener("animationend", () => el.remove());
  f.appendChild(el);
}
function balloonTap(id: number) {
  const el = document.querySelector(`.bal[data-arg="b:${id}"]`) as HTMLElement | null;
  if (!el || el.classList.contains("pop")) return;
  const gold = el.classList.contains("gold");
  el.classList.add("pop"); G.popped += gold ? 3 : 1; sfx(gold ? "fanfare" : "pop"); setStatus();
  const f = document.getElementById("bfield");
  if (f) { // 터질 때 반짝이 조각
    const r = el.getBoundingClientRect(), fr = f.getBoundingClientRect();
    const sp = document.createElement("div"); sp.className = "bspark" + (gold ? " gold" : "");
    sp.style.left = r.left - fr.left + r.width / 2 + "px"; sp.style.top = r.top - fr.top + r.height * 0.35 + "px";
    sp.innerHTML = [...Array(8)].map((_, i) => `<i style="--a:${i * 45}deg"></i>`).join("") + (gold ? "<b>+3</b>" : "");
    f.appendChild(sp); setTimeout(() => sp.remove(), 700);
  }
  setTimeout(() => el.remove(), 260);
}

// ───────── 점 잇기 (다 이으면 그림책 그림이 나타나요) ─────────
const DOTS: [string, string, [number, number][]][] = [
  ["star", "별", [[50, 6], [62, 36], [94, 38], [69, 58], [78, 90], [50, 72], [22, 90], [31, 58], [6, 38], [38, 36]]],
  ["heart", "하트", [[50, 30], [62, 14], [80, 10], [94, 24], [92, 44], [72, 68], [50, 90], [28, 68], [8, 44], [6, 24], [20, 10], [38, 14]]],
  ["house", "집", [[18, 90], [18, 46], [50, 12], [82, 46], [82, 90], [60, 90], [60, 64], [40, 64], [40, 90]]],
  ["fish", "물고기", [[8, 50], [30, 26], [58, 22], [80, 40], [96, 24], [92, 50], [96, 76], [80, 60], [58, 78], [30, 74]]],
  ["boat", "돛단배", [[50, 8], [50, 62], [86, 62], [72, 84], [28, 84], [14, 62], [40, 62], [42, 16], [18, 54], [40, 52]]],
  ["umbrella", "우산", [[50, 10], [72, 14], [88, 28], [94, 48], [72, 44], [54, 48], [54, 82], [46, 92], [36, 86], [46, 80], [46, 48], [28, 44], [6, 48], [12, 28], [28, 14]]],
  ["icecream", "아이스크림", [[30, 50], [26, 36], [36, 22], [50, 16], [64, 22], [74, 36], [70, 50], [50, 96]]],
  ["crown", "왕관", [[10, 32], [28, 52], [50, 18], [72, 52], [90, 32], [82, 84], [18, 84]]],
  ["kite", "연", [[50, 6], [80, 36], [50, 72], [20, 36]]],
  ["tulip", "튤립", [[30, 20], [40, 32], [50, 16], [60, 32], [70, 20], [72, 50], [52, 58], [52, 94], [48, 94], [48, 58], [28, 50]]]
];
function initDots() {
  const [k, nm, pts] = rp(DOTS.filter((d) => d[2].length >= 7 || Math.random() < 0.3));
  Object.assign(G, { k, nm, pts, next: 1 });
}
function dotsHtml() {
  const pts: [number, number][] = G.pts, done = G.next > pts.length;
  const line = pts.slice(0, Math.min(G.next, pts.length)).map((p) => p.join(" ")).join("L");
  return `<p class="gq">${done ? `<b>${G.nm}</b>${josa(G.nm, "이/가").slice(G.nm.length)} 나타났어요!` : `<b>${G.next}번</b> 점을 눌러요!`}</p>
    <div class="dwrap"><svg viewBox="-6 -6 112 112" class="dsvg${done ? " done" : ""}">
      ${done ? `<path d="M${pts.map((p) => p.join(" ")).join("L")}Z" class="dfill"/>` : ""}
      ${line ? `<path d="M${line}${done ? "Z" : ""}" class="dline"/>` : ""}
      ${pts.map((p, i) => [p, i] as const).sort((a, b) => (a[1] + 1 === G.next ? 1 : 0) - (b[1] + 1 === G.next ? 1 : 0)).map(([p, i]) => `<g class="dp${i + 1 < G.next ? " on" : ""}${i + 1 === G.next ? " nx" : ""}" data-act="g" data-arg="d:${i + 1}"><circle cx="${p[0]}" cy="${p[1]}" r="7" class="dhit"/><circle cx="${p[0]}" cy="${p[1]}" r="3.2"/><text x="${p[0]}" y="${p[1] - 5.5}">${i + 1}</text></g>`).join("")}
    </svg>${done ? `<span class="dreveal">${toyPic(G.k, 230)}</span>` : ""}</div>`;
}
function dotsTap(n: number) {
  if (n !== G.next) { sfx("tap"); return; }
  G.next++; sfx("pop");
  if (G.next > G.pts.length) { paint(); say(`${G.nm}${josa(G.nm, "이/가").slice(G.nm.length)} 나타났어요!`); later(() => win(`${G.nm} 그림을 완성했어요!`), 1400); return; }
  paint();
}

// ───────── 그림 그리기 (밑그림 70가지 · 채우기 · 무지개 붓 · 되돌리기) ─────────
const PENS = ["#e63946", "#ff6b6b", "#ff9f1c", "#ffd23f", "#fff3a3", "#b5e48c", "#52b788", "#2a9d8f", "#8ecae6", "#3a86ff", "#9b6bff", "#ff8fb8", "#ffd6e0", "#f4c9a3", "#a0703f", "#8d99ae", "#2b2d42", "#ffffff"];
const RAINBOW = "rainbow";
export interface Sketch { id: string; n: string; cat: string; vb: string; inner: string }
let SKETCHES: Sketch[] | null = null;
/** 밑그림 목록: 그림책 장면 12 + 그림 친구 50여 가지 */
export function sketches(): Sketch[] {
  if (SKETCHES) return SKETCHES;
  SKETCHES = [
    ...BOOK_KEYS.map((k) => ({ id: "b:" + k, n: BOOKS[k].n, cat: "장면", vb: "0 0 100 100", inner: lineArt(bookInner(BOOKS[k])) })),
    ...TOY_KEYS.map((k) => ({ id: "t:" + k, n: TOYS[k].n, cat: TOYS[k].cat, vb: "-4 -4 108 108", inner: lineArt(TOYS[k].d(TOYS[k].pal[0])) }))
  ];
  return SKETCHES;
}
export const SK_CATS = ["장면", "동물", "바다", "곤충", "음식", "자연", "탈것", "물건"];
const skOf = (id: string) => sketches().find((s) => s.id === id) || sketches()[0];
function initDraw() { Object.assign(G, { view: "pick", cat: "장면", tpl: "", col: PENS[3], tool: "fill", size: 10, saved: false, hue: 0 }); }
function drawHtml() {
  if (G.view === "pick") {
    const list = sketches().filter((s) => s.cat === G.cat);
    return `<p class="gq">어떤 그림을 색칠할까요? <small>(${sketches().length}가지)</small></p>
      <div class="skcats">${SK_CATS.map((c) => `<button class="skcat${G.cat === c ? " on" : ""}" data-act="g" data-arg="k:${c}">${c}</button>`).join("")}</div>
      <div class="skgrid">${list.map((s) => `<button class="sk" data-act="g" data-arg="t:${s.id}" aria-label="${s.n}"><svg viewBox="${s.vb}" aria-hidden="true">${s.inner}</svg><small>${s.n}</small></button>`).join("")}</div>`;
  }
  const s = skOf(G.tpl);
  const tools: [string, string, string][] = [["fill", "💧", "채우기"], ["brush", "🖍️", "크레파스"], ["rainbow", "🌈", "무지개"], ["erase", "🧽", "지우개"]];
  return `<p class="gq"><b>${s.n}</b> 색칠하기 <small>${G.tool === "fill" ? "칸을 톡! 누르면 색이 채워져요" : G.tool === "erase" ? "문질러서 지워요" : "손가락으로 그려요"}</small></p>
    <div class="dpad"><canvas id="dcv" width="640" height="640" aria-label="그림판"></canvas><svg viewBox="${s.vb}" class="tpl" aria-hidden="true">${s.inner}</svg></div>
    <div class="dtools">${tools.map(([k, ic, nm]) => `<button class="dtool${G.tool === k ? " on" : ""}" data-act="g" data-arg="o:${k}">${ic}<small>${nm}</small></button>`).join("")}<button class="dtool" data-act="g" data-arg="x:undo">↩️<small>되돌리기</small></button></div>
    <div class="pens">${PENS.map((c) => `<button class="pen${G.tool !== "erase" && G.tool !== "rainbow" && G.col === c ? " on" : ""}" style="--c:${c}" data-act="g" data-arg="c:${c}" aria-label="색"></button>`).join("")}</div>
    <div class="sizes">${[5, 10, 20].map((z) => `<button class="sz${G.size === z ? " on" : ""}" data-act="g" data-arg="s:${z}" aria-label="굵기 ${z}"><i style="width:${z * 0.9 + 4}px;height:${z * 0.9 + 4}px"></i></button>`).join("")}
      <button class="ghost" data-act="g" data-arg="x:pick">🖼️ 다른 그림</button><button class="ghost" data-act="g" data-arg="x:clear">🗑️ 처음부터</button></div>
    <button class="pri big wide" data-act="g" data-arg="x:save">💾 다 그렸어요! 갤러리에 저장</button>
    <p class="tiny">그림은 이 기기 갤러리에만 저장돼요 (서버로 보내지 않아요)</p>`;
}
let ink: ImageData | null = null;
let undo: ImageData[] = [];
/** 밑그림 선(벽) 지도: 채우기가 선을 넘지 않게 */
let wall: Uint8Array | null = null, lineImg: HTMLImageElement | null = null, wallFor = "";
const svgUrl = (s: Sketch, px: number) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${s.vb}" width="${px}" height="${px}"><rect x="-10" y="-10" width="130" height="130" fill="#fff"/>${s.inner}</svg>`);
function loadWall(s: Sketch) {
  if (wallFor === s.id && wall) return;
  wall = null; wallFor = s.id;
  const img = new Image();
  img.onload = () => {
    if (wallFor !== s.id) return;
    lineImg = img;
    const m = document.createElement("canvas"); m.width = 640; m.height = 640;
    const c = m.getContext("2d"); if (!c) return;
    c.drawImage(img, 0, 0, 640, 640);
    let d: Uint8ClampedArray;
    try { d = c.getImageData(0, 0, 640, 640).data; } catch { return; }
    const w = new Uint8Array(640 * 640);
    for (let i = 0; i < w.length; i++) { const r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2]; w[i] = r * 0.3 + g * 0.59 + b * 0.11 < 150 ? 1 : 0; }
    wall = w;
  };
  img.src = svgUrl(s, 640);
}
const hex = (h: string) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const hsl = (h: number) => `hsl(${Math.round(h) % 360} 90% 62%)`;
/** 채우기: 선으로 둘러싸인 칸을 한 번에 칠해요 */
function floodFill(c: CanvasRenderingContext2D, x: number, y: number, col: string) {
  if (!wall) return false;
  const W = 640, sx = Math.floor(x), sy = Math.floor(y);
  if (sx < 0 || sy < 0 || sx >= W || sy >= W || wall[sy * W + sx]) return false;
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
  if (k === "t") { G.tpl = v; G.view = "paint"; G.keep = false; ink = null; undo = []; sfx("pop"); say(`${skOf(v).n}${josa(skOf(v).n, "을/를").slice(skOf(v).n.length)} 색칠해 볼까?`); return paint(); }
  if (k === "c") { G.col = v; if (G.tool === "erase" || G.tool === "rainbow") G.tool = "brush"; sfx("tap"); return paint(); }
  if (k === "o") { G.tool = v; sfx("tap"); return paint(); }
  if (k === "s") { G.size = Number(v) || 10; if (G.tool === "fill") G.tool = "brush"; return paint(); }
  if (k === "x" && v === "pick") { G.view = "pick"; G.keep = false; ink = null; undo = []; return paint(); }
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
  img.src = svgUrl(skOf(G.tpl), 320);
}

// ───────── 공룡 박사 · 탈것 박사 (이름 맞히기 6번) ─────────
interface Card { pic: string; mini: string; n: string }
function guessPool(kind: GameKind): Card[] {
  if (kind === "dino") return DINO.map((d) => ({ pic: dinoPic(d.k, 230, "공룡"), mini: dinoPic(d.k, 44, d.n), n: d.n }));
  return VEH.map((v) => drawn(v)
    ? { pic: vehPic(v.p, 230, "탈것"), mini: vehPic(v.p, 44, v.n), n: v.n }
    : paintedEmoji(emojiKey(v.p))
      ? { pic: `<img class="veh pic gbigp" src="${paintedEmoji(emojiKey(v.p))}" width="170" height="170" alt="탈것" draggable="false">`, mini: `<img class="pic" src="${paintedEmoji(emojiKey(v.p))}" width="40" height="40" alt="${v.n}" draggable="false">`, n: v.n }
      : { pic: `<span class="gbig">${v.p}</span>`, mini: `<span class="gmini">${v.p}</span>`, n: v.n });
}
function guessOpts() {
  const a = G.rounds[G.r] as Card;
  const others = sh((G.all as Card[]).filter((c) => c.n !== a.n)).slice(0, 2).map((c) => c.n);
  G.opts = sh([a.n, ...others]); G.bad = []; G.who = rp(FRIENDS);
}
function initGuess() {
  const all = guessPool(G.kind);
  Object.assign(G, { all, rounds: sh(all).slice(0, 6), r: 0, busy: false, got: [] as string[] });
  guessOpts();
}
function guessHtml() {
  const a = G.rounds[Math.min(G.r, G.rounds.length - 1)] as Card;
  const what = G.kind === "dino" ? "공룡" : "탈것";
  return `<p class="gq">${josa(callName(G.who), "이/가")} 물어봐요. <b>이 ${what}</b>의 이름은 뭘까?</p>
    <div class="gpicbox">${a.pic}</div>
    <div class="gopts">${G.opts.map((o: string, i: number) => `<button class="gopt${G.bad.includes(i) ? " no" : ""}${G.busy && o === a.n ? " yes" : ""}" data-act="g" data-arg="q:${i}" ${G.bad.includes(i) ? 'aria-disabled="true"' : ""}>${o}</button>`).join("")}</div>
    <div class="gcol" aria-label="모은 ${what}">${G.rounds.map((c: Card, i: number) => `<span class="gslot${i < G.r ? " on" : ""}">${i < G.r ? c.mini : "?"}</span>`).join("")}</div>`;
}
function guessTap(i: number) {
  if (G.busy || G.bad.includes(i)) return;
  const a = G.rounds[G.r] as Card;
  if (G.opts[i] === a.n) {
    G.busy = true; sfx("pop"); say(`딩동댕! ${a.n}!`);
    paint();
    later(() => {
      if (!G) return;
      G.r++; G.busy = false;
      if (G.r >= G.rounds.length) { paint(); win(G.kind === "dino" ? "공룡 이름을 모두 맞혔어요! 공룡 박사님이에요!" : "탈것 이름을 모두 맞혔어요! 탈것 박사님이에요!"); return; }
      guessOpts(); paint();
    }, 1100);
    return;
  }
  G.bad.push(i); sfx("tap"); say("다시 골라 봐!");
  paint();
}


// ───────── 숫자 징검다리 (연못 연잎을 1→N 차례로) ─────────
function initNum() {
  const n = R(0, 1) ? 10 : 12;
  Object.assign(G, { n, order: sh([...Array(n).keys()].map((i) => i + 1)), next: 1, miss: -1 });
}
const PAD = (on: boolean) => `<svg viewBox="0 0 100 86" class="lily" aria-hidden="true"><path d="M50 43L92 30Q100 60 74 76Q50 90 24 78Q2 66 6 42Q12 14 44 8Z" fill="${on ? "#8fd16a" : "#b7e4c7"}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/><path d="M50 43L22 24M50 43L30 66M50 43L66 70M50 43L84 50" stroke="${on ? "#5aa64e" : "#8cc9a3"}" stroke-width="2.4" stroke-linecap="round"/></svg>`;
function numHtml() {
  const done = G.next > G.n;
  return `<p class="gq">${done ? "<b>건넜어요!</b> 🎉" : `<b>${G.next}번</b> 연잎을 밟아요!`}</p>
    <div class="nfield"><span class="nbank">${toyPic("flower", 26)} 출발</span><div class="ngrid">${G.order.map((v: number) => `<button class="nstone${v < G.next ? " on" : ""}${v === G.next - 1 ? " frog" : ""}${v === G.miss ? " nope" : ""}" data-act="g" data-arg="n:${v}">${PAD(v < G.next)}${v === G.next - 1 ? `<span class="nfrog">${toyPic("frog", 46)}</span>` : ""}<b>${v}</b></button>`).join("")}</div><span class="nbank">${toyPic("house", 26)} 도착</span></div>`;
}
function numTap(v: number) {
  if (v !== G.next) { G.miss = v; sfx("tap"); paint(); later(() => { if (G) { G.miss = -1; paint(); } }, 400); say(`${G.next}번 연잎을 찾아봐!`); return; }
  G.next++; sfx("pop"); paint();
  if (G.next > G.n) later(() => win(`1부터 ${G.n}까지 차례로 건넜어요! 숫자 박사!`), 600);
}

// ───────── 따라 하기 기억 (반짝이는 순서 따라 누르기 · 틀려도 다시 보여 줘요) ─────────
const SIMON_MAX = 5;
const PADS: [string, string][] = [["dog", "#ff8fb8"], ["cat", "#ffd23f"], ["bunny", "#7bd8c0"], ["bear", "#9fb8ff"]];
function initSimon() {
  Object.assign(G, { seq: [R(0, 3), R(0, 3)], len: 2, pos: 0, lit: -1, showing: true, msg: "잘 봐요! 👀" });
  later(showSeq, 700);
}
function showSeq() {
  if (!G || G.kind !== "simon") return;
  G.showing = true; G.pos = 0; G.msg = "잘 봐요! 👀"; paint();
  G.seq.slice(0, G.len).forEach((k: number, i: number) => {
    later(() => { if (!G) return; G.lit = k; sfx("pop"); paint(); }, i * 750);
    later(() => { if (!G) return; G.lit = -1; paint(); }, i * 750 + 480);
  });
  later(() => { if (!G) return; G.showing = false; G.msg = "이제 똑같이 눌러요! 👆"; paint(); }, G.len * 750 + 100);
}
function simonHtml() {
  return `<p class="gq">${G.msg}</p>
    <div class="spads${G.showing ? " showing" : ""}">${PADS.map(([k, c], i) => `<button class="spad${G.lit === i ? " lit" : ""}" style="--c:${c}" data-act="g" data-arg="p:${i}" aria-label="${TOYS[k].n}">${toyPic(k, 96)}</button>`).join("")}</div>
    <div class="sdots">${[...Array(SIMON_MAX)].map((_, i) => `<i class="${i < G.len - 1 ? "on" : ""}"></i>`).join("")}</div>`;
}
function simonTap(k: number) {
  if (G.showing) return;
  G.lit = k; paint(); later(() => { if (G && G.lit === k) { G.lit = -1; paint(); } }, 250);
  if (G.seq[G.pos] !== k) { sfx("tap"); say("괜찮아! 다시 보여 줄게!"); G.showing = true; later(showSeq, 900); return; }
  sfx("pop"); G.pos++;
  if (G.pos < G.len) return;
  if (G.len >= SIMON_MAX) { G.showing = true; later(() => win(`${SIMON_MAX}개 순서를 모두 기억했어요! 기억력 대장!`), 500); return; }
  G.len++; G.seq.push(R(0, 3)); G.showing = true; say("딩동댕! 하나 더!");
  later(showSeq, 1000);
}

// ───────── 그림자 짝 찾기 ─────────
function initShadow() {
  const rounds = sh(TOY_KEYS).slice(0, 6);
  Object.assign(G, { rounds, r: 0, busy: false });
  shadowOpts();
}
function shadowOpts() {
  const a = G.rounds[G.r];
  G.opts = sh([a, ...sh(TOY_KEYS.filter((e) => e !== a)).slice(0, 2)]); G.bad = [];
}
function shadowHtml() {
  const a = G.rounds[Math.min(G.r, G.rounds.length - 1)];
  return `<p class="gq">이 <b>그림자</b>의 주인은 누구일까요?</p>
    <div class="shbox${G.busy ? " lit" : ""}">${G.busy ? toyPic(a, 170) : toySil(a, 170)}</div>
    <div class="shopts">${G.opts.map((o: string, i: number) => `<button class="shopt${G.bad.includes(i) ? " no" : ""}${G.busy && o === a ? " yes" : ""}" data-act="g" data-arg="h:${i}" aria-label="${TOYS[o].n}">${toyPic(o, 78)}<small>${TOYS[o].n}</small></button>`).join("")}</div>`;
}
function shadowTap(i: number) {
  if (G.busy || G.bad.includes(i)) return;
  if (G.opts[i] === G.rounds[G.r]) {
    G.busy = true; sfx("pop"); say(`딩동댕! ${TOYS[G.rounds[G.r]].n}!`); paint();
    later(() => {
      if (!G) return;
      G.r++; G.busy = false;
      if (G.r >= G.rounds.length) { paint(); win("그림자 짝을 모두 찾았어요! 눈썰미 최고!"); return; }
      shadowOpts(); paint();
    }, 1000);
    return;
  }
  G.bad.push(i); sfx("tap"); say("다시 골라 봐!"); paint();
}

// ───────── 그림 퍼즐 (조각 두 개를 눌러 자리 바꾸기) ─────────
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
  return `<div class="pzsizes">${sizes}</div><p class="gq">${done ? `<b>${scName(G.key)}</b> 완성!` : "조각을 하나 누르고, <b>바꿀 자리</b>를 눌러요!"}</p>
    <div class="pzwrap"><div class="pzgrid${done ? " done" : ""}" style="--n:${n}">${(G.order as number[]).map((t, p) => {
      const cx = t % n, cy = Math.floor(t / n);
      return `<button class="pz pzimg${G.sel === p ? " sel" : ""}${t === p ? " ok" : ""}" data-act="g" data-arg="z:${p}" aria-label="조각 ${p + 1}" style="background-image:url(${u});background-size:${n * 100}% ${n * 100}%;background-position:${n > 1 ? (cx * 100) / (n - 1) : 0}% ${n > 1 ? (cy * 100) / (n - 1) : 0}%"></button>`;
    }).join("")}</div>
    <div class="pzpeek"><small>완성 그림</small><img src="${u}" width="96" height="96" alt="" class="pzthumb"></div></div>`;
}
function puzzleTap(p: number) {
  if (puzzleDone()) return;
  if (G.sel < 0) { G.sel = p; sfx("tap"); return paint(); }
  if (G.sel === p) { G.sel = -1; return paint(); }
  const o = G.order as number[];
  [o[G.sel], o[p]] = [o[p], o[G.sel]];
  G.sel = -1; G.moves++;
  sfx(o[p] === p ? "pop" : "tap");
  paint(); setStatus();
  if (puzzleDone()) { say(`${scName(G.key)} 그림을 완성했어요!`); later(() => win(`${G.moves}번 만에 그림 퍼즐 완성!`), 1100); }
}
