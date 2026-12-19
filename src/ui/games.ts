/**
 * 미니게임 11가지 (한 판 약 1분 · 실패 없음 · 끝나면 포인트 + 스티커)
 * 다른 그림 찾기 · 숨은 그림 찾기 · 그림 그리기 · 카드 짝 맞추기 · 풍선 터뜨리기 · 점 잇기 · 공룡 박사 · 탈것 박사
 * · 숫자 징검다리 · 따라 하기 · 그림자 짝 찾기
 * 놀이마다 탐험 지도를 일정 단계 깨야 열려요(game/unlock.ts)
 */
import { esc, rp, sh, R } from "../core/util";
import { st, get, saveLocal } from "../store";
import { saveMe } from "../api";
import { music, sfx } from "../core/sound";
import { say, hush } from "../core/speech";
import { emojify } from "./emoji";
import { confetti, clearFx } from "./fx";
import { giveRandomSticker, saveDrawing, GOAL, takeStkNews } from "../game/extras";
import { isGold } from "../data/stickers";
import { playMax, refillMin } from "../game/parent";
import { STK_BY } from "../data/stickers";
import { DINO, FRIENDS, VEH, drawn } from "../quiz/fun";
import { dinoArt, vehArt } from "../art/fun";
import { josa, callName } from "../core/hangul";
import { boxOpen, BOX_NEED, GAME_NEED, TK_BUY_NEED, TK_PRICE, gameOpen, needPlace } from "../game/unlock";
import { TK_MAX } from "../config";

export type GameKind = "spot" | "hidden" | "draw" | "memory" | "balloon" | "dots" | "dino" | "car" | "num" | "simon" | "shadow";
export const GAMES: [GameKind, string, string, string][] = [
  ["dino", "🦖", "공룡 박사", "공룡 이름을 맞혀요"],
  ["car", "🚒", "탈것 박사", "자동차·탈것 이름을 맞혀요"],
  ["spot", "🔍", "다른 그림 찾기", "두 그림에서 다른 곳을 찾아요"],
  ["hidden", "🕵️", "숨은 그림 찾기", "숨어 있는 그림 5개를 찾아요"],
  ["memory", "🃏", "카드 짝 맞추기", "같은 그림 카드를 찾아요"],
  ["balloon", "🎈", "풍선 터뜨리기", "30초 동안 풍선을 톡톡!"],
  ["dots", "✏️", "점 잇기", "숫자 순서대로 점을 이어요"],
  ["num", "🐸", "숫자 징검다리", "1부터 차례로 돌을 밟아 건너요"],
  ["simon", "🎹", "따라 하기 기억", "반짝이는 순서를 기억해 따라 눌러요"],
  ["shadow", "👤", "그림자 짝 찾기", "까만 그림자의 주인을 찾아요"],
  ["draw", "🎨", "그림 그리기", "색칠하고 갤러리에 저장해요 (티켓 없이, 놀이 기회 1번)"]
];
const REWARD = 20;

let G: any = null;
const timers: ReturnType<typeof setTimeout>[] = [];
const app = () => document.getElementById("app")!;
let onExit: () => void = () => {};
export const setGameExit = (f: () => void) => { onExit = f; };
export const gameState = () => G;

function clearTimers() { while (timers.length) { const t = timers.pop()!; clearTimeout(t); clearInterval(t); } }
const later = (f: () => void, ms: number) => { timers.push(setTimeout(f, ms)); };
const every = (f: () => void, ms: number) => { timers.push(setInterval(f, ms) as any); };

