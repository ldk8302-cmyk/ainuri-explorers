/**
 * 🎪 오락실 놀이 다섯 가지(전체 화면) — 비눗방울 · 두더지 · 과일 받기 · 강아지 달리기 · 숲속 음악대
 * 그림은 모두 이미 그린 그림책 그림, 음악대 소리는 실제 악기 녹음(docs/inst.md)이에요.
 * 실패는 없어요: 시간이 다 되면 별 1~3개와 내 최고 기록을 보여 줘요.
 */
import { cheer } from "../data/cheer";
import { R, rp } from "../core/util";
import { sfx, instrument, prepInst } from "../core/sound";
import { say } from "../core/speech";
import { emojify } from "./emoji";
import { st } from "../store";

export type ArcKind = "bubble" | "mole" | "catch" | "run" | "band";
export const ARCS: ArcKind[] = ["bubble", "mole", "catch", "run", "band"];
interface Host { later: (f: () => void, ms: number) => void; win: (extra: string) => void; alive: () => boolean }

const LS = { get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* */ } } };
const Q = (p: string) => `art/quest/${p}.webp`, IT = (k: string) => `art/items/it-${k}.webp`, EM = (k: string) => `art/emoji/${k}.webp`;
/** 놀이마다: 이름 · 배경 · 시간(초) · 별 2개 · 별 3개 점수 */
export const ARC: Record<ArcKind, { n: string; bg: string; sec: number; s2: number; s3: number; how: string }> = {
  bubble: { n: "비눗방울 팡팡", bg: Q("sea/under"), sec: 40, s2: 18, s3: 32, how: "방울을 톡! 바다 친구를 꺼내 줘요" },
  mole: { n: "두더지 까꿍", bg: Q("farm/hill"), sec: 40, s2: 14, s3: 26, how: "까꿍! 두더지를 톡톡 눌러요" },
  catch: { n: "과일 받기", bg: Q("yum/forest"), sec: 40, s2: 14, s3: 26, how: "바구니를 밀어 과일을 받아요" },
  run: { n: "강아지 달리기", bg: Q("rainbow/rainhill"), sec: 40, s2: 14, s3: 26, how: "화면을 톡! 폴짝 뛰어넘어요" },
  band: { n: "숲속 음악대", bg: "art/scenes/sc-pz-concert.webp", sec: 0, s2: 3, s3: 5, how: "연주를 잘 듣고 똑같이 눌러요" }
};
const SEA = ["sea/octopus", "sea/starfish", "sea/crab", "sea/turtle", "sea/whale", "sea/bturtle"].map(Q).concat(["1f41f", "1f420", "1f433", "1f427", "1f980"].map(EM));
const FRUIT = ["1f34a", "1f34b", "1f34c", "1f351", "1f352", "1f353", "1f347", "1f349", "1f345"].map(EM).concat(IT("apple"));
const GERM = ["yum/germ-a", "yum/germ-b", "yum/germ-c"].map(Q);
const COVER = ["farm/bush", "farm/hay", "farm/bush", "farm/crate", "farm/bush", "farm/basket"].map(Q);
const PAL: [string, string][] = [[Q("farm/chick"), "병아리"], [Q("farm/lamb"), "아기 양"], [Q("farm/piglet"), "아기 돼지"]];
const BLOCK: [string, number, number][] = [[Q("farm/bush"), 0.9, 0.79], [Q("farm/hay"), 0.95, 0.78], [Q("farm/crate"), 0.8, 0.61], [Q("sea/rock"), 0.8, 0.62]]; // 그림, 너비, 높이(강아지 키에 견주어)
/** 강아지 동작: 달리기 3장 · 폴짝 · 아이쿠(같은 크기, 발바닥 높이를 맞춰 둔 그림) */
const DOGS = ["run1", "run2", "run3", "jump", "oops"].map((k) => `${import.meta.env.BASE_URL}art/playroom/dog-${k}.webp`);
const BEAR = Q("yum/bear"), BEARSAD = Q("yum/bear-sad"), BASKET = Q("market/mk-basket"), STAR = IT("star");
const MOLE = Q("mine/mole"), WOW = Q("mine/mole-wow"), GOLD = Q("mine/mole-gold");
/** 음악대: 장면 그림 속 연주자 자리(%)와 진짜 악기 소리 */
export const BAND: [string, string, number, number, number, string][] = [
  ["여우", "기타", 42, 48, 17, "note:guitar:55"], ["다람쥐", "바이올린", 69, 53, 13.5, "note:violin:67"], ["병아리", "트럼펫", 29.5, 17, 9.5, "note:trumpet:60"],
  ["부엉이", "실로폰", 12.5, 65.5, 10.5, "note:xylo:72"], ["붉은 새", "북", 82, 69.5, 10.5, "hit:kung"], ["파랑새", "피리", 81.5, 27, 11, "note:recorder:74"]
];
const BAND_MAX = 6;

