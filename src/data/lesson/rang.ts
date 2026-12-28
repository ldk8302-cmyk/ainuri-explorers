/** 🐯 랑이: Pu언니와 함께 배우는 색동옷 호랑이(과목 친구 · 배경과 같은 그림체 — 이야기 모험의 그림이에요) */
const POSE = { hi: "", wow: "-wow", dance: "-dance", nap: "-bow" } as const;
export type RangPose = keyof typeof POSE;
export const rang = (p: RangPose) => `art/quest/museum/tiger${POSE[p]}.webp`;
