/**
 * 69단계: 과학 실험 그림 — 문제의 답이 그림에서 정확히 나오게 숫자로 계산해서 그려요
 * (해의 높이 → 그림자 길이, 손전등과의 거리 → 그림자 크기, 자석의 색 → 붙기·밀기, 끊긴 전선 → 꺼진 전구 …)
 * 작은 그림(sm 160×120)은 보기와 카드에, 큰 그림(lg 320×200)은 문제 칸에 써요.
 */
import { DEFS, INK, part } from "./scene";
export const ST = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const T1 = `stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
const FONT = 'font-family="Jua,sans-serif"';
export const sm = (inner: string, label: string, bg = "#fffaf0") => `<svg class="scene sci" viewBox="0 0 160 120" width="160" height="120" role="img" aria-label="${label}">${DEFS}<rect width="160" height="120" rx="14" fill="${bg}"/>${inner}<rect x="1.5" y="1.5" width="157" height="117" rx="14" fill="none" ${ST}/></svg>`;
export const lg = (inner: string, label: string, bg = "#fffaf0", h = 200) => `<svg class="scene" viewBox="0 0 320 ${h}" width="320" height="${h}" role="img" aria-label="${label}">${DEFS}<rect width="320" height="${h}" rx="18" fill="${bg}"/>${inner}<rect x="1.5" y="1.5" width="317" height="${h - 3}" rx="18" fill="none" ${ST}/></svg>`;
const tx = (x: number, y: number, s: string | number, z = 18, c = INK) => `<text x="${x}" y="${y}" font-size="${z}" text-anchor="middle" fill="${c}" ${FONT}>${s}</text>`;
const em = (e: string, x: number, y: number, s: number, flip = false) => part({ e, x, y, s, flip });
const SILF = `<defs><filter id="kksil"><feColorMatrix values="0 0 0 0 .24  0 0 0 0 .24  0 0 0 0 .32  0 0 0 1 0"/></filter></defs>`;
const dark = (inner: string) => `${SILF}<g filter="url(#kksil)">${inner}</g>`;
const sun = (x: number, y: number, r = 13) => `<g stroke="#ffb52e" stroke-width="3" stroke-linecap="round">${[...Array(8)].map((_, i) => { const a = (i * Math.PI) / 4; return `<path d="M${(x + (r + 4) * Math.cos(a)).toFixed(1)} ${(y + (r + 4) * Math.sin(a)).toFixed(1)}L${(x + (r + 9) * Math.cos(a)).toFixed(1)} ${(y + (r + 9) * Math.sin(a)).toFixed(1)}"/>`; }).join("")}</g><circle cx="${x}" cy="${y}" r="${r}" fill="#ffd23f" ${T1}/>`;
export type Side = "L" | "R";

// ── 그림자 ──
/** 해의 자리(side·높이 0 낮음~2 높음)와 그림자(dir -1 왼쪽 · 1 오른쪽 · 0 없음, len 길이) */
export const SHLEN = [58, 34, 14];
export function shadowPic(side: Side, high: number, dir: number, len: number, label = "나무와 그림자") {
  const tree = `<rect x="-5" y="-24" width="10" height="24" fill="#b98358" ${T1}/><circle cx="0" cy="-40" r="18" fill="#86cc73" ${T1}/>`;
  const sx = side === "L" ? [20, 34, 56][high] : [140, 126, 104][high], sy = [62, 36, 20][high];
  const sh = dir ? `<g transform="matrix(1 0 ${(-dir * len / 58).toFixed(3)} -.2 80 92)" fill="#5b6b52" opacity=".62"><rect x="-5" y="-24" width="10" height="24"/><circle cx="0" cy="-40" r="18"/></g>` : "";
  return sm(`<path d="M2 84q80-8 156 0v22q0 12-12 12h-132q-12 0-12-12z" fill="#c4eab0"/>${sun(sx, sy, 11)}${sh}<g transform="translate(80 92)">${tree}</g>`, label, "#d8f0ff");
}
/** 해만 있고 그림자는 아직 없는 큰 그림 */
export function shadowAsk(side: Side, high = 1) {
  const sx = side === "L" ? 60 : 260;
  return lg(`<path d="M2 146q158-14 316 0v36q0 16-16 16h-284q-16 0-16-16z" fill="#c4eab0"/>${sun(sx, [80, 50, 34][high], 20)}<rect x="152" y="112" width="16" height="42" fill="#b98358" ${ST}/><circle cx="160" cy="90" r="32" fill="#86cc73" ${ST}/>`, "해와 나무", "#d8f0ff");
}
export const silhouette = (e: string) => sm(dark(em(e, 80, 60, 84)), "그림자");
/** 손전등에서 떨어진 거리(0 가까이 ~ 2 멀리) → 벽 그림자 크기 */
const FX = [104, 140, 196];
export const flashSize = (d: number) => Math.round((24 * 216) / (FX[d] - 34));
export function flashPic(d: number, o: { shadow?: number | null; e?: string } = {}) {
  const x = FX[d], e = o.e || "🧸", s = o.shadow === undefined ? flashSize(d) : o.shadow;
  return lg(`<path d="M44 100L212 26v148z" fill="#fff3b0"/><path d="M212 8h96v184h-96z" fill="#e9dcc9" ${ST}/><path d="M10 90h24l10-6v32l-10-6h-24z" fill="#ff8fab" ${ST}/>${em(e, x, 100, s ? 26 : 42)}${s ? dark(em(e, 260, 100, s)) : tx(260, 112, "?", 34, "#ff6b6b")}`, "손전등과 벽", "#eef0ff");
}
export const wallShadow = (d: number, e = "🧸") => sm(`<rect x="12" y="8" width="136" height="104" rx="6" fill="#e9dcc9"/>${dark(em(e, 80, 60, flashSize(d) * 1.3))}`, "벽에 생긴 그림자");

// ── 낮과 밤 ──
/** 하루의 해: 0 아침(왼쪽에서 떠요) 1 한낮 2 저녁 3 밤 */
export function dayPic(k: number) {
  const sky = ["#ffe3d3", "#cfeeff", "#ffc9a3", "#33406b"][k];
  const body = k === 3 ? `<path d="M88 18a17 17 0 1 0 14 28a20 20 0 0 1-14-28z" fill="#ffe27a" ${T1}/>${[[34, 26], [128, 22], [50, 52], [134, 54]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#fff6c8"/>`).join("")}` : sun([30, 80, 130][k], [66, 24, 66][k], 13);
  return sm(`${body}<path d="M2 84q80-16 156 0v22q0 12-12 12h-132q-12 0-12-12z" fill="${k === 3 ? "#5a7a62" : "#bfe6a8"}"/><path d="M68 88v-20l12-12 12 12v20z" fill="#fff" ${T1}/><rect x="76" y="74" width="8" height="14" fill="${k === 3 ? "#ffd23f" : "#c98f5f"}"/>`, "집과 하늘", sky);
}
/** 해가 비추는 지구: 아이가 밝은 쪽/어두운 쪽 어디에 있는지 */
export function earthPic(sunSide: Side, kid: Side, e = "👧") {
  const L = sunSide === "L", sx = L ? 44 : 276, kx = kid === "L" ? 106 : 214;
  return lg(`${[[24, 30], [120, 24], [300, 170], [200, 184], [290, 26], [90, 180], [40, 160]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`).join("")}${sun(sx, 100, 24)}<circle cx="160" cy="100" r="54" fill="#5fb7ee" ${ST}/><path d="M124 76q20-22 36-10q-2 18-18 20q-14 10-18-10zM156 112q24-14 34 2q-4 24-20 30q-16-10-14-32z" fill="#86cc73"/><path d="M160 46a54 54 0 0 ${L ? 1 : 0} 0 108z" fill="#10183a" opacity=".62"/>${em(e, kx, 100, 40)}`, "해와 지구", "#2c3763");
}
export function moonPic(k: number) { // 0 초승달 1 반달(오른쪽) 2 보름달 3 반달(왼쪽) 4 그믐달
  const r = 34, lit = k === 2 ? `<circle cx="80" cy="60" r="${r}" fill="#ffe27a"/>` : (() => { const rt = k < 2, sw = rt ? 1 : 0, crescent = k === 0 || k === 4; return `<path d="M80 26a${r} ${r} 0 0 ${sw} 0 68${crescent ? `a22 ${r} 0 0 ${rt ? 0 : 1} 0-68` : ""}z" fill="#ffe27a"/>`; })();
  return sm(`<circle cx="80" cy="60" r="${r}" fill="#46527f"/>${lit}${[[24, 24], [136, 34], [30, 92], [130, 96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`).join("")}`, "달", "#2c3763");
}

// ── 자석 ──
export type Pole = "빨강" | "파랑";
const PC: Record<string, string> = { 빨강: "#ff6b6b", 파랑: "#5aa2ff", "?": "#fff", "": "#e4e0d8" };
/** 막대자석 줄: [왼쪽 색, 오른쪽 색] … gap 이 0이면 붙어 있어요. push 면 밀어내는 화살표를 그려요 */
export function magnets(m: [string, string][], gap: number, push = false) {
  const w = 104, tot = m.length * w + (m.length - 1) * gap, x0 = (320 - tot) / 2;
  const bar = (p: [string, string], i: number) => { const x = x0 + i * (w + gap); return [0, 1].map((j) => `<rect x="${x + j * w / 2}" y="44" width="${w / 2}" height="42" fill="${PC[p[j]]}" ${ST}/>${p[j] === "?" ? tx(x + j * w / 2 + w / 4, 75, "?", 28, "#ff6b6b") : ""}`).join(""); };
  const ar = push ? m.slice(1).map((_, i) => { const x = x0 + (i + 1) * (w + gap) - gap / 2; return `<path d="M${x - 5} 65h-14m6-6l-6 6 6 6M${x + 5} 65h14m-6-6l6 6-6 6" fill="none" stroke="#ff8a3d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`; }).join("") : "";
  return lg(m.map(bar).join("") + ar, "막대자석", "#fffaf0", 130);
}
/** 자석에 매달린 클립 n개 */
export const clipMagnet = (n: number) => sm(`<path d="M52 12h20v26a8 8 0 0 0 16 0v-26h20v28a28 28 0 0 1-56 0z" fill="#ff6b6b" ${T1}/><path d="M52 12h20v10h-20zM88 12h20v10h-20z" fill="#dfe5ee" ${T1}/>${[...Array(n)].map((_, i) => { const x = 80 + ((i % 3) - 1) * 24 - (n < 3 ? (n === 1 ? -24 : -12) : 0), y = 72 + Math.floor(i / 3) * 18; return `<rect x="${x - 4}" y="${y}" width="9" height="17" rx="4.5" fill="none" stroke="#5aa2ff" stroke-width="3"/>`; }).join("")}`, "자석과 클립");

// ── 물 ──
export function icePic(k: number) { // 0 꽁꽁 ~ 3 다 녹음
  const c = [44, 32, 18, 0][k], p = [0, 26, 42, 54][k];
  return sm(`<ellipse cx="80" cy="92" rx="66" ry="16" fill="#fff" ${T1}/>${p ? `<ellipse cx="80" cy="91" rx="${p}" ry="${(p / 5.2).toFixed(1)}" fill="#8fd3ff"/>` : ""}${c ? `<rect x="${80 - c / 2}" y="${92 - c}" width="${c}" height="${c}" rx="6" fill="#cdeeff" ${T1}/><path d="M${80 - c / 2 + 6} ${92 - c + 7}h${(c / 3).toFixed(0)}" stroke="#fff" stroke-width="4" stroke-linecap="round"/>` : ""}`, "접시 위 얼음");
}
const glass = (x: number, w: number, top: number, bot: number, lv: number, c: string) => `<rect x="${x + 3}" y="${(bot - (bot - top) * lv).toFixed(1)}" width="${w - 6}" height="${((bot - top) * lv).toFixed(1)}" fill="${c}"/><path d="M${x} ${top}v${bot - top - 8}q0 8 8 8h${w - 16}q8 0 8-8v-${bot - top - 8}" fill="none" ${ST}/>`;
export const cupPic = (lv: number, c = "#9fdcff") => sm(glass(48, 64, 16, 106, lv, c), "물컵");
/** 어떤 돌을 넣었는지 가린 컵(물 높이만 보여요) */
export const cupHide = (lv: number) => sm(`${glass(48, 64, 16, 106, lv, "#9fdcff")}<rect x="40" y="76" width="80" height="34" rx="6" fill="#f3c48c" ${T1}/>${tx(80, 100, "?", 24)}`, "아래를 가린 물컵");
/** 물통: [그림, 가라앉나요] */
export function tankPic(items: [string, boolean][], move = false) {
  const n = items.length;
  return lg(`<path d="M20 62q18-8 35 0t35 0t35 0t35 0t35 0t35 0t35 0t35 0v118q0 8-8 8h-264q-8 0-8-8z" fill="#a8dcf5" ${ST}/>${items.map((it, i) => (move ? `<g class="lzdrop ${it[1] ? "dn" : "up"}">` : "") + em(it[0], n === 1 ? 160 : 52 + i * (216 / Math.max(1, n - 1)), it[1] ? 162 : 54, 44) + (move ? "</g>" : "")).join("")}`, "물통 속 물건");
}

// ── 소리 ──
export function drumPic(k: number) { // 콩이 튀는 높이 0~2
  const hs = [[0, 0, 0, 0, 0], [10, 16, 8, 14, 11], [30, 46, 24, 42, 34]][k];
  return sm(`<path d="M34 66v34q46 18 92 0v-34z" fill="#ff8fab" ${T1}/><path d="M34 76l23 30 23-26 23 26 23-30" fill="none" stroke="#fff" stroke-width="3"/><ellipse cx="80" cy="66" rx="46" ry="12" fill="#fff6e0" ${T1}/>${hs.map((h, i) => `<circle cx="${50 + i * 15}" cy="${64 - h}" r="4" fill="#b98358" ${T1.replace('width="2"', 'width="1.5"')}/>`).join("")}`, "북 위의 콩");
}
/** 실로폰 막대: 짧을수록 높은 소리 */
export const barPic = (len: number) => sm(`<rect x="${80 - len / 2}" y="54" width="${len}" height="26" rx="8" fill="#8fd3ff" ${T1}/><circle cx="${80 - len / 2 + 10}" cy="67" r="3.5" fill="${INK}"/><circle cx="${80 + len / 2 - 10}" cy="67" r="3.5" fill="${INK}"/><path d="M96 48L124 16" ${ST}/><circle cx="94" cy="48" r="8" fill="#ff8fab" ${T1}/>`, "실로폰 막대");

// ── 식물 ──
const soil = `<path d="M2 82h156v24q0 12-12 12h-132q-12 0-12-12z" fill="#c99a6b"/><path d="M2 82h156" ${T1}/>`;
const lf = (x: number, y: number, d: number, z = 1) => `<path d="M${x} ${y}q${d * 6 * z} ${-14 * z} ${d * 24 * z} ${-12 * z}q${-d * 4 * z} ${16 * z} ${-d * 24 * z} ${12 * z}z" fill="#86cc73" ${T1}/>`;
const flw = (x: number, y: number, r: number, n = 6, c = "#ff9fc0") => [...Array(n)].map((_, i) => { const a = (i * 2 * Math.PI) / n - Math.PI / 2; return `<ellipse cx="${(x + r * Math.cos(a)).toFixed(1)}" cy="${(y + r * Math.sin(a)).toFixed(1)}" rx="${(r * 0.78).toFixed(1)}" ry="${(r * Math.min(0.6, 3 / n)).toFixed(1)}" transform="rotate(${((a * 180) / Math.PI).toFixed(0)} ${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)})" fill="${c}" ${T1}/>`; }).join("") + `<circle cx="${x}" cy="${y}" r="${(r * 0.5).toFixed(1)}" fill="#ffd23f" ${T1}/>`;
export function plantPic(k: number) { // 0 씨앗 1 새싹 2 잎과 줄기 3 꽃 4 열매
  const h = [0, 14, 44, 52, 52][k], stem = h ? `<path d="M80 84v-${h}" stroke="#5fae54" stroke-width="5" stroke-linecap="round"/>` : "";
  const top = 84 - h;
  return sm(soil + (k === 0 ? `<ellipse cx="80" cy="98" rx="9" ry="6.5" fill="#6e4a30" ${T1}/>` : `${stem}${k === 1 ? lf(80, 70, 1, 0.8) + lf(80, 70, -1, 0.8) : lf(80, 72, 1) + lf(80, 62, -1)}${k === 2 ? lf(80, top + 2, 1, 0.8) + lf(80, top + 2, -1, 0.8) : ""}${k === 3 ? flw(80, top, 12) : ""}${k === 4 ? `<circle cx="80" cy="${top}" r="14" fill="#ff6b6b" ${T1}/><path d="M80 ${top - 13}l-7-5m7 5l7-5" stroke="#5fae54" stroke-width="3" stroke-linecap="round"/>` : ""}`), "식물이 자라는 모습", "#e3f5ff");
}
export type PPart = "꽃" | "잎" | "줄기" | "뿌리";
export function plantParts(p: PPart) {
  const at: Record<PPart, [number, number, number]> = { 꽃: [160, 40, 36], 잎: [190, 86, 34], 줄기: [160, 116, 15], 뿌리: [160, 166, 30] }, [x, y, r] = at[p];
  return lg(`<path d="M2 138h316v42q0 18-18 18h-280q-18 0-18-18z" fill="#c99a6b"/><path d="M2 138h316" ${ST}/><path d="M160 138q-4 20-26 34M160 138q0 26-2 48M160 138q4 20 28 32M150 156q-14 0-20 2M170 156q14-2 22 0" fill="none" stroke="#f3e3c8" stroke-width="5" stroke-linecap="round"/><path d="M160 138v-86" stroke="#5fae54" stroke-width="8" stroke-linecap="round"/>${lf(163, 100, 1, 2.2)}${lf(157, 92, -1, 2.2)}${flw(160, 40, 19)}<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#ff4d5e" stroke-width="5" stroke-dasharray="9 6"/>`, "식물의 모습", "#e3f5ff");
}
/** 나란한 두 화분: 해·물을 주었는지 */
export type Pot = { sun: boolean; water: boolean };
const potIn = (x: number, p: Pot) => {
  const ic = (e: string, on: boolean, ix: number) => `${em(e, ix, 24, 24)}${on ? "" : `<path d="M${ix - 11} 13l22 22m0-22l-22 22" stroke="#ff4d5e" stroke-width="5" stroke-linecap="round"/>`}`;
  return `${ic("☀️", p.sun, x - 17)}${ic("💧", p.water, x + 17)}<path d="M${x - 22} 78h44l-6 32h-32z" fill="#e59a63" ${T1}/><path d="M${x} 78v-22" stroke="#5fae54" stroke-width="4"/>${lf(x, 62, 1, 0.8)}${lf(x, 62, -1, 0.8)}`;
};
export const potPair = (a: Pot, b: Pot) => sm(`${potIn(42, a)}${potIn(118, b)}<path d="M80 12v96" stroke="#d8c8b4" stroke-width="2" stroke-dasharray="5 5"/>`, "두 화분");
export const potOne = (p: Pot) => sm(potIn(80, p), "화분");
/** 햇빛과 물이 다 있으면 꽃이 피고, 없으면 시들어요(수업) */
export const potGrow = (p: Pot) => {
  const ic = (e: string, on: boolean, x: number) => `<g opacity="${on ? 1 : 0.35}">${em(e, x, 34, 40)}</g>${on ? "" : `<path d="M${x - 16} 18l32 32m0-32l-32 32" stroke="#ff4d5e" stroke-width="5" stroke-linecap="round"/>`}`, ok = p.sun && p.water, pot = `<path d="M124 134h72l-10 52h-52z" fill="#e59a63" ${ST}/><path d="M120 128h80v14h-80z" fill="#f0ad78" ${ST}/>`;
  const live = `<path d="M160 128V72" stroke="#5fae54" stroke-width="7" stroke-linecap="round"/>${lf(162, 112, 1, 1.9)}${lf(158, 102, -1, 1.9)}${flw(160, 62, 17)}`;
  const c = p.sun || p.water ? "#8fae5a" : "#a58b5b", sad = `<path d="M160 128Q158 84 186 82q20 0 20 24" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M160 112q-26 4-32 22q20 2 32-14z" fill="${c}" ${T1}/><path d="M164 104q22 6 26 24q-20 0-27-16z" fill="${c}" ${T1}/><circle cx="206" cy="112" r="9" fill="${c}" ${T1}/>`;
  return lg(`<path d="M2 170h316v12q0 16-16 16h-284q-16 0-16-16z" fill="#f4cfa6"/>${ok ? `<g class="lzgrow">${live}</g>` : sad}${pot}${ic("☀️", p.sun, 46)}${ic("💧", p.water, 274)}`, ok ? "꽃이 핀 화분" : "시든 화분", p.sun ? "#fff6dc" : "#e6eaf3");
};
/** 물컵 속에 퐁당: melt면 저을수록 작아지며 녹아요(e: 이모지 · 그림 파일 · "salt") */
export const cupIn = (e: string, melt: boolean) => sm(`${glass(42, 76, 12, 108, 0.72, "#bfe6fb")}${!e ? "" : `<g class="${melt ? "lzmelt" : "lzdrop dn"}">${e === "salt" ? [[66, 90], [74, 97], [82, 91], [90, 98], [97, 92], [70, 99], [86, 99], [78, 94]].map(([x, y]) => `<rect x="${x}" y="${y}" width="5" height="5" rx="1" fill="#fff" stroke="#9fb6c8" stroke-width=".8"/>`).join("") : e.startsWith("art/") ? `<image href="${e}" x="62" y="68" width="36" height="36"/>` : em(e, 80, 86, 36)}</g>${melt ? `<path class="lzstir" d="M96 6L84 88" stroke="#b9825a" stroke-width="5" stroke-linecap="round"/>` : ""}`}`, "물컵");
/** 해가 있는 쪽으로 기운 화분(해는 가려 둬요) */
export const leanPot = (s: Side) => { const d = s === "L" ? -1 : 1; return lg(`<path d="M2 160h316v22q0 16-16 16h-284q-16 0-16-16z" fill="#f4cfa6"/><path d="M130 124h60l-8 52h-44z" fill="#e59a63" ${ST}/><path d="M160 124q0-34 ${d * 46}-68" fill="none" stroke="#5fae54" stroke-width="7" stroke-linecap="round"/>${lf(160 + d * 8, 92, d, 1.7)}${lf(160 + d * 24, 74, d, 1.7)}${lf(160 + d * 44, 58, d, 1.7)}${tx(30, 60, "?", 34, "#ff6b6b")}${tx(290, 60, "?", 34, "#ff6b6b")}`, "한쪽으로 기울어 자란 화분", "#fff1d9"); };
/** 날마다 자란 키(칸 수) */
export function growBars(hs: (number | null)[]) {
  const y0 = 176, u = 14;
  return lg(`${[...Array(11)].map((_, i) => `<path d="M24 ${y0 - i * u}h280" stroke="#e6dccb" stroke-width="${i ? 1.5 : 3}"/>`).join("")}${hs.map((h, i) => { const x = 60 + i * 66; return h === null ? tx(x, y0 - 40, "?", 34, "#ff6b6b") : `<path d="M${x} ${y0}v-${h * u}" stroke="#5fae54" stroke-width="7" stroke-linecap="butt"/>${lf(x, y0 - h * u + 13, 1, 0.8)}${lf(x, y0 - h * u + 13, -1, 0.8)}`; }).join("")}${hs.map((_, i) => tx(60 + i * 66, 194, `${i + 1}일`, 14)).join("")}`, "새싹의 키");
}
export type Leaf = "은행잎" | "단풍잎" | "솔잎" | "계수나무 잎";
export function leafPic(k: Leaf) {
  const s = k === "은행잎" ? `<path d="M80 100q2-22 0-34" ${ST} fill="none"/><path d="M80 68L30 42q14-26 44-24l6 14 6-14q30-2 44 24z" fill="#ffd23f" ${ST}/><path d="M80 66l-28-32M80 66l-12-42M80 66l12-42M80 66l28-32" stroke="#e0a91f" stroke-width="2"/>`
    : k === "단풍잎" ? `<path d="M80 108v-30" ${ST}/><path d="M80 84l-30 8 6-14-24-10 22-6-10-22 20 8 4-18 12-20 12 20 4 18 20-8-10 22 22 6-24 10 6 14z" fill="#ff6b4a" ${ST}/>`
    : k === "솔잎" ? `<path d="M80 108l-26-94M80 108l26-94M80 108l-10-98M80 108l10-98M80 108v-100" stroke="#4f9d57" stroke-width="5" stroke-linecap="round"/><rect x="73" y="94" width="14" height="16" rx="4" fill="#b98358" ${T1}/>`
    : `<path d="M80 110v-18" ${ST}/><path d="M80 96C30 70 28 36 50 24q20-8 30 14q10-22 30-14c22 12 20 46-30 72z" fill="#86cc73" ${ST}/><path d="M80 92v-48M80 74l-20-16M80 74l20-16" stroke="#5fae54" stroke-width="2"/>`;
  return sm(s, "나뭇잎");
}
export const petalPic = (n: number, c = "#ff9fc0") => sm(`<path d="M80 118v-34" stroke="#5fae54" stroke-width="6"/>${flw(80, 54, 26, n, c)}`, "꽃");
export const ringPic = (n: number) => sm(`<circle cx="80" cy="60" r="${n * 6 + 12}" fill="#a9764a" ${T1}/>${[...Array(n)].map((_, i) => `<circle cx="80" cy="60" r="${(n - i) * 6 + 5}" fill="${i ? "none" : "#f2cf9d"}" stroke="#8a5a34" stroke-width="2.4"/>`).join("")}<circle cx="80" cy="60" r="3" fill="#8a5a34"/>`, "나무를 자른 면");
export function treePic(s: "봄" | "여름" | "가을" | "겨울") {
  const c = { 봄: "#ffc2d6", 여름: "#6fc163", 가을: "#ff9a4d", 겨울: "" }[s];
  const crown = c ? `<circle cx="60" cy="48" r="22" fill="${c}" ${T1}/><circle cx="100" cy="48" r="22" fill="${c}" ${T1}/><circle cx="80" cy="34" r="24" fill="${c}" ${T1}/><circle cx="80" cy="52" r="20" fill="${c}"/>` : `<path d="M80 64l-26-28M80 60l26-30M80 56v-38M66 48l-16 0M96 42l16 4" ${ST}/>`;
  const fall = s === "가을" ? [[40, 84], [118, 78], [52, 104], [112, 102]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="4" fill="#ff9a4d" ${T1}/>`).join("") : s === "봄" ? [[44, 40], [62, 30], [84, 24], [104, 40], [78, 48], [94, 54], [62, 56]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#fff"/>`).join("") : "";
  return sm(`<path d="M2 96h156v10q0 12-12 12h-132q-12 0-12-12z" fill="${s === "겨울" ? "#fff" : s === "가을" ? "#e8d29a" : "#bfe6a8"}"/><rect x="73" y="60" width="14" height="40" fill="#a9764a" ${T1}/>${crown}${fall}${s === "겨울" ? [[24, 24], [44, 70], [130, 30], [120, 72], [30, 48]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="#fff"/>`).join("") : ""}`, "나무의 모습", s === "겨울" ? "#c9def2" : "#e3f5ff");
}
/** 한살이 그림 */
export type Life = "나비알" | "애벌레" | "번데기" | "나비" | "개구리알" | "올챙이" | "다리 나온 올챙이" | "개구리";
export function lifePic(k: Life) {
  const leaf = `<path d="M14 88q60-58 132-26q-40 56-132 26z" fill="#86cc73" ${T1}/>`;
  const tad = `<ellipse cx="62" cy="60" rx="26" ry="20" fill="#5b6b52" ${T1}/><path d="M86 58q28-18 54 2q-28 14-54 6z" fill="#7d8f72" ${T1}/><circle cx="50" cy="54" r="4" fill="#fff"/><circle cx="49" cy="54" r="2" fill="#222"/>`;
  const wt = "#cdeeff";
  switch (k) {
    case "나비알": return sm(leaf + [[60, 70], [74, 64], [88, 68], [70, 78]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="7" fill="#fff6d8" ${T1}/>`).join(""), "한살이");
    case "애벌레": return sm(leaf + em("🐛", 82, 54, 52), "한살이");
    case "번데기": return sm(`<path d="M16 22h128" stroke="#a9764a" stroke-width="7" stroke-linecap="round"/><path d="M80 24v10M80 34q22 14 18 42q-8 24-18 28q-10-4-18-28q-4-28 18-42z" fill="#a8c66c" ${ST}/><path d="M66 56q14 8 28 0M64 70q16 8 32 0M68 84q12 6 24 0" fill="none" stroke="#7a9a48" stroke-width="3"/>`, "한살이");
    case "나비": return sm(em("🦋", 80, 60, 84), "한살이");
    case "개구리알": return sm([[56, 50], [80, 42], [104, 52], [64, 74], [90, 72], [112, 78]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="#fff" fill-opacity=".75" ${T1}/><circle cx="${x}" cy="${y}" r="5" fill="#333"/>`).join(""), "한살이", wt);
    case "올챙이": return sm(tad, "한살이", wt);
    case "다리 나온 올챙이": return sm(tad + `<path d="M80 74l10 16 12 2M72 78l2 18 12 4" fill="none" stroke="#5b6b52" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`, "한살이", wt);
    default: return sm(em("🐸", 80, 60, 84), "한살이", wt);
  }
}
export type Foot = "새" | "오리" | "강아지" | "말" | "사람";
export function footPic(k: Foot) {
  const one: Record<Foot, string> = {
    새: `<path d="M0 14v-14M0 0l-13-15M0 0v-20M0 0l13-15" fill="none" stroke="#7a5a42" stroke-width="5" stroke-linecap="round"/>`,
    오리: `<path d="M0 14q-10-14-17-28q10 1 11-5q4 4 6-3q2 7 6 3q1 6 11 5q-7 14-17 28z" fill="#c98f5f" ${T1}/><path d="M0 12v-31M0 12l-15-25M0 12l15-25" fill="none" ${T1}/>`,
    강아지: `<ellipse cx="0" cy="6" rx="11" ry="9" fill="#7a5a42"/>${[[-13, -6], [-5, -13], [5, -13], [13, -6]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4.4" ry="5.6" fill="#7a5a42"/>`).join("")}`,
    말: `<path d="M-13 14q-8-34 13-34t13 34" fill="none" stroke="#7a5a42" stroke-width="8" stroke-linecap="round"/>`,
    사람: `<path d="M-6 16q-6-8-2-18q-6-12 4-14q12 0 8 16q2 12-1 16q-4 5-9 0z" fill="#7a5a42"/>${[[-7, -21], [-2, -23], [3, -22], [7, -19]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${3 - i * 0.4}" fill="#7a5a42"/>`).join("")}`
  };
  return sm([[46, 84, 40], [114, 36, 40]].map(([x, y]) => `<g transform="translate(${x} ${y}) rotate(45) scale(1.25)">${one[k]}</g>`).join(""), "발자국", "#f7e6c4");
}

// ── 바람 ──
export type Windy = "깃발" | "연기" | "나무" | "풍선";
/** 바람에 날리는 모습(dir 바람이 부는 쪽 · k 세기 0~2) */
export function windPic(what: Windy, dir: Side, k = 2) {
  const d = dir === "L" ? -1 : 1, g = `<path d="M2 100h156v6q0 12-12 12h-132q-12 0-12-12z" fill="#c4eab0"/>`;
  let s = "";
  if (what === "깃발") {
    const drop = [40, 22, 4][k], len = [14, 40, 52][k], x = 80;
    s = `<path d="M${x} 104v-86" ${ST} stroke-width="5"/><path d="M${x} 20q${d * len * 0.5} ${drop * 0.3 + 6} ${d * len} ${drop}l0 26q${-d * len * 0.5} -4 ${-d * len} ${-drop}z" fill="#ff8fab" ${T1}/>`;
  } else if (what === "연기") s = `<path d="M54 104v-34h52v34z" fill="#fff" ${T1}/><path d="M46 72l34-24 34 24z" fill="#ff8fab" ${T1}/><rect x="72" y="36" width="16" height="22" fill="#c98f5f" ${T1}/>${[[8, 28, 8], [24, 22, 10], [44, 16, 12]].map(([x, y, r]) => `<circle cx="${80 + d * x}" cy="${y}" r="${r}" fill="#c9cfd8" ${T1}/>`).join("")}`;
  else if (what === "나무") s = `<path d="M80 104q0-30 ${d * 16}-48" fill="none" stroke="#a9764a" stroke-width="9" stroke-linecap="round"/><ellipse cx="${80 + d * 30}" cy="42" rx="36" ry="20" transform="rotate(${d * 14} ${80 + d * 30} 42)" fill="#86cc73" ${T1}/><ellipse cx="${80 + d * 66}" cy="76" rx="6" ry="4" fill="#86cc73" ${T1}/>`;
  else s = `<path d="M80 104q${d * 4}-30 ${d * 34}-50" fill="none" ${T1}/><ellipse cx="${80 + d * 42}" cy="38" rx="17" ry="20" transform="rotate(${d * 34} ${80 + d * 42} 38)" fill="#ff6b6b" ${T1}/><rect x="70" y="94" width="20" height="12" rx="3" fill="#f3c48c" ${T1}/>`;
  return sm(g + s, "바람 부는 날", "#d8f0ff");
}

// ── 무지개 ──
export const RAIN: [string, string][] = [["빨강", "#ff4d5e"], ["주황", "#ff9f1c"], ["노랑", "#ffd93b"], ["초록", "#4fbf67"], ["파랑", "#4a8cff"], ["남색", "#3a3f9e"], ["보라", "#9b5de5"]];
/** 바깥(위)부터 무지개. null 은 ? 로 비워 둬요 */
export const rainbowPic = (cs: (string | null)[]) => lg(`${cs.map((c, i) => { const r = 142 - i * 15; const col = c ? RAIN.find((x) => x[0] === c)![1] : "#fff"; return `<path d="M${160 - r} 178a${r} ${r} 0 0 1 ${2 * r} 0" fill="none" stroke="${col}" stroke-width="14.5"/>${c ? "" : `<path d="M${160 - r} 178a${r} ${r} 0 0 1 ${2 * r} 0" fill="none" stroke="#b9aa98" stroke-width="2" stroke-dasharray="6 6"/>${tx(160, 178 - r + 6, "?", 17, "#ff4d5e")}`}`; }).join("")}${[34, 286].map((x) => `<path d="M${x - 30} 184q-6-16 10-18q8-14 24-4q18-4 18 12q6 10-8 10z" fill="#fff" ${T1}/>`).join("")}`, "무지개", "#e6f6ff");

// ── 힘과 움직임 ──
export const rampPic = (h: number) => sm(`<path d="M22 100V${100 - h}L132 100z" fill="#f3c48c" ${T1}/><path d="M8 100h144" ${ST}/><circle cx="${30 + (h > 40 ? 2 : 0)}" cy="${100 - h - 7}" r="10" fill="#ff6b6b" ${T1}/>`, "비탈길과 공");
export const tugPic = (l: number, r: number) => lg(`<path d="M2 120h316v14q0 14-14 14h-288q-14 0-14-14z" fill="#c4eab0"/><path d="M10 92h300" stroke="#b98358" stroke-width="7" stroke-linecap="round"/><path d="M160 92v26" ${T1}/><path d="M160 74l-9 14h18z" fill="#ff4d5e" ${T1}/>${[...Array(l)].map((_, i) => em(i % 2 ? "👧" : "👦", 126 - i * 27, 92, 34)).join("")}${[...Array(r)].map((_, i) => em(i % 2 ? "👦" : "👧", 194 + i * 27, 92, 34)).join("")}`, "줄다리기", "#d8f0ff", 150);
const gear = (x: number, y: number, r: number, c: string, off = 0) => `${[...Array(10)].map((_, i) => `<rect x="${x - 5.5}" y="${y - r - 7}" width="11" height="13" rx="2" fill="${c}" ${T1} transform="rotate(${i * 36 + off} ${x} ${y})"/>`).join("")}<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${T1}/><circle cx="${x}" cy="${y}" r="6" fill="${INK}"/>`;
const spin = (x: number, y: number, r: number, cw: boolean) => { const s = cw ? 1 : -1, ex = x + s * r * 0.86, ey = y - r * 0.5; return `<path d="M${x - s * r * 0.86} ${ey}A${r} ${r} 0 0 ${cw ? 1 : 0} ${ex} ${ey}" fill="none" stroke="#ff4d5e" stroke-width="6" stroke-linecap="round"/><path d="M${ex + s * 5} ${ey - 13}l${-s * 3} 17 ${-s * 15} ${-7}z" fill="#ff4d5e" stroke="#ff4d5e" stroke-width="3" stroke-linejoin="round"/>`; };
export function gearsPic(n: number, cw: boolean) {
  const r = n === 2 ? 44 : 34, st = 2 * r + 8, x0 = 160 - ((n - 1) * st) / 2, cs = ["#ffd166", "#9fd0ff", "#c4eab0"];
  return lg([...Array(n)].map((_, i) => gear(x0 + i * st, 82, r, cs[i], i % 2 ? 18 : 0)).join("") + spin(x0, 82, r * 0.62, cw) + tx(x0 + (n - 1) * st, 72, "?", 30, "#ff4d5e"), "맞물린 톱니바퀴", "#fffaf0", 160);
}
export const spinPic = (cw: boolean) => sm(gear(80, 62, 34, "#e9ecef") + spin(80, 62, 22, cw), "톱니가 도는 쪽");

// ── 실험 ──
export function volcanoPic(k: number, foam = 2) { // 0 화산 모양 1 하얀 가루 2 식초 붓기 3 거품
  const m = `<path d="M22 108L62 46h36l40 62z" fill="#b98358" ${ST}/><ellipse cx="80" cy="46" rx="18" ry="5" fill="#7a5a42" ${T1}/>`, f = [10, 18, 27][foam];
  return sm(m + (k === 1 ? `<path d="M96 26l38-14" ${ST}/><ellipse cx="88" cy="28" rx="13" ry="7" fill="#fff" ${T1}/>${[[80, 38], [88, 42], [74, 44]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#fff" stroke="#b9aa98"/>`).join("")}` : k === 2 ? `<g transform="rotate(-50 116 24)"><rect x="104" y="12" width="24" height="34" rx="5" fill="#fff3b0" ${T1}/><rect x="110" y="2" width="12" height="11" fill="#fff" ${T1}/></g><path d="M94 14q-14 10-13 30" fill="none" stroke="#f2cf4a" stroke-width="5" stroke-linecap="round"/>` : k === 3 ? `${[...Array(3)].map((_, i) => `<circle cx="${80 + (i - 1) * f * 0.8}" cy="${46 - f * 0.4}" r="${f * 0.66}" fill="#ff9f8a" ${T1}/>`).join("")}<circle cx="80" cy="${46 - f * 0.9}" r="${f * 0.6}" fill="#ffc2b5" ${T1}/><path d="M66 48q-6 ${f} -14 ${f * 1.7}M94 48q6 ${f} 14 ${f * 1.7}" stroke="#ff9f8a" stroke-width="9" stroke-linecap="round" fill="none"/>` : ""), "화산 만들기", "#eaf6ff");
}
/** 하얀 가루 n숟가락 */
export const spoonPic = (n: number) => sm([...Array(n)].map((_, i) => { const y = n === 1 ? 60 : n === 2 ? 42 + i * 36 : 28 + i * 32; return `<path d="M76 ${y}h62" ${ST} stroke-width="5"/><ellipse cx="54" cy="${y}" rx="24" ry="10" fill="#dfe5ee" ${T1}/><path d="M36 ${y - 2}q18-22 36 0z" fill="#fff" ${T1}/>`; }).join(""), "하얀 가루");
const hexs = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** 물감 두 색을 방울 수만큼 섞은 색 */
export const blend = (a: string, na: number, b: string, nb: number) => "#" + hexs(a).map((v, i) => Math.round((v * na + hexs(b)[i] * nb) / (na + nb)).toString(16).padStart(2, "0")).join("");
export const drop = (x: number, y: number, c: string, z = 1) => `<path d="M${x} ${y - 13 * z}q${11 * z} ${13 * z} ${9 * z} ${18 * z}a${9.4 * z} ${9.4 * z} 0 0 1 ${-18 * z} 0q${-2 * z} ${-5 * z} ${9 * z} ${-18 * z}z" fill="${c}" ${T1}/>`;
export const dropsPic = (a: string, na: number, b: string, nb: number) => lg(`${[...Array(na)].map((_, i) => drop(80 + (i - (na - 1) / 2) * 34, 60, a, 1.4)).join("")}${tx(160, 74, "+", 34)}${[...Array(nb)].map((_, i) => drop(240 + (i - (nb - 1) / 2) * 34, 60, b, 1.4)).join("")}`, "물감 방울", "#fffaf0", 120);
export const thermoPic = (lv: number) => sm(`<rect x="70" y="10" width="20" height="78" rx="10" fill="#fff" ${T1}/><circle cx="80" cy="94" r="15" fill="#ff4d5e" ${T1}/><rect x="75" y="${84 - lv * 66}" width="10" height="${lv * 66 + 8}" rx="5" fill="#ff4d5e"/>${[...Array(5)].map((_, i) => `<path d="M94 ${20 + i * 14}h9" ${T1}/>`).join("")}`, "온도계");
/** 실험 결과표: [그림, 이름, 예/아니오] */
export function tablePic(head: string, rows: [string, string, boolean][]) {
  const h = 36, H = 44 + rows.length * h;
  return lg(`<path d="M14 40h292" ${T1}/>${tx(106, 30, "물건", 18)}${tx(246, 30, head, 18)}${rows.map((r, i) => { const y = 40 + i * h; return `${i ? `<path d="M14 ${y}h292" stroke="#e0d4c2" stroke-width="2"/>` : ""}${em(r[0], 54, y + 18, 28)}${tx(130, y + 25, r[1], 19)}${r[2] ? `<circle cx="246" cy="${y + 18}" r="10" fill="none" stroke="#4a8cff" stroke-width="5"/>` : `<path d="M237 ${y + 9}l18 18m0-18l-18 18" stroke="#ff4d5e" stroke-width="5" stroke-linecap="round"/>`}`; }).join("")}<path d="M190 10v${H - 20}" stroke="#e0d4c2" stroke-width="2"/>`, "실험 결과표", "#fffaf0", H);
}

// ── 우주 · 몸속 · 화석 · 전기 ──
export const PLAN = ["수성", "금성", "지구", "화성", "목성", "토성", "천왕성", "해왕성"] as const;
export type Planet = (typeof PLAN)[number];
const PL: Record<Planet, [number, string]> = { 수성: [9, "#b9b2a8"], 금성: [13, "#f5c46b"], 지구: [14, "#5fb7ee"], 화성: [11, "#e8663f"], 목성: [27, "#e3b07c"], 토성: [21, "#f0d08a"], 천왕성: [17, "#9fe3e0"], 해왕성: [16, "#4a6fe0"] };
const pl = (k: Planet, x: number, y: number, z = 1) => { const [r0, c] = PL[k], r = r0 * z; return `${k === "토성" ? `<path d="M${x - r * 1.7} ${y}a${r * 1.7} ${r * 0.5} 0 0 1 ${r * 3.4} 0" fill="none" stroke="#c99a5b" stroke-width="${3.5 * z}"/>` : ""}<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#fff" stroke-width="1.6"/>${k === "목성" ? `<path d="M${x - r * 0.93} ${y - r * 0.35}h${r * 1.86}M${x - r * 0.93} ${y + r * 0.35}h${r * 1.86}" stroke="#b77b48" stroke-width="${4 * z}"/><ellipse cx="${x + r * 0.35}" cy="${y + r * 0.35}" rx="${r * 0.24}" ry="${r * 0.15}" fill="#d2523a"/>` : ""}${k === "지구" ? `<path d="M${x - r * 0.6} ${y - r * 0.4}q${r * 0.5}-${r * 0.5} ${r * 0.8} 0q-${r * 0.2} ${r * 0.6}-${r * 0.8} 0zM${x} ${y + r * 0.2}q${r * 0.5}-${r * 0.2} ${r * 0.5} ${r * 0.2}q-${r * 0.2} ${r * 0.4}-${r * 0.5}-${r * 0.2}z" fill="#6fc163"/>` : ""}${k === "토성" ? `<path d="M${x - r * 1.7} ${y}a${r * 1.7} ${r * 0.5} 0 0 0 ${r * 3.4} 0" fill="none" stroke="#c99a5b" stroke-width="${3.5 * z}"/>` : ""}`; };
export const planetPic = (k: Planet) => sm(pl(k, 80, 60, k === "목성" ? 1.5 : k === "토성" ? 1.5 : 2.2), "행성", "#2c3763");
/** 해에서 가까운 차례로 줄 선 여덟 행성(hide 번째는 ?) */
export function solarPic(hide = -1, mark = -1) {
  const xs = [58, 84, 113, 141, 182, 236, 276, 303];
  return lg(`<circle cx="0" cy="60" r="38" fill="#ffb52e"/>${PLAN.map((k, i) => (i === hide ? `<circle cx="${xs[i]}" cy="60" r="14" fill="#fff"/>${tx(xs[i], 67, "?", 20, "#ff4d5e")}` : pl(k, xs[i], 60, i > 5 ? 0.62 : i === 5 ? 0.86 : 0.88)) + (i === mark ? `<path d="M${xs[i]} 108v-14m-6 6l6-7 6 7" fill="none" stroke="#ffe27a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` : "")).join("")}`, "해와 행성들", "#2c3763", 120);
}
export type Organ = "뇌" | "폐" | "심장" | "위" | "창자";
export function bodyPic(o: Organ | null) {
  const g = (k: Organ, inner: string) => `<g opacity="${o && o !== k ? 0.35 : 1}">${inner}</g>`;
  const at: Record<Organ, [number, number, number]> = { 뇌: [160, 34, 24], 폐: [160, 96, 34], 심장: [168, 104, 16], 위: [170, 134, 18], 창자: [160, 164, 26] };
  const mk = o ? at[o] : null;
  return lg(`<circle cx="160" cy="38" r="33" fill="#ffe0c7" ${ST}/><path d="M148 68h24v8q28 2 34 16l20 60-16 6-14-34v72h-72v-72l-14 34-16-6 20-60q6-14 34-16z" fill="#ffe0c7" ${ST}/>${g("뇌", `<path d="M140 38q-6-14 8-18q8-8 16-2q16 0 16 14q4 10-8 12h-22q-8 0-10-6z" fill="#ffa9bd" ${T1}/><path d="M160 20v24M148 30q6 4 12 0M160 34q8 4 14 0" fill="none" stroke="#d9748f" stroke-width="2"/>`)}${g("폐", `<path d="M154 82q-22 4-22 32q8 8 20 0q4-14 2-32zM166 82q22 4 22 32q-8 8-20 0q-4-14-2-32z" fill="#ffc2d0" ${T1}/>`)}${g("심장", `<path d="M168 114q-14-10-10-17q5-6 10 0q5-6 10 0q4 7-10 17z" fill="#ff4d5e" ${T1}/>`)}${g("위", `<path d="M160 122q2 10 12 6q14-4 12 10q-4 14-20 10q-10-4-10-10q8 2 6-16z" fill="#ffb05c" ${T1}/>`)}${g("창자", `<path d="M140 156h38q6 6 0 10h-34q-6 5 0 10h36" fill="none" stroke="#e98a6b" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`)}${mk ? `<circle cx="${mk[0]}" cy="${mk[1]}" r="${mk[2] + 6}" fill="none" stroke="#3a86ff" stroke-width="5" stroke-dasharray="9 6"/>` : ""}`, "우리 몸속", "#f4f9ff");
}
/** 땅속 지층: 위에서 아래로(아래일수록 오래됐어요) */
export const layersPic = (es: string[]) => { const n = es.length, h = 160 / n, cs = ["#e8cfa0", "#d3a873", "#b98358", "#96694a"]; return lg(`<path d="M4 30q40-14 80 0t80 0t80 0t72 0v12h-312z" fill="#9ed67f"/>${es.map((e, i) => `<rect x="3" y="${36 + i * h}" width="314" height="${h + 1}" fill="${cs[i]}"/>${i ? `<path d="M3 ${36 + i * h}h314" ${T1}/>` : ""}${em(e, 70 + ((i * 97) % 190), 36 + i * h + h / 2, Math.min(40, h - 6))}`).join("")}`, "땅속 모습", "#d8f0ff"); };
export type Circ = "ok" | "cut" | "nobat" | "open";
/** 건전지·전선·전구(전구는 일부러 꺼진 모습으로 그려요: 켜질지는 전선을 따라가며 생각해요) */
export function circuitPic(k: Circ, light = false) {
  const bat = k === "nobat" ? `<path d="M52 98h56" stroke="#c9b8a6" stroke-width="2" stroke-dasharray="4 5"/>` : `<rect x="52" y="86" width="50" height="22" rx="4" fill="#ffd166" ${T1}/><rect x="102" y="92" width="6" height="10" fill="#dfe5ee" ${T1}/><rect x="52" y="86" width="16" height="22" rx="4" fill="${INK}"/>`;
  const L = k === "open" ? `<path d="M52 97H22V76M22 52V32H66" fill="none" stroke="#4a8cff" stroke-width="5" stroke-linecap="round"/><path d="M22 76L42 54" stroke="#ff8a3d" stroke-width="5" stroke-linecap="round"/><circle cx="22" cy="76" r="4.5" fill="${INK}"/><circle cx="22" cy="52" r="4.5" fill="${INK}"/>` : `<path d="M52 97H22V32H66" fill="none" stroke="#4a8cff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  const R = k === "cut" ? `<path d="M108 97H138V80M138 50V32H94" fill="none" stroke="#4a8cff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="M108 97H138V32H94" fill="none" stroke="#4a8cff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  return sm(`${L}${R}${bat}<circle cx="80" cy="28" r="17" fill="${light ? "#ffe27a" : "#fff"}" ${T1}/><path d="M74 30l4-6 4 6 4-6" fill="none" ${T1}/><rect x="71" y="43" width="18" height="10" rx="2" fill="#c9cfd8" ${T1}/><path d="M66 32v16h5M94 32v16h-5" fill="none" stroke="#4a8cff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`, "전기가 다니는 길");
}
