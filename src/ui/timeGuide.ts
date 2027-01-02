/**
 * ⏰ 시계 보는 방법 · 📅 달력 보는 방법: 주제를 누르면 퀴즈보다 먼저 나오는 안내(글은 data/timeGuide.ts)
 * - 첫 화면(배울 것 목록) → 한 쪽씩(그림 + 읽어 주는 글 + 직접 해 보기) → 끝 → 퀴즈
 * - 읽는 줄에 맞춰 그림에서 가리키는 곳이 빛나요. ✕ 는 바로 앞 화면으로 가요
 * - 이미 아는 친구는 첫 화면의 퀴즈 버튼으로 바로 갈 수 있어요
 */
import { say, hush, warmVoice } from "../core/speech";
import { sfx } from "../core/sound";
import { emojify as emo, plainArrow } from "./emoji";
import { isWide } from "../wide";
import { bar, quiet, speak } from "./topicStage";
import { DAYLINE, DOW, EX, GUIDE, HAND_SAY, MDAY, NEAR, daySay, dowSay, fiveSay, minSay, monSay, numSay, TAP_SAY, timeSay, weekSay, type GuideKind } from "../data/timeGuide";
import type { Gain } from "../game/activity";
const emojify = (h: string) => emo(plainArrow(h));

interface State { k: GuideKind; who: string; go: () => void; reward?: () => Gain; i: number; /** 지금 읽는 줄(-1: 안 읽어요) */ on: number; run: number; /** 직접 해 보는 중 */ try: boolean; h: number; m: number; pick: number; show: boolean; gain?: Gain; /** 앞 쪽 끝에서 짝꿍이 이미 물어본 쪽 */ hint?: number; /** 짧은 바늘 찾기: 맞힌 수 */ hit?: number; /** 방금 맞혔어요 */ good?: boolean }
let G: State | null = null;
const root = () => document.getElementById("tgm");
const KEY = (id: string) => "kk-tg-" + id;
const seen = (id: string): string[] => { try { const a = JSON.parse(localStorage.getItem(KEY(id)) || "[]"); return Array.isArray(a) ? a : []; } catch { return []; } };
const mark = (id: string, k: string) => { try { localStorage.setItem(KEY(id), JSON.stringify([...new Set([...seen(id), k])])); } catch { /* */ } };
const pages = () => GUIDE[G!.k].pages, page = () => pages()[G!.i];
const has = (k: string) => seen(G!.who).includes(`${G!.k}:${k}`);

/** quiet: 퀴즈를 그만두고 돌아올 때(인사말을 다시 하지 않아요) */
export function openGuide(k: GuideKind, who: string, go: () => void, reward?: () => Gain, quiet = false) {
  root()?.remove();
  G = { k, who, go, reward, i: -1, on: -1, run: 0, try: false, h: 10, m: 10, pick: -1, show: false };
  const m = document.createElement("div");
  m.id = "tgm"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", GUIDE[k].title.replace(/^\S+ /, ""));
  m.addEventListener("click", onClick); m.addEventListener("pointerdown", grab);
  document.body.appendChild(m); paint();
  if (!quiet) { sfx("sparkle"); say(GUIDE[k].hello); }
}
export function closeGuide() { if (!G) return; G = null; hush(); root()?.remove(); }

