/** 🎨 색칠 밑그림(그림책 장면): [파일 이름, 이름] — 쉬운 것부터. 그림은 scripts/art/playroom3.py 로 만들어요 */
export const COLOR_PAGES: [string, string][] = [
  ["bearcake", "곰돌이 생일 케이크"], ["whale", "아기 고래"], ["puppyball", "강아지와 비치볼"], ["catrocket", "로켓 탄 고양이"], ["dinoegg", "아기 공룡과 알"], ["bunnycarrot", "토끼와 큰 당근"],
  ["unicorn", "유니콘과 무지개"], ["seafriends", "바닷속 친구들"], ["princess", "성 앞의 공주님"], ["icecream", "아이스크림 가게"], ["firetruck", "강아지 소방차"], ["carousel", "회전목마"],
  ["spacepark", "우주 놀이터"], ["snowvillage", "눈 마을 눈사람"], ["treehouse", "나무 위의 집"], ["garden", "나비 꽃밭"]
];
export const colorUrl = (k: string) => `${import.meta.env.BASE_URL}art/playroom/col-${k}.webp`;
