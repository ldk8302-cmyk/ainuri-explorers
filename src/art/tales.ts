/**
 * 📖 명작·옛이야기 그림: 이야기마다 장면 3장(처음 · 가운데 · 끝)
 * - 사람은 아바타 그림(av)을 그대로 써서 앱의 캐릭터와 같은 모습이에요
 * - 이야기에만 나오는 소품(호박 마차·유리 구두·요술 램프·박·도깨비 …)은 PROPS에 따로 그려요
 *   (놀이 상자의 그림 놀이에는 섞이지 않게 TOYS와 나눠 두었어요)
 */
import { av } from "./avatar";
import { pen, TOYS, toyAt, INK } from "./toy";
import { BOOKS, type Spot, type Book } from "./storybook";
import { SK, type Look } from "../data/items";
const { P, C, E, R, S, T, DZ, BL, SH, GR, EY, EC, SM, star5 } = pen;

// ───────── 소품 ─────────
interface Prop { n: string; pal: string[][]; d: (c: string[]) => string }
const axe = (c: string[]) =>
  GR(50, 95, 26) + T("M30 92L66 22", "#b07a45", 5) + P("M58 14Q80 6 90 22Q84 40 66 40Q70 28 58 14Z", c[0], 3) + S("M64 18Q72 24 70 34", 1.8) +
  SH(78, 18, 5, 2.4) + (c[1] ? DZ(P(star5(86, 40, 6, 2.6), c[1], 1.4)) : "");
