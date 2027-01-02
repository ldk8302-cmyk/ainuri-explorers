/** 🏝️ 탐험 지도의 섬 넘겨 보기: 손가락으로 밀거나 화살표 · 섬을 누르면 가운데 섬이 바뀌고, 아래 이름과 여섯 장소만 새로 그려요 */
import { CHAPTERS } from "../data/regions";
import { emojify } from "./emoji";
import { mapView, ui } from "./views";
import { sfx } from "../core/sound";
import { dragX } from "./drag";
import { isWide } from "../wide";

const row = () => document.getElementById("isrow");
/** 가로 큰 화면에서는 섬도 위아래로 넘겨요(사용자 요청) */
const V = () => isWide(), pos = (r: HTMLElement) => (V() ? r.scrollTop : r.scrollLeft), put = (r: HTMLElement, n: number) => { if (V()) r.scrollTop = n; else r.scrollLeft = n; };
const left = (r: HTMLElement, k: number) => { const c = r.children[k] as HTMLElement; return V() ? c.offsetTop + c.offsetHeight / 2 - r.clientHeight / 2 : c.offsetLeft + c.offsetWidth / 2 - r.clientWidth / 2; };
const near = (r: HTMLElement) => [...r.children].reduce((b, _, k) => (Math.abs(left(r, k) - pos(r)) < Math.abs(left(r, b) - pos(r)) ? k : b), 0);
const now = (r: HTMLElement) => Math.max(0, [...r.children].findIndex((c) => c.classList.contains("on")));

/** 가운데 섬 바꾸기(밀던 자리는 그대로) */
function pick(k: number) {
  const r = row();
  if (!r || k === now(r)) return;
  ui.mapCh = k; sfx("pop");
  const t = document.createElement("template"); t.innerHTML = emojify(mapView());
  for (const q of [".chname", ".mapcard .map", ".isdots"]) { const o = document.querySelector(q), n = t.content.querySelector(q); if (o && n) o.replaceWith(n); }
  [...r.children].forEach((c, i) => { c.classList.toggle("on", i === k); if (i === k) c.setAttribute("aria-current", "true"); else c.removeAttribute("aria-current"); });
  document.querySelectorAll<HTMLButtonElement>(".isar").forEach((b) => { b.disabled = b.dataset.arg === "1" ? k >= CHAPTERS.length - 1 : k <= 0; });
}
/** 화살표 · 섬 누르기 */
export function goIsle(k: number) {
  const r = row();
  if (!r) return;
  k = Math.max(0, Math.min(CHAPTERS.length - 1, k));
  r.dataset.to = String(k); pick(k);
  r.scrollTo({ [V() ? "top" : "left"]: left(r, k), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}
export const stepIsle = (d: number) => { const r = row(); if (r) goIsle(now(r) + d); };

/** 화면을 그린 뒤: 고른 섬을 가운데에 두고, 밀기를 지켜봐요 */
export function bindIsles() {
  const r = row();
  if (!r) return;
  let t = 0, held = false, from = 0;
  put(r, left(r, now(r)));
  r.addEventListener("scroll", () => {
    clearTimeout(t); if (held) return;
    // 마우스 휠 · 터치판으로 민 뒤에는 가까운 섬에 맞춰 서요
    t = window.setTimeout(() => { if (!r.isConnected || held) return; const k = r.dataset.to !== undefined ? Number(r.dataset.to) : near(r); delete r.dataset.to; if (Math.abs(left(r, k) - pos(r)) > 3) goIsle(k); else pick(k); }, 140);
  }, { passive: true });
  // 손가락으로 밀기: 조금만(1/6) 밀거나 휙 넘겨도 다음 섬으로, 한 번에 한 섬씩
  dragX(r, (d, v) => { held = false; const go = Math.abs(v) > 0.35 ? Math.sign(v) : Math.abs(d) > (V() ? r.clientHeight : r.clientWidth) / 6 ? Math.sign(d) : 0; goIsle(from + go); }, () => { held = true; clearTimeout(t); from = now(r); delete r.dataset.to; }, V());
  new ResizeObserver(() => { if (r.isConnected && !held && r.dataset.to === undefined) put(r, left(r, now(r))); }).observe(r);
}
