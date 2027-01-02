/** 진짜 숨은그림: 처음부터 배경의 선과 색으로 숨겨 그린 그림이에요(부탁글 prompts 가지 hidden-real.md · 그림 넣기 scripts/art/hide_real_put.py).
 *  [물건 이름, 보기 그림(art/hide/real-NN/ 안 — 숨은 물건과 같은 쪽 · 같은 개수), 자리들 [x, y, 반지름] %] — 같은 물건이 두 곳에 보이면 어느 쪽을 눌러도 맞아요 */
export type RealHide = [string, string, [number, number, number][]];
/** [장면 이름, 장면 그림, 물건들] */
export const HIDE_REAL: Record<string, [string, string, RealHide[]]> = {
  r01: ["숲속 소풍", "art/hide/real-01.webp", [
    ["연필", "pencil", [[31.7, 25, 6.2]]],
    ["물고기", "fish", [[22.9, 5.1, 5], [14, 17, 5.6]]],
    ["우산", "umbrella", [[90.2, 60.9, 6.2]]],
    ["양말", "sock", [[10.6, 52.1, 5]]],
    ["열쇠", "key", [[81.1, 11.9, 4.6]]],
    ["하트", "heart", [[31.9, 82.1, 6]]],
    ["사과", "apple", [[69.2, 9.7, 4.4]]],
    ["모자", "cap", [[88.4, 88.6, 6.6]]]
  ]]
};