type Sp = { el: HTMLElement; x: number; y: number; vx: number; vy: number; w: number; h: number; k: string; t: number; dead?: boolean; a?: number };
interface Hole { el: HTMLElement; im: HTMLImageElement; s: 0 | 1 | 2; t: number; dur: number; k: "mole" | "gold" | "pal"; nm: string; up: number }
export interface Arc {
  kind: ArcKind; left: number; score: number; combo: number; on: boolean; over: boolean; sp: Sp[]; next: number; id: number;
  holes: Hole[]; bx: number; to: number; daze: number; dy: number; vy: number; jumps: number; off: number; seq: number[]; len: number; pos: number; showing: boolean; miss: number;
}
let A: Arc | null = null, host: Host, raf = 0, W = 0, H = 0, off: (() => void)[] = [];
export const arcState = () => A;
const $ = (id: string) => document.getElementById(id);
const bestKey = (k: ArcKind) => `kk-arc-${st.me || ""}-${k}`;
export const arcBest = (k: ArcKind) => Number(LS.get(bestKey(k))) || 0;
export const arcStars = (k: ArcKind, n: number) => (n >= ARC[k].s3 ? 3 : n >= ARC[k].s2 ? 2 : 1);

export function initArc(kind: ArcKind, h: Host) {
  leaveArc(); host = h;
  A = { kind, left: ARC[kind].sec, score: 0, combo: 0, on: false, over: false, sp: [], next: 0.2, id: 0, holes: [], bx: 0.5, to: 0.5, daze: 0, dy: 0, vy: 0, jumps: 0, off: 0, seq: [], len: 2, pos: 0, showing: true, miss: 0 };
  const pre: Record<ArcKind, string[]> = { bubble: SEA, mole: [MOLE, WOW, GOLD, ...PAL.map((p) => p[0])], catch: [...FRUIT, ...GERM, BEARSAD], run: BLOCK.map((b) => b[0]), band: [] };
  try { for (const u of [...pre[kind], STAR]) new Image().src = u; } catch { /* */ }
  if (kind === "band") prepInst(BAND.map((b) => b[5]));
}
export function leaveArc() { if (raf) cancelAnimationFrame(raf); raf = 0; for (const f of off) f(); off = []; A = null; }

