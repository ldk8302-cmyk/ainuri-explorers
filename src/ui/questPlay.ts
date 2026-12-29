/**
 * 🎈 78단계: 새싹 섬 이야기의 놀이 — 찾기 · 나누기 · 색 섞기 · 짝 맞추기 · 무지개 그리기 · 신호등 건너기 · 문지르기
 * 화면 틀 · 진행은 quest.ts 가 하고, 여기서는 놀이마다 모습(view)과 눌렀을 때(act)만 다뤄요
 */
import type { Card, Step } from "../data/questKit";
import { sh } from "../core/util";
import { say } from "../core/speech";
import { sfx } from "../core/sound";
import { billCoin } from "../art/moneyArt";
import { act2, init2, isPlay2, PLAY2_SAY, view2 } from "./questPlay2";

export interface Api {
  pic: (id: string, mood?: string) => string; card: (c: Card) => string; label: (id: string) => string;
  redraw: () => void; later: (f: () => void, ms: number) => void; /** 방금 한 말이 끝난 뒤에 */ said: (f: () => void, ms: number) => void; done: (say: string) => void; tip: (t: string) => void; miss?: () => void;
}
export type PlayStep = Extract<Step, { k: "find" | "sort" | "mix" | "match" | "arc" | "light" | "rub" | "clock" | "maze" | "pairs" | "stars" | "chain" | "off" | "place" | "memo" | "pay" | "code" | "scale" | "tens" | "test" | "talk" | "shadow" | "clue" | "share" | "dial" | "jig" }>;
export const isPlay = (s: Step): s is PlayStep => ["find", "sort", "mix", "match", "arc", "light", "rub", "clock", "maze", "pairs", "stars", "chain", "off", "place", "memo", "pay", "code", "scale", "tens", "test", "talk", "shadow", "clue", "share", "dial", "jig"].includes(s.k);

export const ARC = [["빨강", "#e5483f"], ["주황", "#ff9a3c"], ["노랑", "#ffd84d"], ["초록", "#58b862"], ["파랑", "#4a98ee"], ["남색", "#3a4fa8"], ["보라", "#9a5cc9"]];
const find = (n: string) => `${n}${n === "보라" ? "를" : "을"} 찾아봐요.`;
/** 무지개(n가닥까지) */
export const arcSvg = (n: number, guide = false) => `<svg class="qarc" viewBox="0 0 200 104" aria-hidden="true">${ARC.map(([, c], i) => { const r = 94 - i * 8.6, on = i < n; return on || guide ? `<path d="M${100 - r} 104A${r} ${r} 0 0 1 ${100 + r} 104" style="stroke:${on ? c : "#ffffff8c"}" class="${on ? (i === n - 1 ? "on new" : "on") : ""}"/>` : ""; }).join("")}</svg>`;
const SPOT: [number, number][] = [[17, 50], [50, 53], [83, 50], [17, 28], [50, 30], [83, 28], [17, 5], [50, 7], [83, 5]];
const POTS = ["red", "yellow", "blue", "white"], POTC = ["#e5483f", "#ffd23f", "#3f8ee8", "#ffffff"], POTN = ["빨강", "노랑", "파랑", "하양"];
/** 두 물감을 섞은 색([작은 번호][큰 번호]) */
export const MIXED: Record<string, [string, string]> = { "01": ["#ff9a3c", "주황색"], "02": ["#9a5cc9", "보라색"], "12": ["#4fb35a", "초록색"], "03": ["#ff9fc0", "분홍색"], "13": ["#fff0a6", "연노란색"], "23": ["#9fd4f7", "하늘색"] };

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
  if (isPlay2(s)) return init2(s);
  switch (s.k) {
    case "clock": return { i: 0, h: s.todo[0].from || 0, bad: 0, ok: false };
    case "maze": return { ...makeMaze(s.w, s.h, !!s.get), n: 0, win: false };
    case "stars": return { n: 0, bad: -1 };
    case "chain": return { i: 0, opt: sh([s.todo[0].ans, ...s.todo[0].no]), bad: -1 };
    case "off": return { on: [0, 4], n: 0, last: -1 };
    case "place": return { i: 0, put: [] as number[], bad: -1 };
    case "memo": return { see: true, it: sh([...s.pics, ...s.no]), got: [] as string[], bad: -1 };
    case "pay": return { i: 0, put: [] as number[], bad: 0, ok: false };
    case "code": return { i: 0, prog: [] as number[], run: -1, at: s.todo[0].at, bad: false, ok: false };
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
  if (s.k === "stars") return g.n / s.pts.length;
  if (s.k === "off") return g.n / s.n;
  return 1;
}
/** 어떤 카드가 짝인지: 모양은 모양끼리, 그림은 이름 · 쓰임끼리 */
const KEY: Record<string, string> = { "key-cir": "cir", "key-tri": "tri", "key-sq": "sq", "key-star": "star", bibim: "비빔밥", soup: "국", grill: "생선", fruit: "과일", helmet: "자전거", vest: "물놀이", pads: "스케이트",
  "job-doc": "병원", "pl-hosp": "병원", "job-fire": "소방서", "pl-fire": "소방서", "job-baker": "빵집", "pl-bread": "빵집", "job-police": "경찰서", "pl-police": "경찰서",
  "gem-red": "토끼", rabbit: "토끼", "gem-yellow": "부엉이", owl: "부엉이", "gem-blue": "다람쥐", mail: "다람쥐", "gem-purple": "호랑이", tiger: "호랑이", "pl-yut": "윷", "pl-kite": "연", "pl-top": "팽이", "pl-jegi": "제기" };
