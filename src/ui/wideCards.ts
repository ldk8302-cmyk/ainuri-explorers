/** 🖥️ 가로 화면: 카드 창의 조각들을 두 칸(왼쪽 친구 · 무대 / 오른쪽 목록 · 단추)으로 묶어요 */
import { isWide } from "../wide";
export function wideCard(m: HTMLElement | null) {
  const b = m?.querySelector<HTMLElement>(".tcbox"); if (!b || !isWide()) return;
  const stage = b.querySelector(":scope > .tcsc"), keep = stage ? ".mx,h2,.tcsc,.tcdots" : ".mx,h2,.lzst,.tctabs,.tcfoot";
  const box = document.createElement("div"); box.className = stage ? "tcside" : "tcscr";
  const mv = [...b.children].filter((e) => !e.matches(keep)), foot = stage ? null : b.querySelector(":scope > .tcfoot");
  box.append(...mv); b.insertBefore(box, foot); // 📸 이 나라의 유명한 곳: 큰 단추를 누르면 그 그림들만 크게 나와요
  const h = box.querySelector(".tch3");
  if (stage && h) {
    const t = document.createElement("button"); t.type = "button"; t.className = "tcspb";
    const say = () => { t.textContent = box.classList.contains("spots") ? "◀ 나라 이야기" : "📸 유명한 곳"; };
    t.onclick = () => { box.classList.toggle("spots"); say(); }; say(); box.append(t);
  }
  b.classList.add("tcw", stage ? "dt" : "ls");
}
