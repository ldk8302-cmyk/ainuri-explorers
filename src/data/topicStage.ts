/**
 * 🎭 주제별 화면의 무대: 안내 친구가 사진을 보여 주며 이야기하고, 짝꿍이 궁금한 것을 물어요
 * (그림은 모두 이야기 모험 · 스티커에 있던 것을 다시 써요)
 */
export type HostKey = "great" | "flower" | "ani" | "spot" | "world" | "shop" | "clock";
interface Host { name: string; /** 배경 */ bg: string; /** 인사 · 이야기 · 물어보기 · 기쁨 · 아쉬움 */ hi: string; tell: string; ask: string; joy: string; oops: string; /** 물어보는 짝꿍(이름) · 그림: 듣기 · 물어보기 · 기쁨 */ palName: string; pal: string[] }
const q = (d: string, k: string) => `art/quest/${d}/${k}.webp`;
const H = (name: string, d: string, bg: string, [hi, tell, ask, joy, oops]: string[], palName: string, pd: string, pal: [string, string, string]): Host => ({ name, bg: q(d, bg), hi: q(d, hi), tell: q(d, tell), ask: q(d, ask), joy: q(d, joy), oops: q(d, oops), palName, pal: pal.map((x) => q(pd, x)) });
/** 안내 친구 · 짝꿍 · 배경은 모두 같은 그림체(이야기 모험 그림)로 맞춰요 */
export const HOST: Record<HostKey, Host> = {
  great: H("생쥐 사서", "library", "lb-hall", ["mouse-books", "mouse-books", "mouse-listen", "mouse", "mouse-worry"], "색동옷 호랑이", "museum", ["tiger", "tiger-wow", "tiger-dance"]),
  flower: H("토끼", "heart", "ht-bloom", ["rabbit", "rabbit", "rabbit-shy", "rabbit", "rabbit-shy"], "고슴도치", "heart", ["hedge", "hedge-wow", "hedge"]),
  ani: H("누리", "farm", "yard", ["nuri-joy", "nuri", "nuri-listen", "nuri-joy", "nuri-look"], "수달 탐정", "detect", ["otter-look", "otter-think", "otter"]),
  spot: H("여우 임금님", "compass", "cp-gate", ["fox", "fox-point", "fox-map", "fox", "fox-dizzy"], "망원경 기린", "observ", ["gira-look", "gira-count", "gira"]),
  world: H("물개 선장", "harbor", "ha-port", ["seal-talk", "seal-ask", "seal-look", "seal", "seal-look"], "앵무새", "talk", ["parr-listen", "parr-talk", "parr"]),
  shop: H("너구리 아저씨", "market", "mk-street", ["rac", "rac-give", "rac-think", "rac-bag", "rac-think"], "다람쥐 손님", "town", ["mail-look", "mail", "mail-run"]),
  clock: H("부엉이", "clock", "ck-room", ["owl", "owl-gear", "owl-gear", "owl", "owl-worry"], "화가 고양이", "rainbow", ["cat-paint", "cat-look", "cat"])
};
/** 짝꿍 그림 자리: 듣기 · 물어보기 · 기쁨 */
export const PAL = { sit: 0, ask: 1, joy: 2 } as const;
/** 짝꿍이 먼저 물어본 뒤 안내 친구가 하는 말 */
export const HIDE = "이야기 속에 답이 숨어 있어요. 잘 들어 봐요!";
/** 이야기 한가운데에서 짝꿍이 궁금해하는 말(카드마다 돌아가며) */
export const MID = ["우아! 그래서 어떻게 됐을까요?", "정말요? 더 듣고 싶어요!", "와, 신기해요! 또 무슨 이야기가 있을까요?"];
/** 퀴즈가 있는 카드를 다 듣고 짝꿍이 하는 말 */
export const READY = "이제 답을 알 것 같아요! 같이 풀어 봐요!";
/** 다 마친 뒤 다음 카드를 궁금하게 하는 말(뒤에 그 카드의 물음이 이어져요) */
export const MORE = "다음 이야기도 궁금하지요?";
export const LAST = "우아, 모두 만나 봤어요! 정말 대단해요!";
/** 퀴즈가 없는 사진첩: 다음 카드 예고 */
export const nextSay = (name: string) => `다음은 ${name}! 어떤 이야기가 있을까요?`;
