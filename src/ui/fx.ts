import { fault } from "../core/util";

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
