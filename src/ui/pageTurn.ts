/** 📖 책장 넘기기: 그림이 바뀔 때 종이 한 장이 책등을 축으로 넘어가요(앞으로 · 뒤로). 화면을 만지는 것은 막지 않아요 */
import { sfx } from "../core/sound";

const MS = 820;
const calm = () => document.documentElement.classList.contains("lite") || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** 똑같은 모습의 그림자 쪽: 번호표(id)와 버튼 표시(data-s)를 떼어서 진짜 쪽과 헷갈리지 않게 해요 */
export function ghost(n: HTMLElement): HTMLElement {
  const c = n.cloneNode(true) as HTMLElement;
  for (const x of [c, ...c.querySelectorAll<HTMLElement>("*")]) {
    if (x instanceof HTMLElement) { x.removeAttribute("id"); x.removeAttribute("data-s"); x.removeAttribute("role"); if (x instanceof HTMLButtonElement) x.disabled = false; }
  }
  c.querySelectorAll(".pgfx").forEach((x) => x.remove());
  c.querySelectorAll(".rw").forEach((x) => x.classList.remove("on"));
  return c;
}

/** old: 넘기기 전 쪽의 ghost() · now: 지금 화면에 있는 새 쪽(.bigv) · back: 앞 쪽으로 돌아갈 때. 넘기는 시간(ms)을 돌려줘요(안 하면 0) */
export function turnPage(old: HTMLElement | null, now: HTMLElement | null, back: boolean): number {
  if (!old || !now || calm()) return 0;
  const side = now.querySelector<HTMLElement>(".bv-side"); if (!side) return 0;
  const W = now.offsetWidth, H = now.offsetHeight, X = side.offsetLeft;
  if (X < 40 || X > W - 40) return 0; // 위아래로 놓인 화면에서는 하지 않아요
  const fresh = ghost(now), fx = document.createElement("div");
  fx.className = "pgfx"; fx.setAttribute("aria-hidden", "true"); fx.style.perspectiveOrigin = `${X}px 50%`;
  const leaf = (src: HTMLElement, left: boolean, cls: string) => {
    const d = document.createElement("div"), v = src.cloneNode(true) as HTMLElement;
    d.className = `pgl ${left ? "L" : "R"} ${cls}`; d.style.left = left ? "0" : `${X}px`; d.style.width = `${left ? X : W - X}px`;
    v.classList.add("pgv"); v.style.width = `${W}px`; v.style.height = `${H}px`; v.style.left = left ? "0" : `${-X}px`;
    d.appendChild(v); fx.appendChild(d);
  };
  // 앞으로: 오른쪽 쪽이 들려서 왼쪽으로 덮여요 · 뒤로: 그 반대
  leaf(old, !back, "still"); leaf(fresh, !back, "in"); leaf(old, back, "out");
  now.appendChild(fx); sfx("page");
  setTimeout(() => fx.remove(), MS + 40);
  return MS;
}

/** 작은 화면(그림 한 장): 옛 그림이 왼쪽을 축으로 넘어가요 */
export function turnArt(old: HTMLElement | null, box: HTMLElement | null, back: boolean): number {
  if (!old || !box || calm()) return 0;
  const d = document.createElement("div"); d.className = `pgone${back ? " back" : ""}`; d.setAttribute("aria-hidden", "true"); d.appendChild(old);
  box.appendChild(d); sfx("page"); setTimeout(() => d.remove(), MS * 0.75);
  return MS * 0.75;
}

/** 표지가 왼쪽으로 열리며 사라져요 */
export function openCover(d: HTMLElement): void {
  d.removeAttribute("id"); d.removeAttribute("role"); d.setAttribute("aria-hidden", "true");
  d.querySelectorAll("[data-s]").forEach((x) => x.removeAttribute("data-s"));
  if (calm() || !d.classList.contains("cov")) { d.remove(); return; }
  d.classList.add("opening"); sfx("page"); setTimeout(() => d.remove(), 900);
}
