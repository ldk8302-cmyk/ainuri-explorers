/**
 * 👆 밀어서 넘기기: 휴대폰을 세로로 들면 화면을 돌려서 보여 줘요(src/wide.ts). 그때 브라우저가 미는 방향을 잘못 읽어
 * 손을 떼면 처음 자리로 돌아가 버려서, 밀기를 앱이 직접 해요. 어느 방향으로 들어도 똑같이 움직여요.
 */
/** end(움직인 거리, 빠르기 px/ms): 손을 뗐을 때. 뒤쪽으로 넘기면 + 예요. down: 위아래로 밀기 */
export function dragX(r: HTMLElement, end: (d: number, v: number) => void, start?: () => void, down = false) {
  const P = (e: PointerEvent) => down ? [e.clientY, e.clientX] : [e.clientX, e.clientY], K = down ? "scrollTop" : "scrollLeft";
  let id = -1, x0 = 0, y0 = 0, s0 = 0, on = false, pts: [number, number][] = [], eat = 0;
  r.classList.add("dragx");
  r.addEventListener("pointerdown", (e) => {
    if (id !== -1 && e.isPrimary) id = -1;
    if (id !== -1 || e.button > 0 || (e.target as Element).closest("input, select, textarea, canvas, [data-drag]")) return;
    id = e.pointerId; [x0, y0] = P(e); on = false; pts = [[e.timeStamp, x0]];
  });
  r.addEventListener("pointermove", (e) => {
    if (e.pointerId !== id) return;
    const [x, y] = P(e), d = x0 - x;
    if (!on) {
      if (e.pointerType === "mouse" && !e.buttons) { id = -1; return; }
      if (Math.abs(d) < 8 || Math.abs(d) < Math.abs(y0 - y)) return;
      on = true; start?.(); r.scrollTo({ left: r.scrollLeft, top: r.scrollTop, behavior: "auto" }); s0 = r[K];
      try { r.setPointerCapture(id); } catch { /* */ }
    }
    pts.push([e.timeStamp, x]); if (pts.length > 6) pts.shift();
    r[K] = s0 + d;
  });
  const up = (e: PointerEvent) => {
    if (e.pointerId !== id) return;
    id = -1; if (!on) return;
    on = false; eat = e.timeStamp;
    const [t, x] = pts[0], ms = e.timeStamp - t, last = pts[pts.length - 1];
    end(x0 - last[1], ms > 0 && e.timeStamp - last[0] < 90 ? (x - last[1]) / ms : 0);
  };
  r.addEventListener("pointerup", up); r.addEventListener("pointercancel", up);
  // 밀고 난 뒤 따라오는 누르기는 무시해요
  r.addEventListener("click", (e) => { if (eat && e.timeStamp - eat < 350) { e.stopPropagation(); e.preventDefault(); } eat = 0; }, true);
  r.addEventListener("dragstart", (e) => e.preventDefault());
}
