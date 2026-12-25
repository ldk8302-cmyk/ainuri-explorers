/** 💰 우리나라 동전 · 지폐 그림 */
const src = (v: number) => `art/money/${v}.webp`;
export const billCoin = (v: number, sm = false) => `<img class="mny ${v >= 1000 ? "bill" : "coin"} v${v}${sm ? " sm" : ""}" src="${src(v)}" alt="" draggable="false">`;
export const moneyRow = (L: number[], sm = false) => `<div class="mrow${sm ? " sm" : ""}">${L.map((v) => billCoin(v, sm)).join("")}</div>`;