export const PROPS: Record<string, Prop> = {
  tiger: { n: "호랑이", pal: [["#ffa94d", "#3d3355", "#fff3e0"]], d: (c) =>
    GR() + T("M68 84Q90 84 88 64", c[0], 4) + S("M80 84l2 -6M86 76l-5 -3", 2) + E(50, 80, 20, 13, c[0]) + S("M42 70l3 8M50 68v9M58 70l-3 8", 2.4) +
    E(39, 92, 7, 4, c[0]) + E(61, 92, 7, 4, c[0]) + C(31, 26, 7.5, c[0]) + C(69, 26, 7.5, c[0]) + C(31, 26, 3.5, c[2], 1.6) + C(69, 26, 3.5, c[2], 1.6) +
    C(50, 45, 22, c[0]) + S("M50 24v8M44 25l2 6M56 25l-2 6M29 40l7 2M29 47l7 0M71 40l-7 2M71 47l-7 0", 2.4) + E(50, 54, 10, 7, c[2], 2) +
    P("M46.6 50h6.8l-3.4 3.6z", INK, 1.2) + S("M50 54v1.6M46 57q4 3 8 0", 1.8) + EY(42, 42) + EY(58, 42) + BL(36, 51) + BL(64, 51) },
  wolf: { n: "늑대", pal: [["#9aa5b8", "#e9ecef", "#3d3355"]], d: (c) =>
    GR() + P("M66 86Q96 80 88 50Q80 66 64 70Z", c[0]) + E(48, 78, 18, 14, c[0]) + E(48, 82, 9, 9, c[1], 2) + E(39, 92, 7, 4, c[0]) + E(57, 92, 7, 4, c[0]) +
    P("M24 32L28 8L42 24Z", c[0]) + P("M76 32L72 8L58 24Z", c[0]) + P("M28 26L30 15L36 24Z", "#ffc2d1", 1.6) + P("M72 26L70 15L64 24Z", "#ffc2d1", 1.6) +
    P("M22 36Q24 18 50 18Q76 18 78 36Q80 54 62 60L56 68Q50 72 44 68L38 60Q20 54 22 36Z", c[0]) + P("M36 50Q50 44 64 50Q62 66 50 68Q38 66 36 50Z", c[1], 2.2) +
    E(50, 52, 5, 3.6, c[2], 0) + S("M50 56v3M45 61q5 3 10 0", 1.8) + EY(40, 38) + EY(60, 38) + S("M34 31l9 3M66 31l-9 3", 2.2) },
  pumpkin: { n: "호박", pal: [["#ff9f1c", "#52b788"]], d: (c) =>
    GR(50, 92, 34) + E(50, 62, 38, 30, c[0]) + E(50, 62, 22, 30, c[0], 2.4) + E(50, 62, 7, 30, c[0], 2.4) + T("M50 34Q48 22 56 16", c[1], 4) +
    P("M56 22Q70 14 74 24Q64 30 56 22Z", c[1], 2.2) + SH(30, 50, 7, 3) },
  coach: { n: "호박 마차", pal: [["#ff9f1c", "#ffd23f", "#e3f6ff"]], d: (c) =>
    GR(50, 95, 42) + C(26, 82, 11, "#fff", 3) + C(74, 82, 11, "#fff", 3) + C(26, 82, 3.6, c[1], 2) + C(74, 82, 3.6, c[1], 2) +
    S("M26 71v22M15 82h22M74 71v22M63 82h22", 1.6) + E(50, 52, 40, 28, c[0]) + E(50, 52, 24, 28, c[0], 2.2) + E(50, 54, 12, 14, c[2], 2.6) +
    S("M50 40v28M38 54h24", 1.8) + P("M42 24Q50 12 58 24Z", c[1], 2.4) + C(50, 13, 3.4, c[1], 2) + SH(26, 42, 7, 3) },
  slipper: { n: "유리 구두", pal: [["#cfefff", "#ffffff", "#8ecae6"]], d: (c) =>
    GR(50, 90, 36) + P("M14 74Q12 58 28 56Q44 56 56 46Q70 38 78 46L84 74Q84 84 72 84H24Q14 84 14 74Z", c[0]) + P("M72 84L78 96H84L80 84Z", c[2], 2.4) +
    P("M22 62Q40 66 56 52", "none", 2) + DZ(`<path d="M30 70Q48 72 66 58" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>`) +
    DZ(P(star5(70, 30, 7, 2.6), "#ffd23f", 1.4)) + DZ(P(star5(26, 40, 5, 2), "#ffd23f", 1.2)) + SH(62, 56, 6, 2.4) },
  lamp: { n: "요술 램프", pal: [["#ffc93c", "#e09f1f"]], d: (c) =>
    GR(50, 90, 36) + P("M30 84H70L64 76H36Z", c[1], 2.6) + P("M16 54Q14 40 22 42Q30 46 34 56Z", c[0], 2.6) + E(50, 62, 26, 15, c[0]) +
    P("M72 58Q88 50 96 38Q94 52 80 66Z", c[0], 2.6) + P("M40 48Q50 34 60 48Z", c[0], 2.6) + C(50, 34, 4, c[1], 2) + S("M30 64Q50 72 70 64", 1.8) + SH(38, 56, 7, 3) +
    DZ(`<path d="M96 30q4 -6 0 -12M90 28q3 -4 0 -8" stroke="#c8a2ff" stroke-width="2.4" fill="none" stroke-linecap="round"/>`) },
  genie: { n: "램프의 요정", pal: [["#b9a3ff", "#ffd23f", "#ff8fab"]], d: (c) =>
    P("M40 74Q30 90 46 96Q60 98 64 88Q54 90 52 82Q62 76 58 66Z", c[0], 2.6) + P("M30 52Q50 40 70 52L64 76Q50 82 36 76Z", c[0]) +
    E(24, 62, 7, 12, c[0], 2.6, 30) + E(76, 62, 7, 12, c[0], 2.6, -30) + S("M34 60Q50 70 66 60", 2.2) + C(50, 34, 17, c[0]) +
    P("M32 28Q34 10 50 10Q66 10 68 28Q50 22 32 28Z", c[2], 2.6) + C(50, 22, 3.4, c[1], 1.8) + P("M50 10q4 -8 10 -6", "none", 2.2) +
    EC(43, 34) + EC(57, 34) + SM(50, 41, 4) + BL(38, 40) + BL(62, 40) + C(31, 38, 2.4, c[1], 1.4) + C(69, 38, 2.4, c[1], 1.4) +
    DZ(P(star5(84, 20, 6, 2.4), c[1], 1.4)) + DZ(P(star5(14, 30, 4.4, 1.8), c[1], 1.2)) },
  mirror: { n: "요술 거울", pal: [["#ffd23f", "#dff3ff", "#c8a2ff"]], d: (c) =>
    GR(50, 95, 22) + R(44, 78, 12, 14, c[0], 3, 2.6) + E(50, 46, 28, 34, c[0]) + E(50, 46, 21, 27, c[1], 2.4) +
    DZ(`<path d="M38 30Q44 22 52 22M36 40Q38 36 40 34" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/>`) +
    C(50, 10, 4, c[2], 2) + C(24, 46, 3, c[2], 1.8) + C(76, 46, 3, c[2], 1.8) + EC(43, 48, 3) + EC(57, 48, 3) + SM(50, 56, 3) },
  axeiron: { n: "쇠도끼", pal: [["#9aa5b8", ""]], d: axe },
  axegold: { n: "금도끼", pal: [["#ffd23f", "#fff3b0"]], d: axe },
  axesilver: { n: "은도끼", pal: [["#e9ecef", "#ffffff"]], d: axe },
  gourd: { n: "박", pal: [["#f4f9e9", "#74c69d"]], d: (c) =>
    GR(50, 94, 34) + T("M50 30Q52 18 62 14", c[1], 3.4) + P("M62 16Q76 8 80 20Q70 26 62 16Z", c[1], 2.2) + E(50, 62, 36, 30, c[0]) +
    S("M26 50Q30 66 28 80M74 50Q70 66 72 80", 1.8) + SH(34, 48, 8, 3.4) },
  gourdgold: { n: "금은보화 박", pal: [["#f4f9e9", "#ffd23f", "#e9ecef"]], d: (c) =>
    GR(50, 94, 40) + P("M14 60Q14 92 50 92Q86 92 86 60Z", c[0]) + E(50, 60, 36, 9, "#fffdf2", 2.6) +
    C(38, 52, 7, c[1], 2.4) + C(52, 48, 7, c[1], 2.4) + C(64, 54, 6, c[2], 2.4) + C(46, 40, 6, c[1], 2.4) + P("M58 36l6 -10l6 10l-6 6z", "#ff8fab", 2.2) +
    S("M38 49v6M52 45v6M46 37v6", 1.6) + DZ(P(star5(22, 30, 6, 2.4), c[1], 1.4)) + DZ(P(star5(82, 30, 7, 2.8), c[1], 1.4)) + DZ(P(star5(52, 18, 5, 2), c[1], 1.2)) },
  swallow: { n: "제비", pal: [["#2b3a67", "#ffffff", "#ff6b6b"]], d: (c) =>
    GR(50, 95, 22) + P("M66 58L96 70L86 60L98 52Z", c[0], 2.4) + E(50, 56, 26, 20, c[0]) + E(46, 64, 15, 11, c[1], 2.2) +
    P("M54 50Q74 32 86 44Q74 60 56 62Z", c[0], 2.4) + C(34, 46, 15, c[0]) + E(30, 56, 6, 4, c[2], 1.6) + P("M18 44L8 47L18 50Z", "#ffd166", 2) +
    EY(30, 42) + BL(26, 50, 3, 2) + T("M44 74v12M52 74v12", "#ffb703", 2) + SH(36, 38, 5, 2.4) },
  goblin: { n: "도깨비", pal: [["#7ed6a5", "#ffd23f", "#ff9f1c"]], d: (c) =>
    GR() + T("M78 82L90 46", "#b07a45", 6) + C(91, 42, 7, "#b07a45", 2.6) + S("M88 38l2 2M93 44l2 -1", 1.6) +
    P("M32 66H68L72 90H28Z", c[2]) + S("M38 72l4 6M50 70l-3 8M60 72l3 6", 2.4) + E(38, 92, 7, 4, c[0]) + E(62, 92, 7, 4, c[0]) +
    C(50, 42, 24, c[0]) + P("M44 20L50 4L56 20Z", c[1], 2.4) + P("M26 38Q14 34 18 26Q26 28 30 32Z", c[0], 2.4) + P("M74 38Q86 34 82 26Q74 28 70 32Z", c[0], 2.4) +
    P("M30 30Q40 22 50 28Q60 22 70 30Q60 26 50 32Q40 26 30 30Z", "#3d3355", 1.6) + EY(41, 40, 4) + EY(59, 40, 4) +
    P("M40 52Q50 62 60 52Z", "#fff", 2.2) + P("M44 52v3l2 -3M56 52v3l-2 -3", "#fff", 1.2) + BL(33, 50) + BL(67, 50) },
  jar: { n: "항아리", pal: [["#a0673a", "#d9a066"]], d: (c) =>
    GR(50, 95, 30) + P("M34 18H66V26Q86 36 84 60Q82 88 50 92Q18 88 16 60Q14 36 34 26Z", c[0]) + E(50, 20, 17, 4.6, c[1], 2.4) +
    S("M22 50Q50 58 78 50", 1.8) + SH(30, 42, 6, 3) },
  jarhole: { n: "밑 빠진 독", pal: [["#a0673a", "#d9a066", "#8ecae6"]], d: (c) =>
    GR(50, 95, 30) + P("M34 18H66V26Q86 36 84 60Q82 88 50 92Q18 88 16 60Q14 36 34 26Z", c[0]) + E(50, 20, 17, 4.6, c[1], 2.4) +
    P("M44 74L50 66L57 73L52 82L46 81Z", "#3d3355", 1.8) + P("M48 84q-2 6 1 9q3 -3 1 -9z", c[2], 1.4) + P("M56 86q-2 5 1 7q3 -2 1 -7z", c[2], 1.4) + SH(30, 42, 6, 3) },
  toad: { n: "두꺼비", pal: [["#b5894f", "#efd9b0", "#8a6638"]], d: (c) => TOYS.frog.d(c) + DZ(C(36, 76, 2.4, c[2], 0)) + DZ(C(62, 72, 2, c[2], 0)) + DZ(C(56, 82, 2.4, c[2], 0)) },
  goldegg: { n: "황금 알", pal: [["#ffd23f", "#fff3b0"]], d: (c) => TOYS.egg.d(c) + DZ(P(star5(76, 26, 7, 2.8), "#fff3b0", 1.4)) },
  beans: { n: "요술 콩", pal: [["#7ed957", "#c77dff", "#ffd23f"]], d: (c) =>
    GR(50, 86, 34) + E(30, 66, 13, 10, c[0], 2.6, -20) + E(56, 60, 13, 10, c[1], 2.6, 15) + E(72, 74, 12, 9, c[2], 2.6, -10) +
    SH(26, 62, 4, 2) + SH(52, 56, 4, 2) + SH(68, 70, 4, 2) + DZ(P(star5(44, 32, 7, 2.8), "#ffd23f", 1.4)) + DZ(P(star5(80, 40, 5, 2), "#ffd23f", 1.2)) },
  beanstalk: { n: "콩나무", pal: [["#52b788", "#95d5b2"]], d: (c) =>
    T("M50 100Q34 80 52 62Q70 44 48 26Q38 14 52 -2", c[0], 7) +
    [[40, 84, -30], [60, 70, 30], [40, 52, -30], [58, 36, 30], [42, 18, -30]].map(([x, y, r]) => E(x, y, 9, 5, c[1], 2.2, r)).join("") },
  hstraw: { n: "지푸라기 집", pal: [["#ffd97d", "#e9b949"]], d: (c) =>
    GR(50, 95, 40) + R(22, 50, 56, 42, c[0], 2) + S("M30 52v38M38 52v38M46 52v38M54 52v38M62 52v38M70 52v38", 1.2) + P("M12 54L50 18L88 54Z", c[1]) +
    S("M24 46l8 -4M40 34l8 -4M60 36l8 4M70 46l6 3", 1.4) + R(42, 70, 16, 22, "#c98b5a", 2, 2.4) },
  hstick: { n: "나무 집", pal: [["#c98b5a", "#a0673a"]], d: (c) =>
    GR(50, 95, 40) + R(22, 50, 56, 42, c[0], 2) + S("M22 60h56M22 70h56M22 80h56", 1.4) + P("M12 54L50 18L88 54Z", c[1]) +
    S("M18 50L50 22L82 50", 1.4) + R(42, 70, 16, 22, "#6d4423", 2, 2.4) + R(28, 58, 10, 9, "#bde0fe", 1, 2) },
  hbrick: { n: "벽돌집", pal: [["#e76f51", "#9d4edd"]], d: (c) =>
    GR(50, 95, 40) + R(66, 20, 10, 20, c[0], 1, 2.4) + R(22, 50, 56, 42, c[0], 2) +
    S("M22 58h56M22 66h56M22 74h56M22 82h56M32 50v8M50 50v8M68 50v8M40 58v8M60 58v8M32 66v8M68 66v8M40 74v8M60 74v8M32 82v10M68 82v10", 1.2) +
    P("M12 54L50 20L88 54Z", "#6d597a") + R(42, 70, 16, 22, "#ffd166", 2, 2.4) + C(54, 82, 1.6, INK, 0) + R(26, 58, 11, 10, "#bde0fe", 1, 2) + R(63, 58, 11, 10, "#bde0fe", 1, 2) },
  choga: { n: "초가집", pal: [["#fff3d6", "#e9c46a", "#a0673a"]], d: (c) =>
    GR(50, 95, 44) + R(16, 52, 68, 38, c[0], 2) + S("M16 62h68", 1.6) + R(24, 64, 14, 20, c[2], 1, 2.2) + R(46, 62, 16, 14, "#fff", 1, 2.2) +
    S("M54 62v14M46 69h16", 1.2) + R(66, 64, 12, 20, c[2], 1, 2.2) + R(10, 88, 80, 6, "#d9a066", 2, 2.2) +
    P("M4 56Q8 28 50 24Q92 28 96 56Q50 48 4 56Z", c[1]) + S("M14 46q8 -6 16 -2M40 38q8 -4 16 0M66 42q8 -2 14 4", 1.4) },
  rope: { n: "동아줄", pal: [["#e9c46a", "#b07a45"]], d: (c) =>
    T("M50 -4V96", c[0], 7) + Array.from({ length: 12 }, (_, i) => S(`M46 ${2 + i * 8}l8 5`, 1.6)).join("") + E(50, 2, 26, 8, "#ffffff", 2.4) + E(36, 0, 12, 7, "#ffffff", 2.4) + E(64, 0, 12, 7, "#ffffff", 2.4) },
  flag: { n: "결승 깃발", pal: [["#ff5c8a", "#ffd23f"]], d: (c) =>
    GR(50, 94, 20) + T("M34 92V12", "#b07a45", 4) + P("M36 14Q56 6 76 16Q66 26 76 38Q56 28 36 36Z", c[0], 2.6) + P(star5(54, 24, 6, 2.6), c[1], 1.4) },
  kshoe: { n: "꽃신", pal: [["#ff8fab", "#ffd23f", "#52b788"]], d: (c) =>
    GR(50, 86, 38) + P("M10 70Q12 54 30 56H70Q90 54 92 66Q92 80 76 82H24Q10 82 10 70Z", c[0]) + P("M24 62Q50 52 78 62Q70 70 50 70Q30 70 24 62Z", "#ffe8ef", 2.2) +
    P("M84 56Q96 50 94 62", "none", 2.4) + C(30, 74, 3.6, c[1], 1.6) + C(50, 76, 3.6, c[1], 1.6) + C(70, 74, 3.6, c[1], 1.6) + E(38, 76, 3, 1.6, c[2], 1) + E(62, 76, 3, 1.6, c[2], 1) },
  ricecake: { n: "떡", pal: [["#ffffff", "#ff8fab", "#b5e48c"]], d: (c) =>
    GR(50, 90, 36) + E(50, 74, 36, 10, "#c98b5a", 2.6) + E(32, 62, 12, 9, c[0], 2.4) + E(56, 62, 12, 9, c[1], 2.4) + E(44, 50, 12, 9, c[2], 2.4) + E(68, 52, 10, 8, c[0], 2.4) +
    SH(30, 58, 4, 2) + SH(54, 58, 4, 2) }
};
export const PROP_KEYS = Object.keys(PROPS);

