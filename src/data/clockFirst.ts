/** ⏰ 첫 시계 수업의 말(화면: src/ui/clockFirst.ts). 이야기 → 배우기 → 같이 하기 → 혼자 하기 → 선물 */
const eul = (n: number) => `${n}${[2, 4, 5, 9].includes(n) ? "를" : "을"}`;
export const CF = {
  wait: "동생이 간식 시간을 기다려요.", drop: "큰일이에요! 시계 바늘이 떨어졌어요. 같이 찾아 줄래요?",
  hi: "오늘은 시계 보는 법을 배워요. 누리랑 천천히 해 봐요!", twelve: "시계에는 숫자가 열두 개 있어요.", top: "맨 위에는 12,", bottom: "맨 아래에는 6이 있어요.",
  short: "이건 짧은 바늘이에요. 지금 몇 시인지 알려 줘요.", one: "짧은 바늘이 1에 딱 오면, 1시!", two: "짧은 바늘이 2에 딱 오면, 2시!",
  which: "짧은 바늘이 어떤 숫자에 왔나요? 그 숫자를 눌러 보세요.", three: "맞아요. 짧은 바늘이 3에 딱 오면 3시예요.", past: "바늘이 3을 조금 지났어요. 이럴 때는 3시쯤이에요.",
  two2: "두 시계를 비교해 봐요.", seven: "이 시계는 7에 딱 왔어요. 7시예요.", near: "이 시계는 7을 조금 지났어요. 7시쯤이에요.",
  sum: "숫자에 딱 오면 몇 시! 조금 지나면 몇 시쯤이에요!", again: "한 번 더 볼까요? 아니면 같이 해 볼까요?",
  five: "5시를 만들어요. 짧은 바늘을 5로 보내요.", eight: "이번에는 8시! 누리가 옆에서 볼게요.",
  self: "이제 혼자 해 볼까요? 친구들이 물어보러 왔어요.", read: "짧은 바늘이 숫자에 딱 왔어요. 몇 시일까요?", read2: "바늘이 숫자를 조금 지났어요. 몇 시쯤일까요?",
  look: "같이 살펴봐요.", ok: "딱 맞아요!", thanks: "고마워요!", did: "해냈어요! 이제 시계를 볼 수 있어요!", gift: "선물이 왔어요! 상자를 콕 눌러 보세요."
} as const;
export const cfFind = (n: number) => `숫자 ${eul(n)} 찾아봐요.`, cfMade = (n: number) => `딱 ${n}시예요!`, cfSet = (n: number) => `${n}시로 맞춰 주세요.`, cfAt = (n: number) => `짧은 바늘이 숫자 ${n}에 있어요.`;
/** 혼자 하기: [하는 일, 시, 조금 지났나요, 고를 시]. 두 번째 배울 때는 첫 문제가 달라져요 */
export type Solo = ["read", number, 0 | 1, number[]] | ["turn", number];
export const SOLO: Solo[][] = [[["read", 2, 0, [3, 2, 10]], ["turn", 10], ["read", 6, 1, [6, 12, 7]]], [["read", 11, 1, [3, 12, 11]], ["turn", 10], ["read", 6, 1, [6, 12, 7]]]];
export const TOGETHER: [number, number, string][] = [[5, 2, CF.five], [8, 5, CF.eight]];
export const firstLines = (): string[] => [...new Set([...Object.values(CF), cfFind(3), ...TOGETHER.flatMap(([n]) => [cfFind(n), cfMade(n)]), ...SOLO.flat().flatMap((s) => (s[0] === "turn" ? [cfSet(s[1]), cfFind(s[1]), cfMade(s[1])] : [cfAt(s[1])]))])];