/** 게임 고르기 화면 */
/** tk: 티켓, left: 남은 놀이 기회, wait: 다음 기회까지 남은 밀리초 */
export function gamesMenu(tk: number, left = playMax(), wait = 0, pg = 99, pt = 0) {
  const PM = playMax();
  const mins = Math.max(1, Math.ceil(wait / 60_000));
  if (!boxOpen(pg)) return `<div class="card gmenu"><h2>🎮 놀이 상자 <small>🔒 잠겨 있어요</small></h2>
    <div class="restnote">🗺️ 탐험 지도 <b>${needPlace(BOX_NEED)}</b>를 통과하면 놀이 상자가 열려요!<br>공부 탐험을 먼저 시작해 볼까요?</div>
    <button class="pri big wide" data-act="adventure">🗺️ 공부 탐험 하러 가기</button>
    <div class="glist">${GAMES.map(([, ic, nm]) => `<button class="gbtn off lockd" aria-disabled="true"><span class="gi">${ic}</span><b>${nm}</b><small>🔒</small></button>`).join("")}</div></div>`;
  const buy = pg >= TK_BUY_NEED
    ? `<button class="tkbuy" data-act="buyTk" ${pt < TK_PRICE || tk >= TK_MAX ? 'disabled aria-disabled="true"' : ""}>🎟️ 티켓 사기 <b>${TK_PRICE}P</b>${tk >= TK_MAX ? " (가득 찼어요)" : ""}</button>`
    : `<p class="tiny">🔒 ${needPlace(TK_BUY_NEED)}를 통과하면 포인트로 티켓을 살 수 있어요</p>`;
  const unl = PM >= 999;
  const pips = unl ? "" : [...Array(Math.min(12, Math.max(PM, left)))].map((_, i) => `<i class="${i < left ? "on" : ""}"></i>`).join("");
  return `<div class="card gmenu"><h2>🎮 놀이 상자 <small>🎟️ 티켓 ${tk}장</small></h2>
    <div class="pchance"><b>⚡ 놀이 기회</b><span class="pips">${pips}</span><em>${unl ? "♾️ 무제한" : `${left}/${PM}`}</em></div>
    ${left <= 0 && !PM ? `<div class="restnote">👨‍👩‍👧 지금은 부모님이 놀이 상자를 쉬게 했어요.<br>공부 탐험을 하며 티켓을 모아 둘까요? 📚</div><button class="pri big wide" data-act="adventure">🗺️ 공부 탐험 하러 가기</button>`
      : left <= 0
      ? `<div class="restnote">⏰ 놀이 기회를 다 썼어요! <b>${mins}분 뒤</b>에 1번 다시 채워져요.<br>그동안 공부 탐험을 하면 티켓을 모을 수 있어요 📚</div><button class="pri big wide" data-act="adventure">🗺️ 공부 탐험 하러 가기</button>`
      : `<p class="sub">${tk ? "하고 싶은 놀이를 골라요! (티켓 1장)" : `티켓은 <b>2단계</b>를 하면 1장, <b>오늘의 목표(${GOAL}단계)</b>를 하면 1장, 100점·레벨 업·지역 클리어 이벤트 때 1장 받아요(하루 최대 3장).`}</p>`}
    <p class="tiny">${unl ? "부모님이 놀이 횟수를 무제한으로 정했어요." : PM ? `놀이는 한 번에 ${PM}번까지 할 수 있고, ${refillMin() ? `${refillMin()}분마다 1번씩` : "쓰자마자 바로"} 다시 채워져요.` : "놀이 횟수는 부모님 메뉴에서 정해요."}</p>
    ${buy}
    <div class="glist">${[...GAMES].sort((a, b) => Number(!gameOpen(a[0], pg)) - Number(!gameOpen(b[0], pg)) || (GAME_NEED[a[0]] - GAME_NEED[b[0]]) * Number(!gameOpen(a[0], pg))).map(([k, ic, nm, d]) => {
      if (!gameOpen(k, pg)) return `<button class="gbtn off lockd" data-act="glock" data-arg="${k}" aria-disabled="true"><span class="gi">${ic}</span><b>${nm}</b><small>🔒 ${needPlace(GAME_NEED[k])} 통과하면 열려요</small></button>`;
      const free = k === "draw", off = left <= 0 || (!free && tk <= 0);
      return `<button class="gbtn${off ? " off" : ""}" data-act="gstart" data-arg="${k}" ${off ? 'aria-disabled="true"' : ""}><span class="gi">${ic}</span><b>${nm}</b><small>${d}</small>${free ? '<em class="free">무료</em>' : ""}</button>`;
    }).join("")}</div></div>`;
}

