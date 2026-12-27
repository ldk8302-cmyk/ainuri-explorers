/** 상점 아이템. id 는 이전 버전과 같아서 기존 보유 기록(own)이 그대로 이어져요. */
export type Slot =
  | "hs" | "hc" | "ot" | "bl" | "lp" | "sd" | "sp"
  | "ht" | "pn" | "ac" | "cr" | "bg" | "sh" | "cp" | "dl"
  | "pe" | "sc" | "fs" | "ey" | "mo";

export interface Look {
  sk: string; // 피부
  hs: string; // 머리 모양
  hc: string; // 머리색
  ot: string; // 옷 종류 tee|sport|hoodie|dress|gown
  oc: string; // 옷 색
  dc: string; // 옷 무늬(아이콘 이름)
  oi?: string; // 입은 옷 아이템 id(그린 옷 그림을 찾을 때)
  st: string; // 신발 종류 sneaker|shoe|boot
  sh: string; // 신발 색
  bl?: number; lp?: number; sd?: string; sp?: number | string;
  ht?: string; pn?: string; ac?: string; cr?: number; bg?: string; cp?: string; dl?: string;
  ls?: number; // 속눈썹
  cd?: string; // 카디건 색
  jg?: string; // 한복 저고리 색(그림책 사람들 · 없으면 노랑 색동)
  pe?: string; // 동물 친구
  sc?: string; // 배경
  fs?: string; // 얼굴형(없으면 동그란 얼굴)
  ey?: string; // 눈 모양
  mo?: string; // 입 모양
}

export interface Item { id: string; slot: Slot; name: string; price: number; v: any; ss?: Season }

const it = (id: string, slot: Slot, name: string, price: number, v: any, ss?: Season): Item => ({ id, slot, name, price, v, ...(ss ? { ss } : {}) });

/** 계절 한정 이벤트 */
export type Season = "xmas" | "newyear" | "kids";
export const SEASON_INFO: Record<Season, { name: string; icon: string }> = {
  xmas: { name: "크리스마스", icon: "🎄" }, newyear: { name: "설날", icon: "🧧" }, kids: { name: "어린이날", icon: "🎈" }
};
/** 오늘이 어느 이벤트 기간인지(크리스마스 12월 · 설날 1/1~2/20 · 어린이날 4/25~5/10) */
export function seasonOf(d = new Date()): Season | null {
  const m = d.getMonth() + 1, day = d.getDate(), md = m * 100 + day;
  if (m === 12) return "xmas";
  if (md >= 101 && md <= 220) return "newyear";
  if (md >= 425 && md <= 510) return "kids";
  return null;
}

/** 🦸 히어로 · 용사 옷 12벌(우리만의 새 디자인, 이순신 장군은 역사 속 위인).
 *  서버 아이템 칸 500개 배포를 사용자가 확인해 줘서 켰어요. */
