/** 스티커북: [id, 그림, 이름, 묶음] — id 는 서버에 저장돼요(짧게) */
export type StkGroup = "animal" | "food" | "nature" | "space" | "dino" | "car" | "sea" | "fairy" | "uq" | "gold" | "ep" | "lg" | "special" | "pu" | "ko" | "tale";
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
  // 보상 다시 잡기: 주제마다 박사 배지 하나씩 + 책 배지(그림: scripts/art/badges.py)
  ["xo", "📚", "책벌레", "special"], ["xw", "🌍", "세계 박사", "special"], ["xp", "🏛️", "여행 박사", "special"], ["xu", "👑", "위인 박사", "special"], ["xf", "🌸", "자연 박사", "special"], ["xy", "📅", "달력 박사", "special"],
  // 17단계: 과목별 연습 1~5단계를 모두 습득하면
  ["xh", "📖", "국어 박사", "special"], ["xq", "🧮", "수학 박사", "special"], ["xe", "🔠", "영어 박사", "special"],
  // 20단계: 과학·예체능·코딩 1~5단계를 모두 습득하면
  ["xz", "🔬", "과학 박사", "special"], ["xa", "🎨", "예체능 박사", "special"], ["xr", "🦾", "코딩 마스터", "special"],
  // 39단계 💗 Pu언니(애착인형): 일반 등급이라 자주 나와요
  // 40단계: Pu언니는 기본(일반) 4개만, 나머지 9개는 등급 스티커(특별 4 · 희귀 3 · 레어 1 · 전설 1)
  ["y1", "💗", "Pu언니", "pu"], ["y2", "💗", "안녕 Pu언니", "pu"], ["y3", "💗", "깔깔 Pu언니", "pu"], ["y4", "💗", "깜짝 Pu언니", "pu"], ["y5", "💗", "하트 Pu언니", "uq"], ["y6", "💗", "비 오는 날 Pu언니", "uq"], ["y7", "💗", "꽃밭 Pu언니", "uq"], ["y8", "💗", "물놀이 Pu언니", "uq"], ["y9", "💗", "요리사 Pu언니", "gold"], ["y10", "💗", "잠꾸러기 Pu언니", "gold"], ["y11", "💗", "생일 Pu언니", "gold"], ["y12", "💗", "발레리나 Pu언니", "ep"], ["y13", "💗", "댄서 Pu언니", "lg"],
  // 41단계 🐱 코로(우리 집 고양이): 기본 4개는 일반, 나머지 4개는 등급 스티커(특별 2 · 희귀 1 · 레어 1)
  ["r1", "🐱", "코로", "ko"], ["r2", "🐱", "안녕 코로", "ko"], ["r3", "🐱", "깔깔 코로", "ko"], ["r4", "🐱", "하트 코로", "ko"],
  ["r5", "🐱", "잠꾸러기 코로", "uq"], ["r6", "🐱", "생선 코로", "uq"], ["r7", "🐱", "박스 코로", "gold"], ["r8", "🐱", "생일 코로", "ep"],
  // 📖 이야기책 친구(그림: scripts/art/book_stickers.py)
  ["a1", "🌰", "알밤 톡톡이", "tale"], ["a2", "💩", "미끌미끌 똥 친구", "tale"], ["a3", "⚙️", "쿵 맷돌이", "tale"], ["a4", "🧻", "돌돌 멍석이", "tale"], ["a5", "🎒", "번쩍 지게", "tale"], ["a6", "🐢", "꽉! 자라", "tale"],
  ["a7", "🐺", "엉큼 늑대", "tale"], ["a8", "👣", "쿵쿵 거인", "tale"], ["a10", "🐍", "뾰로통 구렁이", "tale"], ["a14", "🐔", "황금알 암탉", "tale"],
  ["a9", "🐯", "어흥! 팥죽 호랑이", "uq"], ["a11", "🤴", "바다 용왕님", "gold"], ["a13", "🧙", "일곱 난쟁이", "gold"], ["a12", "🧓", "구름 산신령", "ep"],
];
/** 😴 쉬는 스티커(너무 흔한 것): 새로 나오지 않아요. 이미 모은 친구는 그대로 가지고 있어요 */
export const STK_REST = new Set("f1 f2 f7 n2 n3 n4 n5 n6 n8 s2 s3 s4 s5 s7 d4 d5 d7 c7 c8 o6 o7 o8 p1 p4 p5 p7 k9 k12 u5 u7 g4 g6 e5 e6".split(" "));
/** 지금 나오는 스티커 */
export const STK_ON = STK.filter((s) => !STK_REST.has(s[0]));
export const STK_IDS = new Set(STK.map((s) => s[0]));
export const STK_BY: Record<string, (typeof STK)[number]> = Object.fromEntries(STK.map((s) => [s[0], s]));
/** 39단계: 그린 스티커 그림(art/stickers/<id>.webp) */
const STK_PIC = new Set(["a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "a10", "a11", "a12", "a13", "a14", "r1", "r2", "r3", "r4", "r5", "r6", "r7", "r8", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "e1", "e2", "e3", "e4", "e5", "e6", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "g1", "g2", "g3", "g4", "g5", "g6", "g7", "g8", "k1", "k10", "k11", "k12", "k2", "k3", "k4", "k5", "k6", "k7", "k8", "k9", "l1", "l2", "l3", "l4", "n1", "n2", "n3", "n4", "n5", "n6", "n7", "n8", "o1", "o2", "o3", "o4", "o5", "o6", "o7", "o8", "p1", "p2", "p3", "p4", "p5", "p6", "p7", "p8", "s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "u1", "u2", "u3", "u4", "u5", "u6", "u7", "u8", "x3", "x7", "xa", "xb", "xc", "xe", "xg", "xh", "xi", "xj", "xk", "xl", "xm", "xn", "xo", "xw", "xp", "xu", "xf", "xy", "xq", "xr", "xs", "xt", "xz", "y1", "y10", "y11", "y12", "y13", "y2", "y3", "y4", "y5", "y6", "y7", "y8", "y9"]);
/** 스티커 그림: 그린 그림이 있으면 그림, 없으면 이모지 */
export const stkPic = (id: string) => (STK_PIC.has(id) ? `<img class="stkp" src="art/stickers/${id}.webp" alt="" draggable="false" loading="lazy" decoding="async">` : STK_BY[id]?.[1] ?? "");
export const STK_GROUP: [StkGroup, string][] = [["tale", "📖 이야기책 친구"], ["pu", "💗 Pu언니"], ["ko", "🐱 코로"], ["animal", "🐾 동물"], ["food", "🍰 간식"], ["nature", "🌿 자연"], ["space", "🌌 우주"], ["dino", "🦖 공룡"], ["car", "🚗 탈것"], ["sea", "🐠 바다"], ["fairy", "👑 공주와 요정"], ["uq", "🍀 특별"], ["gold", "💎 희귀"], ["ep", "🔮 레어"], ["lg", "👑 전설"], ["special", "🏅 배지"]];
/** 등급: 0 일반 · 1 특별 · 2 희귀 · 3 레어 · 4 전설 (배지는 -1) */
export const TIER_NAME = ["일반", "특별", "희귀", "레어", "전설"] as const;
export const TIER_OF: Partial<Record<StkGroup, number>> = { uq: 1, gold: 2, ep: 3, lg: 4, special: -1 };
export const tierOf = (id: string) => { const g = STK_BY[id]?.[3]; return g ? TIER_OF[g] ?? 0 : 0; };
const TIER_GROUP: StkGroup[] = ["animal", "uq", "gold", "ep", "lg"];
/** 등급별로 나올 확률(높은 등급부터): 전설 2% · 레어 6% · 희귀 12% · 특별 24% · 나머지 일반 */
export const TIER_RATE = [0, 0.24, 0.12, 0.06, 0.02];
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
    const fresh = STK_ON.filter((s) => inTier(s, k) && !own.includes(s[0]));
    if (fresh.length) return fresh[Math.floor(rnd() * fresh.length)][0];
  }
  for (let k = t + 1; k <= 4; k++) { const fresh = STK_ON.filter((s) => inTier(s, k) && !own.includes(s[0])); if (fresh.length) return fresh[Math.floor(rnd() * fresh.length)][0]; }
  const pool = STK_ON.filter((s) => inTier(s, 0));
  return pool[Math.floor(rnd() * pool.length)][0];
}
/** 묶음(그룹) 하나를 모두 모았나요? */
export const groupDone = (own: string[], g: StkGroup) => STK_ON.filter((s) => s[3] === g).every((s) => own.includes(s[0]));
/** 반짝이는 스티커(희귀 이상) */
export const isGold = (id: string) => tierOf(id) >= 2;