export function arcHtml() {
  const a = A!, c = ARC[a.kind], band = a.kind === "band";
  return `<div class="arc arc-${a.kind}">
    ${a.kind === "run" ? `<div class="arcroll" id="arcroll"></div>` : `<img class="arcbg" src="${c.bg}" alt="">`}
    ${band ? `<div class="bandst" id="arcf"><img src="${c.bg}" alt="숲속 음악회">${BAND.map(([n, i, x, y, r], k) => `<button class="bdp" data-i="${k}" style="left:${x - r}%;top:${y - r}%;width:${r * 2}%;height:${r * 2}%;background-image:url(${c.bg});background-size:${10000 / (r * 2)}% auto;background-position:${((x - r) / (100 - r * 2)) * 100}% ${((y - r) / (100 - r * 2)) * 100}%" aria-label="${n} ${i}"></button>`).join("")}</div><div class="bandmsg" id="bandmsg">🎵 잘 들어 봐요!</div>` : `<div class="arcf" id="arcf"></div>`}
    <div class="archud"><div class="arcscore"><img src="${STAR}" alt=""><b id="arcn">0</b></div>
      ${band ? `<div class="bandpro" id="bandpro"></div>` : `<div class="arctime" role="timer" aria-label="남은 시간"><i id="arct"></i></div>`}
      <button class="arcx" data-act="gquit" aria-label="그만하기">✕</button></div>
    <div class="arcgo" id="arcgo"><b>${c.n}</b><span>${c.how}</span></div></div>`;
}
const pic = (src: string, cls: string) => { const e = document.createElement("img"); e.src = src; e.className = cls; e.alt = ""; e.draggable = false; return e; };
const box = (cls: string) => { const e = document.createElement("div"); e.className = cls; return e; };
/** 점수 글자 · 반짝이 */
function fx(x: number, y: number, t: string, cls = "") {
  const f = $("arcf"); if (!f) return;
  const e = box("arcfx " + cls); e.style.left = x + "px"; e.style.top = y + "px";
  e.innerHTML = `${[...Array(8)].map((_, i) => `<i style="--a:${i * 45}deg"></i>`).join("")}<b>${t}</b>`;
  f.appendChild(e); setTimeout(() => e.remove(), 900);
}
function add(n: number, x: number, y: number) {
  const a = A!; a.combo++;
  const more = a.combo > 0 && a.combo % 5 === 0; // 다섯 번 이어지면 덤
  a.score += n + (more ? 2 : 0);
  fx(x, y, more ? `${a.combo}번 연속! +${n + 2}` : `+${n}`, n > 1 || more ? "big" : "");
  sfx(n > 1 || more ? "sparkle" : "pop"); hud();
}
function hud() {
  const n = $("arcn"), t = $("arct"); if (!A) return;
  if (n && n.textContent !== String(A.score)) { n.textContent = String(A.score); n.parentElement!.classList.remove("bump"); void n.offsetWidth; n.parentElement!.classList.add("bump"); }
  if (t) { t.style.width = Math.max(0, (A.left / ARC[A.kind].sec) * 100) + "%"; t.classList.toggle("hurry", A.left < 8); }
}
const put = (s: Sp, rot = 0) => { s.el.style.transform = `translate(${(s.x - s.w / 2).toFixed(1)}px, ${(s.y - s.h / 2).toFixed(1)}px) rotate(${rot.toFixed(1)}deg)`; };
function sprite(el: HTMLElement, o: Omit<Sp, "el" | "t">): Sp {
  const s: Sp = { el, t: 0, ...o }; el.style.width = o.w + "px"; el.style.height = o.h + "px"; $("arcf")!.appendChild(el); A!.sp.push(s); put(s); return s;
}
const kill = (s: Sp) => { s.dead = true; s.el.remove(); };

