/**
 * 🎈 78단계: 새싹 섬 이야기의 놀이 — 찾기 · 나누기 · 색 섞기 · 짝 맞추기 · 무지개 그리기 · 신호등 건너기 · 문지르기
 * 화면 틀 · 진행은 quest.ts 가 하고, 여기서는 놀이마다 모습(view)과 눌렀을 때(act)만 다뤄요
 */
import type { Card, Step } from "../data/questKit";
import { sh } from "../core/util";
import { say } from "../core/speech";
import { sfx } from "../core/sound";

export interface Api {
  pic: (id: string, mood?: string) => string; card: (c: Card) => string; label: (id: string) => string;
  redraw: () => void; later: (f: () => void, ms: number) => void; done: (say: string) => void; tip: (t: string) => void;
}
export type PlayStep = Extract<Step, { k: "find" | "sort" | "mix" | "match" | "arc" | "light" | "rub" | "clock" | "maze" | "pairs" }>;
export const isPlay = (s: Step): s is PlayStep => ["find", "sort", "mix", "match", "arc", "light", "rub", "clock", "maze", "pairs"].includes(s.k);

export const ARC = [["빨강", "#e5483f"], ["주황", "#ff9a3c"], ["노랑", "#ffd84d"], ["초록", "#58b862"], ["파랑", "#4a98ee"], ["남색", "#3a4fa8"], ["보라", "#9a5cc9"]];
const find = (n: string) => `${n}${n === "보라" ? "를" : "을"} 찾아봐요.`;
/** 무지개(n가닥까지) */
export const arcSvg = (n: number, guide = false) => `<svg class="qarc" viewBox="0 0 200 104" aria-hidden="true">${ARC.map(([, c], i) => { const r = 94 - i * 8.6, on = i < n; return on || guide ? `<path d="M${100 - r} 104A${r} ${r} 0 0 1 ${100 + r} 104" style="stroke:${on ? c : "#ffffff8c"}" class="${on ? (i === n - 1 ? "on new" : "on") : ""}"/>` : ""; }).join("")}</svg>`;
const SPOT: [number, number][] = [[17, 50], [50, 53], [83, 50], [17, 28], [50, 30], [83, 28], [17, 5], [50, 7], [83, 5]];
const POTS = ["red", "yellow", "blue"], POTC = ["#e5483f", "#ffd23f", "#3f8ee8"], POTN = ["빨강", "노랑", "파랑"];

