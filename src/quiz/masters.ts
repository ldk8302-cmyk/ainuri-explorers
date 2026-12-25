/**
 * 70단계: 명화 — 누구나 쓸 수 있는(보호 기간이 끝난) 옛 그림만 써요. 사진은 public/art/masters/<k>.webp
 * 사진 출처: 시카고 미술관(Art Institute of Chicago) 공개 자료 CC0 · 위키미디어 공용(퍼블릭 도메인)
 * see: [그림에서 답을 찾을 수 있는 질문, 정답, 오답|오답]
 */
export interface Master { k: string; name: string; by: string; w: number; h: number; see: [string, string, string]; hard?: boolean }
export const MASTER: Master[] = [
  { k: "starry", name: "론강의 별이 빛나는 밤", by: "고흐", w: 640, h: 495, see: ["강물에 길게 비친 것은?", "노란 불빛", "알록달록 무지개|하얀 구름"] },
  { k: "pearl", name: "진주 귀고리를 한 소녀", by: "페르메이르", w: 540, h: 640, see: ["소녀가 머리에 두른 천은 무슨 색일까요?", "파란색과 노란색", "빨간색과 초록색|보라색과 분홍색"] },
  { k: "mona", name: "모나리자", by: "레오나르도 다빈치", w: 429, h: 640, see: ["두 손은 어떻게 하고 있나요?", "가지런히 포개고 있어요", "높이 들고 있어요|꽃을 들고 있어요"] },
  { k: "room", name: "고흐의 침실", by: "고흐", w: 640, h: 501, see: ["침대 옆에 놓여 있는 가구는?", "나무 의자", "피아노|냉장고"] },
  { k: "self", name: "자화상", by: "고흐", w: 502, h: 640, see: ["그림 속 아저씨의 수염은 무슨 색에 가까울까요?", "주황색", "초록색|파란색"] },
  { k: "wave", name: "가나가와의 큰 파도", by: "호쿠사이", w: 640, h: 436, see: ["파도 뒤로 멀리 작게 보이는 것은?", "눈 덮인 산", "높은 등대|커다란 나무"] },
  { k: "lily", name: "수련", by: "모네", w: 640, h: 614, see: ["물 위에 떠 있는 것은?", "둥근 잎과 꽃", "오리와 배|얼음과 눈"] },
  { k: "hay", name: "건초 더미", by: "모네", w: 640, h: 378, see: ["들판에 쌓여 있는 더미는 몇 개일까요?", "두 개", "네 개|다섯 개"] },
  { k: "train", name: "기차역", by: "모네", w: 640, h: 480, see: ["지붕 아래에 가득한 것은?", "뭉게뭉게 연기", "알록달록 풍선|노란 나뭇잎"], hard: true },
  { k: "park", name: "그랑드자트 섬의 일요일", by: "쇠라", w: 640, h: 429, see: ["사람들은 어디에서 쉬고 있나요?", "강가의 풀밭", "눈 덮인 산|교실 안"] },
  { k: "rainy", name: "비 오는 날 파리의 거리", by: "카유보트", w: 640, h: 497, see: ["걷는 사람들이 손에 든 것은?", "우산", "풍선|부채"] },
  { k: "sister", name: "두 자매", by: "르누아르", w: 516, h: 640, see: ["언니가 쓴 모자는 무슨 색일까요?", "빨간색", "노란색|초록색"] },
  { k: "apple", name: "사과 바구니", by: "세잔", w: 640, h: 511, see: ["바구니 옆에 서 있는 것은?", "길쭉한 병", "둥근 시계|동그란 공"] },
  { k: "ballet", name: "무대 위의 발레리나", by: "드가", w: 495, h: 640, see: ["주인공은 무엇을 하고 있나요?", "춤을 춰요", "책을 읽어요|그네를 타요"] },
  { k: "mond", name: "마름모 구성", by: "몬드리안", w: 640, h: 640, see: ["이 그림에서 찾을 수 없는 색은?", "초록색", "노란색|파란색"], hard: true },
  { k: "carp", name: "잉어 두 마리", by: "모름", w: 317, h: 640, see: ["우리나라 옛 그림이에요. 물고기는 무엇을 하고 있나요?", "헤엄을 쳐요", "잠을 자요|하늘을 날아요"], hard: true }
];
export const masterPic = (m: Master, small = false) => { const H = small ? 84 : 210, k = Math.min(H / m.h, (small ? 112 : 300) / m.w), w = Math.round(m.w * k), h = Math.round(m.h * k); return `<svg class="scene mst" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="명화"><image href="art/masters/${m.k}.webp" width="${w}" height="${h}"/><rect x="1.5" y="1.5" width="${w - 3}" height="${h - 3}" fill="none" stroke="#a5764b" stroke-width="3"/></svg>`; };
