/**
 * 🖥️ 넘기는 큰 그림 책장(가로 화면 · 늘 위아래로 넘겨요, 사용자 요청): 내용은 하나도 빼지 않고, 한 화면에는 큰 그림 몇 개만 보여요.
 * 상점 · 스티커북 · 놀이방 · 놀이 상자 · 카드 목록을 같은 모양으로 묶고 ◀ ▶ 큰 단추를 달아요(손가락으로 밀어도 돼요).
 */
import { isWide } from "../wide";
import { sfx } from "../core/sound";
import { dragX } from "./drag";

const at = new Map<string, number>();
/** kids를 이어 붙인 책장으로 바꿔요. key가 같으면 다시 그려도 보던 자리에서 이어져요. */
function shelf(host: Element, kids: Element[], key: string, before: Element | null = null) {
  if (!kids.length) return;
  const w = document.createElement("div"), r = document.createElement("div"); w.className = "pgw v" + (key === "book" ? " book" : ""); r.className = "pgv";
  r.append(...kids); w.append(r); host.insertBefore(w, before);
  const page = () => r.clientHeight, max = () => r.scrollHeight - page(), go = (n: number) => r.scrollBy({ top: n, behavior: "smooth" });
  const b = [-1, 1].map((d) => { const e = document.createElement("button"); e.className = "pgb " + (d < 0 ? "l" : "r"); e.type = "button"; e.textContent = d < 0 ? "‹" : "›"; e.setAttribute("aria-label", d < 0 ? "앞으로" : "더 보기");
    e.onclick = (ev) => { ev.stopPropagation(); sfx("tap"); go(d * page() * 0.82); }; w.append(e); return e; });
  const see = () => { at.set(key, r.scrollTop); b[0].hidden = r.scrollTop < 8; b[1].hidden = r.scrollTop > max() - 8; };
  dragX(r, (_, v) => { if (Math.abs(v) > 0.2) go(v * 420); }, undefined, true);
  r.addEventListener("scroll", see, { passive: true }); r.scrollTop = at.get(key) ?? 0; see(); requestAnimationFrame(see); setTimeout(see, 600);
}
const all = (h: Element, s: string) => [...h.querySelectorAll(s)];
/** 지금 화면에서 책장으로 바꿀 곳을 찾아요(이미 바꾼 곳은 그대로) */
export function pagers() {
  if (!isWide()) return;
  const shop = document.querySelector(".v-shop");
  if (shop && !shop.querySelector(".pgw")) {
    // 종류 단추도 물건도 위아래로 넘겨요(사용자 요청). 고른 종류가 늘 보이게 가운데로
    const on = shop.querySelector<HTMLElement>(".cats .on"), c = shop.querySelector<HTMLElement>(".cats");
    if (c && !c.classList.contains("dragx")) dragX(c, (_, v) => { if (Math.abs(v) > 0.2) c.scrollBy({ top: v * 420, behavior: "smooth" }); }, undefined, true);
    shelf(shop, all(shop, ":scope > .subcat, :scope > .lockh, :scope > .g3, :scope > .card:not(.shopstage)"), "shop" + (on?.textContent ?? ""));
    if (c && on) { const a = on.getBoundingClientRect(), b = c.getBoundingClientRect(); c.scrollTop += a.top - b.top - (b.height - a.height) / 2; }
  }
  const book = document.querySelector(".v-book");
  if (book && !book.querySelector(".pgw")) shelf(book, [...all(book, ".card.book > :not(h2)"), ...all(book, ":scope > .card:not(.book)")], "book");
  const toys = document.querySelector(".v-toys .tbox");
  if (toys && !toys.querySelector(".pgw")) shelf(toys, all(toys, ":scope > .tbrow"), "toys");
  const fun = document.querySelector(".v-games .gmenu.fun");
  if (fun && !fun.querySelector(".pgw")) shelf(fun, all(fun, ":scope > .fzone, :scope > .glist, :scope > .tbgo"), "games"); // 놀이방은 위아래로(사용자 요청)
  const sk = document.querySelector(".g-draw .skgrid");
  if (sk && !sk.closest(".pgw")) shelf(sk.parentElement!, [sk], "draw" + (document.querySelector(".skcat.on")?.textContent ?? ""));
  document.querySelectorAll(".tcscr").forEach((t) => { if (!t.querySelector(".pgw") && t.querySelector(".tcgrid")) shelf(t, [...t.children].filter((e) => !e.matches(".tcprog")), "tc" + (t.parentElement?.querySelector("h2")?.textContent ?? "") + (t.parentElement?.querySelector(".tctabs .on")?.textContent ?? "")); });
}
