/**
 * 🏛️ 유명한 곳(우리나라 · 세계): 진짜 사진을 보고 이름과 있는 곳을 익혀요. 사진 출처와 허가: docs/photos.md
 * at: 있는 곳(보기로 써요) · tell: 어떤 곳인지(이름은 넣지 않아요 — 문제와 힌트로 써요)
 */
export interface Place { k: string; name: string; at: string; tell: string; kr: boolean }
export const PLACES: Place[] = [
  { k: "gbg", name: "경복궁", at: "서울", tell: "조선의 임금님이 살던 큰 궁궐이에요.", kr: true },
  { k: "seokgul", name: "석굴암", at: "경주", tell: "돌로 만든 동굴 안에 커다란 부처님이 앉아 있어요.", kr: true },
  { k: "cityhall", name: "서울시청", at: "서울", tell: "서울의 살림을 돌보는 사람들이 일하는 곳이에요.", kr: true },
  { k: "assembly", name: "국회의사당", at: "서울", tell: "둥근 지붕이 있어요. 나라의 법을 만드는 곳이에요.", kr: true },
  { k: "sungnye", name: "숭례문", at: "서울", tell: "옛날 서울을 지키던 남쪽 큰 문이에요.", kr: true },
  { k: "cheom", name: "첨성대", at: "경주", tell: "신라 사람들이 하늘의 별을 살펴보던 곳이에요.", kr: true },
  { k: "bulguk", name: "불국사", at: "경주", tell: "신라 때 지은 절이에요. 다보탑과 석가탑이 있어요.", kr: true },
  { k: "namsan", name: "남산서울타워", at: "서울", tell: "산꼭대기에 우뚝 선 탑이에요. 서울이 한눈에 보여요.", kr: true },
  { k: "lotte", name: "롯데월드타워", at: "서울", tell: "우리나라에서 가장 높은 건물이에요.", kr: true },
  { k: "hwaseong", name: "수원 화성", at: "수원", tell: "정조 임금님 때 도시를 빙 둘러 쌓은 성이에요.", kr: true },
  { k: "dokdo", name: "독도", at: "동해 바다", tell: "우리나라 동쪽 끝 바다에 있는 섬이에요.", kr: true },
  { k: "ilchul", name: "성산일출봉", at: "제주도", tell: "화산이 터져 생긴 봉우리예요. 해돋이가 아름다워요.", kr: true },
  { k: "eiffel", name: "에펠탑", at: "프랑스", tell: "파리에 있는 높고 뾰족한 쇠 탑이에요.", kr: false },
  { k: "pyramid", name: "피라미드", at: "이집트", tell: "사막에 있는 커다란 세모 모양 돌무덤이에요.", kr: false },
  { k: "liberty", name: "자유의 여신상", at: "미국", tell: "횃불을 높이 든 커다란 동상이에요.", kr: false },
  { k: "wall", name: "만리장성", at: "중국", tell: "산을 따라 아주 길게 이어진 성벽이에요.", kr: false },
  { k: "opera", name: "오페라 하우스", at: "호주", tell: "바닷가에 있어요. 지붕이 조개껍데기처럼 생겼어요.", kr: false },
  { k: "bigben", name: "빅벤", at: "영국", tell: "런던에 있는 커다란 시계탑이에요.", kr: false },
  { k: "fuji", name: "후지산", at: "일본", tell: "꼭대기에 하얀 눈이 덮인 높은 산이에요.", kr: false },
  { k: "colos", name: "콜로세움", at: "이탈리아", tell: "로마에 있는 아주 오래된 둥근 경기장이에요.", kr: false },
  { k: "taj", name: "타지마할", at: "인도", tell: "왕이 왕비를 그리워하며 지은 하얀 무덤이에요.", kr: false },
  { k: "pisa", name: "피사의 사탑", at: "이탈리아", tell: "옆으로 기울어진 하얀 탑이에요.", kr: false },
  { k: "machu", name: "마추픽추", at: "페루", tell: "높은 산 위에 돌로 지은 옛 도시예요.", kr: false },
  { k: "basil", name: "성 바실리 대성당", at: "러시아", tell: "알록달록한 양파 모양 지붕이 있어요.", kr: false }
];
export const placePic = (k: string) => `art/places/${k}.webp`;
