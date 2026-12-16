/** 스티커북: [id, 그림, 이름, 묶음] — id 는 서버에 저장돼요(짧게) */
export type StkGroup = "animal" | "food" | "nature" | "space" | "special";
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
  // 특별 스티커: 출석·목표·이벤트
  ["x3", "🏅", "3일 출석", "special"], ["x7", "🏆", "7일 출석", "special"], ["xg", "🎯", "오늘의 목표", "special"],
  ["xm", "🎅", "크리스마스", "special"], ["xn", "🧧", "설날", "special"], ["xk", "🎈", "어린이날", "special"], ["xl", "🎓", "레벨 업", "special"]
];
export const STK_IDS = new Set(STK.map((s) => s[0]));
export const STK_BY: Record<string, (typeof STK)[number]> = Object.fromEntries(STK.map((s) => [s[0], s]));
export const STK_GROUP: [StkGroup, string][] = [["animal", "🐾 동물"], ["food", "🍰 간식"], ["nature", "🌿 자연"], ["space", "🌌 우주"], ["special", "✨ 특별"]];

/** 아직 없는 보통 스티커 하나(모두 모았으면 아무거나) */
export function randomSticker(own: string[]): string {
  const pool = STK.filter((s) => s[3] !== "special");
  const fresh = pool.filter((s) => !own.includes(s[0]));
  const a = fresh.length ? fresh : pool;
  return a[Math.floor(Math.random() * a.length)][0];
}