export const HERO_OPEN: boolean = true;
export const HERO: Item[] = [
  it("o_basket", "ot", "농구 선수 옷", 80, { t: "tee", c: "#f58a2a", d: "" }),
  it("o_baseball", "ot", "야구 선수 옷", 90, { t: "tee", c: "#f7f7f7", d: "" }),
  it("o_rider", "ot", "멋쟁이 가죽 점퍼", 140, { t: "hoodie", c: "#8d4c28", d: "" }),
  it("o_explorer", "ot", "정글 탐험가 옷", 150, { t: "fire", c: "#d9b98a", d: "" }),
  it("o_ninja", "ot", "그림자 닌자 옷", 200, { t: "fire", c: "#25265c", d: "", h: 1 }),
  it("o_racer", "ot", "카레이서 옷", 200, { t: "fire", c: "#e02b2b", d: "", h: 1 }),
  it("o_hwarang", "ot", "꼬마 화랑 옷", 240, { t: "fire", c: "#1f6f99", d: "", h: 1 }),
  it("o_prince", "ot", "별나라 왕자 옷", 260, { t: "fire", c: "#fbf4e6", d: "", h: 1 }),
  it("o_bolthero", "ot", "번개 히어로", 280, { t: "fire", c: "#2aa3cf", d: "", h: 1 }),
  it("o_moonhero", "ot", "달빛 히어로", 300, { t: "fire", c: "#2b2a78", d: "", h: 1 }),
  it("o_robosuit", "ot", "번쩍 로봇 슈트", 300, { t: "fire", c: "#c9ccd6", d: "", h: 1 }),
  it("o_general", "ot", "이순신 장군 갑옷", 300, { t: "fire", c: "#a81f22", d: "", h: 1 }),
];
export const ITEMS: Item[] = [
  // 머리 모양 8
  it("h_short", "hs", "짧은 머리", 40, "short"), it("h_bob", "hs", "단발머리", 60, "bob"),
  it("h_long", "hs", "긴 머리", 80, "long"), it("h_pig", "hs", "양갈래", 80, "pig"),
  it("h_bun", "hs", "똥머리", 80, "bun"), it("h_pony", "hs", "포니테일", 80, "pony"),
  it("h_curly", "hs", "곱슬머리", 90, "curly"), it("h_spike", "hs", "뾰족머리", 70, "spike"),
  // 머리색 8
  it("c_black", "hc", "검정 머리", 40, "#1d1d1f"), it("c_brown", "hc", "갈색 머리", 40, "#6b4226"),
  it("c_pink", "hc", "분홍 머리", 100, "#ff7eb6"), it("c_blue", "hc", "하늘색 머리", 100, "#4aa8ff"),
  it("c_gold", "hc", "금발", 100, "#e8b94a"), it("c_purple", "hc", "보라 머리", 100, "#9b6bff"),
  it("c_red", "hc", "빨강 머리", 100, "#e63946"), it("c_mint", "hc", "민트 머리", 100, "#4cd7b0"),
  // 옷 15
  it("o_tee", "ot", "노랑 티셔츠", 60, { t: "tee", c: "#ffd23f", d: "" }),
  it("o_dino", "ot", "공룡 티셔츠", 100, { t: "tee", c: "#4cc9f0", d: "dino" }),
  it("o_car", "ot", "자동차 티셔츠", 100, { t: "tee", c: "#ef476f", d: "car" }),
  it("o_robot", "ot", "로봇 티셔츠", 100, { t: "tee", c: "#9b6bff", d: "robot" }),
  it("o_ball", "ot", "축구복", 100, { t: "sport", c: "#3a86ff", d: "soccer" }),
  it("o_sport", "ot", "체육복", 90, { t: "sport", c: "#52b788", d: "" }),
  it("o_hood", "ot", "후드티", 100, { t: "hoodie", c: "#52b788", d: "" }),
  it("o_rain", "ot", "무지개 후드", 130, { t: "hoodie", c: "#ffffff", d: "rainbow" }),
  it("o_bear", "ot", "곰돌이 후드", 140, { t: "hoodie", c: "#c8864b", d: "bear" }),
  it("o_dress", "ot", "분홍 원피스", 70, { t: "dress", c: "#ff8fb8", d: "" }),
  it("o_heart", "ot", "하트 원피스", 150, { t: "dress", c: "#ff6fa5", d: "heart" }),
  it("o_flower", "ot", "꽃 원피스", 140, { t: "dress", c: "#ffd23f", d: "flower" }),
  it("o_gown", "ot", "핑크 공주 드레스", 300, { t: "gown", c: "#ff8fc8", d: "crown" }),
  it("o_ice", "ot", "얼음 공주 드레스", 300, { t: "gown", c: "#6ec6ff", d: "snowflake" }),
  it("o_star", "ot", "별빛 드레스", 280, { t: "gown", c: "#9b6bff", d: "star" }),
  it("o_astro", "ot", "우주복", 260, { t: "astro", c: "#f4f6fb", d: "" }),
  it("o_scuba", "ot", "스쿠버 잠수복", 240, { t: "fire", c: "#25356b", d: "" }),
  it("o_fire", "ot", "소방관 옷", 220, { t: "fire", c: "#e63946", d: "" }),
  it("o_fairy", "ot", "요정 드레스", 260, { t: "fairy", c: "#9be3c0", d: "" }),
  // 👕 새 옷 34벌: 그린 옷의 색 · 무늬 · 가슴 그림을 바꿔 만들었어요(scripts/art/outfit_variants.py)
  it("o_stripe", "ot", "줄무늬 티셔츠", 70, { t: "tee", c: "#ffffff", d: "" }),
  it("o_dotty", "ot", "물방울 티셔츠", 70, { t: "tee", c: "#a9dcf5", d: "" }),
  it("o_check", "ot", "체크 티셔츠", 80, { t: "tee", c: "#f7a6a0", d: "" }),
  it("o_rbow", "ot", "무지개 줄무늬 티셔츠", 90, { t: "tee", c: "#ff8f8f", d: "" }),
  it("o_berry", "ot", "딸기 티셔츠", 80, { t: "tee", c: "#fff1ee", d: "" }),
  it("o_train", "ot", "기차 티셔츠", 90, { t: "tee", c: "#ffe08a", d: "" }),
  it("o_lion", "ot", "사자 티셔츠", 90, { t: "tee", c: "#ffb765", d: "" }),
  it("o_whale", "ot", "고래 티셔츠", 100, { t: "tee", c: "#9fd4f7", d: "" }),
  it("o_rocket", "ot", "로켓 티셔츠", 100, { t: "tee", c: "#3d4d86", d: "" }),
  it("o_uni", "ot", "유니콘 티셔츠", 100, { t: "tee", c: "#d9c6f7", d: "" }),
  it("o_koro", "ot", "코로 티셔츠", 100, { t: "tee", c: "#a8e2cf", d: "" }),
  it("o_puu", "ot", "Pu언니 티셔츠", 100, { t: "tee", c: "#ffc4d6", d: "" }),
  it("o_bred", "ot", "빨강 축구복", 100, { t: "sport", c: "#e4534f", d: "" }),
  it("o_bgreen", "ot", "초록 축구복", 100, { t: "sport", c: "#3f9b6d", d: "" }),
  it("o_spink", "ot", "분홍 체육복", 80, { t: "sport", c: "#f590b0", d: "" }),
  it("o_snavy", "ot", "남색 체육복", 80, { t: "sport", c: "#43599c", d: "" }),
  it("o_sorange", "ot", "주황 체육복", 80, { t: "sport", c: "#f79a4b", d: "" }),
  it("o_hpink", "ot", "토끼 후드티", 110, { t: "hoodie", c: "#ffb3c9", d: "" }),
  it("o_hsky", "ot", "펭귄 후드티", 110, { t: "hoodie", c: "#a6d6f5", d: "" }),
  it("o_hlemon", "ot", "거북이 후드티", 110, { t: "hoodie", c: "#ffe07d", d: "" }),
  it("o_hnight", "ot", "별밤 후드티", 140, { t: "hoodie", c: "#3f4a86", d: "" }),
  it("o_bpink", "ot", "분홍 곰 후드", 130, { t: "hoodie", c: "#f7b3c6", d: "" }),
  it("o_bgray", "ot", "회색 곰 후드", 130, { t: "hoodie", c: "#b9bfcc", d: "" }),
  it("o_fsky", "ot", "하늘 꽃 원피스", 80, { t: "dress", c: "#a4d5f3", d: "" }),
  it("o_flav", "ot", "보라 꽃 원피스", 80, { t: "dress", c: "#cfb9f0", d: "" }),
  it("o_fwhite", "ot", "하얀 꽃 원피스", 100, { t: "dress", c: "#fff6e8", d: "" }),
  it("o_hmint", "ot", "초록 하트 원피스", 100, { t: "dress", c: "#7fcdb6", d: "" }),
  it("o_hblue", "ot", "파랑 하트 원피스", 110, { t: "dress", c: "#5f86cf", d: "" }),
  it("o_hanblue", "ot", "파랑 한복", 160, { t: "hanbok", c: "#7ea6e0", d: "" }),
  it("o_rescue", "ot", "구조대원 옷", 150, { t: "fire", c: "#f58a2c", d: "" }),
  it("o_fpink", "ot", "벚꽃 요정 드레스", 200, { t: "fairy", c: "#f3b6e0", d: "" }),
  it("o_fblue", "ot", "바다 요정 드레스", 200, { t: "fairy", c: "#9fe3ea", d: "" }),
  it("o_gmint", "ot", "민트 공주 드레스", 260, { t: "gown", c: "#9fe8d8", d: "" }),
  it("o_gnight", "ot", "밤하늘 드레스", 280, { t: "gown", c: "#4a5bd0", d: "" }),
  // 👕 새 모양 옷(뮤즈 그림, docs/art/prompts/outfits-new.md → scripts/art/outfit_add.py)
  it("o_over", "ot", "멜빵바지", 100, { t: "tee", c: "#6f98bd", d: "" }),
  it("o_raincoat", "ot", "노란 비옷", 130, { t: "hoodie", c: "#ffd52e", d: "" }),
  it("o_ballet", "ot", "발레복", 180, { t: "dress", c: "#f6b3c4", d: "" }),
  it("o_swim", "ot", "물놀이 옷", 100, { t: "tee", c: "#3f9fe6", d: "" }),
  it("o_sailor", "ot", "세일러복", 110, { t: "tee", c: "#fdfaf5", d: "" }),
  it("o_pajama", "ot", "달님 잠옷", 90, { t: "hoodie", c: "#c9a6e0", d: "" }),
  it("o_knit", "ot", "눈꽃 스웨터", 110, { t: "hoodie", c: "#c93a34", d: "" }),
  it("o_denim", "ot", "청재킷", 140, { t: "hoodie", c: "#7fa8d6", d: "" }),
  it("o_puffer", "ot", "포근 패딩", 150, { t: "hoodie", c: "#7fb0e2", d: "" }),
  it("o_trench", "ot", "꼬마 탐정 코트", 160, { t: "hoodie", c: "#e3bd8c", d: "" }),
  it("o_school", "ot", "체크 교복 원피스", 110, { t: "dress", c: "#3a3f7a", d: "" }),
  it("o_hanboy", "ot", "도령 한복", 160, { t: "hanbok", c: "#8fb8cf", d: "" }),
  it("o_chef", "ot", "요리사 옷", 130, { t: "fire", c: "#fbfaf8", d: "" }),
  it("o_dobok", "ot", "태권도복", 130, { t: "fire", c: "#faf6ee", d: "" }),
  it("o_doctor", "ot", "의사 가운", 150, { t: "fire", c: "#fcfcfe", d: "" }),
  it("o_police", "ot", "경찰관 옷", 160, { t: "fire", c: "#8fbcf2", d: "" }),
  it("o_pilot", "ot", "비행기 조종사 옷", 170, { t: "fire", c: "#243a7c", d: "" }),
  it("o_pirate", "ot", "꼬마 해적 옷", 180, { t: "fire", c: "#d63a34", d: "" }),
  it("o_dinosuit", "ot", "공룡 변신 옷", 220, { t: "fire", c: "#0c6f86", d: "" }),
  it("o_knight", "ot", "꼬마 기사 옷", 240, { t: "fire", c: "#2450b8", d: "" }),
  it("o_denimskirt", "ot", "데이지 멜빵치마", 90, { t: "dress", c: "#6f97bf", d: "" }),
  it("o_bee", "ot", "꿀벌 원피스", 130, { t: "dress", c: "#f6c65a", d: "" }),
  it("o_strawdress", "ot", "딸기 원피스", 130, { t: "dress", c: "#cf3a35", d: "" }),
  it("o_rainskirt", "ot", "무지개 샤랄라 치마", 160, { t: "dress", c: "#f3b0c8", d: "" }),
  it("o_coatdress", "ot", "겨울 코트 원피스", 170, { t: "dress", c: "#d4707f", d: "" }),
  it("o_mermaid", "ot", "바다 인어 치마", 200, { t: "dress", c: "#6fb1e6", d: "" }),
  it("o_magician", "ot", "꼬마 마법사 치마", 240, { t: "dress", c: "#5b2a8c", d: "" }),
  ...(HERO_OPEN ? HERO : []),
  // 화장 6
  it("m_blush", "bl", "볼터치", 70, 1), it("m_lip", "lp", "립스틱", 90, 1),
  it("m_shadow", "sd", "보라 아이섀도", 90, "#c9a0ff"), it("m_shpink", "sd", "분홍 아이섀도", 90, "#ff9ec7"),
  it("m_shblue", "sd", "파랑 아이섀도", 90, "#7fd1ff"), it("m_glitter", "sp", "반짝이 볼", 80, 1),
  it("m_heart", "sp", "하트 스티커", 80, "heart"), it("m_star", "sp", "별 스티커", 80, "star"),
  // 얼굴: 얼굴형 5 · 눈 6 · 입 5 (아무것도 안 입으면 동그란 얼굴·동글 눈·방긋 입)
  it("f_oval", "fs", "계란형 얼굴", 60, "oval"), it("f_chubby", "fs", "통통 볼 얼굴", 60, "chubby"),
  it("f_vline", "fs", "갸름한 얼굴", 80, "vline"), it("f_square", "fs", "네모 얼굴", 60, "square"),
  it("f_wide", "fs", "넓적 얼굴", 60, "wide"),
  it("y_smile", "ey", "웃는 눈", 60, "smile"), it("y_big", "ey", "왕방울 눈", 80, "big"),
  it("y_star", "ey", "반짝 별 눈", 100, "star"), it("y_wink", "ey", "윙크 눈", 80, "wink"),
  it("y_heart", "ey", "하트 눈", 100, "heart"), it("y_cat", "ey", "고양이 눈", 80, "cat"),
  it("u_grin", "mo", "활짝 웃는 입", 60, "grin"), it("u_tongue", "mo", "메롱 입", 70, "tongue"),
  it("u_o", "mo", "오! 놀란 입", 60, "o"), it("u_cat", "mo", "고양이 입", 70, "cat"),
  it("u_bunny", "mo", "토끼 이빨", 80, "bunny"),
  // 모자 4
  it("t_cap", "ht", "야구모자", 90, "cap"), it("t_magic", "ht", "마술 모자", 100, "tophat"),
  it("t_straw", "ht", "밀짚모자", 100, "strawhat"), it("t_grad", "ht", "졸업 모자", 110, "gradcap"),
  it("t_beanie", "ht", "털모자", 90, "beanie"), it("t_bunny", "ht", "토끼 머리띠", 80, "bunnyband"),
  it("t_cat", "ht", "고양이 머리띠", 80, "catband"), it("t_dino", "ht", "공룡 모자", 150, "dinohat"),
  it("t_fire", "ht", "소방관 헬멧", 200, "fire"), it("t_helmet", "ht", "우주 헬멧", 220, "helmet"),
  // 🎩 새 모자 8
  it("t_gray", "ht", "포근 비니", 90, "gray"), it("t_bucket", "ht", "벙거지 모자", 100, "bucket"), it("t_bearb", "ht", "곰돌이 비니", 110, "bearb"), it("t_beret", "ht", "화가 베레모", 110, "beret"),
  it("t_rainb", "ht", "무지개 비니", 130, "rainb"), it("t_flap", "ht", "귀달이 털모자", 150, "flap"), it("t_pilot", "ht", "비행사 모자", 230, "pilot"), it("t_wizard", "ht", "별빛 마법사 모자", 260, "wizard"),
  // 머리핀 7
  it("p_ribbon", "pn", "리본 핀", 60, "bow"), it("p_flower", "pn", "꽃 핀", 60, "flower"),
  it("p_star", "pn", "별 핀", 60, "star"), it("p_heart", "pn", "하트 핀", 60, "heart"),
  it("p_bfly", "pn", "나비 핀", 60, "butterfly"), it("p_berry", "pn", "딸기 핀", 60, "strawberry"),
  it("p_rainbow", "pn", "무지개 핀", 70, "rainbow"),
  // 안경 3 · 왕관
  it("a_glass", "ac", "안경", 80, "g"), it("a_sun", "ac", "선글라스", 100, "s"), it("a_heart", "ac", "하트 안경", 100, "h"),
  it("a_round", "ac", "금테 안경", 90, "r"),
  // 🤿 물안경 · 스키 고글 · 스쿠버 마스크(입에 무는 숨대롱)
  it("a_swim", "ac", "수영 물안경", 100, "swim"), it("a_ski", "ac", "스키 고글", 150, "ski"), it("a_scuba", "ac", "스쿠버 마스크", 180, "scuba"),
  it("a_crown", "cr", "왕관", 250, 1),
  // 가방 2
  it("b_pack", "bg", "책가방", 100, "backpack"), it("b_bag", "bg", "예쁜 가방", 100, "handbag"),
  // 👜 새 가방 7(손에 들어요)
  it("b_star", "bg", "별 토트백", 80, "star"), it("b_lunch", "bg", "소풍 바구니", 100, "lunch"), it("b_berry", "bg", "딸기 가방", 100, "berry"), it("b_doctor", "bg", "의사 선생님 가방", 100, "doctor"),
  it("b_bear", "bg", "곰돌이 가방", 130, "bear"), it("b_explorer", "bg", "탐험가 가방", 150, "explorer"), it("b_moon", "bg", "달빛 보석 가방", 240, "moon"),
  // 신발 5
  it("s_white", "sh", "흰 운동화", 70, { t: "sneaker", c: "#ffffff" }),
  it("s_red", "sh", "빨강 운동화", 70, { t: "sneaker", c: "#e63946" }),
  it("s_blue", "sh", "파랑 운동화", 70, { t: "sneaker", c: "#3a86ff" }),
  it("s_pink", "sh", "분홍 구두", 80, { t: "shoe", c: "#ff8fb8" }),
  it("s_boot", "sh", "노랑 장화", 80, { t: "boot", c: "#ffd23f" }),
  it("s_astro", "sh", "우주 부츠", 220, { t: "boot", c: "#e8eef8" }),
  // 👟 새 신발 7
  it("s_soccer", "sh", "축구화", 90, { t: "sneaker", c: "#e8413f" }), it("s_dino", "sh", "공룡 운동화", 100, { t: "sneaker", c: "#17636b" }), it("s_ballet", "sh", "발레 슈즈", 100, { t: "shoe", c: "#f3b6c6" }),
  it("s_fur", "sh", "포근 털부츠", 110, { t: "boot", c: "#a9682f" }), it("s_light", "sh", "번쩍번쩍 운동화", 150, { t: "sneaker", c: "#1f55c4" }),
  it("s_fins", "sh", "첨벙첨벙 오리발", 140, { t: "boot", c: "#45c9b8" }),
  it("s_glass", "sh", "반짝 유리 구두", 240, { t: "shoe", c: "#a9d2f5" }), it("s_rocket", "sh", "로켓 부츠", 260, { t: "boot", c: "#d3d8e0" }),
  // 망토 3
  it("k_red", "cp", "빨강 망토", 150, "#e63946"), it("k_blue", "cp", "파랑 망토", 150, "#3a86ff"),
  it("k_purple", "cp", "보라 망토", 150, "#9b6bff"),
  // 인형 10
  it("d_bear", "dl", "곰 인형", 80, "bear"), it("d_bunny", "dl", "토끼 인형", 80, "bunny"),
  it("d_uni", "dl", "유니콘 인형", 180, "unicorn"), it("d_robot", "dl", "로봇 장난감", 110, "robot"),
  it("d_dino", "dl", "공룡 장난감", 110, "dino"), it("d_car", "dl", "자동차 장난감", 80, "car"),
  it("d_fairy", "dl", "요정 인형", 160, "fairy"), it("d_princess", "dl", "공주 인형", 180, "princess"),
  it("d_cat", "dl", "고양이 인형", 90, "cat"), it("d_rocket", "dl", "우주선 장난감", 130, "rocket"),
  // 39단계: Pu언니(애착인형으로 만든 오리지널 캐릭터) — 인형 칸의 Pu언니 묶음
  it("d_pu_basic", "dl", "Pu언니", 80, "pu-basic"), it("d_pu_wave", "dl", "인사하는 Pu언니", 90, "pu-wave"), it("d_pu_laugh", "dl", "깔깔 Pu언니", 100, "pu-laugh"), it("d_pu_surprise", "dl", "깜짝 Pu언니", 110, "pu-surprise"), it("d_pu_heart", "dl", "하트 Pu언니", 130, "pu-heart"), it("d_pu_rain", "dl", "비 오는 날 Pu언니", 150, "pu-rain"), it("d_pu_flower", "dl", "꽃밭 Pu언니", 150, "pu-flower"), it("d_pu_swim", "dl", "물놀이 Pu언니", 150, "pu-swim"), it("d_pu_cook", "dl", "요리사 Pu언니", 160, "pu-cook"), it("d_pu_sleepy", "dl", "잠꾸러기 Pu언니", 160, "pu-sleepy"), it("d_pu_birthday", "dl", "생일 Pu언니", 200, "pu-birthday"), it("d_pu_ballet", "dl", "발레리나 Pu언니", 220, "pu-ballet"), it("d_pu_dancer", "dl", "댄서 Pu언니", 240, "pu-dancer"),
  // 동물 친구 5
  it("e_puppy", "pe", "강아지", 150, "puppy"), it("e_kitty", "pe", "고양이", 150, "kitty"),
  it("e_bunny", "pe", "토끼", 150, "bunny"), it("e_chick", "pe", "병아리", 100, "chick"),
  it("e_dragon", "pe", "아기 용", 300, "dragon"),
  // 🐱 코로(우리 집 고양이): 스티커 그림(art/stickers/r1~r8)을 그대로 써요
  it("e_ko1", "pe", "코로", 80, "ko1"), it("e_ko2", "pe", "안녕 코로", 160, "ko2"), it("e_ko3", "pe", "깔깔 코로", 170, "ko3"), it("e_ko4", "pe", "하트 코로", 180, "ko4"),
  it("e_ko5", "pe", "잠꾸러기 코로", 200, "ko5"), it("e_ko6", "pe", "생선 코로", 200, "ko6"), it("e_ko7", "pe", "박스 코로", 230, "ko7"), it("e_ko8", "pe", "생일 코로", 250, "ko8"),
  // 배경 5
  it("g_class", "sc", "교실", 100, "class"), it("g_forest", "sc", "숲속", 110, "forest"),
  it("g_sea", "sc", "바닷가", 150, "sea"), it("g_space", "sc", "우주", 200, "space"),
  it("g_castle", "sc", "공주님 성", 250, "castle"),
  // 계절 한정 7
  it("t_santa", "ht", "산타 모자", 120, "santa", "xmas"), it("t_deer", "ht", "루돌프 머리띠", 100, "deerband", "xmas"),
  it("o_santa", "ot", "산타 후드", 160, { t: "hoodie", c: "#d62839", d: "snowflake" }, "xmas"), it("g_snow", "sc", "눈 오는 마을", 150, "snow", "xmas"),
  it("o_hanbok", "ot", "색동 한복", 200, { t: "hanbok", c: "#ff6fa5", d: "" }, "newyear"), it("b_bok", "bg", "복주머니", 100, "bok", "newyear"),
  it("t_party", "ht", "고깔모자", 90, "party", "kids")
];

