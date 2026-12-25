/**
 * 🐲 누리가 직접 하는 말
 * 여기 있는 말은 모두 아기 목소리 녹음(public/voice/nuri)이 있어요. 말을 바꾸거나 더하면 녹음도 다시 만들어요:
 *   NURI_OUT=nuri.json npx vitest run nurisay → python3 scripts/voice/nuri.py nuri.json public/voice/nuri
 * 말하는 것(소리)에는 이름·숫자를 넣지 않아요(녹음할 수 없으니까요). 말풍선 글에는 넣어도 돼요
 */
import { NURI_STEPS } from "./nuri";
import { fresh, wish, type Ill } from "./care";

export const TALK = ["간지러워! 히히 😆", "오늘도 같이 공부하자!", "밥을 잘 먹으면 나는 쑥쑥 자라!", "우리 탐험 지도로 출발할까? 🚀"];
export const SOON = "밥이랑 간식을 더 먹으면 쑥쑥 자랄 거야!";
export const NO = {
  money: "포인트가 모자라! 문제 풀고 모아 오자!",
  rest: "지금은 약을 먹는 중이라 간식은 안 돼! 밥은 괜찮아!",
  playFull: "벌써 아주 신나! 이따 또 놀자!",
  full: "배불러! 이제 그만 먹을래 😋",
  none: "지금은 안 마려워!"
};
export const DID = { food: "냠냠! 맛있다!", play: "와아! 너무 재밌다!", toilet: "쏴아~ 아이 시원해!" };
export const WARN: Record<Ill, string> = { "": "", snack: " 오늘 간식은 그만! 더 먹으면 배 아파!", toilet: " 이제 화장실에 가야 해!", play: " 이제 같이 놀자!" };
export const GIFT = " 하트를 열 개 모아서 티켓을 받았어!";
export const OUCH = "아야야… 몸이 아파!";
export const SHOT = "따끔! 나 잘 참았지?";

/** 🐲 82단계: 문제를 풀 때 누리가 하는 말(짧게!) */
export const HELP = {
  idle: "어려우면 나를 눌러 줘!", none: "이제 혼자서도 할 수 있어!", wrong: "괜찮아! 다시 해 보자!",
  streak: "우와! 또 맞혔어! 정말 멋져!", half: "벌써 반이나 왔어!", last: "마지막 문제야! 힘내자!", reveal: "정답을 같이 보자!",
  count: "나랑 같이 세어 보자!", plus: "이어서 세어 보자!", minus: "하나씩 빼 보자!", miss: "빈칸을 세어 보자!",
  tens: "열 묶음부터 세어 보자!", hop: "얼마씩 뛰는지 잘 봐!", size: "막대를 잘 비교해 봐!", digit: "맨 앞 숫자부터 비교해 봐!",
  syl: "손뼉을 치면서 말해 보자!", first: "이 소리로 시작해!", spot: "반짝이는 곳을 다시 읽어 봐!", hear: "천천히 다시 들려줄게!",
  unit: "같은 색끼리 한 묶음이야!", not: "이건 아니야!", think: "이렇게 생각해 봐!", step: "내가 하나 도와줄게!", done: "우리가 같이 해냈어!", next: "그다음은 뭘까?"
};
/** 함께 세는 말 */
export const COUNT = ["하나", "둘", "셋", "넷", "다섯", "여섯", "일곱", "여덟", "아홉", "열", "열하나", "열둘", "열셋", "열넷", "열다섯", "열여섯", "열일곱", "열여덟", "열아홉"].map((x) => x + "!");

/** 녹음할 말 모두 */
export function nuriLines(): string[] {
  const s = fresh(0), w = (x: object) => wish({ ...s, f: 90, c: 90, j: 90, ...x }, false);
  const did = [...Object.values(WARN).map((x) => DID.food + x), DID.play, DID.toilet];
  return [...new Set([
    ...NURI_STEPS.slice(2).map((x) => x.say), ...TALK, SOON, ...Object.values(NO), OUCH, SHOT, ...Object.values(HELP), ...COUNT,
    ...did, ...did.map((x) => x + GIFT),
    w({}), w({ ill: "snack" }), w({ poo: 1 }), w({ hold: 9 }), w({ lazy: 9 }), w({ f: 10 }), w({ c: 10 }), w({ j: 10 }), w({ rest: 1 }), w({ f: 50 })
  ])];
}
