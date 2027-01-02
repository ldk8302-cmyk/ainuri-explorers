/**
 * 휴대폰·태블릿 바탕화면(홈 화면)에 앱처럼 추가하기
 * - 안드로이드 크롬·엣지·삼성 인터넷: 설치 창을 바로 띄워요(가능할 때).
 * - 아이폰·아이패드: 사파리 공유 버튼 → ‘홈 화면에 추가’ 순서를 그림으로 알려 줘요.
 * - 카카오톡·네이버 앱 안에서 열었으면: 다른 브라우저로 여는 방법부터 알려 줘요.
 */
import { inFrame, outer } from "../wide";

let deferred: any = null;
let installed = false;

/** 이미 홈 화면 앱으로 열었나요? */
export function isStandalone(): boolean {
  try {
    return outer().matchMedia?.("(display-mode: standalone)").matches || (!outer().document.fullscreenElement && outer().matchMedia?.("(display-mode: fullscreen)").matches) || (navigator as any).standalone === true;
  } catch { return false; }
}

export type Plat = "ios" | "inapp" | "samsung" | "android" | "desktop";
export function platform(ua = navigator.userAgent, touch = (navigator as any).maxTouchPoints || 0): Plat {
  if (/KAKAOTALK|NAVER\(|Instagram|FBAN|FBAV|Line\/|DaumApps|everytimeApp/i.test(ua)) return "inapp";
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && touch > 1)) return "ios";
  if (/SamsungBrowser/i.test(ua)) return "samsung";
  if (/Android/i.test(ua)) return "android";
  return "desktop";
}

/** 시작할 때 한 번: 설치 창 이벤트를 잡아 두고, 서비스 워커를 등록해요 */
export function initInstall(onChange: () => void) {
  try {
    window.addEventListener("beforeinstallprompt", (e: Event) => { e.preventDefault(); deferred = e; onChange(); });
    if (inFrame()) { const take = () => { deferred = (outer() as any).__kkInst || null; onChange(); }; window.addEventListener("kk-inst", take); deferred = (outer() as any).__kkInst || null; } // 가로 틀 안쪽
    window.addEventListener("appinstalled", () => { installed = true; deferred = null; onChange(); });
  } catch { /* */ }
  try {
    const ok = location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
    if (ok && "serviceWorker" in navigator && !(navigator as any).webdriver) {
      window.addEventListener("load", () => { navigator.serviceWorker.register("sw.js").catch(() => {}); });
    }
  } catch { /* */ }
}

/** 설치 버튼을 보여 줄까요? (이미 앱으로 열었으면 숨겨요) */
export const showInstall = () => !isStandalone() && !installed;

/** 설치 창을 바로 띄울 수 있으면 띄워요. 띄웠으면 true */
export async function promptInstall(): Promise<boolean> {
  if (!deferred) return false;
  const e = deferred; deferred = null;
  try { await e.prompt(); const r = await e.userChoice; if (r?.outcome === "accepted") installed = true; } catch { /* */ }
  return true;
}
export const canPrompt = () => !!deferred;

const STEPS: Record<Plat, { title: string; steps: string[]; tip?: string }> = {
  ios: {
    title: "아이폰·아이패드",
    steps: ["<b>사파리(Safari)</b>로 이 화면을 열어요", "화면 아래(아이패드는 위쪽)의 <b>공유 버튼</b> <span class=\"kbd\">⬆️</span>을 눌러요", "아래로 내려서 <b>‘홈 화면에 추가’</b>를 눌러요", "오른쪽 위 <b>‘추가’</b>를 누르면 끝! 🎉"],
    tip: "크롬 앱이라면 주소창 오른쪽 공유 버튼 → ‘홈 화면에 추가’를 찾아요. 안 보이면 사파리로 열어 주세요."
  },
  inapp: {
    title: "카카오톡·네이버 앱 안에서 열었어요",
    steps: ["앱 안의 화면에서는 바탕화면에 추가할 수 없어요", "오른쪽 아래(또는 위) <b>⋮ / 공유</b> 버튼을 눌러요", "<b>‘다른 브라우저로 열기’</b>(크롬·사파리·삼성 인터넷)를 골라요", "열린 화면에서 이 버튼을 다시 눌러 주세요"]
  },
  samsung: {
    title: "갤럭시(삼성 인터넷)",
    steps: ["화면 아래 <b>메뉴 ≡</b> 버튼을 눌러요", "<b>‘현재 페이지 추가’</b>를 눌러요", "<b>‘홈 화면’</b>을 고르면 끝! 🎉"],
    tip: "주소창에 설치 아이콘 <span class=\"kbd\">⬇️</span>이 보이면 그걸 눌러도 돼요."
  },
  android: {
    title: "안드로이드(크롬)",
    steps: ["오른쪽 위 <b>⋮</b> 버튼을 눌러요", "<b>‘홈 화면에 추가’</b> 또는 <b>‘앱 설치’</b>를 눌러요", "<b>‘설치’</b>(또는 ‘추가’)를 누르면 끝! 🎉"]
  },
  desktop: {
    title: "컴퓨터(크롬·엣지)",
    steps: ["주소창 오른쪽의 <b>설치 아이콘</b>을 눌러요", "없으면 <b>⋮ → ‘앱 설치’ 또는 ‘바로가기 만들기’</b>를 눌러요"],
    tip: "휴대폰이나 태블릿에서 열면 바탕화면 아이콘으로 바로 들어올 수 있어요."
  }
};

/** 안내 창 내용 */
export function installModal(p: Plat = platform()): string {
  const s = STEPS[p];
  const others = (["ios", "samsung", "android"] as Plat[]).filter((x) => x !== p && p !== "inapp");
  return `<div class="mbox inst">
    <img class="instico" src="icons/icon-192.png?v=3" alt="" width="72" height="72">
    <h2>📲 바탕화면에 추가하기</h2>
    <p class="sub"><b>바탕화면 아이콘</b>으로 바로 들어와요.<br>화면도 더 넓어져요.</p>
    <h3 class="insth">${s.title}</h3>
    <ol class="steps">${s.steps.map((t) => `<li>${t}</li>`).join("")}</ol>
    ${s.tip ? `<p class="tiny">💡 ${s.tip}</p>` : ""}
    ${others.length ? `<details class="instmore"><summary>다른 기기 방법 보기</summary>${others.map((o) => `<h4>${STEPS[o].title}</h4><ol class="steps sm">${STEPS[o].steps.map((t) => `<li>${t}</li>`).join("")}</ol>`).join("")}</details>` : ""}
    <button class="pri wide" data-act="instX">알겠어요</button>
  </div>`;
}

/** 놀이터: 음악·소리 버튼 바로 아래 동그란 버튼 */
export const installSnd = () => (showInstall() ? `<button class="snd inst" data-act="install" aria-label="앱 설치(바탕화면에 추가)">📲<small>앱 설치</small></button>` : "");
/** 입장 화면에 넣을 버튼 */
export const installBtn = (cls = "ghost") => (showInstall() ? `<button class="${cls} instb" data-act="install">📲 앱 설치 (바탕화면에 추가)</button>` : "");
