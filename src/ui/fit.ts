/**
 * 🖥️ 큼직하게 맞추기(가로 화면): 문제 그림 · 보기 · 놀이판은 원래 좁은 화면(360~520)에 맞춰 만들어졌어요.
 * 남는 자리를 재어서, 그 자리를 꽉 채울 만큼 통째로 키워요(transform 이라 누른 자리와 따라 쓰기도 그대로 맞아요).
 * 화면을 그릴 때마다 저절로 불려요(MutationObserver) — 그리기 전에 끝나서 깜빡이지 않아요.
 */
import { isWide } from "../wide";
import { pagers } from "./pager";

/** 놀이판의 본디 너비(예전 휴대폰 화면 너비) */
const CAP = 540;
/** 상자 e를 w × h 자리에 맞춰 키워요. fill: 남는 높이도 채우기 · widths: 본디 너비 후보 */
function grow(e: HTMLElement, w: number, h: number, max: number, fill = false) {
  const s = e.style;
  s.alignSelf = s.justifySelf = "start"; s.transform = ""; s.margin = "0"; s.minHeight = ""; s.maxWidth = "none"; s.boxSizing = "border-box";
  s.display = getComputedStyle(e).display === "block" ? "flow-root" : ""; // 안쪽 여백이 밖으로 새지 않게
  // 여러 너비로 놓아 보고, 가장 크게 키울 수 있는 너비를 골라요(넓은 자리에서는 한 줄로 펼친 모양이 이길 때가 많아요)
  let k = 0, nh = 0, cap = CAP; const wide = e.scrollWidth <= 0 ? 0 : 1, at = (q: number, c: number) => { s.width = Math.min(w / q, Math.max(c, 1)) + "px"; return e.offsetHeight * q <= h + 1 && e.scrollWidth <= e.clientWidth + 2; };
  for (const c of wide ? [400, 470, CAP, 640, 760, 900, 1060] : [CAP]) {
    if (!at(0.5, c)) continue;
    let lo = 0.5, hi = max; if (at(max, c)) lo = max; else for (let i = 0; i < 6; i++) { const m = (lo + hi) / 2; if (at(m, c)) lo = m; else hi = m; }
    if (lo > k + 0.02) { k = lo; cap = c; }
  }
  if (!k) { k = 0.5; cap = 1060; }
  s.width = Math.min(w / k, cap) + "px"; nh = e.offsetHeight; if (nh * k > h) k = Math.max(0.4, h / nh);
  if (fill) { s.width = w / k + "px"; if (e.offsetHeight * k > h + 2) s.width = Math.min(w / k, cap) + "px"; s.minHeight = h / k + "px"; nh = e.offsetHeight; }
  const ew = e.offsetWidth;
  s.transformOrigin = "0 0"; s.transform = `scale(${k})`;
  // 커진 만큼 자리도 차지하게 · 남는 높이는 위아래로 똑같이
  const gap = Math.max(0, (h - nh * k) / 2);
  s.margin = `${gap}px ${ew * k - ew + Math.max(0, (w - ew * k) / 2)}px ${nh * k - nh + gap}px ${Math.max(0, (w - ew * k) / 2)}px`;
}
const box = (e: Element) => { const r = e.getBoundingClientRect(); return [r.width, r.height]; };

/** 숫자 · 낱말 · 식이 칸에 견주어 작으면 글자를 더 키워요(넘치지 않는 데까지) */
function bigText(e: HTMLElement) {
  if (!e.matches(".expr, .word, .text, .pic, .one") || e.querySelector("svg, table, button, input")) return;
  const s = e.style, h = e.offsetHeight, f0 = parseFloat(getComputedStyle(e).fontSize), ok = () => e.offsetHeight <= h + 1 && e.scrollWidth <= e.clientWidth + 1 && e.scrollHeight <= e.clientHeight + 1;
  let f = f0;
  for (let n = f0 + 6; n <= Math.min(f0 * 3, 190); n += 6) { s.fontSize = n + "px"; if (!ok()) break; f = n; }
  s.fontSize = f0 === f ? "" : f - (f > f0 * 1.4 ? 6 : 0) + "px";
}

