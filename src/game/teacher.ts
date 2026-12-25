import type { Fmt } from "../quiz/types";
import { TEACHERS } from "../data/regions";

/** 두 선생님(반마다 그 반 선생님 이름)은 홈의 오늘의 미션에서 만나요. 문제를 풀 때는 누리가 도와줘요(83단계 · ui/nurihelp.ts) */
export const HINTS_PER_STAGE = 3;
export const teacherName = (t: number) => TEACHERS[t]?.n ?? "선생님";

/** 학습지형 문제: 푸는 방법 한 문장(누리가 말해요) */
const IX_TIP: Partial<Record<Fmt, string>> = {
  trace: "점선을 따라서 위에서 아래로, 왼쪽에서 오른쪽으로 천천히 써 봐요!",
  move: "그림을 보고 천천히 따라 해요. 넓은 곳에서 해요!",
  code: "출발 칸에 손가락을 대고, 명령을 하나씩 따라가 봐요.",
  anim: "움직임을 다시 보고, 맨 처음 한 것부터 하나씩 말해 봐요."
};
export const ixTip = (f: Fmt) => IX_TIP[f] ?? "천천히 다시 해 봐요!";
/** 쉬는 시간에 누리가 하는 말 */
export const breakTalk = () => "정말 열심히 했어! 이제 눈이랑 몸이 쉴 차례야. 나도 옆에서 쉴게!";
export const warnTalk = () => "10분 뒤에는 쉬는 시간이야! 지금 하는 것까지만 하고 같이 쉬자 ⏰";
