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
  let k = max, nh = 0;
  for (let cap = getComputedStyle(e).display === "grid" && !e.classList.contains("opts") ? 600 : CAP; ; cap += 200) { // 놀이판이 너비를 따라 끝없이 커지지 않게 본디 너비를 막아 둬요(옆으로 넘치면 조금씩 풀어요)
    for (k = max; ; k -= 0.1) {
      s.width = Math.min(w / k, Math.max(cap, fill ? w / k : 0)) + "px"; nh = e.offsetHeight;
      if (nh * k <= h + 1 || k <= 0.5) break;
    }
    if (e.scrollWidth <= e.clientWidth + 2 || cap >= 1000) break;
  }
  if (nh * k > h) k = Math.max(0.4, h / nh);
  if (fill) { s.width = w / k + "px"; s.minHeight = h / k + "px"; nh = e.offsetHeight; }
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

/** 📝 문제 화면 */
function fitPlay() {
  const card = document.querySelector<HTMLElement>("#app > .card.play"); if (!card) return;
  const Q = card.querySelector<HTMLElement>(".qtext"), plate = card.querySelector<HTMLElement>(":scope > .plate"), ans = card.querySelector<HTMLElement>(":scope > .ix, :scope > .opts");
  if (!ans) return;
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
  const only = !plate, lw = only ? 0 : Math.round((W - gap) * (ans.querySelector(".trwrap.n3, .trwrap.n4") ? 0.28 : free ? 0.44 : 0.5)), rw = only ? (card.classList.contains("qstory") ? (W - gap) / 2 : W) : W - gap - lw;
  card.style.gridTemplateColumns = only ? (card.classList.contains("qstory") ? "1fr 1fr" : "1fr") : `${lw}px ${rw}px`;
  if (plate) { plate.style.fontSize = ""; grow(plate, lw, H, 2.3, true); bigText(plate); }
  // 긴 낱말은 끊지 않고 그 보기만 글자를 줄여요
  ans.querySelectorAll<HTMLElement>(".opt").forEach((o) => { o.style.fontSize = ""; });
  grow(ans, ans.classList.contains("opts") && only ? Math.min(rw, 980) : rw, H, ans.classList.contains("opts") ? 2 : 1.9);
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
let busy = false;
export function fitNow() {
  if (busy) return;
  busy = true;
  try { fitNotes(); pagers(); fitPlay(); fitLesson(); } catch (e) { console.warn("fit", e); }
  mo?.takeRecords(); busy = false;
}
let mo: MutationObserver | null = null;
export function initFit() {
  if (!isWide()) return;
  mo = new MutationObserver(() => fitNow());
  mo.observe(document.body, { childList: true, subtree: true });
  addEventListener("resize", fitNow);
  document.fonts?.ready.then(fitNow).catch(() => { /* */ });
}