/** 종이의 빈 가장자리를 잘라 그림을 더 크게 보여 줘요(글자 쓰기는 안내선이 있어 그대로 · 여러 번 불려도 늘 같은 자리) */
function trim(m: SVGSVGElement) {
  const v = m.viewBox.baseVal, o = (m.dataset.vb ||= [v.x, v.y, v.width, v.height].join(" ")).split(" ").map(Number);
  let a: number[] | null = null, pad = 6;
  if (m.id === "tpad") {
    if (!m.closest(".trwrap.art") || m.querySelector(".tbasep")) return;
    const n = [...m.querySelectorAll(".tguide path")].flatMap((p) => (p.getAttribute("d") || "").match(/-?[\d.]+/g) || []).map(Number), X = n.filter((_, i) => !(i % 2)), Y = n.filter((_, i) => i % 2); pad = 12;
    if (X.length > 1) a = [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)];
  } else {
    m.setAttribute("viewBox", o.join(" "));
    for (const e of m.querySelectorAll<SVGGraphicsElement>(".preg")) { const b = e.getBBox(); a = a ? [Math.min(a[0], b.x), Math.min(a[1], b.y), Math.max(a[2], b.x + b.width), Math.max(a[3], b.y + b.height)] : [b.x, b.y, b.x + b.width, b.y + b.height]; }
    const g = m.querySelector<SVGGraphicsElement>(".pov")?.getBBox(); if (a && g?.width) a = [Math.min(a[0], g.x), Math.min(a[1], g.y), Math.max(a[2], g.x + g.width), Math.max(a[3], g.y + g.height)];
  }
  if (!a) return;
  const x = Math.max(o[0], a[0] - pad), y = Math.max(o[1], a[1] - pad), w = Math.min(o[0] + o[2], a[2] + pad) - x, h = Math.min(o[1] + o[3], a[3] + pad) - y; if (w < 20 || h < 12) return;
  m.setAttribute("viewBox", [x, y, w, h].map((n) => +n.toFixed(1)).join(" "));
  const bg = m.querySelector(".tbg"); if (bg) { bg.setAttribute("x", String(x + 0.8)); bg.setAttribute("y", String(y + 0.8)); bg.setAttribute("width", String(w - 1.6)); bg.setAttribute("height", String(h - 1.6)); bg.setAttribute("rx", "6"); }
}
/** ✏️ 그리기 · 색칠: 그림 칸을 자리에 꽉 차게 직접 키우고, 단추 · 크레파스는 넓으면 옆에, 좁으면 아래에 */
function bigMain(ans: HTMLElement, m: SVGSVGElement, w: number, h: number) {
  trim(m); const v = m.viewBox.baseVal, r = v.width / v.height, A = w - 32, B = h - 28, pal = !!ans.querySelector(".ppal"), side = Math.min(B, (A - 218) / r), low = Math.min(A / r, B - (pal ? (ans.querySelector(".trbtns") ? 176 : 104) : 84)), on = side >= low, y = Math.floor(Math.max(120, on ? side : low));
  ans.classList.add("bigm"); ans.classList.toggle("side", on);
  const sw = Math.round(Math.min(340, Math.max(190, A - y * r - 24))); ans.style.cssText = `width:${w}px;height:${h}px;--sw:${sw}px;--sz:${(sw / 190).toFixed(2)}`; // 남는 자리만큼 단추 · 크레파스도 크게
  m.style.cssText = `width:${Math.floor(y * r)}px;height:${y}px`;
}

