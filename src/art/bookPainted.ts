/**
 * 🎨 36단계: 그림책 12권을 돈 안 들이고 새 그림처럼 — 조합 방식
 * 배경은 원래 SVG 배경에 종이 결·붓 자국 느낌을 더하고, 친구·물건은 이미 그린 그림(퀴즈 그림 · 이야기 캐릭터 · 물건)을 올려요.
 * 아직 그린 그림이 없는 친구(강아지 등)는 원래 그림으로 둬요.
 */
import { BOOKS } from "./storybook";
import { toyPicAt } from "./playPics";
import type { Spot } from "./storybook";

export { picUrl as bookPaintUrl } from "./playPics";

/** 종이 결 + 붓 자국(배경만): 가장자리를 살짝 흔들고 결을 얹어요 */
const FX = (id: string) => `<defs>
  <filter id="pb-${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="0.35" result="d"/>
    <feGaussianBlur in="d" stdDeviation="0.12" result="b"/>
    <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.36  0 0 0 0 0.25  0 0 0 0.10 0" result="g"/>
    <feComposite in="g" in2="b" operator="in" result="gr"/>
    <feMerge><feMergeNode in="b"/><feMergeNode in="gr"/></feMerge>
  </filter>
  <radialGradient id="pv-${id}" cx="50%" cy="45%" r="75%"><stop offset="65%" stop-color="#fff" stop-opacity="0"/><stop offset="100%" stop-color="#8a6a3a" stop-opacity=".22"/></radialGradient>
</defs>`;
/** 배경 선을 얇고 부드럽게(만화 선 → 그림책 붓) */
const soften = (svg: string) => svg.replace(/stroke="#3d3355"/g, 'stroke="#6b5a4a" stroke-opacity=".7"').replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${(Number(w) * 0.6).toFixed(2)}"`);

/** 장면 속(배경 + 그림) — fx: 종이 결 필터까지(표지 · 읽기 화면), 놀이(다른 그림 · 퍼즐)는 가볍게 */
export function bookPaintedInner(k: string, items?: Spot[], fx = false) {
  const b = BOOKS[k];
  const its = (items || b.items).map((i) => toyPicAt(i.k, i.x, i.y, i.s, i.v || 0, !!i.flip)).join("");
  return `${fx ? `<g filter="url(#pb-${k})">${soften(b.bg)}</g>` : soften(b.bg)}${its}${b.fg ? soften(b.fg) : ""}`;
}
/** 배경만(숨은 그림 찾기) */
export const bookPaintedBg = (k: string) => soften(BOOKS[k].bg);

export function bookPainted(k: string, size = 300, cls = "book") {
  const b = BOOKS[k];
  if (!b) return "";
  return `<svg class="${cls} painted" viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="${b.n}">${FX(k)}<clipPath id="bpc-${k}"><rect width="100" height="100" rx="6"/></clipPath>
    <g clip-path="url(#bpc-${k})">${bookPaintedInner(k, undefined, true)}<rect width="100" height="100" fill="url(#pv-${k})"/></g></svg>`;
}