// ───────── 그림 ─────────
const F = 'font-family="Jua,sans-serif" text-anchor="middle"';
const at = (deg: number, r: number) => { const a = (deg * Math.PI) / 180; return [50 + r * Math.sin(a), 50 - r * Math.cos(a)].map((n) => n.toFixed(2)); };
interface Look { /** 빛나는 곳 */ hl?: "num" | "h" | "m" | "turn" | "tick" | ""; /** 바깥에 5, 10, 15… */ five?: boolean; /** 색칠한 부채꼴(도) */ arc?: [number, number]; ring?: number[]; tap?: boolean; drag?: boolean; noM?: boolean; /** 숫자만(바늘 없이) */ noH?: boolean }
/** 안내용 큰 시계: 바깥 테두리에 분 숫자를 쓸 수 있고, 숫자를 누를 수 있어요 */
export function bigClock(h: number, m: number, o: Look = {}) {
  const R = o.five ? 40 : 47, k = R / 47; let t = "";
  if (o.arc) { const [a, b] = o.arc, big = b - a > 180 ? 1 : 0, p = at(a, 41 * k), q = at(b, 41 * k); t += b - a >= 360 ? `<circle cx="50" cy="50" r="${41 * k}" fill="#fff0b3"/>` : `<path d="M50 50L${p}A${41 * k} ${41 * k} 0 ${big} 1 ${q}Z" fill="#fff0b3"/>`; }
  for (let i = 0; i < 60; i++) { const [x1, y1] = at(i * 6, (i % 5 ? 42 : 40.5) * k), [x2, y2] = at(i * 6, 44 * k); t += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.hl === "tick" && i % 5 ? "#ff7b54" : "#a9adc2"}" stroke-width="${i % 5 ? (o.hl === "tick" ? 1 : 0.7) : 1.6}"/>`; }
  // 긴 바늘은 숫자 앞에서 멈춰 숫자를 가리지 않고, 작은 눈금을 가리킬 때만 눈금까지 뻗어요
  const ha = ((h % 12) + m / 60) * 30, ma = m * 6, [hx, hy] = at(ha, 17 * k), [mx, my] = at(ma, (m % 5 ? 40 : 26.5) * k), [kx, ky] = at(ma, 20 * k);
  const glow = (x: string, y: string, w: number) => `<line x1="50" y1="50" x2="${x}" y2="${y}" stroke="#ffd43b" stroke-width="${w}" stroke-linecap="round" class="tgglow"/>`;
  const hands = `${o.noM ? "" : `<g data-g="hand:1">${o.hl === "m" ? glow(mx, my, 9) : ""}<line x1="50" y1="50" x2="${mx}" y2="${my}" stroke="#2b2d42" stroke-width="3.2" stroke-linecap="round"/>${o.drag ? `<circle cx="${kx}" cy="${ky}" r="6" fill="#3a86ff" stroke="#fff" stroke-width="2" class="tgknob"/>` : `<line x1="50" y1="50" x2="${mx}" y2="${my}" stroke="transparent" stroke-width="13"/>`}</g>`}
    ${o.noH ? "" : `<g data-g="hand:0">${o.hl === "h" ? glow(hx, hy, 12) : ""}<line x1="50" y1="50" x2="${hx}" y2="${hy}" stroke="#e63946" stroke-width="5.6" stroke-linecap="round"/><line x1="50" y1="50" x2="${hx}" y2="${hy}" stroke="transparent" stroke-width="14"/></g><circle cx="50" cy="50" r="3.4" fill="#2b2d42"/>`}`;
  let num = "", out = "";
  for (let i = 1; i <= 12; i++) {
    const [x, y] = at(i * 30, 34 * k), hot = o.hl === "num" || o.ring?.includes(i);
    num += `<g ${o.tap ? `data-g="n:${i}" class="tgn" role="button" aria-label="${i}"` : ""}>${hot || o.tap ? `<circle cx="${x}" cy="${y}" r="${6.6 * k}" fill="${hot ? "#ffe08a" : "#eef4ff"}" ${hot ? 'stroke="#ff9f1c" stroke-width="1"' : ""}/>` : ""}<text x="${x}" y="${(+y + 3.6 * k).toFixed(2)}" font-size="${10.4 * k}" fill="#2b2d42" stroke="#fff" stroke-width="${hot || o.tap ? 0 : 3}" paint-order="stroke" stroke-linejoin="round" ${F}>${i}</text></g>`;
    if (o.five) { const [u, v] = at(i * 30, 46); out += `<text x="${u}" y="${(+v + 2).toFixed(2)}" font-size="5.6" fill="${o.ring?.includes(i) ? "#e8590c" : "#3a6ff7"}" ${F}>${i === 12 ? 60 : i * 5}</text>`; }
  }
  const turn = o.hl === "turn" ? `<g class="tgturn"><path d="M50 23A27 27 0 0 1 77 50" fill="none" stroke="#2f9e44" stroke-width="3.4" stroke-linecap="round"/><path d="M71.5 47.5L77 55L82.5 47.5Z" fill="#2f9e44"/></g>` : "";
  return `<svg class="tgclock" data-ha="${ha}" data-ma="${ma}" viewBox="0 0 100 100" role="img" aria-label="${h}시 ${m}분을 가리키는 시계"><circle cx="50" cy="50" r="${R}" fill="#fff" stroke="#ff7b54" stroke-width="${5 * k}"/>${t}${hands}${num}${out}${turn}</svg>`;
}
interface CalLook { /** 글 제목 · 요일 줄 · 숫자가 빛나요 */ hl?: "m" | "w" | "d" | ""; col?: number; row?: number; cells?: Record<number, string>; tapD?: boolean; tapW?: boolean; red?: number[]; /** 손가락이 올라가는 길: 날짜 */ up?: number; rows?: number[]; wk?: number[] }
/** 안내용 큰 달력(st: 1일의 요일, 0 = 일요일) */
export function bigCal(mon: number, st: number, days: number, o: CalLook = {}) {
  const W = 40, H = 34, top = 72, rows = Math.ceil((st + days) / 7), w = W * 7 + 12, h = top + rows * H + 8, X = (c: number) => 6 + W * c + W / 2, colr = (c: number, n = 0) => (c === 0 || o.red?.includes(n) ? "#e03131" : c === 6 ? "#1c64e8" : "#2b2d42");
  let t = `<rect x="1.5" y="1.5" width="${w - 3}" height="${h - 3}" rx="16" fill="#fff" stroke="#ff7b54" stroke-width="3"/>`;
  t += `<rect x="${w / 2 - 44}" y="7" width="88" height="30" rx="15" fill="${o.hl === "m" ? "#ffe08a" : "#fff4ef"}"/><text x="${w / 2}" y="30" font-size="22" fill="#d9480f" ${F}>${mon}월</text>`;
  if (o.hl === "w") t += `<rect x="6" y="42" width="${W * 7}" height="25" rx="10" fill="#ffe08a"/>`;
  if (o.hl === "d") t += `<rect x="6" y="${top - 2}" width="${W * 7}" height="${rows * H + 2}" rx="12" fill="#fff6d6"/>`;
  if (o.col !== undefined) t += `<rect x="${6 + W * o.col + 1}" y="42" width="${W - 2}" height="${top - 42 + rows * H}" rx="10" fill="#fff0b3"/>`;
  if (o.row !== undefined) t += `<rect x="6" y="${top + o.row * H}" width="${W * 7}" height="${H - 2}" rx="12" fill="#fff0b3"/>`;
  for (const c of o.wk || []) t += `<rect x="${6 + W * c + 1}" y="42" width="${W - 2}" height="${top - 42 + rows * H}" rx="10" fill="${c === 0 || c === 6 ? "#ffe3ec" : "#e3f4ff"}"/>`;
  for (let c = 0; c < 7; c++) t += `<g ${o.tapW ? `data-g="w:${c}" class="tgn" role="button" aria-label="${DOW[c]}"` : ""}><rect x="${6 + W * c + 3}" y="44" width="${W - 6}" height="21" rx="8" fill="${o.tapW && o.hl !== "w" ? "#eef4ff" : "transparent"}" fill-opacity="${o.col === c ? 0 : 1}"/><text x="${X(c)}" y="60" font-size="16" fill="${colr(c)}" ${F}>${DOW[c][0]}</text></g>`;
  for (let n = 1; n <= days; n++) {
    const c = (st + n - 1) % 7, r = Math.floor((st + n - 1) / 7), y = top + r * H, f = o.cells?.[n], ring = f === "O";
    t += `<g ${o.tapD ? `data-g="d:${n}" class="tgn" role="button" aria-label="${n}일"` : ""}><rect x="${6 + W * c + 2}" y="${y + 1}" width="${W - 4}" height="${H - 4}" rx="10" fill="${f && !ring ? f : "transparent"}" ${f && !ring ? 'stroke="#ff7b54" stroke-width="2"' : ""}/>${ring ? `<circle cx="${X(c)}" cy="${y + 15.5}" r="15.5" fill="#fff" stroke="#e8590c" stroke-width="3"/>` : ""}<text x="${X(c)}" y="${y + 21}" font-size="17" fill="${colr(c, n)}" ${F}>${n}</text></g>`;
  }
  if (o.up) { const c = (st + o.up - 1) % 7, y = top + Math.floor((st + o.up - 1) / 7) * H; t += `<g class="tgup"><path d="M${X(c) + 15} ${y + 2}V72" stroke="#2f9e44" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M${X(c) + 9} 75L${X(c) + 15} 65L${X(c) + 21} 75Z" fill="#2f9e44"/></g>`; }
  return `<svg class="tgcal" viewBox="0 0 ${w} ${h}" role="img" aria-label="${mon}월 달력">${t}</svg>`;
}
const digi = (h: number, m: number, on: number) => `<div class="tgdigi" role="img" aria-label="${h}시 ${m}분"><b class="${on === 1 ? "on" : ""}">${h}</b><i>:</i><b class="${on === 2 ? "on" : ""}">${String(m).padStart(2, "0")}</b></div>`;
const badge = (t: string) => `<p class="tgsay" id="tgsay" aria-live="polite">${t}</p>`;
const btn = (g: string, t: string, on = false) => `<button class="tgb${on ? " on" : ""}" data-g="${g}">${t}</button>`;
const today = () => { const d = new Date(); return { m: d.getMonth() + 1, d: d.getDate(), w: d.getDay(), st: new Date(d.getFullYear(), d.getMonth(), 1).getDay(), n: new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate() }; };
const Y = "#ffe08a", GR = "#c3f0ca", BL = "#cfe4ff";

