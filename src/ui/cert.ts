/** 탐험가 인증서: 캔버스로 그림 파일(PNG)을 만들어요 */
import { av } from "../art/avatar";
import { lookOf, type Player } from "../game/player";
import { N, today } from "../core/util";
import { TEACHERS } from "../data/regions";

const W = 900, H = 640;

function roundRect(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
function star(c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string) {
  c.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r; c.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)); }
  c.closePath(); c.fillStyle = col; c.fill();
}

/** 인증서 그림(data URL) */
export async function makeCert(p: Player): Promise<string> {
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const c = cv.getContext("2d");
  if (!c) return "";
  try { await (document as any).fonts?.load?.("40px Jua"); } catch { /* */ }
  const F = (s: number) => `${s}px Jua, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif`;
  // 바탕
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#fff6fb"); g.addColorStop(1, "#eaf6ff");
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.lineWidth = 14; c.strokeStyle = "#ffb3d1"; roundRect(c, 18, 18, W - 36, H - 36, 30); c.stroke();
  c.lineWidth = 4; c.strokeStyle = "#ffd23f"; roundRect(c, 38, 38, W - 76, H - 76, 22); c.stroke();
  [[70, 70], [W - 70, 70], [70, H - 70], [W - 70, H - 70]].forEach(([x, y]) => star(c, x, y, 20, "#ffd23f"));
  // 제목
  c.textAlign = "center"; c.fillStyle = "#ff5c8a"; c.font = F(64); c.fillText("탐험가 인증서", W / 2, 130);
  c.fillStyle = "#7a6f99"; c.font = F(24); c.fillText("아이누리 탐험대", W / 2, 170);
  // 캐릭터
  try {
    const svg = av(lookOf(p), { size: 220 }).replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
    const img = new Image();
    await new Promise<void>((ok) => { img.onload = () => ok(); img.onerror = () => ok(); img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg); });
    c.fillStyle = "#fff"; c.beginPath(); c.arc(200, 380, 135, 0, Math.PI * 2); c.fill();
    c.lineWidth = 6; c.strokeStyle = "#c9a0ff"; c.stroke();
    if (img.width) c.drawImage(img, 90, 248, 220, 264);
  } catch { /* 캐릭터 없이도 인증서는 만들어요 */ }
  // 내용
  c.textAlign = "left"; c.fillStyle = "#2b2d42";
  c.font = F(54); c.fillText(p.n, 380, 300);
  c.font = F(28); c.fillStyle = "#4a4e69";
  c.fillText("위 어린이는 꾸준히 탐험하여", 380, 350);
  c.fillText(`한글 Lv.${N(p.hL)} · 수학 Lv.${N(p.mL)}에 올랐기에`, 380, 392);
  c.fillText("이 인증서를 드립니다.", 380, 434);
  c.font = F(22); c.fillStyle = "#7a6f99";
  c.fillText(`⭐ 별 ${N(p.stars)}개 · 완료 ${N(p.done)}단계 · ${today()}`, 380, 486);
  c.textAlign = "right"; c.font = F(26); c.fillStyle = "#2b2d42";
  c.fillText(TEACHERS.map((t) => t.n).join(" · "), W - 90, H - 92);
  // 도장
  c.save(); c.translate(W - 140, H - 190); c.rotate(-0.2);
  c.strokeStyle = "#e63946"; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 48, 0, Math.PI * 2); c.stroke();
  c.fillStyle = "#e63946"; c.textAlign = "center"; c.font = F(26); c.fillText("참 잘했어요", 0, 9);
  c.restore();
  try { return cv.toDataURL("image/png"); } catch { return ""; }
}

export function certView(url: string, name: string) {
  return `<div class="result certv">
    <div class="cong">📜 탐험가 인증서 📜</div>
    ${url ? `<img class="certimg" src="${url}" alt="${name} 탐험가 인증서">
    <a class="pri big wide btnlink" href="${url}" download="탐험가인증서-${name}.png">💾 그림으로 저장하기</a>
    <p class="tiny">휴대폰에서는 인증서 그림을 길게 눌러 저장할 수도 있어요</p>` : `<p class="msg">인증서를 만들지 못했어요. 다시 해 볼까요?</p>`}
    <button class="wide" data-act="home">🏠 놀이터로 돌아가기</button>
  </div>`;
}
