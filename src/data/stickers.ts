/** 스티커북: [id, 그림, 이름, 묶음] — id 는 서버에 저장돼요(짧게) */
export type StkGroup = "animal" | "food" | "nature" | "space" | "dino" | "car" | "sea" | "fairy" | "uq" | "gold" | "ep" | "lg" | "special";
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
  // 28단계 등급 스티커: 🍀 특별 · 💎 희귀(위의 반짝 g) · 🔮 레어 · 👑 전설 — 위로 갈수록 잘 안 나와요
  ["u1", "🦊", "꼬마 여우", "uq"], ["u2", "🦉", "똑똑 부엉이", "uq"], ["u3", "🐞", "무당벌레", "uq"], ["u4", "🦔", "고슴도치", "uq"],
  ["u5", "🍒", "쌍둥이 체리", "uq"], ["u6", "🍰", "딸기 케이크", "uq"], ["u7", "🌺", "하와이 꽃", "uq"], ["u8", "🎠", "회전목마", "uq"],
  ["e1", "🌌", "은하수", "ep"], ["e2", "🎢", "롤러코스터", "ep"], ["e3", "🧞", "램프 요정", "ep"], ["e4", "💝", "선물 하트", "ep"], ["e5", "🌅", "해돋이", "ep"], ["e6", "🗼", "반짝 탑", "ep"],
  ["l1", "🐋", "전설의 대왕고래", "lg"], ["l2", "🌏", "푸른 지구별", "lg"], ["l3", "🥇", "전설의 금메달", "lg"], ["l4", "🎄", "소원 나무", "lg"],
  // 🏅 배지: 출석·목표·이벤트(뽑기로는 안 나와요)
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
export const STK_GROUP: [StkGroup, string][] = [["animal", "🐾 동물"], ["food", "🍰 간식"], ["nature", "🌿 자연"], ["space", "🌌 우주"], ["dino", "🦖 공룡"], ["car", "🚗 탈것"], ["sea", "🐠 바다"], ["fairy", "👑 공주와 요정"], ["uq", "🍀 특별"], ["gold", "💎 희귀"], ["ep", "🔮 레어"], ["lg", "👑 전설"], ["special", "🏅 배지"]];
/** 등급: 0 일반 · 1 특별 · 2 희귀 · 3 레어 · 4 전설 (배지는 -1) */
export const TIER_NAME = ["일반", "특별", "희귀", "레어", "전설"] as const;
export const TIER_OF: Partial<Record<StkGroup, number>> = { uq: 1, gold: 2, ep: 3, lg: 4, special: -1 };
export const tierOf = (id: string) => { const g = STK_BY[id]?.[3]; return g ? TIER_OF[g] ?? 0 : 0; };
const TIER_GROUP: StkGroup[] = ["animal", "uq", "gold", "ep", "lg"];
/** 등급별로 나올 확률(높은 등급부터): 전설 1% · 레어 4% · 희귀 9% · 특별 20% · 나머지 일반 */
export const TIER_RATE = [0, 0.2, 0.09, 0.04, 0.01];
/** 예전 이름(테스트·화면): 희귀(반짝) 확률 */
export const GOLD_RATE = TIER_RATE[2];
const inTier = (s: (typeof STK)[number], t: number) => (t === 0 ? TIER_OF[s[3]] === undefined : s[3] === TIER_GROUP[t]);

/** 스티커 하나 뽑기: 등급을 먼저 뽑고(minTier 이상), 그 등급에서 아직 없는 것 → 없으면 한 등급 아래로 */
export function randomSticker(own: string[], rnd = Math.random, minTier = 0): string {
  const r = rnd();
  let t = 0, acc = 0;
  for (let k = 4; k >= 1; k--) { acc += TIER_RATE[k]; if (r < acc) { t = k; break; } }
  t = Math.max(t, minTier);
  for (let k = t; k >= 0; k--) {
    const fresh = STK.filter((s) => inTier(s, k) && !own.includes(s[0]));
    if (fresh.length) return fresh[Math.floor(rnd() * fresh.length)][0];
  }
  for (let k = t + 1; k <= 4; k++) { const fresh = STK.filter((s) => inTier(s, k) && !own.includes(s[0])); if (fresh.length) return fresh[Math.floor(rnd() * fresh.length)][0]; }
  const pool = STK.filter((s) => inTier(s, 0));
  return pool[Math.floor(rnd() * pool.length)][0];
}
/** 묶음(그룹) 하나를 모두 모았나요? */
export const groupDone = (own: string[], g: StkGroup) => STK.filter((s) => s[3] === g).every((s) => own.includes(s[0]));
/** 반짝이는 스티커(희귀 이상) */
export const isGold = (id: string) => tierOf(id) >= 2;