/** 👕 기본 옷: 처음부터 누구나 입을 수 있어요(값 0 · 모은 아이템 수와 보상 계산에는 넣지 않게 ITEMS 밖에 둬요).
 *  id는 서버가 기억하는 모양(글자_글자)이어야 해요 */
export const BASICS: Item[] = [
  it("o_basem", "ot", "기본 공룡 티셔츠", 0, { t: "tee", c: "#3a86ff", d: "dino" }),
  it("o_basef", "ot", "기본 하트 원피스", 0, { t: "dress", c: "#ff8fb8", d: "heart" })
];
export const isBasic = (id: string) => BASICS.some((i) => i.id === id);
/** 아무 옷도 고르지 않았을 때 입고 있는 기본 옷 */
export const basicOf = (g: "m" | "f") => (g === "f" ? "o_basef" : "o_basem");
export const IT: Record<string, Item> = Object.fromEntries([...ITEMS, ...BASICS].map((i) => [i.id, i]));

export const CATS: [string, Slot[]][] = [
  ["머리", ["hs", "hc"]],
  ["옷", ["ot"]],
  ["얼굴", ["fs", "ey", "mo"]],
  ["메이크업", ["bl", "lp", "sd", "sp"]],
  ["악세사리", ["ht", "pn", "cr", "ac"]], // 41단계: 모자·핀에 안경도(메이크업에서 옮겼어요)
  ["신발·가방", ["sh", "bg", "cp"]],
  ["인형", ["dl"]],
  ["동물 친구", ["pe"]],
  ["배경", ["sc"]]
];
/** 세트 탭 번호(CATS 다음) */
export const SET_TAB = CATS.length;

