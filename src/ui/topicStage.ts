/** 🎭 주제별 무대 그리기: 말풍선 + 안내 친구 + 코로(글 · 그림은 data/topicStage.ts) */
import { HOST, KO, type HostKey } from "../data/topicStage";
import { emojify } from "./emoji";
type Face = "hi" | "tell" | "ask" | "joy" | "oops";
const img = (src: string, cls: string, a = "") => `<img class="${cls}" src="${src}" alt="" draggable="false" ${a}>`;
/** 물어보는 친구 그림(코로, 또는 그 주제의 짝꿍) */
export const ko = (n: number, k?: HostKey) => { const p = k && HOST[k].pal; return p ? p[n === KO.sit ? 0 : n === KO.hi ? 1 : 2] : `art/koro/k${n}.webp`; };
/** 좁은 무대: 안내 친구 · 말풍선 · 코로가 한 줄로(목록 · 시계 · 달력) */
export const bar = (k: HostKey, text: string, face: Face = "hi") => `<div class="lzst tcst" style="background-image:url(${HOST[k].bg})">${img(HOST[k][face], "lzpal", 'data-host')}<p class="lzsay" id="tcsay" aria-live="polite">${text}</p>${img(ko(KO.sit, k), `lzko ${HOST[k].pal ? "pal" : ""}`, "data-koro")}</div>`;
const NAV = `<button class="tcnav l" data-tc="turn:-1" aria-label="앞 이야기" hidden><i></i></button><button class="tcnav r" data-tc="turn:1" aria-label="다음 이야기"><i></i></button><span class="tchand" aria-hidden="true">👆</span>`;
/** 넓은 무대: 위에는 말풍선, 가운데 액자에는 사진, 양옆에 두 친구. fresh: 처음 나올 때만 걸어 들어와요 */
export const theater = (k: HostKey, text: string, frame: string, o: { face?: Face; who?: "h" | "k"; cls?: string; say?: string; fresh?: boolean; koro?: number; /** 장면 넘기기: 양옆 화살표(그림을 옆으로 밀어도 돼요) */ nav?: boolean } = {}) => `<div class="tcsc ${o.cls ?? ""} ${o.fresh ? "fresh" : ""}">${o.say ?? `<p class="tcbub ${o.who === "k" ? "k" : ""}" id="tcsay" aria-live="polite">${text}</p>`}<div class="tcset" style="background-image:url(${HOST[k].bg})"><div class="tcfr" id="tcfr">${frame}</div>${img(HOST[k][o.face ?? "tell"], "tchost", "data-host")}${img(ko(o.koro ?? KO.sit, k), `tcko ${HOST[k].pal ? "pal" : ""}`, "data-koro")}${o.nav ? NAV : ""}</div></div>`;
/** 말하는 친구와 말풍선을 바꿔요 */
export function speak(m: ParentNode | null, k: HostKey, text: string, who: "h" | "k", face: Face = "tell") {
  const s = m?.querySelector<HTMLElement>("#tcsay"), h = m?.querySelector<HTMLImageElement>("[data-host]"), c = m?.querySelector<HTMLImageElement>("[data-koro]"); if (!s) return;
  s.innerHTML = emojify(text, true); s.classList.toggle("k", who === "k"); s.closest(".lzst")?.classList.toggle("kt", who === "k");
  s.classList.remove("pop"); void s.offsetWidth; s.classList.add("pop");
  const set = (e: HTMLImageElement | null | undefined, src: string, on: boolean) => { if (!e) return; if (!e.src.endsWith(src)) e.src = src; e.classList.toggle("talk", on); };
  set(h, HOST[k][who === "h" ? face : "ask"], who === "h"); set(c, ko(who === "k" ? KO.hi : KO.sit, k), who === "k");
}
export const quiet = (m: ParentNode | null) => m?.querySelectorAll(".talk").forEach((e) => e.classList.remove("talk"));
/** 다음 이야기 예고 단추 */
export const teaseBtn = (attr: string, small: string, text: string, pic = "") => `<button class="lztease on" ${attr}>${img(pic || ko(KO.hi), pic ? "ph" : "")}<span><small>${small}</small>${text}</span><i>▶</i></button>`;