/** 지금 쪽의 그림과 해 보기 버튼 */
function fig(): string {
  const g = G!, k = page().k, on = g.on, t = g.try, ex = (o: CalLook) => bigCal(EX.m, EX.st, EX.n, o);
  switch (k) {
    // ⏰ 시계
    case "num": return bigClock(12, 0, { tap: true, noM: true, noH: true, ring: t ? [g.pick] : on === 0 ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] : on === 1 ? [12, 6] : on === 2 ? [1, 2, 3] : [] }) + badge(t ? String(g.pick) : on === 1 ? "위 12 · 아래 6" : "1부터 12까지");
    case "short": { const h = t ? g.h : on < 1 ? 12 : on; return bigClock(h, 0, { tap: true, noM: true, hl: "h", ring: t || on > 0 ? [h] : [] }) + badge(t || on > 0 ? `${h}시` : "몇 시일까요?"); }
    case "tap": return bigClock(g.h, 0, { tap: true, noM: true, hl: "h", ring: g.good ? [g.h] : [] }) + badge(g.good ? `${g.h}시` : "몇 시일까요?") + `<div class="tghit">${[0, 1, 2].map((i) => `<i class="${i < (g.hit ?? 0) ? "on" : ""}">⭐</i>`).join("")}</div>`;
    case "near": { const s = t ? g.pick : on; return `<div class="tgtwo">${[[7, 0, "7시"], [7, 24, "7시쯤"]].map(([h, m, n], i) => `<button data-g="pair:${i}" class="${s === i || s === 2 ? "on" : ""}">${bigClock(h as number, m as number, { noM: true, hl: s === i || s === 2 ? "h" : "", ring: [7] })}<b>${n}</b></button>`).join("")}</div>`; }
    case "hands": return bigClock(10, 10, { hl: t ? (g.pick === 0 ? "h" : g.pick === 1 ? "m" : "") : (["num", "h", "m", "turn"] as const)[on] }) + `<div class="tgrow">${btn("hand:0", "🔴 짧은 바늘", t && g.pick === 0)}${btn("hand:1", "⚫ 긴 바늘", t && g.pick === 1)}</div>`;
    case "hour": return bigClock(t ? g.h : 3, 0, { tap: true, hl: t ? "h" : on === 0 ? "m" : on > 0 ? "h" : "", ring: t ? [g.h] : on === 0 ? [12] : on > 0 ? [3] : [] }) + badge(`${t ? g.h : 3}시`);
    case "half": return bigClock(t ? g.h : 3, 30, { tap: true, hl: t ? "h" : on === 0 ? "m" : on > 0 ? "h" : "", ring: t ? [g.h] : on === 0 ? [6] : on === 1 ? [3, 4] : on > 1 ? [3] : [], arc: !t && (on === 1 || on === 2) ? [90, 120] : undefined }) + badge(`${t ? g.h : 3}시 30분`);
    case "five": { const n = t ? g.pick : on === 0 ? 1 : on === 3 ? 12 : 3; return bigClock(12, (n % 12) * 5, { tap: true, five: true, hl: "m", ring: t ? [g.pick] : on === 1 ? [1, 2, 3] : on === 2 ? [1, 2, 3, 4] : on === 3 ? [12] : [], arc: [0, n === 12 && !t ? 360 : (n % 12) * 30] }) + badge(t && n === 12 ? "정각" : `${n * 5}분`); }
    case "one": { const m = t ? g.m : on === 0 || on === 1 ? 11 : 13; return bigClock(t ? g.h : 3, m, { hl: on === 0 && !t ? "tick" : "m", five: true, ring: !t && on >= 2 ? [2] : [], arc: !t && on === 1 ? [60, 66] : !t && on >= 2 ? [60, 78] : undefined }) + badge(m ? `${m}분` : "정각") + `<div class="tgrow">${btn("min:-1", "− 1분")}${btn("min:1", "+ 1분")}</div>`; }
    case "steps": { const h = t ? g.h : 7, m = t ? g.m : 20, op = t ? g.show : on === 2; return bigClock(h, m, { hl: t ? "" : on === 0 ? "h" : on === 1 ? "m" : "", ring: t ? [] : on === 0 ? [7] : on === 1 ? [4] : [] }) + badge(op ? `${h}시 ${m}분` : !t && on === 0 ? "7시" : !t && on === 1 ? "20분" : "몇 시 몇 분?") + `<div class="tgrow">${btn("ans", "✅ 정답 보기")}${btn("more", "🔄 다른 시계")}</div>`; }
    case "digi": return digi(4, 5, on) + `<div class="tgeq">=</div>` + bigClock(4, 5, { hl: on === 1 ? "h" : on === 2 ? "m" : "" }) + badge(on === 1 ? "4시" : on === 2 ? "5분" : "4시 5분");
    case "day": { const n = t ? g.pick : on === 1 ? 0 : on === 2 ? 1 : -1, d = DAYLINE[n]; return `<div class="tgday"><div class="${(t ? d[1] : ["", "오전", "오후", ""][Math.max(0, on)]) === "오전" ? "on" : ""}"><b>🌅 오전</b><small>밤 12시 ~ 낮 12시</small></div><div class="${(t ? d[1] : ["", "오전", "오후", ""][Math.max(0, on)]) === "오후" ? "on" : ""}"><b>🌙 오후</b><small>낮 12시 ~ 밤 12시</small></div></div>
      <div class="tgsky">${DAYLINE.map((x, i) => `<button data-g="sky:${i}" class="${t && g.pick === i ? "on" : ""}"><img src="art/quest/clock/${x[0]}.webp" alt="" draggable="false">${bigClock(x[2], 0)}<b>${x[1]} ${x[2]}시</b></button>`).join("")}</div>`; }
    case "free": return bigClock(g.h, g.m, { drag: true, five: true }) + badge(`${g.h}시${g.m ? ` ${g.m}분` : ""}`) + `<div class="tgrow">${btn("add:-60", "− 1시간")}${btn("add:-5", "− 5분")}${btn("add:5", "+ 5분")}${btn("add:60", "+ 1시간")}</div>`;
    // 📅 달력
    case "look": return ex({ hl: (["", "m", "w", "d"] as const)[on] });
    case "week": return ex({ tapW: true, hl: !t && (on === 0 || on === 1) ? "w" : "", col: t ? g.pick : on === 2 ? 1 : on === 3 ? 0 : undefined }) + badge(t ? DOW[g.pick] : "일주일");
    case "find": { const n = t ? g.pick : 15, c = (EX.st + n - 1) % 7, go = t || on > 0; return ex({ tapD: true, cells: t || on >= 0 ? { [n]: Y } : {}, col: go ? c : undefined, up: go && n > 0 ? n : undefined }) + badge(t || on === 2 ? `${EX.m}월 ${n}일 ${DOW[c]}` : `${EX.m}월 15일은?`); }
    case "near": { const L = t ? [g.pick] : on === 0 ? [2, 1] : on === 1 ? [2, 3] : on === 2 ? [2, 4, 0] : on === 3 ? [] : [2], cells = Object.fromEntries(L.map((i) => [NEAR[i][1], i === 2 ? Y : i < 2 ? BL : GR])); return ex({ cells: on === 3 && !t ? { 18: Y, 19: GR } : cells }) + `<div class="tgrow five">${NEAR.map((x, i) => btn(`near:${i}`, x[0], L.includes(i))).join("")}</div>`; }
    case "seven": return ex({ row: on === 0 ? 2 : undefined, cells: on === 1 ? { 15: Y, 22: GR } : on === 2 ? { 15: Y, 8: BL } : {}, wk: on === 3 ? [0, 6] : on === 4 ? [1, 2, 3, 4, 5] : [] });
    case "year": return `<div class="tgyear">${MDAY.map((n, i) => { const hot = t ? g.pick === i + 1 : on === 0 || (on === 1 && (i === 11 || i === 0)) || (on === 3 && i === 1); return `<button data-g="mon:${i + 1}" class="${hot ? "on" : ""} d${n}"><b>${i + 1}월</b><small>${i === 1 ? "28 · 29일" : `${n}일`}</small></button>`; }).join("")}</div>`;
    case "red": return bigCal(5, 5, 31, { red: [5], wk: on === 1 ? [0] : [], cells: on === 2 ? { 5: Y } : on === 3 ? { 22: "O" } : on === 0 ? { 3: Y, 5: Y, 10: Y, 17: Y, 24: Y, 31: Y } : {} });
    case "today": { const d = today(); return bigCal(d.m, d.st, d.n, { cells: { [d.d]: Y }, tapD: true }) + badge(t || on === 2 ? `오늘은 ${d.m}월 ${d.d}일 ${DOW[d.w]}` : "오늘은 며칠일까요?"); }
  }
  return "";
}