/** 등급: 1 기본 · 2 특별 · 3 전설 */
/** 등급 = 값(열리는 지도 단계는 src/game/unlock.ts): 기본 ~110P · 특별 120~210P · 전설 220P~ */
export const tierOf = (i: Item) => (i.price >= 220 ? 3 : i.price >= 120 ? 2 : 1);
export const TIER_NAME = ["", "기본", "특별", "전설"];

/** 세트: 모두 입으면 반짝이 효과 */
export interface ItemSet { id: string; name: string; items: string[]; line: string }
export const SETS: ItemSet[] = [
  { id: "princess", name: "공주 세트", items: ["o_gown", "a_crown", "s_pink", "d_princess"], line: "공주 세트 완성! 반짝반짝!" },
  { id: "astro", name: "우주비행사 세트", items: ["o_astro", "t_helmet", "s_astro", "d_rocket"], line: "우주비행사 출동! 3, 2, 1 발사!" },
  { id: "scuba", name: "스쿠버 세트", items: ["o_scuba", "a_scuba", "s_fins"], line: "스쿠버 출동! 바닷속으로 풍덩!" },
  { id: "dino", name: "공룡 세트", items: ["o_dino", "t_dino", "d_dino"], line: "크아앙! 공룡 세트 완성!" },
  { id: "fire", name: "소방관 세트", items: ["o_fire", "t_fire", "s_boot"], line: "소방관 출동! 안전은 내가 지킬게!" },
  { id: "fairy", name: "요정 세트", items: ["o_fairy", "p_bfly", "d_fairy"], line: "요정 세트 완성! 팔랑팔랑!" },
  { id: "xmas", name: "크리스마스 세트", items: ["t_santa", "o_santa", "g_snow"], line: "메리 크리스마스! 선물 나눠 주러 가자!" },
  { id: "newyear", name: "설날 세트", items: ["o_hanbok", "b_bok"], line: "새해 복 많이 받으세요!" }
];
/** 상점에 보이는 아이템: 계절 한정은 그 기간에만(이미 산 것은 언제나) */
/** 40단계: 없앤 아이템(상점에 안 나오고, 갖고 있어도 그리지 않아요) */
export const RETIRED = new Set(["b_pack"]);
export const inShop = (i: Item, own: string[], d = new Date()) => !RETIRED.has(i.id) && (!i.ss || i.ss === seasonOf(d) || own.includes(i.id));
/** 지금 입고 있는 세트 */
export function wornSets(eq: Record<string, string>): ItemSet[] {
  const on = new Set(Object.values(eq));
  return SETS.filter((s) => s.items.every((id) => on.has(id)));
}

