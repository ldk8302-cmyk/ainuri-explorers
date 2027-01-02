/** 진짜 숨은그림: 처음부터 배경의 선과 색으로 숨겨 그린 그림이에요(부탁글 prompts 가지 hidden-real.md · 그림 넣기 scripts/art/hide_real_put.py).
 *  [물건 이름, 보기 그림(art/emoji 이름, 없으면 art/hide/obj 이름 · scripts/hideObj.mjs), 자리들 [x, y, 반지름] %] — 같은 물건이 두 곳에 보이면 어느 쪽을 눌러도 맞아요 */
export type RealHide = [string, string, [number, number, number][]];
/** [장면 이름, 장면 그림, 물건들] */
export const HIDE_REAL: Record<string, [string, string, RealHide[]]> = {
  r01: ["숲속 소풍", "art/hide/real-01.webp", [
    ["연필", "270f", [[29.2, 22.6, 4.4], [33.6, 27.4, 4.4]]], ["물고기", "1f41f", [[14, 17, 5.6], [22.9, 5.6, 5]]], ["우산", "2602", [[90.5, 60.8, 6.2]]], ["양말", "1f9e6", [[10.9, 52.5, 5.6]]],
    ["열쇠", "1f511", [[81, 11.8, 5.2]]], ["하트", "heart", [[30.7, 82.4, 7]]], ["빗", "comb", [[10.2, 83, 4.8], [7.8, 91.8, 6]]], ["모자", "1f9e2", [[88, 88.9, 6.6]]]
  ]]
};
