/** 🏝️ 탐험 지도의 섬 넘겨 보기: 손가락으로 밀거나 화살표 · 섬을 누르면 가운데 섬이 바뀌고, 아래 이름과 여섯 장소만 새로 그려요 */
import { CHAPTERS } from "../data/regions";
import { emojify } from "./emoji";
import { mapView, ui } from "./views";
import { sfx } from "../core/sound";

const row = () => document.getElementById("isrow");
const left = (r: HTMLElement, k: number) => { const c = r.children[k] as HTMLElement; return c.offsetLeft + c.offsetWidth / 2 - r.clientWidth / 2; };
const near = (r: HTMLElement) => [...r.children].reduce((b, _, k) => (Math.abs(left(r, k) - r.scrollLeft) < Math.abs(left(r, b) - r.scrollLeft) ? k : b), 0);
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
  r.scrollTo({ left: left(r, k), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}
export const stepIsle = (d: number) => { const r = row(); if (r) goIsle(now(r) + d); };

/** 화면을 그린 뒤: 고른 섬을 가운데에 두고, 밀기를 지켜봐요 */
export function bindIsles() {
  const r = row();
  if (!r) return;
  let t = 0;
  r.scrollLeft = left(r, now(r));
  r.addEventListener("scroll", () => {
    clearTimeout(t);
    t = window.setTimeout(() => { if (!r.isConnected) return; delete r.dataset.to; pick(near(r)); }, 110);
    if (r.dataset.to === undefined) pick(near(r)); // 손으로 미는 동안 바로바로
  }, { passive: true });
  // 손을 대면 화살표로 가던 길은 잊어요
  r.addEventListener("pointerdown", () => { delete r.dataset.to; }, { passive: true });
  new ResizeObserver(() => { if (r.isConnected) r.scrollLeft = left(r, now(r)); }).observe(r);
}
