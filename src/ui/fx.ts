import { fault } from "../core/util";
import { LS as store } from "../store";

/** 🐢 효과 줄이기(저사양 모드): 움직임·꽃가루를 줄여 느린 기기에서도 부드럽게 */
export function autoLite() {
  try {
    const n = navigator as Navigator & { deviceMemory?: number };
    return matchMedia("(prefers-reduced-motion: reduce)").matches || (n.deviceMemory !== undefined && n.deviceMemory <= 2) || (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 2);
  } catch { return false; }
}
export function litePref() { const v = store.get("kk-lite"); return v === null ? autoLite() : v === "1"; }
export function applyLite() { document.documentElement.classList.toggle("lite", litePref()); }
export function setLite(on: boolean) { store.set("kk-lite", on ? "1" : "0"); applyLite(); }

let fxT: ReturnType<typeof setTimeout> | undefined;

/** 정답: 큰 빨간 동그라미 / 오답: 큰 파란 ✕ — 화면 터치를 막지 않아요(pointer-events:none) */
export function fx(kind: "ok" | "no") {
  const e = document.getElementById("fx");
  if (!e) return;
  fault("fx");
  clearTimeout(fxT);
  e.className = "";
  void e.offsetWidth; // 애니메이션 다시 시작
  e.className = "show " + kind;
  e.innerHTML = kind === "ok"
    ? '<svg viewBox="0 0 200 200" aria-hidden="true"><circle class="rc" cx="100" cy="100" r="78" fill="none" stroke="#e63946" stroke-width="18" stroke-linecap="round" transform="rotate(-90 100 100)"/></svg><div class="ft">정답!</div>'
    : '<svg viewBox="0 0 200 200" aria-hidden="true"><path class="rc" d="M48 48L152 152" stroke="#3a6ea5" stroke-width="20" stroke-linecap="round" fill="none"/><path class="rc rc2" d="M152 48L48 152" stroke="#3a6ea5" stroke-width="20" stroke-linecap="round" fill="none"/></svg><div class="ft">오답!</div>';
  fxT = setTimeout(clearFx, kind === "ok" ? 1050 : 900);
}
export function clearFx() {
  const e = document.getElementById("fx");
  if (e) { e.className = ""; e.innerHTML = ""; }
}

export function confetti(n = 36) {
  if (litePref()) n = Math.min(n, 8);
  const C = ["#ff6fa5", "#ffd23f", "#4cc9f0", "#52b788", "#9b6bff", "#ff9f1c"];
  return `<div class="confetti" aria-hidden="true">${[...Array(n)].map((_, i) => {
    const c = C[i % C.length], l = Math.round(Math.random() * 96), dl = (Math.random() * 2).toFixed(2), du = (2.6 + Math.random() * 2).toFixed(2), r = Math.round(Math.random() * 360);
    const shape = i % 3 === 0 ? `border-radius:50%;width:12px;height:12px` : i % 3 === 1 ? `width:9px;height:16px` : `width:14px;height:7px`;
    return `<span style="left:${l}%;background:${c};${shape};animation-delay:${dl}s;animation-duration:${du}s;transform:rotate(${r}deg)"></span>`;
  }).join("")}</div>`;
}
