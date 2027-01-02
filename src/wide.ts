/**
 * 🖥️ 늘 가로 화면(사용자 요청: "모든건 가로모드로 최적화 · 큼직큼직하게")
 * 앱 전체를 가로 틀(iframe) 안에 담아요. 틀의 높이는 늘 600, 너비는 화면 비율에 맞춰 800~1700이고, 기기 크기에 맞춰 통째로 늘리거나 줄여요.
 * 휴대폰을 세로로 들면 틀을 90° 돌려서 꽉 채워요. 안쪽은 늘 가로라서 놀이 · 문제 · 책을 따로 돌릴 필요가 없어요(누른 자리도 브라우저가 맞춰 줘요).
 * 그래서 안쪽 화면은 "800~1700 × 600 가로 화면" 하나만(거의 네모난 폴더블은 960 × 770쯤) 생각하고 만들면 돼요 → 모양은 src/wide.css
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

/** 눈에 보이는 자리(기기 화면 안의 px)와 비켜야 할 가장자리 → 틀의 크기 · 자리 · 배율. 어떤 비율의 화면이든 잘리지 않고 다 들어와요 */
export function frameFit(v: { x: number; y: number; w: number; h: number }, pad: [number, number, number, number] = [0, 0, 0, 0]) {
  const up = v.h > v.w, [t, r, b, l] = pad, w = Math.max(1, v.w - l - r), h = Math.max(1, v.h - b - (up ? t : 0)); // 세로: 카메라 구멍 · 아래 막대, 가로: 양옆과 아래 막대를 비켜요
  const W = up ? h : w, H = up ? w : h, min = W / H < 1.25 ? 960 : WIDE_MIN; // 거의 네모난 화면(펼친 폴더블)은 조금 작게 그려서 답답하지 않게
  const k = Math.min(H / WIDE_H, W / min), fw = Math.ceil(W / k), fh = Math.ceil(H / k);
  return { up, k, fw, fh, cx: v.x + l + w / 2, cy: v.y + (up ? t : 0) + h / 2 };
}
/** index.html 이 부르는 첫 파일 이름(배포할 때마다 달라요) */
export const entryOf = (html: string) => html.match(/assets\/index-[\w-]+\.js/)?.[0] || "";
/** 🔄 앱을 켜 둔 채 새 버전이 올라오면: 다시 들어왔을 때 · 홈에서 쉬고 있을 때만 새로 열어요(공부 중에는 건드리지 않아요) */
function fresh(f: HTMLIFrameElement) {
  const mine = entryOf(document.documentElement.outerHTML); if (!mine) return;
  let at = 0;
  const look = async () => {
    if (document.hidden || Date.now() - at < 60000) return; at = Date.now();
    try {
      const r = await fetch(location.href.split("#")[0], { cache: "no-store" }), now = r.ok ? entryOf(await r.text()) : ""; if (!now || now === mine) return;
      const d = f.contentDocument, idle = d?.querySelector(".whome, #tapgo") && !d.querySelector(".modal, #storym, .quest, .arc"), K = "kk-fresh";
      if (!idle || sessionStorage.getItem(K) === now) return; // 같은 버전으로 두 번 다시 열지 않아요
      sessionStorage.setItem(K, now); location.reload();
    } catch { /* 인터넷이 없으면 그대로 */ }
  };
  document.addEventListener("visibilitychange", look); addEventListener("pageshow", look); setInterval(look, 300000); setTimeout(look, 4000);
}
/** 📱 휴대폰 · 태블릿의 위아래 막대(시계 · 뒤로 가기 줄)를 숨겨 화면을 꽉 채워요. 브라우저가 "누를 때"만 허락해서, 앱을 열거나 다시 돌아온 뒤 첫 터치에 한 번만 해요(아이폰은 안 돼요) */
export function fullOnTap() {
  const w = outer(), d = w.document, r = d.documentElement; let ready = true;
  if (!inFrame() || (navigator.webdriver && !(window as any).__full) || !r.requestFullscreen || !matchMedia("(pointer: coarse)").matches) return;
  d.addEventListener("visibilitychange", () => { if (!d.hidden) ready = true; });
  document.addEventListener("click", (e) => {
    if (!ready || d.fullscreenElement || w.matchMedia("(display-mode: fullscreen)").matches || (e.target as Element).closest?.("input, textarea")) return;
    ready = false; r.requestFullscreen({ navigationUI: "hide" }).catch(() => { /* 안 되는 기기는 그대로 */ });
  }, true);
}
/** 틀을 만들고 기기 크기에 맞춰요 */
export function openFrame() {
  const f = document.createElement("iframe"), pad = document.createElement("i");
  f.name = NAME; f.title = "아이누리 탐험대"; f.allow = "autoplay; microphone; fullscreen; clipboard-read; clipboard-write; web-share; screen-wake-lock";
  f.style.cssText = "position:fixed;left:0;top:0;border:0;display:block;max-width:none;max-height:none;transform-origin:50% 50%;background:#1d2160";
  pad.style.cssText = "position:fixed;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)";
  const vv = window.visualViewport; let last = "";
  const typing = () => { const e = f.contentDocument?.activeElement as HTMLInputElement | null | undefined; return !!e && (e.tagName === "TEXTAREA" || (e.tagName === "INPUT" && !/^(checkbox|radio|range|button)$/.test(e.type))); };
  const fit = () => {
    if (typing() && last) return; // 글자판이 올라와도 화면 크기를 바꾸지 않아요
    // 확대되거나 밀려 있어도 "지금 보이는 부분"에 꼭 맞춰요 → 잘린 채 굳지 않아요
    const v = vv ? { x: vv.offsetLeft, y: vv.offsetTop, w: vv.width, h: vv.height } : { x: 0, y: 0, w: innerWidth, h: innerHeight };
    const s = getComputedStyle(pad), P = [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map((x) => (parseFloat(x) || 0) / (vv?.scale || 1)) as [number, number, number, number];
    const now = [v.x, v.y, v.w, v.h, ...P].map((n) => n.toFixed(1)).join(); if (now === last) return; last = now;
    const o = frameFit(v, P);
    f.style.width = o.fw + "px"; f.style.height = o.fh + "px";
    f.style.transform = `translate(${o.cx - o.fw / 2}px, ${o.cy - o.fh / 2}px) rotate(${o.up ? 90 : 0}deg) scale(${o.k})`;
  };
  /** 글자판이 밀어 올린 화면을 제자리로 */
  const back = () => { if (!typing()) { scrollTo(0, 0); document.documentElement.scrollTop = document.body.scrollTop = 0; fit(); } };
  document.body.style.cssText = "margin:0;overflow:hidden;background:#1d2160;touch-action:none;position:fixed;inset:0";
  document.body.replaceChildren(pad, f); fit(); f.src = location.href; fresh(f);
  const soon = () => { fit(); setTimeout(fit, 250); };
  for (const e of ["resize", "orientationchange", "pageshow", "fullscreenchange"]) addEventListener(e, soon);
  vv?.addEventListener("resize", fit); vv?.addEventListener("scroll", fit);
  setInterval(fit, 700); // 크기가 바뀐 것을 알려 주지 않는 브라우저(앱 속 브라우저 등)도 있어요 — 그대로면 아무 일도 안 해요
  for (const e of ["gesturestart", "gesturechange", "dblclick"]) document.addEventListener(e, (x) => x.preventDefault(), { passive: false });
  f.addEventListener("load", () => { f.contentWindow?.focus(); f.contentDocument?.addEventListener("focusout", () => { for (const t of [60, 350, 800]) setTimeout(back, t); }); });
  // 안쪽은 설치 신호를 못 받아요: 바깥에서 받아 두었다가 건네줘요
  addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); (window as any).__kkInst = e; f.contentWindow?.dispatchEvent(new Event("kk-inst")); });
  addEventListener("appinstalled", () => f.contentWindow?.dispatchEvent(new Event("appinstalled")));
}
