/**
 * 🌸 꽃 이름: 진짜 꽃 사진을 보고 이름을 익혀요. 사진 출처와 허가: docs/photos.md
 * look: 사진을 보고 찾을 수 있는 생김새(힌트로도 써요 — 꽃 이름을 넣지 않아요)
 * near: 어린이가 헷갈리기 쉬운 꽃(보기에 함께 내지 않아요)
 */
export interface Flower { k: string; name: string; when: string; look: string; easy?: boolean; near?: string[] }
export const FLOWERS: Flower[] = [
  { k: "mugung", name: "무궁화", when: "여름", look: "우리나라 꽃이에요. 가운데가 붉고 긴 꽃술이 있어요.", easy: true },
  { k: "rose", name: "장미", when: "봄·여름", look: "꽃잎이 겹겹이 말려 있고 줄기에 가시가 있어요.", easy: true, near: ["camel", "carn"] },
  { k: "tulip", name: "튤립", when: "봄", look: "컵처럼 동그랗게 오므린 모양이에요.", easy: true },
  { k: "sun", name: "해바라기", when: "여름", look: "아주 크고 노란 꽃이에요. 가운데에 씨가 가득해요.", easy: true },
  { k: "dande", name: "민들레", when: "봄", look: "길가에 낮게 피어요. 씨앗이 솜털처럼 날아가요.", easy: true, near: ["chry"] },
  { k: "gaenari", name: "개나리", when: "봄", look: "긴 가지에 작고 노란 꽃이 줄줄이 피어요.", easy: true },
  { k: "jindal", name: "진달래", when: "봄", look: "봄 산에 분홍빛으로 피어요. 잎보다 꽃이 먼저 나와요.", near: ["cosmos", "cherry"] },
  { k: "cherry", name: "벚꽃", when: "봄", look: "나무에 연분홍 꽃이 가득 피고 꽃잎이 눈처럼 날려요.", easy: true, near: ["jindal", "magn"] },
  { k: "cosmos", name: "코스모스", when: "가을", look: "가느다란 줄기 끝에 꽃잎 여덟 장이 펼쳐져요.", easy: true, near: ["jindal", "daisy"] },
  { k: "morning", name: "나팔꽃", when: "여름", look: "나팔처럼 생겼고 아침에 활짝 피어요.", easy: true },
  { k: "carn", name: "카네이션", when: "봄", look: "꽃잎 끝이 톱니처럼 뾰족뾰족해요. 어버이날에 달아 드려요.", near: ["rose", "camel"] },
  { k: "daff", name: "수선화", when: "봄", look: "가운데에 작은 컵 같은 꽃잎이 볼록 나와 있어요." },
  { k: "lily", name: "백합", when: "여름", look: "길고 하얀 꽃이 별처럼 벌어지고 향기가 진해요.", near: ["magn"] },
  { k: "lotus", name: "연꽃", when: "여름", look: "연못 물 위로 피어요. 잎이 넓고 둥글어요.", near: ["magn"] },
  { k: "hyd", name: "수국", when: "여름", look: "작은 꽃이 모여 커다란 공처럼 보여요." },
  { k: "bong", name: "봉숭아", when: "여름", look: "꽃과 잎을 찧어 손톱에 물을 들여요." },
  { k: "camel", name: "동백꽃", when: "겨울·봄", look: "추울 때 빨갛게 피고, 가운데 노란 꽃술이 많아요.", near: ["rose", "carn"] },
  { k: "magn", name: "목련", when: "봄", look: "잎이 나기 전에 나무에 크고 하얀 꽃이 피어요.", near: ["lily", "lotus", "cherry"] },
  { k: "lav", name: "라벤더", when: "여름", look: "보라색 작은 꽃이 긴 줄기에 모여 있고 향기가 좋아요." },
  { k: "viol", name: "제비꽃", when: "봄", look: "봄 풀밭에 낮게 피는 작은 보라색 꽃이에요.", near: ["pansy"] },
  { k: "lov", name: "은방울꽃", when: "봄", look: "작고 하얀 종이 조롱조롱 매달린 것 같아요." },
  { k: "pansy", name: "팬지", when: "봄", look: "꽃밭에 많이 심어요. 가운데 짙은 무늬가 얼굴처럼 보여요.", near: ["viol"] },
  { k: "daisy", name: "데이지", when: "봄·여름", look: "가운데는 노랗고 둘레에 하얀 꽃잎이 가득해요.", near: ["cosmos", "chry"] },
  { k: "chry", name: "국화", when: "가을", look: "가을에 피어요. 가느다란 꽃잎이 아주 많이 겹쳐 있어요.", near: ["dande", "daisy"] }
];
export const flowerPic = (k: string) => `art/flowers/${k}.webp`;