// ───────── 사람(아바타) ─────────
const L = (o: Partial<Look> & Pick<Look, "hs" | "hc" | "ot" | "oc">): Look => ({ sk: SK[0], dc: "", st: "shoe", sh: "#6d4c41", ...o });
export const PEOPLE: Record<string, { n: string; look: Look; slim?: boolean }> = {
  cinder: { n: "신데렐라", look: L({ hs: "bun", hc: "#e8b94a", ot: "dress", oc: "#a3b8cc", st: "shoe", sh: "#8d99ae" }) },
  cinderball: { n: "신데렐라", look: L({ hs: "long", hc: "#e8b94a", ot: "gown", oc: "#8fd3ff", dc: "star", st: "shoe", sh: "#cfefff", pn: "star", ls: 1 }) },
  prince: { n: "왕자님", look: L({ sk: SK[1], hs: "short", hc: "#6b4226", ot: "sport", oc: "#3a5ccc", st: "boot", sh: "#3d3355", cr: 1, cp: "#e63946" }) },
  stepmom: { n: "새엄마", look: L({ hs: "bun", hc: "#4a3426", ot: "gown", oc: "#7b5ea7", st: "shoe", sh: "#3d3355" }) },
  fairygm: { n: "요정 할머니", look: L({ hs: "bun", hc: "#e9ecef", ot: "fairy", oc: "#c8b6ff", st: "shoe", sh: "#c8b6ff", ac: "r", pn: "star" }) },
  snow: { n: "백설공주", look: L({ hs: "bob", hc: "#1d1d1f", ot: "dress", oc: "#ffd23f", dc: "heart", st: "shoe", sh: "#e63946", pn: "bow", ls: 1 }) },
  queen: { n: "왕비", look: L({ hs: "long", hc: "#1d1d1f", ot: "gown", oc: "#5a3d8a", st: "shoe", sh: "#3d3355", cr: 1, cp: "#9b6bff", ls: 1 }) },
  dwarf: { n: "난쟁이", look: L({ sk: SK[1], hs: "curly", hc: "#8d5a3b", ot: "hoodie", oc: "#e76f51", st: "boot", sh: "#6d4423", ht: "beanie" }) },
  dwarf2: { n: "난쟁이", look: L({ sk: SK[2], hs: "curly", hc: "#cfcfcf", ot: "hoodie", oc: "#52b788", st: "boot", sh: "#6d4423", ht: "beanie" }) },
  aladdin: { n: "알라딘", look: L({ sk: SK[1], hs: "short", hc: "#1d1d1f", ot: "tee", oc: "#9b6bff", st: "sneaker", sh: "#c98b5a" }) },
  princessA: { n: "공주님", look: L({ sk: SK[1], hs: "long", hc: "#1d1d1f", ot: "gown", oc: "#4cd7b0", st: "shoe", sh: "#ffd23f", cr: 1, ls: 1 }) },
  magician: { n: "나쁜 마법사", look: L({ sk: SK[2], hs: "short", hc: "#3d3355", ot: "hoodie", oc: "#3d3355", st: "boot", sh: "#3d3355", ht: "tophat", cp: "#5a3d8a" }) },
  redhood: { n: "빨간 모자", look: L({ hs: "pig", hc: "#e8b94a", ot: "dress", oc: "#ffffff", st: "shoe", sh: "#e63946", cp: "#e63946", pn: "flower" }) },
  grandma: { n: "할머니", look: L({ hs: "bun", hc: "#e9ecef", ot: "dress", oc: "#c8a2ff", st: "shoe", sh: "#8d99ae", ac: "r" }) },
  hunter: { n: "사냥꾼", look: L({ sk: SK[1], hs: "short", hc: "#6b4226", ot: "hoodie", oc: "#52b788", st: "boot", sh: "#6d4423", ht: "strawhat" }) },
  jack: { n: "잭", look: L({ sk: SK[1], hs: "spike", hc: "#c0784a", ot: "tee", oc: "#52b788", st: "sneaker", sh: "#6d4423" }) },
  jackmom: { n: "잭의 엄마", look: L({ hs: "bun", hc: "#6b4226", ot: "dress", oc: "#f4a261", st: "shoe", sh: "#6d4423" }) },
  giant: { n: "거인", look: L({ sk: SK[1], hs: "curly", hc: "#6b4226", ot: "tee", oc: "#e76f51", st: "boot", sh: "#3d3355" }) },
  sister: { n: "동생", look: L({ jg: "#fff3c4",  hs: "pig", hc: "#1d1d1f", ot: "hanbok", oc: "#ff6fa5", st: "shoe", sh: "#ff6fa5" }) },
  brother: { n: "오빠", look: L({ jg: "#cfe8ff",  sk: SK[1], hs: "short", hc: "#1d1d1f", ot: "hanbok", oc: "#4aa8ff", st: "shoe", sh: "#3a86ff" }) },
  hmom: { n: "엄마", look: L({ jg: "#ffffff",  hs: "bun", hc: "#1d1d1f", ot: "hanbok", oc: "#9be3c0", st: "shoe", sh: "#ffffff" }) },
  heungbu: { n: "흥부", look: L({ jg: "#fffaf0",  sk: SK[1], hs: "bun", hc: "#1d1d1f", ot: "hanbok", oc: "#c9b48f", st: "shoe", sh: "#c98b5a" }) },
  nolbu: { n: "놀부", look: L({ jg: "#c8a2ff",  sk: SK[2], hs: "bun", hc: "#1d1d1f", ot: "hanbok", oc: "#9b6bff", st: "shoe", sh: "#3d3355", mo: "o" }) },
  woodcutter: { n: "나무꾼", look: L({ jg: "#f6e2b3",  sk: SK[1], hs: "bun", hc: "#1d1d1f", ot: "hanbok", oc: "#d9a066", st: "shoe", sh: "#6d4423" }) },
  greedy: { n: "욕심쟁이 이웃", look: L({ jg: "#b8a3d9",  sk: SK[2], hs: "bun", hc: "#1d1d1f", ot: "hanbok", oc: "#5a3d8a", st: "shoe", sh: "#3d3355", mo: "o" }) },
  spirit: { n: "산신령님", look: L({ jg: "#f1f3f5",  hs: "wave", hc: "#ffffff", ot: "hanbok", oc: "#ffffff", st: "shoe", sh: "#e9ecef", ey: "smile" }) },
  kongjwi: { n: "콩쥐", look: L({ hs: "pig", hc: "#1d1d1f", ot: "hanbok", oc: "#ffd23f", st: "shoe", sh: "#ff8fab" }) },
  patjwi: { n: "팥쥐", look: L({ jg: "#ffc2e2",  sk: SK[2], hs: "bob", hc: "#1d1d1f", ot: "hanbok", oc: "#b5179e", st: "shoe", sh: "#3d3355", mo: "o" }) },
  smom: { n: "새어머니", look: L({ jg: "#d8c5e6",  sk: SK[2], hs: "bun", hc: "#1d1d1f", ot: "hanbok", oc: "#6d597a", st: "shoe", sh: "#3d3355" }) },
  magistrate: { n: "원님", look: L({ jg: "#1f4e99",  sk: SK[1], hs: "bun", hc: "#1d1d1f", ot: "hanbok", oc: "#3a86ff", st: "boot", sh: "#3d3355", ht: "tophat" }) },
  dragonking: { n: "용왕님", look: L({ jg: "#ffd23f",  sk: SK[1], hs: "wave", hc: "#4cd7b0", ot: "hanbok", oc: "#3a86ff", st: "boot", sh: "#ffd23f", cr: 1, cp: "#4cc9f0" }) }
};
export const PEOPLE_KEYS = Object.keys(PEOPLE);