export const pairOf = (c: Card) => c.key || c.shape || KEY[c.pic || ""] || c.txt || "";
/** 몇 번: 순서대로 누르는 놀이에서 읽어요 */
const D1 = ["", "일", "이", "삼", "사", "오", "육", "칠", "팔", "구"];
export const NTH = Array.from({ length: 101 }, (_, n) => (n === 100 ? "백" : `${n > 19 ? D1[Math.floor(n / 10)] : ""}${n > 9 ? "십" : ""}${D1[n % 10]}`));
/** 수도꼭지가 놓이는 자리 */
const TAPS: [number, number][] = [[20, 46], [50, 48], [80, 46], [20, 16], [50, 18], [80, 16]];

export function view(s: PlayStep, g: any, a: Api): string {
  if (isPlay2(s)) return view2(s, g, a);
  const btn = (arg: string, cls: string, html: string, name: string, more = "") => `<button class="${cls}" data-act="q" data-arg="${arg}" aria-label="${name}" ${more}>${html}</button>`;
  switch (s.k) {
    case "find": return g.it.map((x: any, i: number) => btn("p:" + i, `qf y${Math.min(2, Math.floor(x.at[1] / 20))} ${x.got ? "got" : ""} ${g.bad === i ? "miss" : ""}`, a.pic(x.p), a.label(x.p), `style="left:${x.at[0]}%;bottom:${x.at[1]}%;--d:${(i * 0.31).toFixed(2)}s" ${x.got ? "disabled" : ""}`)).join("") + `<span class="qleft">${g.it.filter((x: any) => x.got).length} / ${s.yes.length}</span>`;
    case "sort": { const it = s.items[g.i]; return `<div class="qwork"><div class="qnow ${g.bad >= 0 ? "miss" : ""}">${it ? (it.pic ? a.pic(it.pic) : `<b class="qword">${it.txt}</b>`) : "🎉"}</div><div class="qbins">${s.bins.map((b, i) => btn("b:" + i, "qbin", `<span class="in">${g.got[i].map((p: string) => (p.startsWith("t:") ? `<em class="qchip">${p.slice(2)}</em>` : a.pic(p))).join("")}</span>${b.pic ? `<span class="bp">${a.pic(b.pic)}</span>` : ""}<b>${b.txt}</b>`, b.txt + "에 넣기", `style="--c:${b.col}"`)).join("")}</div></div>`; }
    case "mix": { const t = s.todo[Math.min(g.i, s.todo.length - 1)]; return `<div class="qwork"><div class="qgoal"><span class="blob" style="--c:${t.col}"></span><b>${t.name}</b></div><div class="qbowl ${g.res ? "full" : ""}" style="--a:${g.a >= 0 ? POTC[g.a] : "#fff"};--b:${g.b >= 0 ? POTC[g.b] : g.a >= 0 ? POTC[g.a] : "#fff"};--m:${g.res || "#fff"}"><i></i><small>${g.a < 0 ? "물감 두 개를 골라요" : g.b < 0 ? "하나 더 골라요" : ""}</small></div><div class="qopts">${POTS.slice(0, s.white ? 4 : 3).map((p, i) => btn("m:" + i, `qopt ${g.a === i || g.b === i ? "sel" : ""}`, a.pic("paint-" + p) + `<b class="qtxt">${POTN[i]}</b>`, POTN[i] + " 물감")).join("")}</div></div>`; }
    case "match": { const used = g.top as number[]; return `<div class="qwork"><div class="qopts mt n${s.top.length}">${s.top.map((c, i) => btn("u:" + i, `qopt ${g.sel === i ? "sel" : ""} ${used[i] >= 0 ? "gone" : ""}`, a.card(c), `위 ${i + 1}번`, used[i] >= 0 ? "disabled" : "")).join("")}</div><div class="qopts mb n${s.bot.length}">${s.bot.map((c, i) => { const u = used.indexOf(i); return btn("d:" + i, `qopt slot ${u >= 0 ? "good" : ""} ${g.bad === i ? "miss" : ""}`, (u >= 0 ? `<span class="put">${a.card(s.top[u])}</span>` : "") + (u >= 0 && c.hole ? "" : a.card(c)), c.txt || `아래 ${i + 1}번`, u >= 0 ? "disabled" : ""); }).join("")}</div></div>`; }
    case "arc": return `<div class="arcs">${arcSvg(g.n, true)}</div><div class="qwork"><p class="qturn">${ARC.map(([n], i) => `<i class="${i < g.n ? "on" : i === g.n ? "now" : ""}">${n[0]}</i>`).join(" ")}</p><div class="qcols">${g.opt.map((i: number) => btn("c:" + i, i < g.n ? "gone" : "", `<span style="--c:${ARC[i][1]}"></span>`, ARC[i][0], i < g.n ? "disabled" : "")).join("")}</div></div>`;
    case "light": return `<span class="qa walk" style="left:${12 + (g.n / s.n) * 74}%;bottom:14%;width:27%">${a.pic("nuri", g.n >= s.n ? "joy" : "")}</span><span class="qa qlight">${a.pic("light-" + g.on)}</span><span class="qa qcop">${a.pic(g.on === "green" ? "dog-go" : "dog-stop")}</span>${btn("w", "pri big qnext qj", "건너요!", "건너요")}`;
    case "clock": { const t = s.todo[Math.min(g.i, s.todo.length - 1)]; return `<div class="qwork qck"><div class="qgoal">${t.pic ? a.pic(t.pic) : ""}<b>${t.say}</b></div><div class="qdial ${g.bad ? "miss" : ""} ${g.ok ? "ok" : ""}">${clockSvg(g.h)}${Array.from({ length: 12 }, (_, i) => { const r = ((i + 1) * Math.PI) / 6; return btn("n:" + (i + 1), g.h === i + 1 ? "on" : "", "", `${i + 1}`, `style="left:${(50 + Math.sin(r) * 34.5).toFixed(1)}%;top:${(50 - Math.cos(r) * 34.5).toFixed(1)}%"`); }).join("")}</div><p class="qleft">${s.todo.map((_, i) => (i < g.i || g.ok && i === g.i ? "🔔" : "⚪")).join(" ")}</p></div>`; }
    case "maze": { const N = ["위로", "오른쪽으로", "아래로", "왼쪽으로"], c = (i: number) => `left:${((i % s.w) / s.w) * 100}%;top:${(Math.floor(i / s.w) / s.h) * 100}%;width:${100 / s.w}%;height:${100 / s.h}%`;
      return `<div class="qwork qmz"><div class="qmaze" style="--ar:${s.w}/${s.h}">${g.wall.map((x: boolean[], i: number) => `<i class="${x.map((on, d) => (on ? "w" + d : "")).join(" ")}" style="${c(i)}"></i>`).join("")}${g.get.map((i: number) => `<span class="mg" style="${c(i)}">${a.pic(s.get)}</span>`).join("")}<span class="mg goal" style="${c(g.goal)}">${a.pic(s.goal, g.win ? "joy" : "")}</span><span class="mg me ${g.bump >= 0 ? "bump" : ""}" style="${c(g.at)}">${a.pic(s.who, "joy")}</span></div>
        ${s.get ? `<p class="qleft">${[0, 1, 2].map((i) => `<span class="${i < 3 - g.get.length ? "" : "coff"}">${a.pic(s.get)}</span>`).join("")}</p>` : ""}<div class="qpad">${[0, 3, 2, 1].map((d) => btn("g:" + d, "k" + d, `<svg viewBox="0 0 24 24" style="transform:rotate(${d * 90}deg)"><path d="M12 4l8 9h-5v7H9v-7H4z"/></svg>`, N[d])).join("")}</div></div>`; }
    case "pairs": return `<div class="qwork"><div class="qmem n${g.it.length}">${g.it.map((p: string, i: number) => { const up = g.open.includes(i) || g.got.includes(i); return btn("f:" + i, `${up ? "up" : ""} ${g.got.includes(i) ? "got" : ""}`, `<span class="bk">⭐</span>${up ? `<span class="fr">${a.pic(p)}</span>` : ""}`, up ? a.label(p) : `${i + 1}번 카드`); }).join("")}</div></div>`;
    case "stars": { const by = s.by || 1, L = (a: number, b: number, c = "") => `<line class="${c}" x1="${s.pts[a][0]}" y1="${100 - s.pts[a][1]}" x2="${s.pts[b][0]}" y2="${100 - s.pts[b][1]}"/>`, all = g.n >= s.pts.length;
      return `<div class="qstars"><svg class="qsky" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${s.pts.map((_, i) => (i && i < g.n ? L(i - 1, i, i === g.n - 1 ? "new" : "") : "")).join("")}${all ? (s.more || []).map(([x, y]) => L(x, y, "new")).join("") : ""}</svg>${s.pts.map(([x, y], i) => btn("s:" + i, `qs ${i < g.n ? "on" : i === g.n ? "now" : ""} ${g.bad === i ? "miss" : ""}`, `<svg viewBox="0 0 100 100"><path d="m50 5 14 29 32 4-23 22 6 32-29-15-29 15 6-32L4 38l32-4z"/></svg><b>${(i + 1) * by}</b>`, `${(i + 1) * by}번 별`, `style="left:${x}%;bottom:${y}%"`)).join("")}</div>`; }
    case "chain": { const w = [s.first, ...s.todo.slice(0, g.i).map((t) => t.ans)], end = g.i >= s.todo.length, last = w[w.length - 1];
      return `<div class="qwork qch"><div class="qtrain" aria-label="${w.join(", ")}">${w.map((x, i) => `<span class="car ${i === w.length - 1 && i ? "new" : ""}" style="--c:${ARC[i % 6][1]}"><b>${x.slice(0, -1)}<u>${x.slice(-1)}</u></b></span>`).join("")}${end ? "" : '<span class="car q"><b>?</b></span>'}</div>${end ? "" : `<p class="qturn"><i class="now">${last.slice(-1)}</i> 글자로 시작해요</p><div class="qopts">${(g.opt as string[]).map((x, i) => btn("w:" + i, `qopt tx ${g.bad === i ? "miss" : ""}`, `<b class="qtxt">${x}</b>`, x)).join("")}</div>`}</div>`; }
    case "off": return TAPS.map(([x, y], i) => btn("x:" + i, `qtap ${g.on.includes(i) ? "on" : ""} ${g.last === i ? "ok" : ""}`, a.pic(g.on.includes(i) ? s.on : s.off), g.on.includes(i) ? "켜졌어요" : "잠겼어요", `style="left:${x}%;bottom:${y}%"`)).join("") + `<span class="qleft">${s.off.startsWith("tap") ? "💧" : "✅"} ${g.n} / ${s.n}</span>`;
    case "place": { const t = s.todo[Math.min(g.i, s.todo.length - 1)], all = g.i >= s.todo.length;
      return `<div class="qwork qpl"><div class="qgoal">${a.pic(t.pic)}<b>${all ? "다 놓았어요!" : t.say}</b></div><div class="qshelf w${s.w}" style="--w:${s.w}">${Array.from({ length: s.w * s.h }, (_, i) => { const j = s.todo.findIndex((x, k) => k < g.i && x.at === i); return btn("c:" + i, `${j >= 0 ? "full" : ""} ${g.bad === i ? "miss" : ""}`, j >= 0 ? a.pic(s.todo[j].pic) : "", `${Math.floor(i / s.w) + 1}번째 줄 ${(i % s.w) + 1}번째 칸`, j >= 0 ? "disabled" : ""); }).join("")}</div></div>`; }
    case "memo": return `<div class="qwork qmm">${g.see ? `<div class="qsee n${s.pics.length}">${s.pics.map((p) => `<span>${a.pic(p)}<b>${a.label(p)}</b></span>`).join("")}</div>${btn("ok", "pri big qok", "👀 다 외웠어요!", "다 외웠어요")}` : `<div class="qslots n${s.pics.length}">${s.pics.map((_, i) => `<span class="${g.got[i] ? "in" : ""}">${g.got[i] ? a.pic(g.got[i]) : "?"}</span>`).join("")}</div><div class="qmem n${g.it.length}">${g.it.map((p: string, i: number) => btn("m:" + i, `up ${g.got.includes(p) ? "gone" : ""} ${g.bad === i ? "miss" : ""}`, `<span class="fr">${a.pic(p)}</span>`, a.label(p), g.got.includes(p) ? "disabled" : "")).join("")}</div>`}</div>`;
    case "pay": { const t = s.todo[Math.min(g.i, s.todo.length - 1)], sum = g.put.reduce((x: number, y: number) => x + y, 0);
      return `<div class="qwork qpay"><div class="qgoal">${a.pic(t.pic)}<b>${t.say}</b></div><button class="qtray ${g.bad ? "miss" : ""} ${g.ok ? "ok" : ""}" data-act="q" data-arg="back" aria-label="낸 돈 ${sum}원. 누르면 하나 빼요"><span>${g.put.map((v: number) => `<i>${billCoin(v)}</i>`).join("") || "<small>여기에 돈을 내요</small>"}</span><b>${sum}원</b></button><div class="qpurse">${[500, 100, 50].map((v) => btn("v:" + v, "", billCoin(v), v + "원 내기")).join("")}</div>${btn("ok", "pri big qok", "✅ 딱 맞아요!", "딱 맞아요", g.put.length && !g.ok ? "" : "disabled")}</div>`; }
    case "code": { const t = s.todo[Math.min(g.i, s.todo.length - 1)], c = (i: number) => `left:${((i % t.w) / t.w) * 100}%;top:${(Math.floor(i / t.w) / t.h) * 100}%;width:${100 / t.w}%;height:${100 / t.h}%`, AR = (d: number) => `<svg viewBox="0 0 24 24" style="transform:rotate(${d * 90}deg)"><path d="M12 4l8 9h-5v7H9v-7H4z"/></svg>`, N = ["위로", "오른쪽으로", "아래로", "왼쪽으로"];
      return `<div class="qwork qcd"><div class="qgrid" style="--ar:${t.w}/${t.h}">${Array.from({ length: t.w * t.h }, (_, i) => `<i style="${c(i)}"></i>`).join("")}${t.wall.map((i) => `<span class="mg" style="${c(i)}">${a.pic(s.who === "ufo" ? "srock" : "rock")}</span>`).join("")}<span class="mg goal" style="${c(t.to)}">${a.pic(s.goal)}</span><span class="mg me ${g.bad ? "bump" : ""}" style="${c(g.at)}">${a.pic(s.who, "joy")}</span></div>
        ${s.loop ? `<p class="qloop">🔁 ${s.loop}번 되풀이</p>` : ""}<div class="qprog" aria-label="명령 ${g.prog.length}개">${Array.from({ length: s.slots || 8 }, (_, i) => `<span class="${g.run === i ? "now" : ""} ${g.prog[i] !== undefined ? "in" : ""}">${g.prog[i] !== undefined ? AR(g.prog[i]) : ""}</span>`).join("")}</div>
        <div class="qkeys">${[3, 0, 2, 1].map((d) => btn("a:" + d, "", AR(d), N[d])).join("")}${btn("del", "del", "⌫", "하나 지우기")}${btn("go", "go", `<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>출발`, "출발", g.prog.length && g.run < 0 ? "" : "disabled")}</div></div>`; }
    case "rub": { const one = s.items.length === 1; return s.items.map((p, i) => { const l = g.left[i], ok = l <= 0, k = 1 - Math.max(0, l) / s.hits, [x, y] = one ? [50, 26] : [[24, 45], [74, 47], [26, 16], [75, 18]][i]; return btn("r:" + i, `qr ${ok ? "ok" : ""} ${one ? "one" : ""}`, `<span class="from" style="opacity:${ok ? 0 : one ? 1 - k * .8 : 1}">${a.pic(p)}</span><span class="to" style="opacity:${ok ? 1 : one ? k * .8 : 0}">${a.pic(s.to)}</span><span class="foam" style="opacity:${ok || one ? 0 : k}"><i></i><i></i><i></i><i></i><i></i></span>`, "문지르기", `data-rub="${i}" style="left:${x}%;bottom:${y}%"`); }).join(""); }
  }
}