// ───────── 화면 ─────────
const X = `<button class="mx" data-g="x" aria-label="닫기">✕</button>`;
function list() {
  const L = pages(), n = L.filter((p) => has(p.k)).length, all = n === L.length, next = Math.max(0, L.findIndex((p) => !has(p.k)));
  return `${X}<h2>${GUIDE[G!.k].title}</h2><p class="tcwho">${G!.k === "clock" ? "시계 보는 방법" : "달력 보는 방법"}을 배워요</p>${bar("clock", GUIDE[G!.k].hello)}
    <p class="tcprog">⭐ ${n} / ${L.length}<span><i style="width:${Math.round((n / L.length) * 100)}%"></i></span></p>
    <div class="tcls lzmap">${L.map((p, i) => `<button class="tcl tgl ${has(p.k) ? "done" : i === next && !all ? "next" : ""}" data-g="open:${i}"><i>${p.icon}</i><span><b>${i + 1}. ${p.name}</b><small>${p.hint}</small></span><em>${has(p.k) ? "⭐" : "▶"}</em></button>`).join("")}</div>
    <div class="tcfoot tgfoot lzfoot">${all ? "" : `<button class="pri" data-g="open:${next}">${n ? "이어서 배우기" : "처음부터 배우기"} ▶</button>`}<button class="${all ? "pri" : "ghost"}" data-g="quiz">${GUIDE[G!.k].quiz} ▶</button></div>`;
}
function body() {
  const p = page(), L = pages();
  return `${X}<div class="tcdots">${L.map((_, i) => `<i class="${i < G!.i ? "d" : i === G!.i ? "c" : ""}"></i>`).join("")}</div><h2>${p.icon} ${p.name}</h2>${bar("clock", p.hook, "tell")}
    <div class="tgfig lzfig" id="tgfig">${fig()}</div>${p.ask ? `<button class="tgask lztease" data-g="ask">👆 ${p.ask}</button>` : ""}
    <ol class="tcdid path keys">${p.lines.map((t, i) => `<li data-g="line:${i}" data-i="${i}" role="button" tabindex="0" aria-label="${t}"><i>${i + 1}</i></li>`).join("")}</ol>
    <div class="tcfoot lzfoot"><div class="tcrow"><button class="ghost" data-g="step:-1">◀ ${G!.i ? "앞" : "목록"}</button><button class="ghost" data-g="read">🔊 듣기</button><button class="pri" data-g="step:1">${G!.i === L.length - 1 ? "다 배웠어요!" : "다음 ▶"}</button></div></div>`;
}
const done = () => `${X}<h2>🎉 다 배웠어요!</h2>${bar("clock", GUIDE[G!.k].done, "joy")}<div class="tgfig lzfig">${G!.k === "clock" ? bigClock(3, 0) : bigCal(EX.m, EX.st, EX.n, { cells: { 15: Y } })}</div>${G!.gain ? `<p class="tcgain">💰 +${G!.gain.pt}P${G!.gain.lines.map((l) => `<br>${l}`).join("")}</p>` : ""}
  <div class="tcfoot lzfoot"><button class="ghost" data-g="list">목록으로</button><button class="pri" data-g="quiz">${GUIDE[G!.k].quiz} ▶</button></div>`;
