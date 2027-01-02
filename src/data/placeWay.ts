/**
 * 🗺️ 장소 길: 탐험 지도의 장소마다 무엇을 배우는지(학습방의 수업 30개 · 주제 8개를 지도에 이어 붙였어요)
 * 한 장소 = 배우기 → 문제 → (다음 배우기 → 문제) → 이야기 1~4 → 보물 상자
 * - "m1" = 수학 1단계 수업(data/lesson) · "t:clock" = 주제(regions.ts GROUPS 의 열쇠)
 * - 성(섬마다 마지막)은 배우기 대신 그 섬에서 배운 것을 모아 푸는 문제로 시작해요
 */
export type WayRef = string;
export const WAY: WayRef[][] = [
  // 새싹 섬
  ["a1", "a3"], ["m1", "m2"], ["h1", "t:ani"], ["e1"], ["c1"], [],
  // 나침반 섬
  ["a2"], ["t:clock", "t:cal"], ["m3"], ["s1", "t:flower"], ["t:spot", "t:great", "a5"], [],
  // 수정 섬
  ["s2"], ["s3"], ["m4"], ["h2"], ["t:world", "e2"], [],
  // 배낭 섬
  ["h3"], ["t:shop", "m2"], ["c2"], ["a4"], ["c3"], [],
  // 용암 섬
  ["h4"], ["c4"], ["m5"], ["s4"], ["e3", "e4"], [],
  // 별빛 섬
  ["h5"], ["s5"], ["m4", "m5"], ["c5"], ["e5", "t:world"], []
];
/** 길에서 누리가 하는 말(녹음이 있어요: public/voice/st) */
export const WAY_SAY = {
  learn: "먼저 배우러 가요!",
  quiz: "배운 것으로 문제를 풀어 봐요!",
  mix: "섬에서 배운 것을 모아 풀어요!",
  story: "이제 이야기 모험을 떠나요!",
  box: "우아, 보물 상자가 나타났어요!",
  end: "여기를 모두 해냈어요! 또 하고 싶은 것을 골라요!",
  lock: "앞에 있는 것부터 차례로 해요!"
} as const;
export const WAY_LINES = Object.values(WAY_SAY);