/** 📝 문제 화면 */
function fitPlay() {
  const card = document.querySelector<HTMLElement>("#app > .card.play"); if (!card) return;
  const Q = card.querySelector<HTMLElement>(".qtext"), plate = card.querySelector<HTMLElement>(":scope > .plate"), ans = card.querySelector<HTMLElement>(":scope > .ix, :scope > .opts");
  if (!ans) return;
  // 누리는 평소에 문제 옆에 작게 · 말(힌트)이나 "다음" 단추가 나오면 아래에 자리를 내줘요
  card.classList.toggle("low", !!document.querySelector("#app > .nextbar") || !!card.querySelector(".lvpeek, .err, .tbub .hl, .tbub img, .tbub svg") || !!card.querySelector(":scope > .fb")?.textContent?.trim());
  const all = [plate, ans].filter(Boolean) as HTMLElement[];
  for (const e of all) e.style.cssText = "position:absolute;visibility:hidden";
  card.classList.toggle("qstory", !!Q && (!!Q.querySelector(".lvstory") || Q.offsetHeight > 150));
  for (const e of all) e.style.cssText = "";
  const free = !!ans.matches(".opts.long, .f-order, .f-tiles, .f-match");
  card.classList.toggle("only", !plate && !card.classList.contains("qstory"));
  const st = getComputedStyle(card), gap = parseFloat(st.columnGap) || 0, W = card.clientWidth - parseFloat(st.paddingLeft) - parseFloat(st.paddingRight);
  // 줄 높이 재기: 내용 없이 자리만 먼저 봐요
  for (const e of all) { e.style.display = "none"; }
  const probe = document.createElement("i"); probe.style.cssText = "align-self:stretch"; card.appendChild(probe);
  const H = Math.max(150, box(probe)[1]); probe.remove();
  for (const e of all) { e.style.display = ""; }
  const st2 = !!plate && card.classList.contains("qstory"); // 글이 긴 이야기 문제: 왼쪽 위에 글, 아래에 그림
  const only = !plate, lw = only ? 0 : Math.round((W - gap) * (ans.querySelector(".trwrap.n3, .trwrap.n4") ? 0.28 : free ? 0.44 : 0.5)), rw = only ? (card.classList.contains("qstory") ? (W - gap) / 2 : W) : W - gap - lw;
  card.style.gridTemplateColumns = only ? (card.classList.contains("qstory") ? "1fr 1fr" : "1fr") : `${lw}px ${rw}px`;
  if (plate) { plate.style.fontSize = ""; grow(plate, lw, st2 ? 130 : H, 2.3, true); bigText(plate); }
  // 이야기 글은 칸에 들어가는 가장 큰 글자로
  if (Q && card.classList.contains("qstory")) { let f = 34; for (; f > 17; f -= 1) { Q.style.setProperty("--sf", f + "px"); if (Q.scrollHeight <= Q.clientHeight + 1) break; } } else Q?.style.removeProperty("--sf");
  // 긴 낱말은 끊지 않고 그 보기만 글자를 줄여요
  ans.querySelectorAll<HTMLElement>(".opt").forEach((o) => { o.style.fontSize = ""; });
  const main = ans.querySelector<SVGSVGElement>("#tpad, .pnt"); ans.style.setProperty("--n", String(ans.childElementCount));
  if (main) bigMain(ans, main, rw, H); else grow(ans, rw, H, ans.classList.contains("opts") ? 2.2 : 2.6, true);
  if (ans.classList.contains("opts")) ans.querySelectorAll<HTMLElement>(".opt").forEach((o) => { let f = parseFloat(getComputedStyle(o).fontSize); for (let n = 0; n < 12 && o.scrollWidth > o.clientWidth + 1; n++) o.style.fontSize = (f -= 1.5) + "px"; });
}

