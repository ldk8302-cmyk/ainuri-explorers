/**
 * 🧸 늘 함께 나오는 네 친구: 푸언니 · 사과푸 · 언니(여섯 살) · 동생(아기) — 홈 · 장소 길 · 수업 · 문제 · 칭찬 화면이 함께 써요.
 * 크기는 언니를 1로 볼 때의 키예요(한 화면에 여럿이 설 때 비율이 늘 같게). 눈은 모두 아이(정면)를 봐요 → 말을 걸거나 축하할 때만 써요.
 */
const C = (k: string) => `art/chars/ch-${k}.webp`;
export interface Friend { src: string; h: number }
const F = (k: string, h: number): Friend => ({ src: C(k), h });
export const FR = {
  puWave: F("pu-wave", .74), puHeart: F("pu-heart", .7), puLaugh: F("pu-laugh", .7), puDance: F("pu-dancer", .76), puParty: F("pu-birthday", .74), puWow: F("pu-surprise", .7), puCook: F("pu-cook", .78), puFlower: F("pu-flower", .7), puSwim: F("pu-swim", .7), puBallet: F("pu-ballet", .8),
  apple: F("p-apple", .7), big: F("chaebin", 1), big2: F("chaebin2", 1), little: F("chaeeun", .68)
};
/** 맞혔을 때 크게 나와 축하하는 차례 */
export const YAY: Friend[] = [FR.puLaugh, FR.big2, FR.apple, FR.little, FR.puHeart, FR.puDance, FR.big, FR.puParty, FR.puBallet];
export const friendImg = (f: Friend, unit: number, cls = "") => `<img class="fr ${cls}" src="${f.src}" alt="" draggable="false" style="height:${Math.round(unit * f.h)}px">`;
