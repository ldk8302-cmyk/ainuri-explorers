/** 📖 관리자 화면: 책마다 읽은 친구 · 아직 안 읽은 친구(책을 누르면 이름이 펼쳐져요) */
import { esc } from "../core/util";
import { booksOf } from "../game/books";
import type { Player } from "../game/player";
import { classOnly, isBlueClass, isPreview, serverMode } from "../store";
import type { Story } from "../data/stories";

let list: Story[] | null = null, fail = false, open = "";
export const toggleBook = (k: string) => { open = open === k ? "" : k; };
/** 책 이름은 책 자료(큰 파일)에 있어서 관리자 화면을 열 때만 불러와요 */
export function loadBookList(done: () => void) {
  if (list || fail) return;
  import("../data/stories").then((m) => { list = m.STORIES; }).catch(() => { fail = true; }).then(done);
}
const CAT: [Story["cat"], string][] = [["pu", "🧸 푸언니 이야기"], ["blue", "🐦 파랑새반 이야기"], ["world", "🏰 세계 명작"], ["korea", "🏯 전래동화"]];

export function bookCard(L: Player[]) {
  const head = `<h2>📖 책마다 읽은 친구</h2>`;
  if (!list) return `<div class="card bkadm">${head}<p class="tiny">${fail ? "책 목록을 불러오지 못했어요. 인터넷을 확인하고 다시 열어 주세요." : "책 목록을 불러오는 중이에요… ⏳"}</p></div>`;
  const read = L.map((p) => ({ n: p.n, b: booksOf(p) }));
  const seen = list.filter((s) => !s.pre && (!classOnly(s.cat) || isBlueClass() || isPreview() || read.some((r) => r.b[s.k] !== undefined)));
  const row = (s: Story) => {
    const yes = read.filter((r) => r.b[s.k] !== undefined), no = read.filter((r) => r.b[s.k] === undefined), on = open === s.k;
    return `<button class="bkrow${on ? " on" : ""}" data-act="bkOpen" data-arg="${s.k}" aria-expanded="${on}"><b>${esc(s.title)}</b><em>${yes.length} / ${L.length}명</em></button>${on ? `<div class="bkwho">
      <p><b>✅ 읽었어요</b> ${yes.length ? yes.map((r) => `<span class="y">${esc(r.n)}${r.b[s.k] ? ` <i aria-label="별 ${r.b[s.k]}개">${"★".repeat(r.b[s.k])}</i>` : ""}</span>`).join("") : "아직 없어요"}</p>
      <p><b>📕 아직이에요</b> ${no.length ? no.map((r) => `<span>${esc(r.n)}</span>`).join("") : "모두 읽었어요! 🎉"}</p></div>` : ""}`;
  };
  return `<div class="card bkadm">${head}<p class="tiny">책을 누르면 이름이 나와요. 끝까지 읽고 퀴즈까지 마치면 ‘읽었어요’로 세고, ★은 퀴즈 별이에요.</p>
    ${CAT.map(([c, h]) => { const xs = seen.filter((s) => s.cat === c).reverse().sort((a, b) => (b.on || "").localeCompare(a.on || "")); return xs.length ? `<h3 class="subcat">${h}</h3>${xs.map(row).join("")}` : ""; }).join("")}
    ${serverMode() ? `<p class="tiny">예전에 읽은 책은 그 친구가 <b>읽었던 기기</b>로 다시 들어오면 올라와요.</p>` : ""}</div>`;
}
