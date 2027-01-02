/**
 * 🖥️ 늘 가로 화면(사용자 요청: "모든건 가로모드로 최적화 · 큼직큼직하게")
 * 앱 전체를 가로 틀(iframe) 안에 담아요. 틀의 높이는 늘 600, 너비는 화면 비율에 맞춰 800~1400이고, 기기 크기에 맞춰 통째로 늘리거나 줄여요.
 * 휴대폰을 세로로 들면 틀을 90° 돌려서 꽉 채워요. 안쪽은 늘 가로라서 놀이 · 문제 · 책을 따로 돌릴 필요가 없어요(누른 자리도 브라우저가 맞춰 줘요).
 * 그래서 안쪽 화면은 "800~1400 × 600 가로 화면" 하나만 생각하고 만들면 돼요 → 모양은 src/wide.css
 */
export const WIDE_H = 600, WIDE_MIN = 800;
const NAME = "kkwide";
/** 가로 틀 안쪽인가요? */
export const inFrame = () => window.name === NAME && window.parent !== window;
/** 자동 테스트에서는 주소에 ?wide=on 을 붙일 때만 가로 화면이에요(예전 세로 시험을 그대로 쓰려고요) */
export function isWide(): boolean {
  if (inFrame()) return true;
  try { const q = new URLSearchParams(location.search).get("wide"); return q ? q === "on" : !navigator.webdriver; } catch { return true; }
}
/** 설치 창 · 화면 잠금처럼 맨 바깥 창이 해야 하는 일에 써요 */
export const outer = (): Window => (inFrame() ? window.parent : window);

/** 틀을 만들고 기기 크기에 맞춰요 */
export function openFrame() {
  const f = document.createElement("iframe"), pad = document.createElement("i");
  f.name = NAME; f.title = "아이누리 탐험대"; f.allow = "autoplay; microphone; fullscreen; clipboard-read; clipboard-write; web-share; screen-wake-lock";
  f.style.cssText = "position:fixed;left:50%;top:50%;border:0;display:block;transform-origin:50% 50%;background:#1d2160";
  pad.style.cssText = "position:fixed;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)";
  const fit = () => {
    if ((f.contentDocument?.activeElement?.tagName || "") === "INPUT" && f.style.width) return; // 글자판이 올라와도 화면 크기를 바꾸지 않아요
    const s = getComputedStyle(pad), n = (v: string) => parseFloat(v) || 0, [t, r, b, l] = [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(n);
    const up = innerHeight > innerWidth, W = (up ? innerHeight - t - b : innerWidth - l - r), H = up ? innerWidth : innerHeight; // 카메라 구멍이 있는 짧은 쪽만 비켜요
    const k = Math.min(H / WIDE_H, W / WIDE_MIN), dx = up ? 0 : (l - r) / 2, dy = up ? (t - b) / 2 : 0;
    f.style.width = Math.ceil(W / k) + "px"; f.style.height = Math.ceil(H / k) + "px";
    f.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(${up ? 90 : 0}deg) scale(${k})`;
  };
  document.body.style.cssText = "margin:0;overflow:hidden;background:#1d2160;touch-action:none;position:fixed;inset:0";
  document.body.replaceChildren(pad, f); fit(); f.src = location.href;
  addEventListener("resize", fit); addEventListener("orientationchange", () => setTimeout(fit, 250));
  f.addEventListener("load", () => { f.contentWindow?.focus(); f.contentDocument?.addEventListener("focusout", () => setTimeout(fit, 350)); });
  // 안쪽은 설치 신호를 못 받아요: 바깥에서 받아 두었다가 건네줘요
  addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); (window as any).__kkInst = e; f.contentWindow?.dispatchEvent(new Event("kk-inst")); });
  addEventListener("appinstalled", () => f.contentWindow?.dispatchEvent(new Event("appinstalled")));
}
