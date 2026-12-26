/** 놀이방 목록(가벼운 부분) — 놀이 화면과 그림은 games.ts 에서 필요할 때 불러와요 */
export type GameKind = "bubble" | "mole" | "catch" | "run" | "band" | "maze" | "spot" | "hidden" | "memory" | "puzzle" | "draw";
export const GAMES: [GameKind, string, string, string][] = [
  ["bubble", "🐳", "비눗방울 팡팡", "방울을 터뜨려 바다 친구를 꺼내 줘요"],
  ["mole", "🐹", "두더지 까꿍", "까꿍 나오는 두더지를 톡톡!"],
  ["catch", "🧺", "과일 받기", "바구니를 밀어 과일을 받아요"],
  ["run", "🐶", "강아지 달리기", "폴짝 뛰어넘으며 별을 모아요"],
  ["band", "🎻", "숲속 음악대", "진짜 악기 소리를 듣고 똑같이 연주해요"],
  ["maze", "🌀", "미로 찾기", "손가락으로 길을 그려 미로를 빠져나가요"],
  ["spot", "🔍", "다른 그림 찾기", "두 그림에서 다른 곳 5군데를 찾아요"],
  ["hidden", "🕵️", "숨은 그림 찾기", "그림 속에 숨은 친구 8개를 찾아요"],
  ["memory", "🃏", "카드 짝 맞추기", "같은 그림 카드를 찾아요"],
  ["puzzle", "🧩", "그림 퍼즐", "조각을 끌어 그림을 맞춰요"],
  ["draw", "🎨", "그림 그리기", "밑그림을 골라 색칠해요 (티켓 없이, 놀이 기회 1번)"]
];
/** 메뉴에서 나누는 두 마당 */
export const ZONES: [string, string, GameKind[]][] = [
  ["🎪", "신나는 오락실", ["bubble", "mole", "catch", "run", "band"]],
  ["🧩", "생각 놀이터", ["maze", "spot", "hidden", "memory", "puzzle", "draw"]]
];