function paint() {
  const m = root(); if (!m || !G) return;
  m.innerHTML = emojify(`<div class="mbox tcbox tgbox${isWide() ? " lzbox" : ""}">${G.i < 0 ? list() : G.i >= pages().length ? done() : body()}</div>`); m.scrollTop = 0;
}
/** 그림만 다시(읽는 줄이 바뀌거나 해 볼 때) */
function redraw() {
  const f = document.getElementById("tgfig"); if (!f || !G) return;
  const old = f.querySelectorAll<SVGElement>(".tgclock"), was = [...old].map((e) => [Number(e.dataset.ha), Number(e.dataset.ma)]);
  f.innerHTML = emojify(fig());
  spin(f, was);
  root()!.querySelectorAll<HTMLElement>(".tcdid li").forEach((e) => { const on = Number(e.dataset.i) === G!.on; if (on || (G!.on >= 0 && e.classList.contains("on"))) e.classList.add("ok"); e.classList.toggle("on", on); });
}
/** 바늘이 휙 바뀌지 않고 시계 방향으로 돌아가요(시간은 늘 앞으로) */
function spin(f: HTMLElement, was: number[][]) {
  const k = page().k; if (k === "free" || k === "near" || k === "day") return;
  f.querySelectorAll<SVGElement>(".tgclock").forEach((e, i) => {
    if (!was[i]) return;
    [["hand:0", 0], ["hand:1", 1]].forEach(([s, j]) => {
      const g = e.querySelector(`[data-g="${s}"]`), d = ((Number(j ? e.dataset.ma : e.dataset.ha) - was[i][j as number]) % 360 + 360) % 360;
      if (g && d) g.animate?.([{ transform: `rotate(${-d}deg)` }, { transform: "rotate(0deg)" }], { duration: Math.min(1400, 500 + d * 4), easing: "ease-in-out" });
    });
  });
}
function stop() { if (G) G.run++; hush(); }
function read(i = 0, one = false) {
  if (!G || G.i < 0 || G.i >= pages().length) return;
  const run = ++G.run, L = page().lines, mine = () => !!G && G.run === run, pal = (t: string, end: () => void) => { speak(root(), "clock", t, "k"); say(t, "ko-KR", () => { if (mine()) end(); }); };
  /** 다 읽으면: 해 볼 것 → 짝꿍이 다음 쪽을 궁금해해요 */
  const wrap = () => {
    const n = pages()[G!.i + 1], tease = () => { root()?.querySelector('[data-g="step:1"]')?.classList.add("bob"); if (!n) { quiet(root()); return; } G!.hint = G!.i + 1; pal(n.hook, () => quiet(root())); };
    if (!page().ask) return tease();
    speak(root(), "clock", page().ask!, "h", "tell"); say(page().ask!, "ko-KR", () => { if (mine()) tease(); });
  };
  const step = (n: number) => {
    if (!G || G.run !== run) return;
    if (n >= L.length || (one && n > i)) { G.on = -1; if (!one) { mark(G.who, `${G.k}:${page().k}`); redraw(); return wrap(); } quiet(root()); redraw(); return; }
    G.on = n; G.try = false; redraw(); speak(root(), "clock", L[n], "h"); if (L[n + 1]) warmVoice(L[n + 1], "ko"); say(L[n], "ko-KR", () => step(n + 1));
  };
  if (!one && i === 0 && G.hint !== G.i) { G.on = -1; pal(page().hook, () => step(0)); } else { G.hint = undefined; step(i); }
}
function open(i: number) {
  const g = G!; stop(); g.i = i; g.on = -1; g.try = false; g.h = 10; g.m = 10; g.pick = -1; g.show = false; g.hit = 0; g.good = false; if (pages()[i]?.k === "tap") g.h = 4; sfx("tap");
  if (i >= pages().length) {
    g.gain = undefined; // 포인트는 처음 한 번만
    if (!seen(g.who).includes(g.k + ":all")) { mark(g.who, g.k + ":all"); g.gain = g.reward?.(); }
    paint(); sfx("sparkle"); say(GUIDE[g.k].done); return;
  }
  paint(); read();
}
/** 직접 해 보기: 읽기를 멈추고 그림을 바꾼 뒤 읽어 줘요 */
function act(f: (g: State) => string | string[]) {
  const g = G!; stop(); g.on = -1; const t = f(g); g.try = true; sfx("pop"); redraw(); quiet(root());
  const L = Array.isArray(t) ? t : [t], run = g.run, go = (i: number) => { if (G && G.run === run && L[i]) { speak(root(), "clock", L[i], "h", "joy"); say(L[i], "ko-KR", () => go(i + 1)); } else if (G && G.run === run) quiet(root()); }; go(0);
}
const add = (g: State, d: number) => { const t = (((g.h % 12) * 60 + g.m + d) % 720 + 720) % 720; g.h = Math.floor(t / 60) || 12; g.m = t % 60; };
function back() { if (!G || G.i < 0) return closeGuide(); stop(); G.i = -1; sfx("tap"); paint(); }
let dragged = false;
function onClick(ev: Event) {
  const m = root(); if (!G || !m) return;
  if (dragged) { dragged = false; return; }
  if (ev.target === m) return back();
  const e = (ev.target as Element).closest<HTMLElement>("[data-g]"); if (!e) return;
  const [a, v] = e.dataset.g!.split(":"), n = Number(v);
  if (a === "x") return back();
  if (a === "list") { stop(); G.i = -1; sfx("tap"); return paint(); }
  if (a === "quiz") { const { go } = G; closeGuide(); return go(); }
  if (a === "open") return open(n);
  if (a === "step") { mark(G.who, `${G.k}:${page().k}`); return G.i + n < 0 ? back() : open(G.i + n); }
  if (a === "read") return read();
  if (a === "line") { root()?.querySelector(".tcbox")?.scrollTo?.({ top: 0, behavior: "smooth" }); return read(n, true); }
  if (a === "ask") { stop(); return say(page().ask!); }
  const k = page().k;
  if (a === "hand") { if (k === "hands") act((g) => { g.pick = n; return HAND_SAY[n]; }); return; }
  if (a === "pair") return act((g) => { g.pick = n; return page().lines[n]; });
  if (a === "n" && k === "num") return act((g) => { g.pick = n; return numSay(n); });
  if (a === "n" && k === "tap") {
    if (G.good) return;
    if (n !== G.h) { stop(); sfx("no"); const c = root()?.querySelector(".tgclock"); c?.animate?.([{ transform: "translateX(-8px)" }, { transform: "translateX(8px)" }, { transform: "none" }], { duration: 120, iterations: 3 }); speak(root(), "clock", TAP_SAY.no, "h"); return say(TAP_SAY.no, "ko-KR", () => quiet(root())); }
    const g = G, end = (g.hit = (g.hit ?? 0) + 1) >= 3; g.good = true;
    act(() => (end ? [timeSay(g.h, 0), TAP_SAY.end] : timeSay(g.h, 0))); sfx("ok"); mark(g.who, `${g.k}:tap`);
    if (end) { root()?.querySelector('[data-g="step:1"]')?.classList.add("bob"); return; }
    setTimeout(() => { if (G !== g || page()?.k !== "tap") return; g.good = false; let h = g.h; while (h === g.h) h = 1 + Math.floor(Math.random() * 12); g.h = h; redraw(); }, 2600);
    return;
  }
  if (a === "n") return act((g) => { if (k === "five") { g.pick = n; return fiveSay(n); } g.h = n; return timeSay(n, k === "half" ? 30 : 0); });
  if (a === "min") return act((g) => { if (g.pick !== 1) { g.pick = 1; g.h = 3; g.m = 13; } add(g, n); return minSay(g.m); });
  if (a === "ans") return G.try ? act((g) => { g.show = true; return timeSay(g.h, g.m); }) : act((g) => { g.h = 7; g.m = 20; g.show = true; return timeSay(7, 20); });
  if (a === "more") return act((g) => { const was = `${g.h}:${g.m}`; do { g.h = 1 + Math.floor(Math.random() * 12); g.m = 5 * (1 + Math.floor(Math.random() * 11)); } while (`${g.h}:${g.m}` === was); g.show = false; return ""; });
  if (a === "sky") return act((g) => { g.pick = n; return DAYLINE[n][3]; });
  if (a === "add") return act((g) => { add(g, n); return timeSay(g.h, g.m); });
  if (a === "w") return act((g) => { g.pick = n; return weekSay(n); });
  if (a === "d") return act((g) => { if (k === "today") { const d = today(); g.pick = n; return n === d.d ? [daySay(d.m, d.d), dowSay(d.w)] : [daySay(d.m, n), dowSay((d.st + n - 1) % 7)]; } g.pick = n; return [daySay(EX.m, n), dowSay((EX.st + n - 1) % 7)]; });
  if (a === "near") return act((g) => { g.pick = n; return NEAR[n][2]; });
  if (a === "mon") return act((g) => { g.pick = n; return monSay(n); });
}
/** 긴 바늘 잡고 돌리기: 5분씩 움직이고, 12를 지나면 몇 시도 함께 바뀌어요 */
function grab(ev: PointerEvent) {
  const s = (ev.target as Element).closest<SVGSVGElement>(".tgclock"); if (!s || !G || G.i < 0 || page()?.k !== "free") return;
  ev.preventDefault(); stop(); G.on = -1; G.try = true; let moved = false;
  const mv = (e: PointerEvent) => {
    const c = document.querySelector("#tgfig .tgclock")?.getBoundingClientRect(); if (!c || !G) return;
    const dx = e.clientX - c.x - c.width / 2, dy = e.clientY - c.y - c.height / 2; if (Math.hypot(dx, dy) < c.width * 0.08) return;
    const m = (Math.round(((Math.atan2(dx, -dy) * 180) / Math.PI + 360) / 30) * 5) % 60; let d = m - G.m; if (d > 30) d -= 60; if (d < -30) d += 60;
    if (d) { moved = true; add(G, d); sfx("tap"); redraw(); }
  };
  const up = () => { removeEventListener("pointermove", mv); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); if (moved) { dragged = true; setTimeout(() => { dragged = false; }, 60); } if (G) say(timeSay(G.h, G.m)); };
  addEventListener("pointermove", mv); addEventListener("pointerup", up); addEventListener("pointercancel", up); mv(ev);
}