export function mountArc() {
  const f = $("arcf"), a = A; if (!f || !a) return;
  const size = () => { W = f.clientWidth; H = f.clientHeight; if (a.kind === "run") roll(); if (a.kind === "mole") holes(); };
  size();
  const on = (t: EventTarget, e: string, g: (ev: any) => void) => { t.addEventListener(e, g); off.push(() => t.removeEventListener(e, g)); };
  on(window, "resize", size);
  let held = false;
  const at = (e: PointerEvent) => { const r = f.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] as const; };
  on(f, "pointerdown", (e: PointerEvent) => { if (!A || A.over) return; e.preventDefault(); held = true; const [x, y] = at(e); tap(x, y, e.target as HTMLElement); });
  on(window, "pointermove", (e: PointerEvent) => { if (A?.kind === "catch" && (held || e.pointerType === "mouse")) A.to = Math.min(0.94, Math.max(0.06, at(e)[0] / W)); });
  on(window, "pointerup", () => { held = false; }); on(window, "pointercancel", () => { held = false; });
  on(window, "keydown", (e: KeyboardEvent) => {
    if (!A || A.over) return;
    if (A.kind === "run" && (e.key === " " || e.key === "ArrowUp")) { e.preventDefault(); jump(); }
    if (A.kind === "catch" && e.key.startsWith("Arrow")) A.to = Math.min(0.94, Math.max(0.06, A.to + (e.key === "ArrowLeft" ? -0.12 : e.key === "ArrowRight" ? 0.12 : 0)));
  });
  if (a.kind === "catch") { const w = box("arcbear"); w.id = "arcbear"; w.append(pic(BEAR, "br"), pic(BASKET, "bk")); f.appendChild(w); }
  if (a.kind === "run") { const d = box("arcdog"); d.id = "arcdog"; DOGS.forEach((u, i) => d.appendChild(pic(u, "dg" + (i ? "" : " on")))); f.appendChild(d); }
  if (a.kind === "band") { a.seq = [R(0, 5), R(0, 5)]; bandPro(); }
  let last = 0;
  const loop = (now: number) => {
    if (!A || A !== a || !host.alive()) return;
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0); last = now;
    if (a.on && !a.over && dt) { a.left -= dt; step(dt); hud(); if (a.left <= 0) end(); }
    raf = requestAnimationFrame(loop);
  };
  host.later(() => { if (A !== a) return; const g = $("arcgo"); if (g) { g.innerHTML = "<b>시작!</b>"; g.classList.add("out"); } sfx("select"); a.on = true; if (a.kind === "band") showBand(500); else raf = requestAnimationFrame(loop); }, 1700);
}
function end() {
  const a = A!; a.over = true; a.on = false;
  const n = a.score, s = arcStars(a.kind, n), old = arcBest(a.kind), rec = n > old;
  if (rec) LS.set(bestKey(a.kind), String(n));
  const g = $("arcgo"); if (g) { g.className = "arcgo"; g.innerHTML = "<b>끝!</b>"; }
  sfx("ok");
  const unit = a.kind === "band" ? `${n + 1}개까지 똑같이 연주했어요!` : `별 ${n}개를 모았어요!`;
  host.later(() => host.win(`<span class="arcst">${[1, 2, 3].map((i) => `<img src="${STAR}" alt="" class="${i <= s ? "on" : ""}" style="--d:${i * 0.18}s">`).join("")}</span>${unit}<br><small>${rec ? "🏆 내 최고 기록이에요!" : `🏆 내 최고 기록 ${a.kind === "band" ? old + 1 : old}개`}</small>`), 700);
}
/** 0(처음) → 1(끝): 갈수록 조금씩 빨라져요 */
const hard = () => 1 - Math.max(0, A!.left) / ARC[A!.kind].sec;

function step(dt: number) { ({ bubble: stBubble, mole: stMole, catch: stCatch, run: stRun, band: () => {} } as Record<ArcKind, (d: number) => void>)[A!.kind](dt); A!.sp = A!.sp.filter((s) => !s.dead); }
function tap(x: number, y: number, t: HTMLElement) {
  if (A!.kind === "band") return bandTap(t);
  if (!A!.on) return;
  if (A!.kind === "bubble") tapBubble(x, y);
  else if (A!.kind === "mole") tapMole(t);
  else if (A!.kind === "catch") A!.to = Math.min(0.94, Math.max(0.06, x / W));
  else jump();
}

// ───────── 🐳 비눗방울 팡팡: 방울에 갇힌 바다 친구를 꺼내 줘요 ─────────
const unit = () => Math.min(W, H * 0.62, 620);
function stBubble(dt: number) {
  const a = A!, U = unit();
  if ((a.next -= dt) <= 0) {
    a.next = 0.8 - hard() * 0.38; a.id++;
    const gold = a.id % 8 === 0, r = U * (gold ? 0.17 : R(20, 27) / 100), e = box("bub" + (gold ? " gold" : ""));
    e.appendChild(pic(gold ? STAR : rp(SEA), "in"));
    sprite(e, { x: R(Math.round(r / 2), Math.round(W - r / 2)), y: H + r, vx: R(-10, 10), vy: -(H * (0.15 + hard() * 0.1)) * (R(90, 120) / 100) * (gold ? 1.3 : 1), w: r, h: r, k: gold ? "gold" : "b" });
  }
  for (const s of a.sp) {
    s.t += dt; s.y += s.vy * dt; s.x += (s.vx + Math.sin(s.t * 2 + s.w) * 22) * dt;
    if (s.k !== "free") s.x = Math.min(W - s.w / 2, Math.max(s.w / 2, s.x));
    put(s, s.k === "free" ? Math.sin(s.t * 9) * 12 : Math.sin(s.t * 1.7) * 6);
    if (s.y < -s.h) kill(s);
  }
}
function tapBubble(x: number, y: number) {
  const a = A!; let best: Sp | null = null, bd = 1e9;
  for (const s of a.sp) if (s.k !== "free") { const d = Math.hypot(s.x - x, s.y - y); if (d < s.w * 0.62 && d < bd) { best = s; bd = d; } }
  if (!best) { a.combo = 0; return; }
  const g = best.k === "gold"; best.k = "free"; best.el.classList.add("free"); best.vy = -H * 0.42; best.vx = R(-90, 90);
  add(g ? 3 : 1, best.x, best.y);
}