/** 게임 시작(티켓은 main 에서 확인) */
export function startGame(kind: GameKind) {
  clearTimers(); hush(); clearFx();
  st.hold = true;
  music("fun");
  G = { kind, t0: Date.now(), done: false };
  ({ spot: initSpot, hidden: initHidden, draw: initDraw, memory: initMemory, balloon: initBalloon, dots: initDots, dino: initGuess, car: initGuess, num: initNum, simon: initSimon, shadow: initShadow } as Record<GameKind, () => void>)[kind]();
  paint();
  const intro: Record<GameKind, string> = {
    spot: "위아래 그림에서 다른 곳을 찾아봐!", hidden: "숨어 있는 그림을 찾아봐!", draw: "멋진 그림을 그려 볼까?",
    memory: "같은 그림 카드 두 장을 찾아봐!", balloon: "풍선을 톡톡 터뜨려 봐!", dots: "1번부터 차례대로 점을 이어 봐!",
    dino: "공룡 박사 놀이! 공룡 이름을 맞혀 봐!", car: "탈것 박사 놀이! 자동차 이름을 맞혀 봐!",
    num: "개구리가 1부터 차례로 돌을 밟고 건너가요!", simon: "반짝이는 순서를 잘 보고 똑같이 눌러 봐!", shadow: "까만 그림자는 누구일까? 주인을 찾아 봐!"
  };
  say(intro[kind]);
}

export function exitGame() { clearTimers(); G = null; st.hold = false; music("home"); onExit(); }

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
  }
  app().innerHTML = emojify(`<div class="game g-${G.kind}"><div class="gtop"><span class="chip">${ic} ${nm}</span><span class="chip gst" id="gst">${status()}</span><button class="ghost gx" data-act="gquit" aria-label="그만하기">✕</button></div>${body}</div>`);
  if (G.kind === "draw") mountCanvas();
}
function status() {
  switch (G.kind as GameKind) {
    case "spot": return `찾은 곳 ${G.found.length}/${G.diff.length}`;
    case "hidden": return `찾은 그림 ${G.found.length}/${G.targets.length}`;
    case "memory": return `짝 ${G.matched.length / 2}/${G.cards.length / 2}`;
    case "balloon": return `🎈 ${G.popped}개 · ${Math.max(0, Math.ceil((G.end - Date.now()) / 1000))}초`;
    case "dots": return `${Math.min(G.next, G.pts.length)}/${G.pts.length}`;
    case "draw": return "마음껏 그려요";
    case "dino": case "car": return `맞힌 것 ${G.r}/${G.rounds.length}`;
    case "num": return `${Math.min(G.next - 1, G.n)}/${G.n}`;
    case "simon": return `${G.len}/${SIMON_MAX}개 기억`;
    case "shadow": return `찾은 짝 ${G.r}/${G.rounds.length}`;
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
  const sid = giveRandomSticker(p), news = takeStkNews(), gold = isGold(sid);
  saveLocal(); saveMe().catch(() => {});
  sfx("fanfare");
  const s = STK_BY[sid];
  later(() => {
    app().innerHTML = emojify(`${confetti(40)}<div class="result gwin">
      <div class="cong">🎉 놀이 완성! 🎉</div>
      ${extra ? `<p class="msg">${extra}</p>` : ""}
      <div class="stkwin"><span class="stkbig${gold ? " gold" : ""}">${s[1]}</span><b>${gold ? "✨ 반짝 " : ""}${esc(s[2])} 스티커를 받았어요!</b></div>
      ${news.map((l) => `<p class="msg">${l}</p>`).join("")}
      <div class="pts">💰 +${REWARD}P</div>
      <button class="pri big wide" data-act="book">📒 스티커북 보기</button>
      <button class="wide" data-act="games">🎮 다른 놀이 하기</button>
      <button class="ghost wide" data-act="gquit">🏠 놀이터로</button>
    </div>`);
    say(`우와! ${gold ? "반짝 " : ""}${s[2]} 스티커를 받았어요!`);
  }, 700);
}

/** 화면 동작 */
export function gAct(arg: string) {
  if (!G || G.done) return;
  const [k, v] = [arg.split(":")[0], arg.split(":").slice(1).join(":")];
  const n = Number(v);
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
  }
}