/** 장면 안에 사람 넣기: x,y 가운데, s 키(가로 크기) */
function personAt(k: string, x: number, y: number, s: number, flip = false) {
  const p = PEOPLE[k];
  const h = s * 1.2;
  const svg = av(p.look, { fill: true, label: p.n }).replace('width="100%" height="100%"', `x="${(x - s / 2).toFixed(1)}" y="${(y - h / 2).toFixed(1)}" width="${s}" height="${h.toFixed(1)}"`);
  return flip ? `<g transform="translate(${(2 * x).toFixed(1)} 0) scale(-1 1)">${svg}</g>` : svg;
}
function propAt(k: string, x: number, y: number, s: number, flip = false) {
  const t = PROPS[k];
  const sc = s / 100, kk = Math.min(2.2, Math.max(1, Math.sqrt(100 / s) * 0.95));
  const body = t.d(t.pal[0]).replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${(Number(w) * kk).toFixed(2)}"`);
  return `<g transform="translate(${(x - s / 2).toFixed(1)} ${(y - s / 2).toFixed(1)}) scale(${flip ? -sc : sc} ${sc})${flip ? " translate(-100 0)" : ""}">${body}</g>`;
}
/** 무엇이든(그림 친구 · 이야기 소품 · 사람) 한 칸에 놓기 */
export function anyAt(i: Spot) {
  if (PEOPLE[i.k]) return personAt(i.k, i.x, i.y, i.s, i.flip);
  if (PROPS[i.k]) return propAt(i.k, i.x, i.y, i.s, i.flip);
  if (TOYS[i.k]) return toyAt(i.k, i.x, i.y, i.s, i.v || 0, !!i.flip);
  return "";
}
/** 질문 보기·동그라미 그림: 무엇이든 한 장 */
export function picArt(k: string, size = 84) {
  if (PEOPLE[k]) return av(PEOPLE[k].look, { size, label: PEOPLE[k].n, vb: "0 -4 100 124" });
  if (PROPS[k]) return `<svg class="toy" viewBox="-4 -4 108 108" width="${size}" height="${size}" role="img" aria-label="${PROPS[k].n}">${PROPS[k].d(PROPS[k].pal[0])}</svg>`;
  return "";
}
export const picName = (k: string) => PEOPLE[k]?.n || PROPS[k]?.n || "";