/** 시계 그림(숫자판 · 짧은바늘 · 긴바늘). h 가 0이면 짧은바늘이 없어요 */
export function clockSvg(h: number, m = 0): string {
  const at = (deg: number, r: number) => [50 + Math.sin((deg * Math.PI) / 180) * r, 50 - Math.cos((deg * Math.PI) / 180) * r].map((x) => x.toFixed(1));
  const hand = (deg: number, r: number, c: string, w: number) => { const [x, y] = at(deg, r); return `<path d="M50 50L${x} ${y}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; };
  return `<svg class="qclk" viewBox="0 0 100 100" role="img" aria-label="${h ? `시계 ${h}시${m ? ` ${m}분` : ""}` : "시계"}"><circle cx="50" cy="50" r="46" fill="#fffdf4" stroke="#8a5a35" stroke-width="6"/>${Array.from({ length: 12 }, (_, i) => { const [x, y] = at((i + 1) * 30, 34.5); return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="11.5" fill="#4a3a75">${i + 1}</text>`; }).join("")}${hand(m * 6, 27, "#3f8ee8", 4)}${h ? hand((h % 12) * 30 + m / 2, 18, "#e5483f", 6) : ""}<circle cx="50" cy="50" r="4.5" fill="#4a3a75"/></svg>`;
}
/** 미로 만들기: 칸마다 막힌 쪽(위 · 오른쪽 · 아래 · 왼쪽)을 적어요. 왼쪽 아래에서 오른쪽 위로 */
const DIR: [number, number][] = [[0, -1], [1, 0], [0, 1], [-1, 0]];
export function makeMaze(w: number, h: number, get: boolean) {
  const wall = Array.from({ length: w * h }, () => [true, true, true, true]), seen = new Set<number>(), start = (h - 1) * w, goal = w - 1;
  const go = (c: number) => { seen.add(c); for (const d of sh([0, 1, 2, 3])) { const x = (c % w) + DIR[d][0], y = Math.floor(c / w) + DIR[d][1], n = y * w + x; if (x < 0 || y < 0 || x >= w || y >= h || seen.has(n)) continue; wall[c][d] = false; wall[n][(d + 2) % 4] = false; go(n); } };
  go(start);
  return { wall, at: start, goal, get: get ? sh(Array.from({ length: w * h }, (_, i) => i).filter((i) => i !== start && i !== goal)).slice(0, 3) : [] as number[], bump: -1 };
}
export function init(s: PlayStep): any {
  switch (s.k) {
    case "clock": return { i: 0, h: 0, bad: 0, ok: false };
    case "maze": return { ...makeMaze(s.w, s.h, !!s.get), n: 0, win: false };
    case "pairs": return { it: sh([...s.pics, ...s.pics]), open: [] as number[], got: [] as number[] };
    case "find": { const at = sh(SPOT); return { it: sh([...s.yes.map((p) => ({ p, y: 1 })), ...s.no.map((p) => ({ p, y: 0 }))]).map((x, i) => ({ ...x, at: at[i], got: 0 })), bad: -1 }; }
    case "sort": return { i: 0, bad: -1, got: s.bins.map(() => [] as string[]) };
    case "mix": return { i: 0, a: -1, b: -1, res: "" };
    case "match": return { sel: -1, top: s.top.map(() => -1), bad: -1 };
    case "arc": return { n: 0, opt: sh([0, 1, 2, 3, 4, 5, 6]) };
    case "light": return { n: 0, on: "red", t: 0 };
    case "rub": return { left: s.items.map(() => s.hits), i: 0 };
  }
}
/** 놀이를 얼마나 했는지(0~1): 배경이 바뀌는 놀이에서 써요 */
export function rate(s: Step, g: any): number {
  if (s.k === "find") return g.it.filter((x: any) => x.got).length / s.yes.length;
  if (s.k === "mix") return g.i / s.todo.length;
  if (s.k === "pairs") return g.got.length / g.it.length;
  if (s.k === "sort") return g.i / s.items.length;
  return 1;
}
/** 어떤 카드가 짝인지: 모양은 모양끼리, 그림은 이름 · 쓰임끼리 */
const KEY: Record<string, string> = { "key-cir": "cir", "key-tri": "tri", "key-sq": "sq", "key-star": "star", bibim: "비빔밥", soup: "국", grill: "생선", fruit: "과일", helmet: "자전거", vest: "물놀이", pads: "스케이트",
  "job-doc": "병원", "pl-hosp": "병원", "job-fire": "소방서", "pl-fire": "소방서", "job-baker": "빵집", "pl-bread": "빵집", "job-police": "경찰서", "pl-police": "경찰서",
  "gem-red": "토끼", rabbit: "토끼", "gem-yellow": "부엉이", owl: "부엉이", "gem-blue": "다람쥐", mail: "다람쥐", "gem-purple": "호랑이", tiger: "호랑이", "pl-yut": "윷", "pl-kite": "연", "pl-top": "팽이", "pl-jegi": "제기" };
export const pairOf = (c: Card) => c.shape || KEY[c.pic || ""] || c.txt || "";

export function view(s: PlayStep, g: any, a: Api): string {
  const btn = (arg: string, cls: string, html: string, name: string, more = "") => `<button class="${cls}" data-act="q" data-arg="${arg}" aria-label="${name}" ${more}>${html}</button>`;
  switch (s.k) {
    case "find": return g.it.map((x: any, i: number) => btn("p:" + i, `qf y${Math.min(2, Math.floor(x.at[1] / 20))} ${x.got ? "got" : ""} ${g.bad === i ? "miss" : ""}`, a.pic(x.p), a.label(x.p), `style="left:${x.at[0]}%;bottom:${x.at[1]}%;--d:${(i * 0.31).toFixed(2)}s" ${x.got ? "disabled" : ""}`)).join("") + `<span class="qleft">${g.it.filter((x: any) => x.got).length} / ${s.yes.length}</span>`;
    case "sort": { const it = s.items[g.i]; return `<div class="qwork"><div class="qnow ${g.bad >= 0 ? "miss" : ""}">${it ? (it.pic ? a.pic(it.pic) : `<b class="qword">${it.txt}</b>`) : "🎉"}</div><div class="qbins">${s.bins.map((b, i) => btn("b:" + i, "qbin", `<span class="in">${g.got[i].map((p: string) => (p.startsWith("t:") ? `<em class="qchip">${p.slice(2)}</em>` : a.pic(p))).join("")}</span>${b.pic ? `<span class="bp">${a.pic(b.pic)}</span>` : ""}<b>${b.txt}</b>`, b.txt + "에 넣기", `style="--c:${b.col}"`)).join("")}</div></div>`; }
    case "mix": { const t = s.todo[Math.min(g.i, s.todo.length - 1)]; return `<div class="qwork"><div class="qgoal"><span class="blob" style="--c:${t.col}"></span><b>${t.name}</b></div><div class="qbowl ${g.res ? "full" : ""}" style="--a:${g.a >= 0 ? POTC[g.a] : "#fff"};--b:${g.b >= 0 ? POTC[g.b] : g.a >= 0 ? POTC[g.a] : "#fff"};--m:${g.res || "#fff"}"><i></i><small>${g.a < 0 ? "물감 두 개를 골라요" : g.b < 0 ? "하나 더 골라요" : ""}</small></div><div class="qopts">${POTS.map((p, i) => btn("m:" + i, `qopt ${g.a === i || g.b === i ? "sel" : ""}`, a.pic("paint-" + p) + `<b class="qtxt">${POTN[i]}</b>`, POTN[i] + " 물감")).join("")}</div></div>`; }
    case "match": { const used = g.top as number[]; return `<div class="qwork"><div class="qopts mt n${s.top.length}">${s.top.map((c, i) => btn("u:" + i, `qopt ${g.sel === i ? "sel" : ""} ${used[i] >= 0 ? "gone" : ""}`, a.card(c), `위 ${i + 1}번`, used[i] >= 0 ? "disabled" : "")).join("")}</div><div class="qopts mb n${s.bot.length}">${s.bot.map((c, i) => { const u = used.indexOf(i); return btn("d:" + i, `qopt slot ${u >= 0 ? "good" : ""} ${g.bad === i ? "miss" : ""}`, (u >= 0 ? `<span class="put">${a.card(s.top[u])}</span>` : "") + (u >= 0 && c.hole ? "" : a.card(c)), c.txt || `아래 ${i + 1}번`, u >= 0 ? "disabled" : ""); }).join("")}</div></div>`; }
    case "arc": return `<div class="arcs">${arcSvg(g.n, true)}</div><div class="qwork"><p class="qturn">${ARC.map(([n], i) => `<i class="${i < g.n ? "on" : i === g.n ? "now" : ""}">${n[0]}</i>`).join(" ")}</p><div class="qcols">${g.opt.map((i: number) => btn("c:" + i, i < g.n ? "gone" : "", `<span style="--c:${ARC[i][1]}"></span>`, ARC[i][0], i < g.n ? "disabled" : "")).join("")}</div></div>`;
    case "light": return `<span class="qa walk" style="left:${12 + (g.n / s.n) * 74}%;bottom:14%;width:27%">${a.pic("nuri", g.n >= s.n ? "joy" : "")}</span><span class="qa qlight">${a.pic("light-" + g.on)}</span><span class="qa qcop">${a.pic(g.on === "green" ? "dog-go" : "dog-stop")}</span>${btn("w", "pri big qnext qj", "건너요!", "건너요")}`;
    case "clock": { const t = s.todo[Math.min(g.i, s.todo.length - 1)]; return `<div class="qwork qck"><div class="qgoal">${t.pic ? a.pic(t.pic) : ""}<b>${t.say}</b></div><div class="qdial ${g.bad ? "miss" : ""} ${g.ok ? "ok" : ""}">${clockSvg(g.h)}${Array.from({ length: 12 }, (_, i) => { const r = ((i + 1) * Math.PI) / 6; return btn("n:" + (i + 1), g.h === i + 1 ? "on" : "", "", `${i + 1}`, `style="left:${(50 + Math.sin(r) * 34.5).toFixed(1)}%;top:${(50 - Math.cos(r) * 34.5).toFixed(1)}%"`); }).join("")}</div><p class="qleft">${s.todo.map((_, i) => (i < g.i || g.ok && i === g.i ? "🔔" : "⚪")).join(" ")}</p></div>`; }
    case "maze": { const N = ["위로", "오른쪽으로", "아래로", "왼쪽으로"], c = (i: number) => `left:${((i % s.w) / s.w) * 100}%;top:${(Math.floor(i / s.w) / s.h) * 100}%;width:${100 / s.w}%;height:${100 / s.h}%`;
      return `<div class="qwork qmz"><div class="qmaze" style="--ar:${s.w}/${s.h}">${g.wall.map((x: boolean[], i: number) => `<i class="${x.map((on, d) => (on ? "w" + d : "")).join(" ")}" style="${c(i)}"></i>`).join("")}${g.get.map((i: number) => `<span class="mg" style="${c(i)}">${a.pic(s.get)}</span>`).join("")}<span class="mg goal" style="${c(g.goal)}">${a.pic(s.goal, g.win ? "joy" : "")}</span><span class="mg me ${g.bump >= 0 ? "bump" : ""}" style="${c(g.at)}">${a.pic(s.who, "joy")}</span></div>
        ${s.get ? `<p class="qleft">${[0, 1, 2].map((i) => `<span class="${i < 3 - g.get.length ? "" : "coff"}">${a.pic(s.get)}</span>`).join("")}</p>` : ""}<div class="qpad">${[0, 3, 2, 1].map((d) => btn("g:" + d, "k" + d, `<svg viewBox="0 0 24 24" style="transform:rotate(${d * 90}deg)"><path d="M12 4l8 9h-5v7H9v-7H4z"/></svg>`, N[d])).join("")}</div></div>`; }
    case "pairs": return `<div class="qwork"><div class="qmem n${g.it.length}">${g.it.map((p: string, i: number) => { const up = g.open.includes(i) || g.got.includes(i); return btn("f:" + i, `${up ? "up" : ""} ${g.got.includes(i) ? "got" : ""}`, `<span class="bk">⭐</span>${up ? `<span class="fr">${a.pic(p)}</span>` : ""}`, up ? a.label(p) : `${i + 1}번 카드`); }).join("")}</div></div>`;
    case "rub": { const one = s.items.length === 1; return s.items.map((p, i) => { const l = g.left[i], ok = l <= 0, k = 1 - Math.max(0, l) / s.hits, [x, y] = one ? [50, 26] : [[24, 45], [74, 47], [26, 16], [75, 18]][i]; return btn("r:" + i, `qr ${ok ? "ok" : ""} ${one ? "one" : ""}`, `<span class="from" style="opacity:${ok ? 0 : one ? 1 - k * .8 : 1}">${a.pic(p)}</span><span class="to" style="opacity:${ok ? 1 : one ? k * .8 : 0}">${a.pic(s.to)}</span><span class="foam" style="opacity:${ok || one ? 0 : k}"><i></i><i></i><i></i><i></i><i></i></span>`, "문지르기", `data-rub="${i}" style="left:${x}%;bottom:${y}%"`); }).join(""); }
  }
}

const MORE = "아직 주울 것이 남았어요.";
/** 눌렀을 때 */
export function act(s: PlayStep, g: any, k: string, n: number, a: Api) {
  const no = (t: string, back: () => void) => { sfx("no"); a.tip("💡 " + t); a.redraw(); say(t); a.later(() => { back(); a.redraw(); }, 700); };
  if (s.k === "find" && k === "p") {
    const x = g.it[n]; if (!x || x.got) return;
    if (!x.y) { g.bad = n; return no(s.hint, () => { g.bad = -1; }); }
    x.got = 1; sfx("pop"); a.tip(""); a.redraw();
    if (g.it.every((y: any) => !y.y || y.got)) a.later(() => a.done(s.done), 700);
  }
  if (s.k === "sort" && k === "b") {
    const it = s.items[g.i]; if (!it || g.bad >= 0) return;
    if (it.b !== n) { g.bad = n; return no(s.hint, () => { g.bad = -1; }); }
    g.got[n].push(it.pic || "t:" + it.txt); g.i++; sfx("pop"); a.tip(""); a.redraw();
    if (g.i >= s.items.length) a.later(() => a.done(s.done), 700); else if (s.items[g.i].txt) say(s.items[g.i].txt!);
  }
  if (s.k === "mix" && k === "m") {
    if (g.res || g.a === n) return;
    sfx("pop"); if (g.a < 0) { g.a = n; a.tip(""); return a.redraw(); }
    g.b = n; const t = s.todo[g.i], ok = t.of.includes(g.a) && t.of.includes(g.b);
    g.res = s.todo.find((x) => x.of.includes(g.a) && x.of.includes(g.b))!.col; a.redraw();
    const clear = () => { g.a = g.b = -1; g.res = ""; };
    if (!ok) return a.later(() => { sfx("no"); a.tip("💡 " + s.hint); say(s.hint); a.redraw(); a.later(() => { clear(); a.redraw(); }, 900); }, 900);
    sfx("sparkle"); say(t.name + "!");
    a.later(() => { g.i++; if (g.i >= s.todo.length) return a.done(s.done); clear(); a.redraw(); say(s.todo[g.i].name + "을 만들어요."); }, 1600);
  }
  if (s.k === "match") {
    if (k === "u" && g.top[n] < 0) { g.sel = n; sfx("tap"); return a.redraw(); }
    if (k !== "d" || g.top.includes(n)) return;
    if (g.sel < 0) { a.tip("위에서 하나를 먼저 골라요."); say("위에서 하나를 먼저 골라요."); return a.redraw(); }
    if (pairOf(s.top[g.sel]) !== pairOf(s.bot[n])) { g.bad = n; return no(s.hint, () => { g.bad = -1; }); }
    g.top[g.sel] = n; g.sel = -1; sfx("sparkle"); a.tip(""); a.redraw();
    if (g.top.every((x: number) => x >= 0)) a.later(() => a.done(s.done), 900);
  }
  if (s.k === "arc" && k === "c") {
    if (n < g.n) return;
    if (n !== g.n) { const t = find(ARC[g.n][0]); sfx("no"); a.tip("💡 " + t); a.redraw(); return say(t); }
    g.n++; sfx("sparkle"); a.tip(""); a.redraw(); say(ARC[n][0] + "!");
    if (g.n >= 7) a.later(() => a.done(s.done), 1000);
  }
  if (s.k === "light" && k === "w") {
    if (g.n >= s.n) return;
    if (g.on !== "green") { sfx("no"); a.tip("🖐️ " + s.hint); a.redraw(); return say(s.hint); }
    g.n++; sfx("pop"); a.tip(""); a.redraw(); if (g.n >= s.n) a.later(() => a.done(s.done), 700);
  }
  if (s.k === "rub" && k === "r") rub(s, g, n, 2, a);
  if (s.k === "clock" && k === "n") {
    if (g.ok || g.bad) return;
    g.h = n; const t = s.todo[g.i];
    if (n !== t.h) { g.bad = 1; return no(s.hint, () => { g.bad = 0; }); }
    g.ok = true; sfx("sparkle"); a.tip(""); a.redraw();
    a.later(() => { if (g.i + 1 >= s.todo.length) return a.done(s.done); g.i++; g.ok = false; a.redraw(); say(s.todo[g.i].say); }, 1300);
  }
  if (s.k === "maze" && k === "g") {
    if (g.win) return;
    if (g.wall[g.at][n]) { g.bump = n; sfx("tap"); a.redraw(); return a.later(() => { g.bump = -1; a.redraw(); }, 260); }
    g.at += DIR[n][0] + DIR[n][1] * s.w; g.n++; g.bump = -1;
    if (g.get.includes(g.at)) { g.get = g.get.filter((x: number) => x !== g.at); sfx("sparkle"); a.tip(""); } else sfx("pop");
    if (g.at === g.goal) { if (g.get.length) { a.tip(MORE); say(MORE); } else { g.win = true; a.tip(""); a.later(() => a.done(s.done), 700); } }
    a.redraw();
  }
  if (s.k === "pairs" && k === "f") {
    if (g.open.length > 1 || g.open.includes(n) || g.got.includes(n)) return;
    g.open.push(n); sfx("tap"); a.redraw(); if (g.open.length < 2) return;
    const [x, y] = g.open;
    if (g.it[x] === g.it[y]) a.later(() => { g.got.push(x, y); g.open = []; sfx("sparkle"); a.redraw(); if (g.got.length === g.it.length) a.later(() => a.done(s.done), 800); }, 450);
    else a.later(() => { g.open = []; a.redraw(); }, 1100);
  }
}
/** 문지른 만큼 줄어요 */
function rub(s: Extract<PlayStep, { k: "rub" }>, g: any, i: number, by: number, a: Api) {
  if (!(g.left[i] > 0)) return;
  const was = g.left[i]; g.left[i] -= by;
  if (Math.ceil(was / 4) !== Math.ceil(g.left[i] / 4)) sfx("tap");
  if (g.left[i] <= 0) { sfx("sparkle"); a.redraw(); if (g.left.every((x: number) => x <= 0)) a.later(() => a.done(s.done), 900); return; }
  // 문지르는 동안에는 화면을 새로 그리지 않고 진하기만 바꿔요(손가락이 끊기지 않게)
  const e = document.querySelector<HTMLElement>(`[data-rub="${i}"]`); if (!e) return;
  const k = 1 - g.left[i] / s.hits, one = s.items.length === 1, set = (c: string, o: number) => { const x = e.querySelector<HTMLElement>(c); if (x) x.style.opacity = String(o); };
  if (one) { set(".from", 1 - k * .8); set(".to", k * .8); } else set(".foam", k);
  e.classList.remove("wob"); void e.offsetWidth; e.classList.add("wob");
}
/** 신호등 불 바꾸기 · 손가락으로 문지르기 붙이기. alive: 아직 이 놀이 화면인지 */
export function begin(s: PlayStep, g: any, a: Api, alive: () => boolean) {
  if (s.k === "light") {
    const L: [string, number][] = [["red", 2600], ["green", 3200], ["yellow", 1100]]; let i = 0;
    const turn = () => { if (!alive() || g.n >= s.n) return; g.on = L[i][0]; a.redraw(); const ms = L[i][1]; i = (i + 1) % 3; a.later(turn, ms); };
    turn();
  }
  if (s.k === "rub") {
    let lx = 0, ly = 0, sum = 0;
    const mv = (e: PointerEvent) => {
      if (!alive()) return document.removeEventListener("pointermove", mv);
      if (e.pointerType === "mouse" && !e.buttons) return;
      const d = Math.hypot(e.clientX - lx, e.clientY - ly); lx = e.clientX; ly = e.clientY; if (d > 120) return;
      const t = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>("[data-rub]"); if (!t) return;
      if ((sum += d) > 26) { sum = 0; rub(s, g, Number(t.dataset.rub), 1, a); }
    };
    document.addEventListener("pointermove", mv);
  }
}
/** 놀이에서 읽어 주는 짧은 말(녹음 모으기 · tests/unit/quest.test.ts) */
export const PLAY_SAY = [MORE, "위에서 하나를 먼저 골라요.", ...ARC.flatMap(([n]) => [n + "!", find(n)]), ...["주황색", "초록색", "보라색"].flatMap((n) => [n + "!", n + "을 만들어요."])];