// ───────── 다른 그림 찾기 ─────────
const THEMES = [
  ["🐟", "🐠", "🐙", "🦀", "🐚", "🐬", "🐳", "🦑", "🦞", "🐡", "🦐", "⭐"],
  ["🍎", "🍌", "🍇", "🍓", "🍑", "🍒", "🍋", "🍉", "🥝", "🍍", "🥕", "🌽"],
  ["🌸", "🌻", "🌷", "🍀", "🌵", "🍄", "🌳", "🦋", "🐝", "🐞", "🐌", "🌈"],
  ["🚗", "🚌", "🚓", "🚑", "🚒", "🚲", "✈️", "🚀", "🚂", "🚁", "⛵", "🛸"]
];
function initSpot() {
  const th = rp(THEMES);
  const a = [...Array(16)].map(() => rp(th));
  const nd = R(3, 5), diff = sh([...Array(16).keys()]).slice(0, nd).sort((x, y) => x - y);
  const b = a.slice();
  for (const i of diff) b[i] = rp(th.filter((e) => e !== a[i]));
  Object.assign(G, { a, b, diff, found: [] as number[], hint: -1 });
  later(() => { if (G?.kind === "spot" && !G.done) { G.hint = G.diff.find((i: number) => !G.found.includes(i)); paint(); } }, 30000);
}
function spotHtml() {
  const panel = (arr: string[], side: string) => `<div class="spanel ${side}">${arr.map((e, i) => `<button class="scell${G.found.includes(i) ? " found" : ""}${G.hint === i ? " hint" : ""}" data-act="g" data-arg="c:${i}">${e}</button>`).join("")}</div>`;
  return `<p class="gq">위·아래 그림에서 <b>다른 곳 ${G.diff.length}군데</b>를 찾아 눌러요!</p><div class="spots">${panel(G.a, "pa")}${panel(G.b, "pb")}</div><p class="tiny">30초가 지나면 힌트가 반짝여요 ✨</p>`;
}
function spotTap(i: number) {
  if (G.found.includes(i)) return;
  if (G.diff.includes(i)) {
    G.found.push(i); sfx("pop");
    if (G.hint === i) G.hint = -1;
    paint();
    if (G.found.length === G.diff.length) win("다른 곳을 모두 찾았어요! 눈이 반짝반짝!");
  } else {
    sfx("tap");
    document.querySelectorAll(`.scell[data-arg="c:${i}"]`).forEach((e) => { e.classList.remove("nope"); void (e as HTMLElement).offsetWidth; e.classList.add("nope"); });
  }
}

// ───────── 숨은 그림 찾기 ─────────
const HID_POOL = ["🍎", "⭐", "🎈", "🐟", "🍦", "🔑", "🧦", "🎁", "🐞", "🍄", "🦋", "🌙", "🍩", "⚽", "🧸", "🖍️", "🐥", "🍓", "🎀", "🔔", "🍪", "🐢", "🚗", "✏️", "🌼", "🥕", "🎵", "🐙"];
function initHidden() {
  const pool = sh(HID_POOL);
  const targets = pool.slice(0, 5), noise = pool.slice(5);
  const items: { e: string; x: number; y: number; r: number; s: number; t: number }[] = [];
  // 겹치지 않게 칸을 나눠 흩뿌려요(6×6)
  const cells = sh([...Array(36).keys()]);
  cells.forEach((c, k) => {
    const t = k < 5 ? k : -1;
    const e = t >= 0 ? targets[t] : noise[k % noise.length];
    items.push({ e, x: (c % 6) * 16.6 + R(1, 7), y: Math.floor(c / 6) * 16.6 + R(1, 7), r: R(-40, 40), s: t >= 0 ? R(72, 88) / 100 : R(80, 120) / 100, t });
  });
  Object.assign(G, { targets, items, found: [] as number[], hint: -1 });
  later(() => { if (G?.kind === "hidden" && !G.done) { G.hint = [0, 1, 2, 3, 4].find((t) => !G.found.includes(t)); paint(); } }, 30000);
}
function hiddenHtml() {
  return `<p class="gq">아래 그림 <b>5개</b>가 숨어 있어요. 찾아서 눌러요!</p>
    <div class="hfield">${G.items.map((it: any, i: number) => `<button class="hit${it.t >= 0 && G.found.includes(it.t) ? " found" : ""}${it.t >= 0 && G.hint === it.t ? " hint" : ""}" style="left:${it.x.toFixed(1)}%;top:${it.y.toFixed(1)}%;--r:${it.r}deg;--s:${it.s}" data-act="g" data-arg="i:${i}">${it.e}</button>`).join("")}</div>
    <div class="htargets">${G.targets.map((e: string, t: number) => `<span class="ht${G.found.includes(t) ? " ok" : ""}">${e}${G.found.includes(t) ? "<i>✔</i>" : ""}</span>`).join("")}</div>`;
}
function hiddenTap(i: number) {
  const it = G.items[i];
  if (!it) return;
  if (it.t >= 0 && !G.found.includes(it.t)) {
    G.found.push(it.t); sfx("pop");
    if (G.hint === it.t) G.hint = -1;
    paint();
    if (G.found.length === G.targets.length) win("숨은 그림을 모두 찾았어요! 명탐정이에요!");
  } else sfx("tap");
}

