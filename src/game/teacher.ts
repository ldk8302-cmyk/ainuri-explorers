import type { Subj, Fmt } from "../quiz/types";
import { TEACHERS } from "../data/regions";
import { josa } from "../core/hangul";

/**
 * 두 선생님(반마다 그 반 선생님 이름): 0번(한글·영어), 1번(수학·과학)
 * 예체능·종합 퀴즈는 두 분이 번갈아 도와줘요.
 */
export const HINTS_PER_STAGE = 3;
export const teacherFor = (s: Subj, i = 0): 0 | 1 =>
  s === "h" || s === "e" ? 0 : s === "m" || s === "s" ? 1 : ((i % 2) as 0 | 1);
export const teacherName = (t: number) => TEACHERS[t]?.n ?? "선생님";

const rp = <T,>(a: T[]): T => a[Math.floor(Math.random() * a.length)];

/** 선생님마다 말투가 조금 달라요(이름은 그 반 선생님) */
const L = (t: 0 | 1) => {
  const n = teacherName(t);
  return t === 0 ? {
    start: [`안녕! ${josa(n, "이랑/랑")} 같이 해 볼까? 😊`, "오늘도 반가워! 천천히 읽고 골라 봐요 📖", `${josa(n, "이/가")} 옆에서 응원할게! 💚`],
    wrong: ["괜찮아, 틀리면서 배우는 거야! 🌱", "아깝다! 소리 내어 한 번 더 읽어 볼까? 🔊", "좋아, 다시 생각해 보자! 선생님이 기다릴게 😊"],
    streak: [`우와, 연속으로 맞혔네! ${n} 깜짝 놀랐어! ✨`, "척척 잘하는구나! 💚"],
    half: ["벌써 반이나 왔어요! 조금만 더 힘내자 🏃"],
    last: ["마지막 문제야! 끝까지 같이 가자 🌟"]
  } : {
    start: [`${n}이랑 같이 해요! 차근차근 생각해 보자 💜`, "오늘도 똑똑한 탐험 시작! 🔍", "어려우면 💡 힌트를 눌러요. 선생님이 도와줄게!"],
    wrong: ["실수해도 괜찮아요! 하나씩 세어 볼까? 🖐️", "거의 다 왔어요! 그림을 다시 잘 봐요 👀", `${josa(n, "은/는")} 네가 해낼 줄 알아! 💪`],
    streak: [`연속 정답! ${josa(n, "이/가")} 박수 짝짝짝! 👏`, "생각하는 힘이 쑥쑥 자라요! 🌳"],
    half: ["다섯 문제 끝! 절반을 해냈어요 🎈"],
    last: ["마지막 문제! 선생님이 꼭 지켜볼게 💜"]
  };
};
export const teacherLine = (t: number, k: keyof ReturnType<typeof L>) => rp(L(t === 1 ? 1 : 0)[k]);

/** 학습지형 문제를 도와줄 때 하는 말 */
const IX_TIP: Partial<Record<Fmt, string>> = {
  match: "선생님이 하나를 이어 줬어요! 나머지도 이어 볼까?",
  order: "첫 번째를 선생님이 놓아 줬어요. 다음 차례는 뭘까?",
  tiles: "선생님이 한 조각을 맞춰 줬어요. 이어서 해 봐요!",
  sort: "하나를 선생님이 넣어 줬어요. 나머지도 나눠 봐요!",
  keypad: "앞자리 숫자를 선생님이 적어 줬어요. 손가락으로 세어 봐요!",
  findall: "하나를 선생님이 찾아 줬어요. 또 어디 있을까?",
  trace: "점선을 따라서 위에서 아래로, 왼쪽에서 오른쪽으로 천천히 써 봐요!"
};
export const ixTip = (f: Fmt) => IX_TIP[f] ?? "천천히 다시 해 봐요!";

/** 고르기 문제 힌트 말(과목별) */
const MC_TIP: Record<Subj, string[]> = {
  h: ["이건 답이 아니에요! 글자를 소리 내어 읽어 봐요", "하나를 지웠어요. 첫 글자를 잘 들어 봐요!"],
  m: ["이건 답이 아니에요! 손가락으로 하나씩 세어 봐요", "하나를 지웠어요. 그림을 차근차근 세어 볼까?"],
  e: ["이건 답이 아니에요! 🔊 버튼으로 보기를 들어 봐요", "하나를 지웠어요. 남은 보기를 하나씩 들어 볼까?"],
  s: ["이건 답이 아니에요! 우리 주변에서 본 적 있나 생각해 봐요", "하나를 지웠어요. 그림을 다시 잘 봐요!"],
  a: ["이건 답이 아니에요! 남은 것 중에 골라 봐요", "하나를 지웠어요. 눈을 감고 떠올려 볼까?"],
  c: ["이건 답이 아니에요! 손가락으로 길을 따라가 봐요", "하나를 지웠어요. 로봇이 되어 한 칸씩 움직여 볼까?"]
};
export const mcTip = (s: Subj) => rp(MC_TIP[s] ?? MC_TIP.a);

/** 결과 화면 선생님 한마디 */
export function resultTalk(t: number, sc: number, hintsUsed: number) {
  const nm = teacherName(t);
  const a = sc === 100 ? [`${nm}: 백 점! 오늘 정말 최고였어요! 🏆`, `${nm}: 한 문제도 안 틀렸네! 꼭 안아 주고 싶어요 🤗`]
    : sc >= 70 ? [`${nm}: 아주 잘했어요! 어려운 문제도 끝까지 생각했지? 👍`, `${nm}: 실력이 쑥쑥 늘고 있어요! 🌱`]
    : sc >= 50 ? [`${nm}: 잘했어요! 틀린 문제는 내일 복습으로 다시 만나요 🔁`, `${nm}: 조금씩 늘고 있어요. 선생님이 다 봤어요! 😊`]
    : [`${nm}: 끝까지 해낸 게 제일 멋져요! 다음엔 💡 힌트도 써 봐요`, `${nm}: 어려웠지? 괜찮아요, 같이 천천히 해요 💕`];
  let s = rp(a);
  if (hintsUsed === 0 && sc >= 70) s += " 힌트 없이 해냈어요! ✨";
  return s;
}

/** 쉬는 시간 화면 선생님 말 */
export const breakTalk = () => [
  `${teacherName(0)}: 한 시간이나 열심히 했어요! 이제 눈이랑 몸이 쉴 차례예요 😌`,
  `${teacherName(1)}: 물 한 잔 마시고, 밖에서 뛰어놀고 와요! 선생님들이 기다릴게요 💜`
];
/** 곧 쉬는 시간 알림 */
export const warnTalk = () => `${teacherName(0)}: 10분 뒤에는 쉬는 시간이에요! 지금 하는 것까지만 하고 쉬어요 ⏰`;
