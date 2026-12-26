/** 🎨 색칠 밑그림(그림책 장면): [파일 이름, 이름] — 쉬운 것부터. 그림은 scripts/art/playroom3.py 로 만들어요 */
export const COLOR_PAGES: [string, string][] = [
  ["bearcake", "곰돌이 생일 케이크"], ["whale", "아기 고래"], ["puppyball", "강아지와 비치볼"], ["catrocket", "로켓 탄 고양이"], ["dinoegg", "아기 공룡과 알"], ["bunnycarrot", "토끼와 큰 당근"],
  ["unicorn", "유니콘과 무지개"], ["seafriends", "바닷속 친구들"], ["princess", "성 앞의 공주님"], ["icecream", "아이스크림 가게"], ["firetruck", "강아지 소방차"], ["carousel", "회전목마"],
  ["spacepark", "우주 놀이터"], ["snowvillage", "눈 마을 눈사람"], ["treehouse", "나무 위의 집"], ["garden", "나비 꽃밭"]
];
/** 🐾 동물 밑그림(그림 파일은 col-a-이름) — 칸이 적은 것부터 */
export const ANIMAL_PAGES: [string, string][] = [
  ["duck", "연못의 오리"], ["dog", "집 앞의 강아지"], ["hen", "둥지의 닭"], ["bear", "꿀단지를 안은 곰"], ["elephant", "물 뿌리는 코끼리"], ["dino", "뿔 셋 아기 공룡"], ["lion", "아기 사자 왕"], ["frog", "연잎 위의 개구리"], ["fox", "단풍잎과 여우"],
  ["bunny", "깡충 뛰는 토끼"], ["monkey", "바나나와 원숭이"], ["mouse", "치즈와 생쥐"], ["owl", "달밤의 부엉이"], ["bird", "새집과 아기 새"], ["panda", "대나무 먹는 판다"], ["pig", "물웅덩이와 돼지"], ["squirrel", "도토리와 다람쥐"], ["penguin", "썰매 타는 펭귄"],
  ["giraffe", "나뭇잎 먹는 기린"], ["cat", "털실과 고양이"], ["snake", "웃는 뱀"], ["cow", "젖소와 우유통"], ["horse", "달리는 말"], ["chick", "아기 병아리 셋"], ["sheep", "구름 같은 양"]
];
export const colorUrl = (k: string) => `${import.meta.env.BASE_URL}art/playroom/col-${k}.webp`;