/** 같이 쓸 수 없는 것: 머리를 누르는 모자·헬멧 ↔ 왕관 */
const NO_CROWN = new Set(["cap", "tophat", "strawhat", "gradcap", "beanie", "fire", "dinohat", "helmet", "santa", "gray", "bearb", "bucket", "beret", "rainb", "flap", "pilot", "wizard"]);
/** 숨대롱은 얼굴을 다 덮는 헬멧 · 공룡 모자 안에 들어가지 않아요 */
const FULL_HAT = new Set(["helmet", "dinohat"]);
export function conflicts(item: Item, eq: Record<string, string>): Slot[] {
  if (item.v === "scuba" && item.slot === "ac") { const h = IT[eq.ht]; return h && FULL_HAT.has(h.v) ? ["ht"] : []; }
  if (item.slot === "ht" && FULL_HAT.has(item.v) && eq.ac === "a_scuba") return ["ac", ...(NO_CROWN.has(item.v) && eq.cr ? ["cr" as Slot] : [])];
  if (item.slot === "cr") { const h = IT[eq.ht]; return h && NO_CROWN.has(h.v) ? ["ht"] : []; }
  if (item.slot === "ht" && NO_CROWN.has(item.v)) return ["cr"];
  return [];
}
/** ☁️ 서버(Apps Script)는 입은 아이템을 '글자_글자' 모양만 기억해요(d_pu_basic · e_ko1 은 버려져요).
 *  보낼 때 받아 주는 이름으로 바꾸고(packEq), 불러올 때 되돌려요(unpackId) */