// ───────── 🐹 두더지 까꿍 ─────────
function holes() {
  const a = A!, f = $("arcf")!, wide = W > H * 1.05, cols = wide ? 5 : 3, rows = wide ? 2 : 3;
  for (const h of a.holes) h.el.remove(); a.holes = [];
  const w = Math.min((W * 0.96) / cols, (H * 0.66) / rows / 1.2), top = H * (wide ? 0.12 : 0.27), gap = (H * 0.96 - top) / rows;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const e = box("hole"), i = r * cols + c, sc = 0.86 + r * 0.07; // 앞줄이 조금 더 커요
    e.dataset.i = String(i); e.style.width = w * sc + "px"; e.style.height = w * sc * 1.36 + "px";
    e.style.left = W / 2 + (c - (cols - 1) / 2) * (W * 0.98 / cols) - (w * sc) / 2 + "px"; e.style.top = top + gap * (r + 1) - w * sc * 1.36 + "px"; e.style.zIndex = String(r);
    const im = pic(MOLE, "mo"); e.append(im, pic(COVER[(i * 5 + r) % COVER.length], "cv")); f.appendChild(e);
    a.holes.push({ el: e, im, s: 0, t: 0, dur: 1, k: "mole", nm: "", up: 0 });
  }
}
function stMole(dt: number) {
  const a = A!, live = a.holes.filter((h) => h.s).length, max = 1 + Math.floor(hard() * 2.4);
  if ((a.next -= dt) <= 0 && live < max) {
    a.next = 0.55 - hard() * 0.3; a.id++;
    const h = rp(a.holes.filter((q) => !q.s && q.t <= 0)); if (h) {
      h.k = a.id % 9 === 0 ? "gold" : a.id > 3 && Math.random() < 0.2 ? "pal" : "mole"; h.s = 1; h.t = 0; h.dur = 1.75 - hard() * 0.75;
      const p = rp(PAL); h.nm = p[1]; h.im.src = h.k === "pal" ? p[0] : h.k === "gold" ? GOLD : MOLE; h.im.className = "mo " + h.k; h.el.classList.remove("hit");
    }
  }
  for (const h of a.holes) {
    if (!h.s) { if (h.t > 0) h.t -= dt; continue; }
    h.t += dt;
    const go = h.s === 2 ? (h.t > 0.45 ? 0 : 1) : h.t < h.dur ? 1 : 0;
    h.up += (go - h.up) * Math.min(1, dt * 13); h.im.style.transform = `translate(-50%, ${(1 - h.up) * 150}%)`;
    if (!go && h.up < 0.04) { h.s = 0; h.up = 0; h.t = 0.35; h.im.style.transform = "translate(-50%, 155%)"; }
  }
}
function tapMole(t: HTMLElement) {
  const a = A!, el = t.closest<HTMLElement>(".hole"); if (!el) return;
  const h = a.holes[Number(el.dataset.i)]; if (!h || h.s !== 1 || h.up < 0.2) return;
  const x = el.offsetLeft + el.offsetWidth / 2, y = el.offsetTop + el.offsetHeight * 0.3;
  h.s = 2; h.t = 0; el.classList.add("hit");
  if (h.k === "pal") { a.combo = 0; h.t = -0.4; fx(x, y, `안녕, ${h.nm}!`, "hi"); sfx("tap"); return; }
  if (h.k === "mole") h.im.src = WOW;
  add(h.k === "gold" ? 3 : 1, x, y);
}

