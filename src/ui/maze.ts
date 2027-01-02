/**
 * 🌀 미로 찾기 — 전체 화면 · 손가락으로 선 긋기 · 지우개 · 되돌리기 (7~8세 수준)
 * - 그림과 벽 · 길은 scripts/art/maze.py 가 만들어요(좌표 1200×1800)
 * - 선은 벽을 넘지 못하고 벽을 따라 미끄러져요. 끊어 그은 선도 서로 닿으면 이어진 길로 봐요
 */
import { isWide } from "../wide";
import { cheer } from "../data/cheer";
import { MAZE_GEO, type MazeGeo } from "../data/mazes";
import { sfx } from "../core/sound";
import { say } from "../core/speech";

type P = [number, number];
interface Stroke { c: string; p: P[] }
interface Maze { k: string; n: string; lv: number; who: string; goal: string; go: string; done: string; pens: string[] }
const Q = (f: string) => `${import.meta.env.BASE_URL}art/${f.startsWith("items/") ? "" : "quest/"}${f}.webp`;
const PIC = (k: string, s = "") => `${import.meta.env.BASE_URL}art/maze/mz-${k}${s}.webp`;
export const MAZES: Maze[] = [
  { k: "garden", n: "토끼의 당근 찾기", lv: 1, who: "heart/rabbit", goal: "farm/carrot", go: "토끼가 당근을 찾아가요. 길을 그려 줘!", done: "토끼가 당근을 찾았어요!", pens: ["#e8384f", "#2f7bf6", "#8b45e0", "#ff7a00"] },
  { k: "town", n: "다람쥐의 편지 배달", lv: 1, who: "town/mail-run", goal: "town/pl-post", go: "다람쥐가 우체국에 편지를 가져가요. 길을 그려 줘!", done: "다람쥐가 우체국에 도착했어요!", pens: ["#e8384f", "#2f7bf6", "#8b45e0", "#ff7a00"] },
  { k: "coral", n: "아기 거북의 엄마 찾기", lv: 2, who: "sea/bturtle", goal: "sea/turtle", go: "아기 거북이 엄마를 찾아가요. 길을 그려 줘!", done: "아기 거북이 엄마를 만났어요!", pens: ["#1f6fe8", "#e8384f", "#0f9d68", "#5b3bd1"] },
  { k: "ice", n: "아기 곰의 물고기 찾기", lv: 2, who: "eco/polar", goal: "items/it-fish", go: "아기 북극곰이 물고기 친구를 만나러 가요. 길을 그려 줘!", done: "아기 북극곰이 물고기 친구를 만났어요!", pens: ["#ffe14d", "#ff6b81", "#ff9f1c", "#a6ff7a"] },
  { k: "candy", n: "햄스터의 케이크 찾기", lv: 2, who: "smart/ham-wow", goal: "items/it-cake", go: "햄스터가 케이크를 찾아가요. 길을 그려 줘!", done: "햄스터가 케이크를 찾았어요!", pens: ["#e8387f", "#2f7bf6", "#0f9d68", "#8b45e0"] },
  { k: "lava", n: "꼬마 용의 불씨 찾기", lv: 2, who: "lava/drag", goal: "lava/em-yellow", go: "꼬마 용이 화산 꼭대기로 불씨를 찾으러 가요. 길을 그려 줘!", done: "꼬마 용이 따뜻한 불씨를 찾았어요!", pens: ["#1f6fe8", "#e8384f", "#0f9d68", "#8b45e0"] },
  { k: "space", n: "우주 원숭이의 지구 여행", lv: 3, who: "space/monk", goal: "star/sol-earth", go: "우주 원숭이가 지구로 가요. 길을 그려 줘!", done: "우주 원숭이가 지구에 도착했어요!", pens: ["#ffe14d", "#5ff0b0", "#ff8ac2", "#6fd6ff"] },
  { k: "cave", n: "박쥐의 보석 찾기", lv: 3, who: "cave/bat", goal: "items/it-jewels", go: "박쥐가 보석 상자를 찾아가요. 길을 그려 줘!", done: "박쥐가 보석 상자를 찾았어요!", pens: ["#e8384f", "#1f4fd8", "#0b7a50", "#6a1fc2"] },
  { k: "mine", n: "두더지의 황금 찾기", lv: 3, who: "mine/mole", goal: "mine/goldbag", go: "두더지가 황금 주머니를 찾아가요. 길을 그려 줘!", done: "두더지가 황금 주머니를 찾았어요!", pens: ["#e8384f", "#2f7bf6", "#0f9d68", "#8b45e0"] },
  { k: "castle", n: "유니콘의 왕관 찾기", lv: 3, who: "final/uni", goal: "items/it-crown", go: "유니콘이 구름 성 꼭대기로 왕관을 찾으러 가요. 길을 그려 줘!", done: "유니콘이 왕관을 찾았어요!", pens: ["#ffe14d", "#ff8ac2", "#5ff0b0", "#6fd6ff"] }
];
const W = 1200, H = 1800, INK = 17, RUB = 42;

