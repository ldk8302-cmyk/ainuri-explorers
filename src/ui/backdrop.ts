import { emojify } from "./emoji";

/**
 * 🎨 바탕화면: 들어온 친구에 맞춰 바뀌어요.
 * 남자 친구 — 파란 하늘 + 공룡·자동차·로켓 · 여자 친구 — 분홍·보라 + 공주·궁전·인형
 * (카드 바깥 여백에만 살짝 보이도록 옅게 그려요)
 */
export const DECO: Record<"m" | "f", string[]> = {
  m: ["🦕", "🚗", "🦖", "🚀", "🚒", "✈️", "🚂", "⚽", "🚜", "🤖", "🚓", "🦕"],
  f: ["👸", "🏰", "🎀", "🦄", "🌸", "👑", "🧚", "💖", "🧸", "🌷", "🦋", "🎀"]
};
const POS: [number, number][] = [[4, 12], [82, 7], [44, 24], [88, 34], [6, 44], [74, 52], [28, 64], [86, 74], [4, 84], [56, 90], [62, 16], [20, 30]];
let cur = "-";
export function backdrop(g: string) {
  const k = g === "m" || g === "f" ? g : "";
  if (k === cur) return;
  cur = k;
  if (k) document.documentElement.dataset.g = k; else delete document.documentElement.dataset.g;
  const sky = document.getElementById("sky");
  if (!sky) return;
  sky.querySelector(".deco")?.remove();
  if (!k) return;
  const d = document.createElement("div");
  d.className = "deco";
  d.innerHTML = emojify(DECO[k].map((e, i) => `<span style="left:${POS[i][0]}%;top:${POS[i][1]}%;--r:${(i % 2 ? 1 : -1) * (6 + (i % 4) * 5)}deg;--d:${(i * 0.7).toFixed(1)}s">${e}</span>`).join(""));
  sky.appendChild(d);
}

/** 🌙 홈: 첫 화면과 같은 저녁 하늘(다시 그려도 깜빡이지 않게 #sky 에 한 번만 넣어요) */
export function homeSky(on: boolean) {
  const sky = document.getElementById("sky");
  if (!sky) return;
  if (on && !sky.querySelector(".homebg")) sky.insertAdjacentHTML("afterbegin", `<picture class="homebg"><source media="(min-aspect-ratio: 1/1)" srcset="art/start/st-wide.webp"><img src="art/start/st-tall.webp" alt="" draggable="false"></picture>`);
  sky.classList.toggle("home", on);
}