// ───────── 배경 ─────────
const sky = (c = "#dff3ff") => R(0, 0, 100, 100, c, 0, 0);
const hill = (y: number, c: string, amp = 6) => P(`M-2 ${y}Q25 ${y - amp} 50 ${y}T102 ${y - 2}V102H-2Z`, c, 2.4);
const twinkle = (x: number, y: number, r = 3) => P(star5(x, y, r, r * 0.45), "#ffe066", 1.2);
const BG = {
  room: (wall = "#fde2e4", floor = "#e9c46a") => sky(wall) + R(-2, 70, 104, 32, floor, 0, 2.4) + S("M0 80h100M0 90h100M20 70v10M50 80v10M80 70v10M35 90v10M65 90v10", 1.2) +
    R(64, 14, 24, 26, "#bde0fe", 2, 2.4) + S("M76 14v26M64 27h24", 1.6),
  palace: () => sky("#fff0f7") + R(-2, 74, 104, 28, "#ffd6e0", 0, 2.4) + P("M38 74L30 102H70L62 74Z", "#e63946", 2) +
    [8, 84].map((x) => R(x, 10, 8, 64, "#ffffff", 2, 2.4) + R(x - 2, 8, 12, 5, "#ffd23f", 1, 2) + R(x - 2, 70, 12, 5, "#ffd23f", 1, 2)).join("") +
    P("M18 0Q34 22 50 4Q66 22 82 0Z", "#c8a2ff", 2.2) + twinkle(30, 30) + twinkle(70, 32) + twinkle(50, 20, 2.4),
  night: () => sky("#3b3f7a") + hill(80, "#2d6a4f", 4) + twinkle(10, 10) + twinkle(30, 22, 2.4) + twinkle(56, 8, 2.4) + twinkle(90, 26) + twinkle(70, 14, 2),
  meadow: (c = "#b7e4c7") => sky() + hill(66, c, 5) + S("M8 92l1.6 -4.4M12 92v-5.4M90 82l1.6 -4.4M94 82v-5.4", 1.4),
  village: () => sky() + P("M-2 60L22 34L40 52L62 28L84 46L102 36V70H-2Z", "#a7c4a0", 2.2) + hill(70, "#c7e9b0", 3) + P("M40 102Q48 84 70 70", "none", 2) + P("M36 102Q46 82 66 70H74Q56 84 52 102Z", "#f6e2b3", 1.6),
  desert: () => sky("#ffe8cc") + P("M-2 66Q30 52 60 64T102 58V102H-2Z", "#f4c27a", 2.4) + P("M-2 80Q40 70 70 82T102 78V102H-2Z", "#e9b949", 2.4) + C(84, 16, 8, "#ffd23f", 2),
  cave: () => sky("#4b3a5a") + P("M-2 100V40Q20 10 50 12Q80 10 102 40V100Z", "#6d597a", 2.4) + P("M10 100V58Q30 34 50 36Q70 34 90 58V100Z", "#2b2240", 2.4) +
    P("M24 84l4 -8l4 8z", "#4cc9f0", 1.4) + P("M70 88l5 -10l5 10z", "#ff8fab", 1.4) + P("M44 92l3 -6l3 6z", "#ffd23f", 1.4) + C(60, 84, 3, "#ffd23f", 1.4) + C(34, 92, 2.6, "#ffd23f", 1.4),
  clouds: () => sky("#cfe8ff") + E(20, 86, 30, 14, "#ffffff", 2.4) + E(60, 90, 34, 14, "#ffffff", 2.4) + E(96, 84, 22, 12, "#ffffff", 2.4) + R(-2, 92, 104, 10, "#ffffff", 0, 0),
  road: () => sky() + hill(56, "#b7e4c7", 4) + P("M-2 74Q50 62 102 70V90Q50 82 -2 94Z", "#f6e2b3", 2.2) + S("M10 84h6M30 80h6M50 77h6M70 76h6M90 77h6", 1.6),
  sea: () => BOOKS.sea.bg,
  pond: () => BOOKS.pond.bg,
  shore: () => sky() + P("M-2 54H50Q60 62 58 102H-2Z", "#8ecae6", 2.4) + S("M8 64q4 -3 8 0M24 76q4 -3 8 0M10 88q4 -3 8 0", 1.4) + P("M50 54Q62 50 102 56V102H58Q60 62 50 54Z", "#b7e4c7", 2.4),
  yard: () => sky("#e8f6ff") + R(-2, 60, 104, 42, "#f6e2b3", 0, 2.4) + R(-2, 48, 104, 14, "#d9a066", 0, 2.2) + S("M8 48v14M24 48v14M40 48v14M56 48v14M72 48v14M88 48v14", 1.2),
  korea: () => sky("#fff4e0") + P("M-2 62L18 36L34 52L56 24L80 48L102 34V70H-2Z", "#b8c9a3", 2.2) + hill(72, "#d8f3dc", 3) + C(84, 14, 7, "#ff8f6b", 2)
};
const sp = (k: string, x: number, y: number, s: number, flip = false, v = 0): Spot => ({ k, x, y, s, flip, v });