export const packId = (id: string) => /^[a-z]_[a-z]+$/.test(id) ? id : id.slice(0, 2) + id.slice(2).replace(/_/g, "zz").replace(/\d/g, (n) => "zx" + "abcdefghij"[+n]);
export const packEq = (eq: Record<string, string>) => Object.fromEntries(Object.entries(eq).map(([s, id]) => [s, packId(id)]));
const PACKED: Record<string, string> = Object.fromEntries(Object.keys(IT).map((id) => [packId(id), id]));
export const unpackId = (id: string) => (IT[id] ? id : PACKED[id] || id);
/** 입기(같이 못 쓰는 것은 벗어요) */
export function equip(eq: Record<string, string>, item: Item) {
  for (const s of conflicts(item, eq)) delete eq[s];
  eq[item.slot] = item.id;
}

/** 상점 써 보기: 지금까지 써 본 것(tr)과 방금 보던 것(cur) 가운데, 새로 누른 것(next)과 같이 쓸 수 있는 것만 남겨요 */
export function keepTries(tr: string[], cur: string | null, next: string): string[] {
  const n = IT[next], off = cur === next; // 같은 것을 또 누르면 그것만 벗어요
  const all = [...tr, ...(cur && !off ? [cur] : [])].filter((x, i, L) => IT[x] && x !== next && L.indexOf(x) === i);
  if (!n || off) return all;
  const out = new Set([n.slot, ...conflicts(n, Object.fromEntries(all.map((x) => [IT[x].slot, x])))]);
  return all.filter((x) => !out.has(IT[x].slot));
}

