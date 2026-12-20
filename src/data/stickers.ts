/** 스티커북: [id, 그림, 이름, 묶음] — id 는 서버에 저장돼요(짧게) */
export type StkGroup = "animal" | "food" | "nature" | "space" | "dino" | "car" | "sea" | "fairy" | "gold" | "special";
export const STK: [string, string, string, StkGroup][] = [
  ["k1", "🐶", "강아지", "animal"], ["k2", "🐱", "고양이", "animal"], ["k3", "🐰", "토끼", "animal"], ["k4", "🐼", "판다", "animal"],
  ["k5", "🦁", "사자", "animal"], ["k6", "🐧", "펭귄", "animal"], ["k7", "🦄", "유니콘", "animal"], ["k8", "🐳", "고래", "animal"],
  ["k9", "🦋", "나비", "animal"], ["k10", "🐢", "거북이", "animal"], ["k11", "🦒", "기린", "animal"], ["k12", "🐨", "코알라", "animal"],
  ["f1", "🍓", "딸기", "food"], ["f2", "🍉", "수박", "food"], ["f3", "🍩", "도넛", "food"], ["f4", "🧁", "컵케이크", "food"],
  ["f5", "🍭", "막대 사탕", "food"], ["f6", "🍦", "아이스크림", "food"], ["f7", "🍪", "쿠키", "food"], ["f8", "🍕", "피자", "food"],
  ["n1", "🌈", "무지개", "nature"], ["n2", "🌻", "해바라기", "nature"], ["n3", "🌸", "벚꽃", "nature"], ["n4", "🍀", "네잎클로버", "nature"],
  ["n5", "🌵", "선인장", "nature"], ["n6", "🍄", "버섯", "nature"], ["n7", "⛄", "눈사람", "nature"], ["n8", "🌊", "파도", "nature"],
  ["s1", "🚀", "로켓", "space"], ["s2", "🪐", "토성", "space"], ["s3", "🌙", "초승달", "space"], ["s4", "⭐", "별", "space"],
  ["s5", "☄️", "혜성", "space"], ["s6", "🛸", "비행접시", "space"], ["s7", "🌍", "지구", "space"], ["s8", "👽", "외계인 친구", "space"],
  // 12단계 새 스티커: 공룡 · 탈것 · 바다 · 공주와 요정
  ["d1", "🦖", "티라노", "dino"], ["d2", "🦕", "목긴 공룡", "dino"], ["d3", "🥚", "공룡 알", "dino"], ["d4", "🦴", "공룡 뼈", "dino"],
  ["d5", "🌋", "화산", "dino"], ["d6", "🐉", "용", "dino"], ["d7", "🦎", "도마뱀", "dino"], ["d8", "🐊", "악어", "dino"],
  ["c1", "🚒", "소방차", "car"], ["c2", "🚓", "경찰차", "car"], ["c3", "🚑", "구급차", "car"], ["c4", "🚜", "트랙터", "car"],
  ["c5", "🚂", "기차", "car"], ["c6", "🚁", "헬리콥터", "car"], ["c7", "✈️", "비행기", "car"], ["c8", "🚢", "배", "car"],
  ["o1", "🐠", "열대어", "sea"], ["o2", "🐙", "문어", "sea"], ["o3", "🦀", "게", "sea"], ["o4", "🐬", "돌고래", "sea"],
  ["o5", "🦈", "상어", "sea"], ["o6", "🐚", "조개", "sea"], ["o7", "🦑", "오징어", "sea"], ["o8", "🐡", "복어", "sea"],
  ["p1", "👑", "왕관", "fairy"], ["p2", "🧚", "요정", "fairy"], ["p3", "🏰", "성", "fairy"], ["p4", "🎀", "리본", "fairy"],
  ["p5", "🦢", "백조", "fairy"], ["p6", "🧜‍♀️", "인어", "fairy"], ["p7", "💖", "반짝 하트", "fairy"], ["p8", "🔮", "마법 구슬", "fairy"],
  // ✨ 반짝 스티커(희귀): 스티커를 받을 때 가끔 나와요
  ["g1", "🌟", "황금 별", "gold"], ["g2", "💎", "다이아몬드", "gold"], ["g3", "🦚", "공작새", "gold"], ["g4", "🌠", "별똥별", "gold"],
  ["g5", "🦩", "홍학", "gold"], ["g6", "🎆", "불꽃놀이", "gold"], ["g7", "🐲", "황금 용", "gold"], ["g8", "🏆", "황금 트로피", "gold"],
  // 특별 스티커: 출석·목표·이벤트
  ["x3", "🏅", "3일 출석", "special"], ["x7", "🏆", "7일 출석", "special"], ["xg", "🎯", "오늘의 목표", "special"],
  ["xm", "🎅", "크리스마스", "special"], ["xn", "🧧", "설날", "special"], ["xk", "🎈", "어린이날", "special"], ["xl", "🎓", "레벨 업", "special"],
  ["xc", "🤖", "코딩 박사", "special"], ["xt", "⏰", "시계 박사", "special"], ["xs", "🛒", "꼬마 사장님", "special"], ["xj", "👩‍🚒", "꿈 탐험가", "special"],
  ["xb", "🔥", "도전 섬 보스", "special"], ["xi", "🏝️", "섬 정복", "special"],
  // 17단계: 과목별 연습 1~5단계를 모두 습득하면
  ["xh", "📖", "한글 박사", "special"], ["xq", "🧮", "수학 박사", "special"], ["xe", "🔠", "영어 박사", "special"],
  // 20단계: 과학·예체능·코딩 1~5단계를 모두 습득하면
  ["xz", "🔬", "과학 박사", "special"], ["xa", "🎨", "예체능 박사", "special"], ["xr", "🦾", "코딩 마스터", "special"]
];
export const STK_IDS = new Set(STK.map((s) => s[0]));
export const STK_BY: Record<string, (typeof STK)[number]> = Object.fromEntries(STK.map((s) => [s[0], s]));
export const STK_GROUP: [StkGroup, string][] = [["animal", "🐾 동물"], ["food", "🍰 간식"], ["nature", "🌿 자연"], ["space", "🌌 우주"], ["dino", "🦖 공룡"], ["car", "🚗 탈것"], ["sea", "🐠 바다"], ["fairy", "👑 공주와 요정"], ["gold", "✨ 반짝(희귀)"], ["special", "🏅 특별"]];
/** 반짝 스티커가 나올 확률 */
export const GOLD_RATE = 0.1;

/** 아직 없는 보통 스티커 하나(모두 모았으면 아무거나) · 가끔 ✨ 반짝 스티커 */
export function randomSticker(own: string[], rnd = Math.random): string {
  const gold = STK.filter((s) => s[3] === "gold" && !own.includes(s[0]));
  if (gold.length && rnd() < GOLD_RATE) return gold[Math.floor(rnd() * gold.length)][0];
  const pool = STK.filter((s) => s[3] !== "special" && s[3] !== "gold");
  const fresh = pool.filter((s) => !own.includes(s[0]));
  const a = fresh.length ? fresh : pool;
  return a[Math.floor(rnd() * a.length)][0];
}
/** 묶음(그룹) 하나를 모두 모았나요? */
export const groupDone = (own: string[], g: StkGroup) => STK.filter((s) => s[3] === g).every((s) => own.includes(s[0]));
export const isGold = (id: string) => STK_BY[id]?.[3] === "gold";