// ───────── 🧺 과일 받기 ─────────
function stCatch(dt: number) {
  const a = A!, U = unit(), bw = U * 0.36, be = $("arcbear"), top = H - bw * 0.72;
  a.daze = Math.max(0, a.daze - dt);
  a.bx += (a.to - a.bx) * Math.min(1, dt * (a.daze ? 3 : 14));
  if (be) { be.style.width = bw + "px"; be.style.transform = `translateX(${a.bx * W - bw / 2}px) rotate(${((a.to - a.bx) * 40).toFixed(1)}deg)`; const im = be.firstElementChild as HTMLImageElement, want = a.daze ? BEARSAD : BEAR; if (!im.src.endsWith(want)) im.src = want; }
  if ((a.next -= dt) <= 0) {
    a.next = 0.95 - hard() * 0.42; a.id++;
    const k = a.id % 9 === 0 ? "gold" : a.id > 4 && Math.random() < 0.2 ? "germ" : "f", w = U * (k === "germ" ? 0.17 : 0.15);
    sprite(pic(k === "gold" ? STAR : k === "germ" ? rp(GERM) : rp(FRUIT), "fall " + k), { x: R(Math.round(w * 0.7), Math.round(W - w * 0.7)), y: -w, vx: 0, vy: H * (0.3 + hard() * 0.2), w, h: w, k });
  }
  for (const s of a.sp) {
    s.t += dt; s.y += s.vy * dt; put(s, Math.sin(s.t * 3 + s.w) * 22);
    if (s.k !== "x" && s.y > top - s.h * 0.2 && s.y < top + bw * 0.3 && Math.abs(s.x - a.bx * W) < bw * 0.5) {
      if (s.k === "germ") { a.daze = 0.9; a.combo = 0; fx(s.x, top, "앗, 세균!", "hi"); sfx("no"); } else add(s.k === "gold" ? 3 : 1, s.x, top);
      kill(s);
    } else if (s.y > H + s.h) { if (s.k === "f") a.combo = 0; kill(s); }
  }
}

// ───────── 🐶 강아지 달리기 ─────────
function roll() {
  const r = $("arcroll"); if (!r) return;
  const w = H * 0.75, n = (Math.ceil(W / w / 2) + 1) * 2; r.dataset.w = String(w * 2);
  r.innerHTML = [...Array(n)].map((_, i) => `<img src="${ARC.run.bg}" alt="" style="left:${(i * w).toFixed(1)}px;width:${(w + 1).toFixed(1)}px${i % 2 ? ";transform:scaleX(-1)" : ""}">`).join("");
}
function jump() { const a = A!; if (!a.on || a.jumps >= 2) return; a.jumps++; a.vy = -unit() * (a.jumps === 1 ? 2.05 : 1.6); sfx("tap"); }
function stRun(dt: number) {
  const a = A!, U = unit(), D = U * 0.3, gy = H * 0.8, dx = W * 0.22 + D * 0.2; a.daze = Math.max(0, a.daze - dt);
  const v = U * (0.72 + hard() * 0.42) * (a.daze ? 0.25 : 1);
  a.off += v * dt; a.vy += U * 5.2 * dt; a.dy += a.vy * dt; if (a.dy >= 0) { a.dy = 0; a.vy = 0; a.jumps = 0; }
  const r = $("arcroll"); if (r) r.style.transform = `translateX(${-((a.off * 0.55) % Number(r.dataset.w || 1))}px)`;
  const dg = $("arcdog"); if (dg) { const g = !a.dy, w = D * 1.4, n = !g ? 3 : a.daze ? 4 : Math.floor(a.off / (D * 0.44)) % 3;
    if (!dg.children[n].classList.contains("on")) [...dg.children].forEach((e, i) => e.classList.toggle("on", i === n));
    dg.style.width = w + "px"; dg.style.height = w * 0.8 + "px"; dg.style.transform = `translate(${(dx - w * 0.54).toFixed(1)}px, ${(gy - w * 0.8 + D * 0.05 + a.dy).toFixed(1)}px) rotate(${(g ? 0 : Math.max(-10, Math.min(20, a.vy / U * 9))).toFixed(1)}deg)`; }
  if ((a.next -= dt * (a.daze ? 0.25 : 1)) <= 0) {
    a.next = 1.75 - hard() * 0.5 + Math.random() * 0.35; a.id++;
    const [src, bw, bh] = rp(BLOCK), w = D * bw * 0.72, h = D * bh * 0.72, arc = a.id % 3 !== 0;
    sprite(pic(src, "blk"), { x: W + w, y: gy - h / 2 + D * 0.05, vx: 1, vy: 0, w, h, k: "blk" });
    // 별은 뛰어오르는 길을 따라 놓아요
    const n = arc ? 3 : 2, sw = D * 0.36;
    for (let i = 0; i < n; i++) sprite(pic(a.id % 5 === 0 && i === 1 ? IT("pl-heart") : STAR, "gem"), { x: W + w + (arc ? (i - 1) * D * 0.62 : D * (1.7 + i * 0.6)), y: arc ? gy - D * (i === 1 ? 1.62 : 1.34) : gy - D * 0.45, vx: 1, vy: 0, w: sw, h: sw, k: a.id % 5 === 0 && i === 1 ? "gold" : "star" });
  }
  const px = dx, py = gy - D * 0.44 + a.dy;
  for (const s of a.sp) {
    s.t += dt; s.x -= v * dt; put(s, s.k === "blk" ? 0 : Math.sin(s.t * 4) * 10);
    if (s.k === "blk") { if (!s.a && !a.daze && Math.abs(s.x - px) < s.w * 0.36 + D * 0.24 && py + D * 0.36 > s.y - s.h * 0.34) { s.a = 1; a.daze = 0.8; a.combo = 0; fx(px, py - D * 0.4, "아이쿠!", "hi"); sfx("no"); s.el.classList.add("bonk"); } }
    else if (Math.hypot(s.x - px, s.y - py) < D * 0.5) { add(s.k === "gold" ? 3 : 1, s.x, s.y); kill(s); continue; }
    if (s.x < -s.w) kill(s);
  }
}