// ───────── 카드 짝 맞추기 ─────────
function initMemory() {
  const e = sh(["🐶", "🐱", "🐰", "🐼", "🦁", "🐸", "🐧", "🦄", "🐙", "🦋"]).slice(0, 6);
  Object.assign(G, { cards: sh([...e, ...e]), open: [] as number[], matched: [] as number[], busy: false, moves: 0 });
}
function memoryHtml() {
  return `<p class="gq">카드를 두 장씩 뒤집어 <b>같은 그림</b>을 찾아요!</p>
    <div class="mgrid">${G.cards.map((c: string, i: number) => {
      const up = G.open.includes(i) || G.matched.includes(i);
      return `<button class="mcard${up ? " up" : ""}${G.matched.includes(i) ? " ok" : ""}" data-act="g" data-arg="m:${i}" aria-label="${up ? c : "카드"}"><span class="back">⭐</span><span class="front">${c}</span></button>`;
    }).join("")}</div>`;
}
function memoryTap(i: number) {
  if (G.busy || G.open.includes(i) || G.matched.includes(i)) return;
  G.open.push(i); sfx("tap");
  if (G.open.length === 2) {
    G.moves++;
    const [a, b] = G.open;
    if (G.cards[a] === G.cards[b]) {
      G.matched.push(a, b); G.open = []; sfx("pop");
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

// ───────── 풍선 터뜨리기 ─────────
const BCOL = ["#ff5c8a", "#4cc9f0", "#ffd23f", "#52b788", "#9b6bff", "#ff9f1c"];
function initBalloon() {
  Object.assign(G, { popped: 0, end: Date.now() + 30000, id: 0 });
  every(spawn, 650);
  every(() => { setStatus(); if (Date.now() >= G.end) { win(`풍선을 ${G.popped}개나 터뜨렸어요!`); } }, 250);
  later(spawn, 100);
}
const balloonSvg = (c: string) => `<svg viewBox="0 0 60 84" width="64" height="90" aria-hidden="true"><path d="M30 64Q28 74 34 84" stroke="#888" stroke-width="1.4" fill="none"/><ellipse cx="30" cy="30" rx="24" ry="29" fill="${c}"/><path d="M26 58L34 58L30 64Z" fill="${c}"/><ellipse cx="21" cy="19" rx="6" ry="9" fill="#fff" fill-opacity=".45" transform="rotate(-20 21 19)"/></svg>`;
function balloonHtml() { return `<p class="gq">올라가는 풍선을 <b>톡톡</b> 눌러 터뜨려요!</p><div class="bfield" id="bfield"></div>`; }
function spawn() {
  const f = document.getElementById("bfield");
  if (!f || !G || G.done) return;
  const id = ++G.id, el = document.createElement("button");
  el.className = "bal"; el.dataset.act = "g"; el.dataset.arg = "b:" + id;
  el.style.left = R(2, 78) + "%"; el.style.animationDuration = (R(42, 60) / 10).toFixed(1) + "s";
  el.innerHTML = balloonSvg(rp(BCOL));
  el.addEventListener("animationend", () => el.remove());
  f.appendChild(el);
}
function balloonTap(id: number) {
  const el = document.querySelector(`.bal[data-arg="b:${id}"]`) as HTMLElement | null;
  if (!el || el.classList.contains("pop")) return;
  el.classList.add("pop"); G.popped++; sfx("pop"); setStatus();
  setTimeout(() => el.remove(), 260);
}

// ───────── 점 잇기 ─────────
const DOTS: [string, string, [number, number][]][] = [
  ["⭐", "별", [[50, 6], [62, 36], [94, 38], [69, 58], [78, 90], [50, 72], [22, 90], [31, 58], [6, 38], [38, 36]]],
  ["💗", "하트", [[50, 30], [62, 14], [80, 10], [94, 24], [92, 44], [72, 68], [50, 90], [28, 68], [8, 44], [6, 24], [20, 10], [38, 14]]],
  ["🏠", "집", [[18, 90], [18, 46], [50, 12], [82, 46], [82, 90], [60, 90], [60, 64], [40, 64], [40, 90]]],
  ["🐟", "물고기", [[8, 50], [30, 26], [58, 22], [80, 40], [96, 24], [92, 50], [96, 76], [80, 60], [58, 78], [30, 74]]],
  ["⛵", "돛단배", [[50, 8], [50, 62], [86, 62], [72, 84], [28, 84], [14, 62], [40, 62], [42, 16], [18, 54], [40, 52]]]
];
function initDots() {
  const [e, nm, pts] = rp(DOTS);
  Object.assign(G, { e, nm, pts, next: 1 });
}
function dotsHtml() {
  const pts: [number, number][] = G.pts, done = G.next > pts.length;
  const line = pts.slice(0, Math.min(G.next, pts.length)).map((p) => p.join(" ")).join("L");
  return `<p class="gq">${done ? `<b>${G.nm}</b>${josa(G.nm, "이/가").slice(G.nm.length)} 나타났어요!` : `<b>${G.next}번</b> 점을 눌러요!`}</p>
    <div class="dwrap"><svg viewBox="-6 -6 112 112" class="dsvg${done ? " done" : ""}">
      ${done ? `<path d="M${pts.map((p) => p.join(" ")).join("L")}Z" class="dfill"/>` : ""}
      ${line ? `<path d="M${line}${done ? "Z" : ""}" class="dline"/>` : ""}
      ${pts.map((p, i) => [p, i] as const).sort((a, b) => (a[1] + 1 === G.next ? 1 : 0) - (b[1] + 1 === G.next ? 1 : 0)).map(([p, i]) => `<g class="dp${i + 1 < G.next ? " on" : ""}${i + 1 === G.next ? " nx" : ""}" data-act="g" data-arg="d:${i + 1}"><circle cx="${p[0]}" cy="${p[1]}" r="7" class="dhit"/><circle cx="${p[0]}" cy="${p[1]}" r="3.2"/><text x="${p[0]}" y="${p[1] - 5.5}">${i + 1}</text></g>`).join("")}
    </svg>${done ? `<span class="dreveal">${G.e}</span>` : ""}</div>`;
}
function dotsTap(n: number) {
  if (n !== G.next) { sfx("tap"); return; }
  G.next++; sfx("pop");
  if (G.next > G.pts.length) { paint(); later(() => win(`${G.nm} 그림을 완성했어요!`), 900); return; }
  paint();
}

// ───────── 그림 그리기 ─────────
const PENS = ["#e63946", "#ff9f1c", "#ffd23f", "#52b788", "#3a86ff", "#9b6bff", "#ff8fb8", "#2b2d42"];
const TEMPLATES: [string, string][] = [
  ["별", `<path d="M50 6L62 36L94 38L69 58L78 90L50 72L22 90L31 58L6 38L38 36Z"/>`],
  ["고양이", `<path d="M22 30L28 8L42 22Q50 20 58 22L72 8L78 30Q86 42 84 58Q80 86 50 88Q20 86 16 58Q14 42 22 30Z"/><circle cx="38" cy="50" r="4"/><circle cx="62" cy="50" r="4"/><path d="M46 60L50 64L54 60M50 64V68Q44 72 40 68M50 68Q56 72 60 68M10 58H30M12 66L30 62M90 58H70M88 66L70 62"/>`],
  ["집", `<path d="M14 46L50 12L86 46"/><path d="M22 40V90H78V40"/><path d="M42 90V64H58V90"/><path d="M28 50H40V60H28ZM60 50H72V60H60Z"/><path d="M64 26V16H72V34"/>`],
  ["물고기", `<path d="M10 50Q34 18 64 30Q78 36 82 50Q78 64 64 70Q34 82 10 50Z"/><path d="M82 50L96 34V66Z"/><circle cx="28" cy="46" r="3"/><path d="M44 36Q52 50 44 64M56 36Q64 50 56 64"/>`],
  ["꽃", `<circle cx="50" cy="40" r="10"/><circle cx="50" cy="18" r="11"/><circle cx="71" cy="34" r="11"/><circle cx="63" cy="58" r="11"/><circle cx="37" cy="58" r="11"/><circle cx="29" cy="34" r="11"/><path d="M50 69V96M50 86Q36 78 28 84Q38 92 50 90M50 80Q64 70 72 76Q62 86 50 84"/>`],
  ["자동차", `<path d="M8 66V52Q8 46 14 46H26L36 30H66L78 46H88Q94 46 94 52V66Z"/><circle cx="28" cy="70" r="9"/><circle cx="74" cy="70" r="9"/><path d="M40 34H50V46H32ZM54 34H64L74 46H54Z"/>`]
];
function initDraw() { Object.assign(G, { tpl: R(0, TEMPLATES.length - 1), col: PENS[0], size: 10, erase: false, saved: false }); }
function drawHtml() {
  return `<p class="gq">색을 골라 <b>${TEMPLATES[G.tpl][0]}</b> 그림을 색칠해요!</p>
    <div class="dpad"><canvas id="dcv" width="640" height="640" aria-label="그림판"></canvas><svg viewBox="0 0 100 100" class="tpl" aria-hidden="true">${TEMPLATES[G.tpl][1]}</svg></div>
    <div class="pens">${PENS.map((c) => `<button class="pen${!G.erase && G.col === c ? " on" : ""}" style="--c:${c}" data-act="g" data-arg="c:${c}" aria-label="색"></button>`).join("")}<button class="pen er${G.erase ? " on" : ""}" data-act="g" data-arg="e:1" aria-label="지우개">🧽</button></div>
    <div class="sizes">${[5, 10, 20].map((s) => `<button class="sz${G.size === s ? " on" : ""}" data-act="g" data-arg="s:${s}" aria-label="굵기 ${s}"><i style="width:${s * 0.9 + 4}px;height:${s * 0.9 + 4}px"></i></button>`).join("")}
      <button class="ghost" data-act="g" data-arg="t:next">🖼️ 다른 그림</button><button class="ghost" data-act="g" data-arg="x:clear">🗑️ 지우기</button></div>
    <button class="pri big wide" data-act="g" data-arg="x:save">💾 다 그렸어요! 갤러리에 저장</button>
    <p class="tiny">그림은 이 기기 갤러리에만 저장돼요 (서버로 보내지 않아요)</p>`;
}
let ink: ImageData | null = null;
function mountCanvas() {
  const cv = document.getElementById("dcv") as HTMLCanvasElement | null;
  if (!cv) return;
  const c = cv.getContext("2d");
  if (!c) return;
  if (ink && G.keep) c.putImageData(ink, 0, 0); else { c.fillStyle = "#fff"; c.fillRect(0, 0, 640, 640); }
  G.keep = true;
  let last: [number, number] | null = null, pid = -1;
  const pos = (e: PointerEvent): [number, number] => { const r = cv.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * 640, ((e.clientY - r.top) / r.height) * 640]; };
  const dot = (a: [number, number], b: [number, number]) => {
    c.strokeStyle = G.erase ? "#fff" : G.col; c.lineWidth = G.size * (G.erase ? 3 : 2); c.lineCap = "round"; c.lineJoin = "round";
    c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke();
  };
  cv.addEventListener("pointerdown", (e) => { e.preventDefault(); pid = e.pointerId; try { cv.setPointerCapture(e.pointerId); } catch { /* */ } last = pos(e); dot(last, last); });
  cv.addEventListener("pointermove", (e) => { if (!last || e.pointerId !== pid) return; const p = pos(e); dot(last, p); last = p; });
  const up = () => { if (last) { last = null; ink = c.getImageData(0, 0, 640, 640); } };
  cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
}
function drawAct(k: string, v: string) {
  if (k === "c") { G.col = v; G.erase = false; sfx("tap"); return paint(); }
  if (k === "e") { G.erase = true; sfx("tap"); return paint(); }
  if (k === "s") { G.size = Number(v) || 10; return paint(); }
  if (k === "t") { G.tpl = (G.tpl + 1) % TEMPLATES.length; G.keep = false; ink = null; return paint(); }
  if (k === "x" && v === "clear") { G.keep = false; ink = null; return paint(); }
  if (k === "x" && v === "save") return saveArt();
}
/** 색칠 + 밑그림을 한 장으로 합쳐서 갤러리에 */
function saveArt() {
  const cv = document.getElementById("dcv") as HTMLCanvasElement | null;
  if (!cv || G.saving) return;
  G.saving = true;
  const out = document.createElement("canvas"); out.width = 320; out.height = 320;
  const c = out.getContext("2d")!;
  c.drawImage(cv, 0, 0, 320, 320);
  const svgTxt = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="320" height="320"><g fill="none" stroke="#2b2d42" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${TEMPLATES[G.tpl][1]}</g></svg>`;
  const img = new Image();
  const done = () => {
    let url = "";
    try { url = out.toDataURL("image/jpeg", 0.8); } catch { /* */ }
    if (url) saveDrawing(st.me!, url);
    ink = null;
    win("멋진 그림이 갤러리에 저장됐어요!");
  };
  img.onload = () => { try { c.drawImage(img, 0, 0, 320, 320); } catch { /* */ } done(); };
  img.onerror = done;
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgTxt);
}

// ───────── 공룡 박사 · 탈것 박사 (이름 맞히기 6번) ─────────
interface Card { pic: string; mini: string; n: string }
function guessPool(kind: GameKind): Card[] {
  if (kind === "dino") return DINO.map((d) => ({ pic: dinoArt(d.k, 230, "공룡"), mini: dinoArt(d.k, 44, d.n), n: d.n }));
  return VEH.map((v) => drawn(v)
    ? { pic: vehArt(v.p, 230, "탈것"), mini: vehArt(v.p, 44, v.n), n: v.n }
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

// ───────── 숫자 징검다리 (1→N 차례로 밟기) ─────────
function initNum() {
  const n = R(0, 1) ? 10 : 12;
  Object.assign(G, { n, order: sh([...Array(n).keys()].map((i) => i + 1)), next: 1, miss: -1 });
}
function numHtml() {
  const done = G.next > G.n;
  return `<p class="gq">${done ? "<b>건넜어요!</b> 🎉" : `<b>${G.next}번</b> 돌을 밟아요!`}</p>
    <div class="nfield"><span class="nbank">🌿 출발</span><div class="ngrid">${G.order.map((v: number) => `<button class="nstone${v < G.next ? " on" : ""}${v === G.next - 1 ? " frog" : ""}${v === G.miss ? " nope" : ""}" data-act="g" data-arg="n:${v}">${v === G.next - 1 ? "🐸" : ""}<b>${v}</b></button>`).join("")}</div><span class="nbank">🏁 도착</span></div>`;
}
function numTap(v: number) {
  if (v !== G.next) { G.miss = v; sfx("tap"); paint(); later(() => { if (G) { G.miss = -1; paint(); } }, 400); say(`${G.next}번 돌을 찾아봐!`); return; }
  G.next++; sfx("pop"); paint();
  if (G.next > G.n) later(() => win(`1부터 ${G.n}까지 차례로 건넜어요! 숫자 박사!`), 600);
}

// ───────── 따라 하기 기억 (반짝이는 순서 따라 누르기 · 틀려도 다시 보여 줘요) ─────────
const SIMON_MAX = 5;
const PADS: [string, string][] = [["🐶", "#ff8fb8"], ["🐱", "#ffd23f"], ["🐰", "#7bd8c0"], ["🐻", "#9fb8ff"]];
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
    <div class="spads${G.showing ? " showing" : ""}">${PADS.map(([e, c], i) => `<button class="spad${G.lit === i ? " lit" : ""}" style="--c:${c}" data-act="g" data-arg="p:${i}">${e}</button>`).join("")}</div>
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
const SHADOW_POOL = ["🐘", "🦒", "🐇", "🦋", "🐢", "🦀", "🐌", "🦉", "🐬", "🦕", "✈️", "🚲", "☂️", "🎸", "🍐", "🍄", "🐓", "🦔", "🐿️", "🦩", "🐪", "🦘", "🚁", "⚓"];
function initShadow() {
  const rounds = sh(SHADOW_POOL).slice(0, 6);
  Object.assign(G, { rounds, r: 0, busy: false });
  shadowOpts();
}
function shadowOpts() {
  const a = G.rounds[G.r];
  G.opts = sh([a, ...sh(SHADOW_POOL.filter((e) => e !== a)).slice(0, 2)]); G.bad = [];
}
function shadowHtml() {
  const a = G.rounds[Math.min(G.r, G.rounds.length - 1)];
  return `<p class="gq">이 <b>그림자</b>의 주인은 누구일까요?</p>
    <div class="shbox${G.busy ? " lit" : ""}"><span class="shsil">${a}</span></div>
    <div class="shopts">${G.opts.map((o: string, i: number) => `<button class="shopt${G.bad.includes(i) ? " no" : ""}${G.busy && o === a ? " yes" : ""}" data-act="g" data-arg="h:${i}">${o}</button>`).join("")}</div>`;
}
function shadowTap(i: number) {
  if (G.busy || G.bad.includes(i)) return;
  if (G.opts[i] === G.rounds[G.r]) {
    G.busy = true; sfx("pop"); say("딩동댕! 짝을 찾았어요!"); paint();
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
