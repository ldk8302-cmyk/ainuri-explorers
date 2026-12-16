/** 상점 아이템. id 는 이전 버전과 같아서 기존 보유 기록(own)이 그대로 이어져요. */
export type Slot =
  | "hs" | "hc" | "ot" | "bl" | "lp" | "sd" | "sp"
  | "ht" | "pn" | "ac" | "cr" | "bg" | "sh" | "cp" | "dl";

export interface Look {
  sk: string; // 피부
  hs: string; // 머리 모양
  hc: string; // 머리색
  ot: string; // 옷 종류 tee|sport|hoodie|dress|gown
  oc: string; // 옷 색
  dc: string; // 옷 무늬(아이콘 이름)
  st: string; // 신발 종류 sneaker|shoe|boot
  sh: string; // 신발 색
  bl?: number; lp?: number; sd?: string; sp?: number;
  ht?: string; pn?: string; ac?: string; cr?: number; bg?: string; cp?: string; dl?: string;
}

export interface Item { id: string; slot: Slot; name: string; price: number; v: any }

const it = (id: string, slot: Slot, name: string, price: number, v: any): Item => ({ id, slot, name, price, v });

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
  it("o_ball", "ot", "축구복", 120, { t: "sport", c: "#3a86ff", d: "soccer" }),
  it("o_sport", "ot", "체육복", 120, { t: "sport", c: "#52b788", d: "" }),
  it("o_hood", "ot", "후드티", 120, { t: "hoodie", c: "#52b788", d: "" }),
  it("o_rain", "ot", "무지개 후드", 150, { t: "hoodie", c: "#ffffff", d: "rainbow" }),
  it("o_bear", "ot", "곰돌이 후드", 150, { t: "hoodie", c: "#c8864b", d: "bear" }),
  it("o_dress", "ot", "분홍 원피스", 150, { t: "dress", c: "#ff8fb8", d: "" }),
  it("o_heart", "ot", "하트 원피스", 170, { t: "dress", c: "#ff6fa5", d: "heart" }),
  it("o_flower", "ot", "꽃 원피스", 170, { t: "dress", c: "#ffd23f", d: "flower" }),
  it("o_gown", "ot", "핑크 공주 드레스", 300, { t: "gown", c: "#ff8fc8", d: "crown" }),
  it("o_ice", "ot", "얼음 공주 드레스", 300, { t: "gown", c: "#6ec6ff", d: "snowflake" }),
  it("o_star", "ot", "별빛 드레스", 300, { t: "gown", c: "#9b6bff", d: "star" }),
  // 화장 6
  it("m_blush", "bl", "볼터치", 70, 1), it("m_lip", "lp", "립스틱", 90, 1),
  it("m_shadow", "sd", "보라 아이섀도", 90, "#c9a0ff"), it("m_shpink", "sd", "분홍 아이섀도", 90, "#ff9ec7"),
  it("m_shblue", "sd", "파랑 아이섀도", 90, "#7fd1ff"), it("m_glitter", "sp", "반짝이 볼", 80, 1),
  // 모자 4
  it("t_cap", "ht", "야구모자", 90, "cap"), it("t_magic", "ht", "마술 모자", 100, "tophat"),
  it("t_straw", "ht", "밀짚모자", 100, "strawhat"), it("t_grad", "ht", "졸업 모자", 120, "gradcap"),
  // 머리핀 7
  it("p_ribbon", "pn", "리본 핀", 60, "bow"), it("p_flower", "pn", "꽃 핀", 60, "flower"),
  it("p_star", "pn", "별 핀", 60, "star"), it("p_heart", "pn", "하트 핀", 60, "heart"),
  it("p_bfly", "pn", "나비 핀", 60, "butterfly"), it("p_berry", "pn", "딸기 핀", 60, "strawberry"),
  it("p_rainbow", "pn", "무지개 핀", 70, "rainbow"),
  // 안경 3 · 왕관
  it("a_glass", "ac", "안경", 80, "g"), it("a_sun", "ac", "선글라스", 100, "s"), it("a_heart", "ac", "하트 안경", 100, "h"),
  it("a_crown", "cr", "왕관", 250, 1),
  // 가방 2
  it("b_pack", "bg", "책가방", 100, "backpack"), it("b_bag", "bg", "예쁜 가방", 100, "handbag"),
  // 신발 5
  it("s_white", "sh", "흰 운동화", 70, { t: "sneaker", c: "#ffffff" }),
  it("s_red", "sh", "빨강 운동화", 70, { t: "sneaker", c: "#e63946" }),
  it("s_blue", "sh", "파랑 운동화", 70, { t: "sneaker", c: "#3a86ff" }),
  it("s_pink", "sh", "분홍 구두", 80, { t: "shoe", c: "#ff8fb8" }),
  it("s_boot", "sh", "노랑 장화", 80, { t: "boot", c: "#ffd23f" }),
  // 망토 3
  it("k_red", "cp", "빨강 망토", 150, "#e63946"), it("k_blue", "cp", "파랑 망토", 150, "#3a86ff"),
  it("k_purple", "cp", "보라 망토", 150, "#9b6bff"),
  // 인형 10
  it("d_bear", "dl", "곰 인형", 120, "bear"), it("d_bunny", "dl", "토끼 인형", 120, "bunny"),
  it("d_uni", "dl", "유니콘 인형", 180, "unicorn"), it("d_robot", "dl", "로봇 장난감", 150, "robot"),
  it("d_dino", "dl", "공룡 장난감", 150, "dino"), it("d_car", "dl", "자동차 장난감", 120, "car"),
  it("d_fairy", "dl", "요정 인형", 160, "fairy"), it("d_princess", "dl", "공주 인형", 180, "princess"),
  it("d_cat", "dl", "고양이 인형", 120, "cat"), it("d_rocket", "dl", "우주선 장난감", 150, "rocket")
];

export const IT: Record<string, Item> = Object.fromEntries(ITEMS.map((i) => [i.id, i]));

export const CATS: [string, Slot[]][] = [
  ["머리", ["hs", "hc"]],
  ["옷", ["ot"]],
  ["화장", ["bl", "lp", "sd", "sp"]],
  ["모자·소품", ["ht", "pn", "ac", "cr", "bg"]],
  ["신발·망토", ["sh", "cp"]],
  ["인형", ["dl"]]
];

/** 옷 색깔 견본 11가지 */
export const PAL = ["#ff6fa5", "#ffb3d1", "#ffd23f", "#ff9f1c", "#ef476f", "#4cc9f0", "#3a86ff", "#52b788", "#9b6bff", "#ffffff", "#2b2d42"];

export const SK = ["#ffe0c8", "#f7d0ae", "#fbd5bd"];

/** 처음 모습: 성별마다 모두 같아요 */
export const BASE: Record<"m" | "f", Look> = {
  m: { sk: SK[1], hs: "short", hc: "#2b2018", ot: "tee", oc: "#3a86ff", dc: "dino", st: "sneaker", sh: "#3a86ff" },
  f: { sk: SK[0], hs: "long", hc: "#4a3426", ot: "dress", oc: "#ff8fb8", dc: "heart", st: "shoe", sh: "#ff8fb8" }
};

export function applyItem(c: Look, item: Item) {
  const v = item.v;
  switch (item.slot) {
    case "ot": c.ot = v.t; c.oc = v.c; c.dc = v.d; break;
    case "sh": c.st = v.t; c.sh = v.c; break;
    default: (c as any)[item.slot] = v;
  }
}