// ───────── 🎻 숲속 음악대: 들려준 순서대로 연주자를 눌러요(틀려도 다시 들려줘요) ─────────
function bandPro() { const e = $("bandpro"); if (e) e.innerHTML = [...Array(BAND_MAX)].map((_, i) => `<i class="${i < A!.len - 1 || A!.over ? "on" : ""}"></i>`).join(""); }
const bandMsg = (t: string, c = "") => { const e = $("bandmsg"); if (e) { e.innerHTML = emojify(t); e.className = "bandmsg " + c; } };
function light(i: number) {
  const e = document.querySelector<HTMLElement>(`.bdp[data-i="${i}"]`); if (!e) return;
  e.classList.remove("lit"); void e.offsetWidth; e.classList.add("lit"); instrument(BAND[i][5]);
  const r = box("bdn"); r.style.left = BAND[i][2] + "%"; r.style.top = BAND[i][3] - BAND[i][4] + "%"; r.innerHTML = `<b>♪</b>`; $("arcf")?.appendChild(r); setTimeout(() => r.remove(), 1000); setTimeout(() => e.classList.remove("lit"), 560);
}
function showBand(wait: number) {
  const a = A!; a.showing = true; a.pos = 0; $("arcf")?.classList.add("show");
  host.later(() => { if (A === a) bandMsg("👂 잘 들어 봐요!"); }, Math.max(0, wait - 250));
  const gap = a.len > 4 ? 640 : 760;
  a.seq.slice(0, a.len).forEach((k, i) => host.later(() => { if (A === a) light(k); }, wait + i * gap));
  host.later(() => { if (A !== a) return; a.showing = false; $("arcf")?.classList.remove("show"); bandMsg("👆 이제 똑같이 연주해요!", "go"); }, wait + a.len * gap);
}
function bandTap(t: HTMLElement) {
  const a = A!, el = t.closest<HTMLElement>(".bdp"); if (!el || a.showing || !a.on) return;
  const k = Number(el.dataset.i); light(k);
  if (k !== a.seq[a.pos]) { a.showing = true; a.miss++; bandMsg("괜찮아요! 다시 들려줄게요"); say(cheer("look")); return showBand(1500); }
  if (++a.pos < a.len) return;
  a.score = a.len - 1; hud(); a.showing = true; bandMsg("🎉 딩동댕!", "go");
  if (a.len >= BAND_MAX || (a.miss >= 4 && a.len > 2)) { a.over = true; bandPro(); host.later(() => { if (A === a) end(); }, 800); return; }
  a.len++; a.seq.push(R(0, 5)); bandPro(); showBand(1300);
}