/** 명령 칸 수 */
const RECALL = "무엇이 있었는지 찾아봐요!", MUCH = "돈이 너무 많아요. 다시 내 봐요.";
const MORE = "아직 주울 것이 남았어요.";
/** 눌렀을 때 */
export function act(s: PlayStep, g: any, k: string, n: number, a: Api) {
  if (isPlay2(s)) return act2(s, g, k, n, a);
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
    g.res = MIXED[[g.a, g.b].sort().join("")][0]; a.redraw();
    const clear = () => { g.a = g.b = -1; g.res = ""; };
    if (!ok) return a.later(() => { sfx("no"); a.tip("💡 " + s.hint); say(s.hint); a.redraw(); a.later(() => { clear(); a.redraw(); }, 900); }, 900);
    sfx("sparkle"); say(t.name + "!");
    a.said(() => { g.i++; if (g.i >= s.todo.length) return a.done(s.done); clear(); a.redraw(); say(s.todo[g.i].name + "을 만들어요."); }, 1600);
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
    if (g.n >= 7) a.said(() => a.done(s.done), 1000);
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
    a.later(() => { if (g.i + 1 >= s.todo.length) return a.done(s.done); g.i++; g.ok = false; g.h = s.todo[g.i].from ?? g.h; a.redraw(); say(s.todo[g.i].say); }, 1300);
  }
  if (s.k === "maze" && k === "g") {
    if (g.win) return;
    if (g.wall[g.at][n]) { g.bump = n; sfx("tap"); a.redraw(); return a.later(() => { g.bump = -1; a.redraw(); }, 260); }
    g.at += DIR[n][0] + DIR[n][1] * s.w; g.n++; g.bump = -1;
    if (g.get.includes(g.at)) { g.get = g.get.filter((x: number) => x !== g.at); sfx("sparkle"); a.tip(""); } else sfx("pop");
    if (g.at === g.goal) { if (g.get.length) { a.tip(MORE); say(MORE); } else { g.win = true; a.tip(""); a.later(() => a.done(s.done), 700); } }
    a.redraw();
  }
  if (s.k === "stars" && k === "s") {
    if (n < g.n || g.bad >= 0) return;
    if (n !== g.n) { g.bad = n; return no(`${NTH[(g.n + 1) * (s.by || 1)]} 번은 어디 있을까요?`, () => { g.bad = -1; a.tip(""); }); }
    g.n++; sfx(g.n >= s.pts.length ? "sparkle" : "pop"); a.redraw(); if (g.n >= s.pts.length) a.later(() => a.done(s.done), 1100);
  }
  if (s.k === "chain" && k === "w") {
    const t = s.todo[g.i]; if (!t || g.bad >= 0) return;
    if (g.opt[n] !== t.ans) { g.bad = n; return no(s.hint, () => { g.bad = -1; }); }
    g.i++; sfx("sparkle"); a.tip(""); say(t.ans + "!"); const nx = s.todo[g.i]; if (nx) g.opt = sh([nx.ans, ...nx.no]); a.redraw();
    if (!nx) a.said(() => a.done(s.done), 1300);
  }
  if (s.k === "off" && k === "x") {
    if (g.n >= s.n) return;
    if (!g.on.includes(n)) { sfx("tap"); a.tip("💡 " + s.hint); return a.redraw(); }
    g.on = g.on.filter((x: number) => x !== n); g.last = n; g.n++; sfx("pop"); a.tip(""); if (g.n >= s.n) g.on = []; a.redraw();
    if (g.n >= s.n) a.later(() => a.done(s.done), 700);
  }
  if (s.k === "place" && k === "c") {
    const t = s.todo[g.i]; if (!t || g.bad >= 0) return;
    if (n !== t.at) { g.bad = n; return no(s.hint, () => { g.bad = -1; }); }
    g.i++; sfx("sparkle"); a.tip(""); a.redraw(); if (g.i >= s.todo.length) a.later(() => a.done(s.done), 1000); else a.later(() => say(s.todo[g.i].say), 500);
  }
  if (s.k === "memo") {
    if (k === "ok" && g.see) { g.see = false; sfx("tap"); a.redraw(); return say(RECALL); }
    const p = g.it[n]; if (k !== "m" || g.see || g.bad >= 0 || g.got.includes(p)) return;
    if (!s.pics.includes(p)) { g.bad = n; return no(s.hint, () => { g.bad = -1; }); }
    g.got.push(p); sfx("sparkle"); a.tip(""); a.redraw(); if (g.got.length === s.pics.length) a.later(() => a.done(s.done), 900);
  }
  if (s.k === "pay") {
    const t = s.todo[g.i]; if (!t || g.ok || g.bad) return;
    if (k === "v" && g.put.length < 8) { g.put.push(n); sfx("coin"); a.tip(""); return a.redraw(); }
    if (k === "back" && g.put.length) { g.put.pop(); sfx("tap"); return a.redraw(); }
    if (k !== "ok" || !g.put.length) return;
    const sum = g.put.reduce((x: number, y: number) => x + y, 0);
    if (sum !== t.won) { g.bad = 1; return no(sum > t.won ? MUCH : s.hint, () => { g.bad = 0; }); }
    g.ok = true; sfx("sparkle"); a.tip(""); a.redraw();
    a.later(() => { if (g.i + 1 >= s.todo.length) return a.done(s.done); g.i++; g.put = []; g.ok = false; a.redraw(); say(s.todo[g.i].say); }, 1200);
  }
  if (s.k === "code") {
    const t = s.todo[g.i]; if (!t || g.run >= 0 || g.ok || g.bad) return;
    if (k === "a" && g.prog.length < (s.slots || 8)) { g.prog.push(n); sfx("pop"); a.tip(""); return a.redraw(); }
    if (k === "del" && g.prog.length) { g.prog.pop(); sfx("tap"); return a.redraw(); }
    if (k !== "go" || !g.prog.length) return;
    const fail = () => { g.run = -1; g.bad = true; no(s.hint, () => { g.bad = false; g.at = t.at; }); };
    const walk = (i: number) => {
      if (g.at === t.to) { g.run = -1; g.ok = true; sfx("sparkle"); a.redraw(); return a.later(() => { if (g.i + 1 >= s.todo.length) return a.done(s.done); g.i++; Object.assign(g, { prog: [], ok: false, at: s.todo[g.i].at }); a.redraw(); }, 1100); }
      if (i >= g.prog.length * (s.loop || 1)) return fail();
      const now = i % g.prog.length; g.run = now; const x = (g.at % t.w) + DIR[g.prog[now]][0], y = Math.floor(g.at / t.w) + DIR[g.prog[now]][1], to = y * t.w + x;
      if (x < 0 || y < 0 || x >= t.w || y >= t.h || t.wall.includes(to)) { a.redraw(); return a.later(fail, 350); }
      g.at = to; sfx("pop"); a.redraw(); a.later(() => walk(i + 1), 520);
    };
    a.tip(""); walk(0);
  }
  if (s.k === "pairs" && k === "f") {
    if (g.open.length > 1 || g.open.includes(n) || g.got.includes(n)) return;
    g.open.push(n); sfx("tap"); a.redraw(); if (g.open.length < 2) return;
    const [x, y] = g.open;
    if (g.it[x] === g.it[y]) a.later(() => { g.got.push(x, y); g.open = []; sfx("sparkle"); a.redraw(); if (g.got.length === g.it.length) a.later(() => a.done(s.done), 800); }, 450);
    else { g.no = (g.no || 0) + 1; a.later(() => { g.open = []; a.redraw(); }, 1100); }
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
    const [r, gr, y] = s.ms || [2600, 3200, 1100], L: [string, number][] = [["red", r], ["green", gr], ["yellow", y]]; let i = 0;
    const turn = () => { if (!alive() || g.n >= s.n) return; g.on = L[i][0]; a.redraw(); const ms = L[i][1]; i = (i + 1) % 3; a.later(turn, ms); };
    turn();
  }
  if (s.k === "off") { // 잠가도 다른 꼭지가 또 새요(한꺼번에 세 개까지)
    const drip = () => { if (!alive() || g.n >= s.n) return; if (g.on.length < Math.min(3, s.n - g.n)) { g.on.push(sh([0, 1, 2, 3, 4, 5].filter((i) => !g.on.includes(i) && i !== g.last))[0]); a.redraw(); } a.later(drip, s.ms || 1100); };
    a.later(drip, s.ms || 1100);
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
export const PLAY_SAY = [...PLAY2_SAY, MORE, RECALL, MUCH, "위에서 하나를 먼저 골라요.", ...ARC.flatMap(([n]) => [n + "!", find(n)]), ...Object.values(MIXED).flatMap(([, n]) => [n + "!", n + "을 만들어요."])];