/** 옷 색깔 견본 11가지 */
export const PAL = ["#ff6fa5", "#ffb3d1", "#ffd23f", "#ff9f1c", "#ef476f", "#4cc9f0", "#3a86ff", "#52b788", "#9b6bff", "#ffffff", "#2b2d42"];

export const SK = ["#ffe0c8", "#f7d0ae", "#fbd5bd"];

/** 처음 모습: 성별마다 모두 같아요 */
export const BASE: Record<"m" | "f", Look> = {
  m: { sk: SK[1], hs: "short", hc: "#2b2018", ot: "tee", oc: "#3a86ff", dc: "dino", st: "sneaker", sh: "#3a86ff" },
  f: { sk: SK[0], hs: "long", hc: "#4a3426", ot: "dress", oc: "#ff8fb8", dc: "heart", st: "shoe", sh: "#ff8fb8" }
};

export function applyItem(c: Look, item: Item) {
  if (RETIRED.has(item.id)) return; // 책가방은 없앴어요
  const v = item.v;
  switch (item.slot) {
    case "ot": c.ot = v.t; c.oc = v.c; c.dc = v.d; c.oi = isBasic(item.id) ? undefined : item.id; break; // 기본 옷은 처음 모습과 똑같이
    case "sh": c.st = v.t; c.sh = v.c; break;
    default: (c as any)[item.slot] = v;
  }
}