/** 📖 수업: 가운데 그림 칸 */
function fitLesson() {
  const f = document.querySelector<HTMLElement>(".lzbox > .lzfig:not(.scene)"); if (!f) return;
  let b = f.querySelector<HTMLElement>(":scope > .lzfit");
  if (!b) { if (!f.childNodes.length) return; b = document.createElement("div"); b.className = "lzfit"; b.append(...f.childNodes); f.append(b); }
  b.style.display = "none"; const w = f.clientWidth, h = f.clientHeight; b.style.display = "";
  if (w > 50 && h > 50) grow(b, w, h, 1.8);
}
/** 위에 알림 줄(인터넷 안내 · 관리자 줄 등)이 뜨면 그만큼 본문 높이를 줄여 아래가 잘리지 않게 해요 */
function fitNotes() {
  let h = 0;
  document.querySelectorAll<HTMLElement>("#app > .note, #app > .clsname").forEach((e) => { const s = getComputedStyle(e); if (e.offsetHeight && s.position !== "fixed" && s.position !== "absolute") h += e.offsetHeight + Math.max(0, parseFloat(s.marginTop)) + Math.max(0, parseFloat(s.marginBottom)); });
  const v = h ? Math.ceil(h) + "px" : ""; if (document.documentElement.style.getPropertyValue("--nt") !== v) document.documentElement.style.setProperty("--nt", v);
}
/** 창(팝업)은 한 화면에 다 들어오게: 넘치면 옆으로 넓혀 두 줄로 나누고, 들어가는 가장 큰 크기로 맞춰요 */
function fitModal() {
  document.querySelectorAll<HTMLElement>(".modal > .mbox:not(.lzbox):not(.lvbox):not(.tcw):not(.wpbox):not(.growbox)").forEach((m) => {
    const s = m.style, top = m.scrollTop, over = () => [m, ...m.querySelectorAll<HTMLElement>(".fscr")].some((e) => e.scrollHeight > e.clientHeight + 2 || e.scrollWidth > e.clientWidth + 2);
    if (m.parentElement!.id === "stampm") return; // 도장이 쾅 찍히는 움직임 때문에 넘친 것처럼 재져요(늘 한 화면에 들어와요)
    m.classList.remove("two"); s.zoom = s.width = s.maxWidth = s.maxHeight = "";
    if (!m.matches(".csbox, .fbox") && !over()) return;
    m.classList.add("two"); s.maxWidth = "none";
    const at = (z: number, w: number) => { s.zoom = String(z); s.width = Math.min(w, innerWidth - 40) / z + "px"; s.maxHeight = (innerHeight - 24) / z + "px"; return !over(); };
    let z = 1.5; for (; z > 0.79; z -= 0.05) if (at(z, 940) || at(z, 1160)) break;
    // 펼친 긴 글처럼 그래도 넘치면: 넓은 한 줄로 두고 위아래로 내려 봐요(잘려서 안 보이는 것은 없게)
    if (z <= 0.79) { m.classList.remove("two"); at(1, 1120); }
    m.scrollTop = top;
  });
  // 단계 고르기: 이름이 두 줄이 되어 조금 넘치면 살짝 줄여요
  const L = document.querySelector<HTMLElement>(".modal > .mbox.lvbox");
  if (L) { const s = L.style; s.zoom = s.width = s.maxHeight = ""; for (let z = 0.97; z > 0.8 && L.scrollHeight > L.clientHeight + 2; z -= 0.03) { s.zoom = String(z); s.width = (innerWidth - 48) / z + "px"; s.maxHeight = (innerHeight - 24) / z + "px"; } }
}
/** 🖼️ 홈 배경 그림이 이름표 뒤 맨 위까지 올라가게 높이를 재요 */
function fitHome() {
  const h = document.querySelector<HTMLElement>(".whome .hero"), w = h?.querySelector<HTMLElement>(".stagewrap"); if (h && w) h.style.setProperty("--wt", w.offsetTop + "px");
}
let busy = false;
export function fitNow() {
  if (busy) return;
  busy = true;
  try { fitNotes(); pagers(); fitPlay(); fitLesson(); fitModal(); fitHome(); } catch (e) { console.warn("fit", e); }
  mo?.takeRecords(); busy = false;
}
let mo: MutationObserver | null = null;
export function initFit() {
  if (!isWide()) return;
  mo = new MutationObserver(() => fitNow());
  mo.observe(document.body, { childList: true, subtree: true });
  addEventListener("resize", fitNow);
  // 창 속 그림이 늦게 뜨거나 접힌 글을 펼치면 다시 맞춰요
  for (const ev of ["load", "toggle"]) document.addEventListener(ev, (e) => { if ((e.target as Element)?.closest?.(".modal > .mbox")) fitNow(); }, true);
  document.fonts?.ready.then(fitNow).catch(() => { /* */ });
}
