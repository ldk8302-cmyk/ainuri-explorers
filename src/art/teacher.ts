/** 선생님 얼굴 액자 — 동화책 그림체의 얼굴 그림을 동그란 액자 안에 딱 맞춰요(밖으로 절대 나오지 않아요) */
const LOOK = [
  { img: "art/chars/tea-somi.webp", rim: "#63c9ae", bg: "#dfeee2" },      // 소미 선생님: 앞머리가 있는 단발
  { img: "art/chars/tea-hyangkyung.webp", rim: "#ab8bea", bg: "#e9e3f4" } // 향경 선생님: 옆으로 묶은 긴 머리
];
let N = 0;
export function teacherPic(t: number, size = 52, label = ""): string {
  const c = LOOK[t === 1 ? 1 : 0], u = "tp" + ++N;
  return `<svg class="tpic" viewBox="0 0 100 100" width="${size}" height="${size}" overflow="hidden" role="img"${label ? ` aria-label="${label}"` : ' aria-hidden="true"'}>` +
    `<defs><clipPath id="${u}c"><circle cx="50" cy="50" r="45"/></clipPath></defs>` +
    `<circle cx="50" cy="50" r="49" fill="${c.rim}"/><circle cx="50" cy="50" r="46.4" fill="#fff"/><circle cx="50" cy="50" r="45" fill="${c.bg}"/>` +
    `<image href="${c.img}" x="5" y="5" width="90" height="90" clip-path="url(#${u}c)" preserveAspectRatio="xMidYMid slice"/></svg>`;
}