/** 이야기 → 장면 3장 */
export const TALE_SCENES: Record<string, Book[]> = {
  cinderella: [
    { n: "청소하는 신데렐라", bg: BG.room("#e9e4f2", "#c9a27a"), items: [sp("cinder", 34, 60, 34), sp("stepmom", 72, 56, 32, true), sp("mouse", 14, 88, 12)] },
    { n: "요정 할머니의 마법", bg: BG.night(), items: [sp("fairygm", 26, 56, 32), sp("coach", 68, 62, 46), sp("star", 46, 20, 12), sp("cinderball", 46, 74, 24)] },
    { n: "무도회", bg: BG.palace(), items: [sp("prince", 36, 58, 34), sp("cinderball", 64, 58, 34, true), sp("slipper", 50, 92, 14)] }
  ],
  snowwhite: [
    { n: "요술 거울", bg: BG.palace(), items: [sp("mirror", 30, 50, 40), sp("queen", 68, 56, 36, true)] },
    { n: "일곱 난쟁이의 집", bg: BG.meadow(), items: [sp("tree", 12, 50, 30), sp("hstick", 80, 54, 36), sp("snow", 44, 60, 30), sp("dwarf", 22, 82, 18), sp("dwarf2", 62, 84, 18, true), sp("dwarf", 84, 86, 16)] },
    { n: "다시 깨어난 공주", bg: BG.meadow("#c7f0c2"), items: [sp("snow", 40, 58, 32), sp("prince", 70, 58, 32, true), sp("dwarf", 14, 84, 16), sp("dwarf2", 88, 86, 16, true), sp("heart", 56, 22, 12), sp("flower", 26, 92, 12)] }
  ],
  aladdin: [
    { n: "보물 동굴", bg: BG.cave(), items: [sp("aladdin", 36, 64, 30), sp("lamp", 68, 82, 22), sp("magician", 84, 36, 22, true)] },
    { n: "램프의 요정", bg: BG.desert(), items: [sp("aladdin", 28, 66, 30), sp("lamp", 50, 86, 18), sp("genie", 66, 42, 44)] },
    { n: "궁전", bg: BG.palace(), items: [sp("aladdin", 36, 58, 32), sp("princessA", 64, 58, 32, true), sp("lamp", 50, 90, 14)] }
  ],
  pigs: [
    { n: "집 짓기", bg: BG.meadow(), items: [sp("hstraw", 22, 56, 30), sp("hstick", 50, 52, 30), sp("pig", 24, 84, 18), sp("pig", 50, 84, 18, false, 1), sp("pig", 76, 84, 18)] },
    { n: "후우!", bg: BG.meadow("#c7e9b0"), items: [sp("wolf", 26, 66, 36), sp("hbrick", 74, 52, 40), sp("cloud", 50, 40, 18), sp("hstraw", 52, 22, 16)] },
    { n: "튼튼한 벽돌집", bg: BG.meadow(), items: [sp("hbrick", 50, 50, 50), sp("pig", 24, 84, 18), sp("pig", 50, 86, 18, false, 1), sp("pig", 76, 84, 18), sp("wolf", 90, 30, 16, true)] }
  ],
  redhood: [
    { n: "할머니 댁에 가는 길", bg: BG.village(), items: [sp("redhood", 40, 62, 32), sp("bread", 64, 80, 14), sp("milk", 76, 82, 12), sp("tree", 86, 44, 24)] },
    { n: "숲속의 늑대", bg: BG.meadow(), items: [sp("tree", 12, 46, 30), sp("tree", 88, 42, 28), sp("redhood", 36, 62, 30), sp("wolf", 70, 70, 30, true), sp("flower", 20, 90, 12), sp("flower", 52, 92, 12)] },
    { n: "사냥꾼", bg: BG.room("#fff3c4", "#d9a066"), items: [sp("grandma", 24, 58, 28), sp("redhood", 48, 62, 28), sp("hunter", 76, 58, 30, true), sp("wolf", 90, 88, 14, true)] }
  ],
  jack: [
    { n: "소와 요술 콩", bg: BG.village(), items: [sp("jack", 30, 62, 30), sp("cow", 70, 70, 34, true), sp("beans", 48, 88, 14)] },
    { n: "하늘까지 자란 콩나무", bg: BG.meadow(), items: [sp("choga", 20, 62, 26), sp("beanstalk", 60, 50, 100), sp("jack", 78, 76, 20)] },
    { n: "거인의 성", bg: BG.clouds(), items: [sp("castle", 70, 46, 46), sp("giant", 28, 52, 44), sp("hen", 66, 82, 16), sp("goldegg", 82, 88, 10), sp("jack", 50, 80, 20, true)] }
  ],
  race: [
    { n: "달리기 시합", bg: BG.road(), items: [sp("bunny", 30, 70, 26), sp("turtle", 64, 76, 22), sp("flag", 88, 44, 18)] },
    { n: "토끼의 낮잠", bg: BG.road(), items: [sp("tree", 26, 52, 36), sp("bunny", 30, 76, 20), sp("turtle", 74, 80, 18), sp("cloud", 66, 16, 16)] },
    { n: "결승선", bg: BG.meadow("#c7f0c2"), items: [sp("flag", 64, 42, 30), sp("turtle", 62, 70, 24), sp("star", 84, 20, 12), sp("bunny", 18, 86, 16)] }
  ],
  sunmoon: [
    { n: "고갯길의 호랑이", bg: BG.night(), items: [sp("hmom", 30, 62, 30), sp("tiger", 70, 70, 34, true), sp("ricecake", 30, 90, 12)] },
    { n: "오누이의 집", bg: BG.korea(), items: [sp("choga", 34, 56, 46), sp("brother", 70, 70, 24), sp("sister", 86, 74, 20), sp("tree", 90, 34, 22)] },
    { n: "해님과 달님", bg: sky("#bde0fe"), items: [sp("rope", 50, 50, 100), sp("sun", 20, 22, 26), sp("moon", 80, 22, 22), sp("brother", 34, 74, 22), sp("sister", 66, 74, 20, true)] }
  ],
  heungbu: [
    { n: "흥부와 제비", bg: BG.korea(), items: [sp("heungbu", 34, 62, 32), sp("swallow", 64, 70, 22), sp("nolbu", 84, 40, 20, true)] },
    { n: "주렁주렁 박", bg: BG.korea(), items: [sp("choga", 50, 58, 60), sp("gourd", 34, 30, 16), sp("gourd", 62, 28, 14), sp("swallow", 84, 16, 14)] },
    { n: "박 타기", bg: BG.yard(), items: [sp("heungbu", 22, 62, 26), sp("gourdgold", 54, 74, 30), sp("nolbu", 80, 60, 26, true), sp("goblin", 86, 26, 16)] }
  ],
  axe: [
    { n: "퐁당!", bg: BG.pond(), items: [sp("tree", 82, 34, 34), sp("woodcutter", 22, 62, 30), sp("axeiron", 50, 66, 14)] },
    { n: "산신령님", bg: BG.pond(), items: [sp("spirit", 52, 46, 32), sp("axegold", 28, 34, 18), sp("axesilver", 76, 34, 18), sp("woodcutter", 16, 76, 22)] },
    { n: "정직한 나무꾼", bg: BG.korea(), items: [sp("woodcutter", 30, 62, 30), sp("axegold", 58, 80, 14), sp("axesilver", 70, 82, 14), sp("axeiron", 82, 80, 14), sp("greedy", 84, 40, 18, true)] }
  ],
  kongjwi: [
    { n: "밑 빠진 독", bg: BG.yard(), items: [sp("kongjwi", 30, 62, 30), sp("jarhole", 66, 72, 30), sp("smom", 86, 40, 18, true)] },
    { n: "도와준 친구들", bg: BG.yard(), items: [sp("jar", 30, 72, 28), sp("toad", 30, 92, 12), sp("bird", 60, 72, 14, false, 1), sp("bird", 76, 78, 14, true, 1), sp("kongjwi", 80, 50, 22)] },
    { n: "꽃신", bg: BG.village(), items: [sp("kongjwi", 34, 62, 30), sp("magistrate", 70, 60, 30, true), sp("kshoe", 52, 90, 14)] }
  ],
  jara: [
    { n: "바닷속 용궁", bg: BG.sea(), items: [sp("dragonking", 34, 54, 34), sp("turtle", 70, 74, 24), sp("fish", 80, 24, 14), sp("octopus", 14, 84, 14)] },
    { n: "자라 등에 업혀", bg: BG.shore(), items: [sp("turtle", 30, 70, 30), sp("bunny", 30, 50, 22), sp("tree", 84, 40, 22)] },
    { n: "깡충깡충 도망", bg: BG.meadow(), items: [sp("bunny", 66, 62, 30), sp("turtle", 24, 80, 20), sp("tree", 86, 40, 24), sp("flower", 46, 90, 12)] }
  ]
};

/** 장면 그림 한 장 */
export function taleArt(k: string, i = 0, size = 300, cls = "book") {
  const list = TALE_SCENES[k]; if (!list) return "";
  const b = list[Math.max(0, Math.min(list.length - 1, i))];
  const id = `tk-${k}-${i}`;
  return `<svg class="${cls}" viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="${b.n}"><clipPath id="${id}"><rect width="100" height="100" rx="6"/></clipPath><g clip-path="url(#${id})">${b.bg}${b.items.filter((x) => x.s > 0).map(anyAt).join("")}${b.fg || ""}</g></svg>`;
}