// ───────── 벽 계산 (화면 없이도 시험할 수 있어요) ─────────
export interface Field { m: MazeGeo; seg: [number, number, number, number][]; s: P; g: P; r: number }
export function field(k: string): Field {
  const m = MAZE_GEO[k], seg: Field["seg"] = [];
  for (const w of m.walls) for (let i = 0; i + 3 < w.length; i += 2) seg.push([w[i], w[i + 1], w[i + 2], w[i + 3]]);
  return { m, seg, s: [m.s[0], m.s[1]], g: [m.g[0], m.g[1]], r: m.wall / 2 + 4 };
}
const dist = (a: P, b: P) => Math.hypot(a[0] - b[0], a[1] - b[1]);
function segD(p: P, [x, y, u, v]: number[]) {
  const dx = u - x, dy = v - y, t = Math.max(0, Math.min(1, ((p[0] - x) * dx + (p[1] - y) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(p[0] - x - dx * t, p[1] - y - dy * t);
}
const free = (f: Field, p: P) => f.seg.every((s) => segD(p, s) >= f.r);
/** 미로 안쪽인가요(출발 · 도착 앞마당 포함) */
function inside(f: Field, p: P) {
  if (dist(p, f.s) < 60 || dist(p, f.g) < 60) return true;
  const q = f.m.poly; let r = false;
  for (let i = 0, j = q.length - 2; i < q.length; j = i, i += 2) if (q[i + 1] > p[1] !== q[j + 1] > p[1] && p[0] < ((q[j] - q[i]) * (p[1] - q[i + 1])) / (q[j + 1] - q[i + 1]) + q[i]) r = !r;
  return r;
}
/** 손가락을 댄 곳에서 가장 가까운 길. 캐릭터를 누르면 출발 자리에서 시작해요 */
export function landing(f: Field, p: P): P | null {
  for (let d = 0; d <= 44; d += 6) for (let a = 0; a < (d ? 16 : 1); a++) {
    const q: P = [p[0] + d * Math.cos((a * Math.PI) / 8), p[1] + d * Math.sin((a * Math.PI) / 8)];
    if (inside(f, q) && free(f, q)) return q;
  }
  return dist(p, f.s) < 130 ? f.s : dist(p, f.g) < 130 ? f.g : null;
}
const TURN = [0, 0.35, -0.35, 0.75, -0.75, 1.15, -1.15, 1.45, -1.45];
/** 펜 끝을 손가락 쪽으로 조금씩 옮겨요. 벽에 닿으면 벽을 따라 미끄러지고, 더 가까워질 수 없으면 멈춰요 */
export function advance(f: Field, tip: P, to: P): P[] {
  const out: P[] = [], S = 4;
  for (let n = 0; n < 600 && dist(tip, to) > S; n++) {
    const a = Math.atan2(to[1] - tip[1], to[0] - tip[0]), d0 = dist(tip, to);
    let q: P | null = null;
    for (const t of TURN) {
      const c: P = [tip[0] + S * Math.cos(a + t), tip[1] + S * Math.sin(a + t)];
      if (dist(c, to) < d0 - 0.2 && free(f, c)) { q = c; break; }
    }
    if (!q) break;
    out.push((tip = q));
  }
  return out;
}
const side = (a: number, b: number, c: number, d: number, e: number, g: number) => Math.sign((c - a) * (g - b) - (d - b) * (e - a));
/** 두 점 사이에 벽이 없나요 */
const clear = (f: Field, a: P, b: P) => f.seg.every(([x, y, u, v]) => side(a[0], a[1], b[0], b[1], x, y) === side(a[0], a[1], b[0], b[1], u, v) || side(x, y, u, v, a[0], a[1]) === side(x, y, u, v, b[0], b[1]));
/** 그은 선들이 출발부터 도착까지 이어졌나요 */
export function joined(f: Field, st: Pick<Stroke, "p">[]) {
  const R = f.m.cell * 0.5, thin = st.map((s) => s.p.filter((_, i) => i % 4 === 0 || i === s.p.length - 1));
  const near = (a: P[], b: P[]) => a.some((p) => b.some((q) => dist(p, q) < R && clear(f, p, q)));
  const seen = new Set<number>(), todo: P[][] = [[f.s]];
  while (todo.length) {
    const c = todo.pop()!;
    if (near(c, [f.g])) return true;
    thin.forEach((t, i) => { if (!seen.has(i) && near(c, t)) { seen.add(i); todo.push(t); } });
  }
  return false;
}
/** 지우개: 문지른 자리만 지우고 남은 선은 나눠 둬요 */
export function rub<T extends Pick<Stroke, "p">>(st: T[], at: P, r = RUB): T[] {
  return st.flatMap((s) => {
    if (!s.p.some((p) => dist(p, at) < r)) return [s];
    const o: T[] = []; let run: P[] = [];
    for (const p of [...s.p, null]) { if (p && dist(p, at) >= r) run.push(p); else { if (run.length > 1) o.push({ ...s, p: run }); run = []; } }
    return o;
  });
}

// ───────── 화면 ─────────
interface Host { later: (f: () => void, ms: number) => void; win: (t: string) => void; alive: () => boolean }
let host: Host;
let M: Maze | null = null, F: Field, ink: Stroke[] = [], past: Stroke[][] = [], pen = "", tool: "pen" | "rub" = "pen", won = false, full = false;
export const mazeState = () => ({ k: M?.k || "", ink, tool, won, path: M ? F.m.path : [] });

/** 진짜 전체 화면(안 되는 기기에서는 화면을 꽉 덮기만 해요) */
type FsDoc = Document & { webkitFullscreenElement?: Element; webkitExitFullscreen?: () => void };
const fsOn = () => !!(document.fullscreenElement || (document as FsDoc).webkitFullscreenElement);
function goFull() {
  if (fsOn() || isWide()) return;
  const r = document.documentElement as HTMLElement & { webkitRequestFullscreen?: () => void };
  try {
    if (r.requestFullscreen) r.requestFullscreen({ navigationUI: "hide" }).then(() => {
      full = true;
      if (!document.querySelector(".mz")) return leaveMaze(); // 켜지는 사이에 나갔어요
      if (Math.min(innerWidth, innerHeight) < 600) (screen.orientation as ScreenOrientation & { lock?: (x: string) => Promise<void> })?.lock?.("portrait").catch(() => { /* */ });
    }, () => { /* 덮기만 */ });
    else if (r.webkitRequestFullscreen) { r.webkitRequestFullscreen(); full = true; }
  } catch { /* */ }
}
/** 놀이를 끝낼 때: 우리가 켠 전체 화면만 꺼요 */
export function leaveMaze() {
  M = null; ink = []; past = [];
  if (!full) return;
  full = false;
  try { screen.orientation?.unlock?.(); } catch { /* */ }
  try { const d = document as FsDoc; if (fsOn()) { if (d.exitFullscreen) d.exitFullscreen().catch(() => { /* */ }); else d.webkitExitFullscreen?.(); } } catch { /* */ }
}
export function initMaze(h: Host) { host = h; M = null; ink = []; past = []; won = false; goFull(); }

const X = `<button class="mzx" data-act="gquit" aria-label="그만하기">✕</button>`;
export function mazeHtml() {
  if (!M) return `<div class="mz mzpick" role="dialog" aria-label="미로 고르기"><div class="mzbar"><b class="mzt">🌀 미로 찾기</b>${X}</div>
    <div class="mzcards">${MAZES.map((m) => `<button class="mzcard" data-act="g" data-arg="m:${m.k}"><img src="${PIC(m.k, "-s")}" width="400" height="600" alt="" loading="lazy" draggable="false"><b>${m.n}</b><span aria-label="어려움 ${m.lv}">${"⭐".repeat(m.lv)}</span></button>`).join("")}</div></div>`;
  const at = (p: P) => `left:${(p[0] / W) * 100}%;top:${(p[1] / H) * 100}%`;
  return `<div class="mz mzplay" role="dialog" aria-label="${M.n}"><img class="mzbg" src="${PIC(M.k, "-s")}" alt="">
    <div class="mzbar"><button class="mzx" data-act="g" data-arg="x:pick" aria-label="다른 미로">🖼️</button><b class="mzt">${M.n}</b>${X}</div>
    <div class="mzstage"><img class="mzpic" src="${PIC(M.k)}" width="${W}" height="${H}" alt="${M.n} 미로" draggable="false">
      <canvas id="mzcv" width="${W}" height="${H}" aria-label="선을 긋는 곳"></canvas>
      <img class="mzgoal" style="${at(F.g)}" src="${Q(M.goal)}" alt="도착" draggable="false"><i class="mzring" style="${at(F.s)}"></i><img class="mzwho" id="mzwho" style="${at(F.s)}" src="${Q(M.who)}" alt="출발" draggable="false"></div>
    <div class="mztools">${M.pens.map((c, i) => `<button class="mzpen" data-act="g" data-arg="c:${c}" style="--c:${c}" aria-label="색연필 ${i + 1}"></button>`).join("")}
      <button class="mztool" data-act="g" data-arg="o:rub">🧽<small>지우개</small></button><button class="mztool" data-act="g" data-arg="x:undo">↩️<small>되돌리기</small></button><button class="mztool" data-act="g" data-arg="x:clear">🗑️<small>모두 지우기</small></button></div></div>`;
}
const cv = () => document.getElementById("mzcv") as HTMLCanvasElement | null;
function draw() {
  const c = cv()?.getContext("2d"); if (!c) return;
  c.clearRect(0, 0, W, H); c.lineCap = c.lineJoin = "round";
  for (const s of ink) {
    c.beginPath(); c.moveTo(s.p[0][0], s.p[0][1]);
    for (let i = 1; i < s.p.length - 1; i++) c.quadraticCurveTo(s.p[i][0], s.p[i][1], (s.p[i][0] + s.p[i + 1][0]) / 2, (s.p[i][1] + s.p[i + 1][1]) / 2);
    const e = s.p[s.p.length - 1]; c.lineTo(e[0], e[1]);
    c.strokeStyle = "#ffffffd9"; c.lineWidth = INK + 7; c.stroke();
    c.strokeStyle = s.c; c.lineWidth = INK; c.stroke();
  }
}
function tools() {
  document.querySelectorAll<HTMLElement>(".mzpen").forEach((b) => { const on = tool === "pen" && b.dataset.arg === "c:" + pen; b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); });
  const r = document.querySelector('.mztool[data-arg="o:rub"]'); r?.classList.toggle("on", tool === "rub"); r?.setAttribute("aria-pressed", String(tool === "rub"));
  document.querySelector<HTMLElement>('.mztool[data-arg="x:undo"]')?.toggleAttribute("disabled", !past.length);
  document.querySelector<HTMLElement>('.mztool[data-arg="x:clear"]')?.toggleAttribute("disabled", !ink.length);
  document.querySelector(".mzring")?.classList.toggle("off", !!ink.length);
}
const keep = (was: Stroke[]) => { past.push(was); if (past.length > 40) past.shift(); };
/** 화면을 새로 그린 뒤: 그림판에 손가락 듣기를 달아요 */
export function mountMaze() {
  const el = cv(); if (!el || !M) return;
  draw(); tools();
  let pid = -1, tip: P | null = null, was: Stroke[] = [], raf = 0;
  const paint = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; draw(); }); };
  const pos = (e: PointerEvent): P => { const r = el.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H]; };
  let last: P = [0, 0];
  const wipe = (to: P) => { const n = Math.max(1, Math.ceil(dist(last, to) / 20)); for (let i = 1; i <= n; i++) ink = rub(ink, [last[0] + ((to[0] - last[0]) * i) / n, last[1] + ((to[1] - last[1]) * i) / n]); last = to; };
  el.addEventListener("pointerdown", (e) => {
    if (won || pid !== -1) return;
    e.preventDefault();
    const p = pos(e); was = ink;
    if (tool === "rub") { last = p; wipe(p); }
    else { tip = landing(F, p); if (!tip) return; ink = [...ink, { c: pen, p: [tip, [tip[0] + 0.1, tip[1]]] }]; }
    pid = e.pointerId; try { el.setPointerCapture(pid); } catch { /* */ }
    paint();
  });
  el.addEventListener("pointermove", (e) => {
    if (e.pointerId !== pid || won) return;
    for (const q of (e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e])) {
      const p = pos(q);
      if (tool === "rub") wipe(p);
      else { const a = advance(F, tip!, p); if (a.length) { ink[ink.length - 1].p.push(...a); tip = a[a.length - 1]; } }
    }
    paint();
    if (tool === "pen" && dist(tip!, F.g) < F.m.cell * 0.6 && joined(F, ink)) up(e);
  });
  const up = (e: PointerEvent) => {
    if (e.pointerId !== pid) return;
    pid = -1; tip = null;
    if (ink !== was) keep(was);
    draw(); tools();
    if (tool === "pen" && joined(F, ink)) finish();
  };
  el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
}
/** 도착! 친구가 길을 따라 걸어가요 */
function finish() {
  if (won || !M) return;
  won = true; sfx("ok"); say(cheer("maze"));
  const m = M, q = F.m.path, pts: P[] = []; for (let i = 0; i < q.length; i += 2) pts.push([q[i], q[i + 1]]);
  const at = [0]; for (let i = 1; i < pts.length; i++) at.push(at[i - 1] + dist(pts[i - 1], pts[i]));
  const all = at[at.length - 1], T = 3600, t0 = performance.now(), who = document.getElementById("mzwho");
  who?.classList.add("walk");
  const step = (now: number) => {
    if (!host.alive() || M !== m) return;
    const d = Math.min(1, (now - t0) / T) * all; let i = 1; while (i < at.length - 1 && at[i] < d) i++;
    const k = (d - at[i - 1]) / (at[i] - at[i - 1] || 1), x = pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, y = pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k;
    if (who) { who.style.left = (x / W) * 100 + "%"; who.style.top = (y / H) * 100 + "%"; }
    if (d < all) return void requestAnimationFrame(step);
    who?.classList.remove("walk"); document.querySelector(".mzstage")?.classList.add("met"); sfx("sparkle"); say(m.done);
    host.later(() => { host.win(m.done); leaveMaze(); }, 1900);
  };
  requestAnimationFrame(step);
}
/** 버튼. 화면을 새로 그려야 하면 true */
export function mazeAct(k: string, v: string): boolean {
  if (won) return false;
  if (k === "m") {
    const m = MAZES.find((x) => x.k === v); if (!m) return false;
    M = m; F = field(m.k); ink = []; past = []; pen = m.pens[0]; tool = "pen"; sfx("pop"); say(m.go); return true;
  }
  if (!M) return false;
  if (k === "x" && v === "pick") { M = null; sfx("tap"); return true; }
  if (k === "c") { pen = v; tool = "pen"; sfx("tap"); }
  if (k === "o") { tool = tool === "rub" ? "pen" : "rub"; sfx("tap"); }
  if (k === "x" && v === "undo" && past.length) { ink = past.pop()!; sfx("tap"); }
  if (k === "x" && v === "clear" && ink.length) { keep(ink); ink = []; sfx("tap"); }
  draw(); tools();
  return false;
}
/** 놀이 고르기 화면의 그림 */
export const mazeIcon = () => `<img class="pic mzico" src="${PIC("coral", "-s")}" width="50" height="50" alt="" draggable="false">`;
