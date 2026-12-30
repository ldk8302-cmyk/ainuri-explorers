/**
 * 📖 명작·옛이야기 그림: 이야기마다 장면 3장(처음 · 가운데 · 끝)
 * - 사람은 아바타 그림(av)을 그대로 써서 앱의 캐릭터와 같은 모습이에요
 * - 이야기에만 나오는 소품(호박 마차·유리 구두·요술 램프·박·도깨비 …)은 PROPS에 따로 그려요
 *   (놀이방의 그림 놀이에는 섞이지 않게 TOYS와 나눠 두었어요)
 */
import { CLASSIC_ALT, CLASSIC_ALT_CLS } from "../data/classics";
import { isBlueClass } from "../store";
import { av } from "./avatar";
import { pen, TOYS, toyAt, INK } from "./toy";
import { BOOKS, type Spot } from "./storybook";
import { SK, type Look } from "../data/items";
import { paintedScene, paintedCover, imgSvg } from "./painted";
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
    SH(30, 58, 4, 2) + SH(54, 58, 4, 2) },
  broom: { n: "빗자루", pal: [["#f2c14e", "#c98b5a"]], d: (c) =>
    GR(40, 95, 22) + T("M74 6L44 70", c[1], 4.4) + P("M36 64L52 74L42 96Q26 98 18 90Z", c[0]) + S("M40 70L30 92M46 74L38 94", 1.6) + R(38, 64, 16, 7, "#e76f51", 2, 2.2) },
  clock: { n: "열두 시 시계", pal: [["#ffd23f", "#fffdf2"]], d: (c) =>
    C(50, 50, 42, c[0]) + C(50, 50, 34, c[1], 2.4) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => C(50 + 28 * Math.sin((i * Math.PI) / 6), 50 - 28 * Math.cos((i * Math.PI) / 6), i % 3 ? 1.6 : 2.8, "#3d3355", 0)).join("") +
    T("M50 50V22", "#e63946", 2.6) + T("M50 50V28", "#3d3355", 3.2) + C(50, 50, 4, "#3d3355", 0) + SH(30, 30, 8, 3) },
  letter: { n: "초대장", pal: [["#fff3f8", "#ff8fab", "#ffd23f"]], d: (c) =>
    GR(50, 90, 34) + R(12, 26, 76, 56, c[0], 4) + P("M12 30L50 58L88 30", "none", 2.6) + C(50, 58, 9, c[1], 2.4) + P(star5(50, 58, 5, 2.2), c[2], 1.2) +
    DZ(P(star5(82, 18, 6, 2.6), c[2], 1.4)) },
  bed: { n: "침대", pal: [["#a0673a", "#ffffff", "#8ecae6"]], d: (c) =>
    GR(50, 96, 44) + R(4, 34, 12, 60, c[0], 4) + R(84, 52, 12, 42, c[0], 4) + R(10, 62, 80, 18, c[0], 3) + E(28, 56, 14, 8, c[1], 2.4) +
    P("M30 52Q60 44 88 54V70H30Z", c[2]) + S("M44 56v12M60 52v16M74 52v16", 1.4) },
  nightcap: { n: "할머니 모자", pal: [["#ffffff", "#ff8fab"]], d: (c) =>
    P("M14 74Q20 34 56 30Q80 30 88 54Q72 46 62 58Q86 66 86 74Z", c[0]) + R(10, 70, 80, 12, c[1], 6) + C(90, 52, 6, c[1], 2.4) },
  pot: { n: "펄펄 끓는 솥", pal: [["#4a4e69", "#ff7b3a", "#ffd23f"]], d: (c) =>
    P("M30 96L40 78H60L70 96Z", c[1], 2.4) + P("M40 92L46 82L50 90L54 80L60 92Z", c[2], 1.6) + P("M14 40H86Q88 80 50 82Q12 80 14 40Z", c[0]) + R(8, 36, 84, 8, c[0], 4) +
    DZ(`<path d="M34 28q-6 -8 0 -14q6 -6 0 -12M52 28q-6 -8 0 -14q6 -6 0 -12M70 28q-6 -8 0 -14q6 -6 0 -12" stroke="#c9d6e3" stroke-width="3.4" fill="none" stroke-linecap="round"/>`) + SH(26, 54, 5, 2.4) },
  basket: { n: "바구니", pal: [["#d9a066", "#ff6b6b", "#ffffff"]], d: (c) =>
    GR(50, 94, 34) + P("M26 50Q50 8 74 50", "none", 3.4) + P("M14 50H86L78 90H22Z", c[0]) + S("M18 62H82M20 76H80M34 50L36 90M50 50V90M66 50L64 90", 1.4) +
    P("M20 50Q34 36 50 44Q66 34 80 50Z", c[2], 2.2) + S("M30 46l4 -4M44 44l4 -4M60 42l4 -4", 1.2) },
  coins: { n: "금화", pal: [["#ffd23f", "#f4a261"]], d: (c) =>
    GR(50, 94, 40) + P("M10 92Q30 58 50 54Q70 58 90 92Z", c[0]) + [[30, 76], [46, 66], [60, 78], [50, 86], [70, 88], [36, 88]].map(([x, y]) => E(x, y, 7, 4, c[0], 2) + S(`M${x - 3} ${y}h6`, 1.2)).join("") +
    DZ(P(star5(26, 52, 6, 2.6), "#fff3b0", 1.4)) + DZ(P(star5(76, 56, 5, 2.2), "#fff3b0", 1.2)) },
  jewels: { n: "보석", pal: [["#4cc9f0", "#ff5c8a", "#7ed957"]], d: (c) =>
    GR(50, 94, 36) + P("M20 70l10 -14h14l10 14l-17 22z", c[0], 2.4) + S("M20 70h34M30 56l7 14l7 -14", 1.4) + P("M54 76l8 -12h12l8 12l-14 18z", c[1], 2.4) +
    P("M38 40l6 -10h10l6 10l-11 14z", c[2], 2.4) + DZ(P(star5(78, 34, 6, 2.6), "#ffd23f", 1.4)) },
  well: { n: "우물", pal: [["#adb5bd", "#6d4423", "#8ecae6"]], d: (c) =>
    GR(50, 96, 40) + E(50, 54, 38, 10, c[2], 3) + P("M12 54V86Q50 100 88 86V54Q50 66 12 54Z", c[0]) + S("M12 66Q50 78 88 66M12 78Q50 90 88 78M30 60v12M50 64v12M70 60v12M40 74v12M60 74v12", 1.4) },
  blackcow: { n: "검은 소", pal: [["#4a4e69", "#2b2d42", "#ffc2d1", "#fff3c4"]], d: (c) => TOYS.cow.d(c) },
  sorghum: { n: "수수", pal: [["#74c69d", "#c1121f"]], d: (c) =>
    [22, 40, 58, 76].map((x, i) => T(`M${x} 100V${30 + (i % 2) * 8}`, c[0], 3) + E(x, 22 + (i % 2) * 8, 6, 12, c[1], 2.2) + E(x - 7, 64, 7, 2.6, c[0], 1.8, -30)).join("") },
  rock: { n: "바위", pal: [["#adb5bd"]], d: (c) =>
    GR(50, 94, 40) + P("M10 92Q8 64 26 52Q40 30 62 38Q86 44 90 70Q92 88 86 92Z", c[0]) + S("M40 50Q46 60 42 70M66 52q6 8 4 16", 1.6) + SH(30, 60, 8, 3) },
  tigerdoor: { n: "문틈의 호랑이 손", pal: [["#fff8e7", "#a0673a", "#ffa94d"]], d: (c) =>
    R(18, 6, 64, 90, c[1], 2) + R(24, 12, 52, 78, c[0], 1, 2.2) + S("M24 32H76M24 52H76M24 72H76M41 12V90M58 12V90", 1.4) +
    P("M48 54Q64 44 80 52Q94 60 86 72Q76 80 60 74Q50 70 48 54Z", c[2]) + S("M60 50l4 8M70 50l2 8M80 56l-4 6", 2.2) +
    S("M84 64q4 2 6 0M82 70q4 2 6 0", 1.6) + E(70, 66, 5, 4, "#fff3e0", 1.6) },
  sack: { n: "볏섬", pal: [["#e9c46a", "#b07a45"]], d: (c) =>
    GR(50, 95, 36) + P("M18 90Q12 56 26 34Q36 22 50 22Q64 22 74 34Q88 56 82 90Q50 98 18 90Z", c[0]) + S("M24 44Q50 52 76 44M18 64Q50 72 82 64M20 82Q50 90 80 82", 2) +
    P("M36 24L42 8L50 20L58 8L64 24", "none", 2.4) + [[40, 96], [56, 98], [64, 94]].map(([x, y]) => E(x, y, 2.4, 1.4, "#fff3b0", 1.2)).join("") },
  hoe: { n: "부러진 호미", pal: [["#c98b5a", "#9aa5b8"]], d: (c) =>
    GR(50, 92, 34) + T("M20 80L46 56", c[0], 5) + T("M58 46L80 26", c[0], 5) + P("M76 22Q92 26 90 44L82 40Q82 30 74 28Z", c[1], 2.4) + S("M48 52l6 -2M52 58l4 -6", 1.6) },
  rope2: { n: "썩은 동아줄", pal: [["#a68a64", "#6d597a"]], d: (c) =>
    T("M50 -4V54", c[0], 6) + T("M50 66V96", c[0], 6) + S("M44 56l6 -4l6 4M44 64l6 4l6 -4", 2) + Array.from({ length: 6 }, (_, i) => S(`M46 ${4 + i * 8}l8 5`, 1.4)).join("") +
    C(58, 30, 3, "#52b788", 1.4) + C(42, 80, 2.6, "#52b788", 1.4) },
  palanquin: { n: "원님 가마", pal: [["#c1121f", "#ffd23f", "#a0673a"]], d: (c) =>
    GR(50, 94, 44) + T("M2 70H98", c[2], 4) + R(24, 34, 52, 44, c[0], 3) + P("M18 38L50 14L82 38Z", c[1]) + R(38, 46, 24, 22, "#ffe8ef", 2, 2.2) + S("M50 46v22M38 57h24", 1.4) },
  palace2: { n: "궁전", pal: [["#fff3d6", "#4cc9f0", "#ffd23f"]], d: (c) =>
    GR(50, 96, 46) + R(14, 48, 72, 46, c[0]) + P("M28 48Q28 22 50 14Q72 22 72 48Z", c[1]) + C(50, 10, 3, c[2], 1.6) + R(8, 40, 12, 54, c[0], 2) + R(80, 40, 12, 54, c[0], 2) +
    P("M8 40Q14 22 20 40Z", c[1], 2.2) + P("M80 40Q86 22 92 40Z", c[1], 2.2) + P("M40 94V72Q50 60 60 72V94Z", "#ff9f1c", 2.4) + R(24, 58, 8, 12, "#bde0fe", 3, 2) + R(68, 58, 8, 12, "#bde0fe", 3, 2) },
  giwa: { n: "기와집", pal: [["#fff3d6", "#5c677d", "#a0673a"]], d: (c) =>
    GR(50, 95, 46) + R(14, 54, 72, 36, c[0], 2) + R(22, 62, 14, 20, c[2], 1, 2.2) + R(42, 60, 16, 14, "#fff", 1, 2.2) + S("M50 60v14M42 67h16", 1.2) + R(64, 62, 14, 20, c[2], 1, 2.2) + R(8, 88, 84, 6, "#d9a066", 2, 2.2) +
    P("M2 58Q8 52 14 50L22 30H78L86 50Q92 52 98 58Q50 50 2 58Z", c[1]) + S("M22 38H78M18 46H82", 1.4) }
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
  sis1: { n: "첫째 언니", look: L({ hs: "curly", hc: "#c0392b", ot: "gown", oc: "#ff8fab", st: "shoe", sh: "#e63946", mo: "o" }) },
  sis2: { n: "둘째 언니", look: L({ sk: SK[1], hs: "bob", hc: "#4a3426", ot: "gown", oc: "#ffd166", st: "shoe", sh: "#f4a261", ey: "round" }) },
  hag: { n: "변장한 왕비", look: L({ sk: SK[2], hs: "bun", hc: "#adb5bd", ot: "hoodie", oc: "#3d3355", st: "shoe", sh: "#3d3355", cp: "#5a3d8a", mo: "grin" }) },
  oldman: { n: "콩 할아버지", look: L({ sk: SK[1], hs: "wave", hc: "#e9ecef", ot: "hoodie", oc: "#8d99ae", st: "boot", sh: "#6d4423", ht: "strawhat", ey: "smile" }) },
  aladmom: { n: "알라딘 엄마", look: L({ sk: SK[1], hs: "bun", hc: "#1d1d1f", ot: "dress", oc: "#f4a261", st: "shoe", sh: "#c98b5a" }) },
  redmom: { n: "빨간 모자 엄마", look: L({ hs: "bun", hc: "#e8b94a", ot: "dress", oc: "#8ecae6", st: "shoe", sh: "#6d4423" }) },
  hwife: { n: "흥부 아내", look: L({ jg: "#fff0f5", hs: "bun", hc: "#1d1d1f", ot: "hanbok", oc: "#ff8fab", st: "shoe", sh: "#ffffff" }) },
  seonnyeo: { n: "선녀님", look: L({ jg: "#ffffff", hs: "long", hc: "#1d1d1f", ot: "hanbok", oc: "#a2d2ff", st: "shoe", sh: "#ffc8dd", pn: "flower", ls: 1 }) },
  villager: { n: "이웃", look: L({ jg: "#e9f5db", sk: SK[1], hs: "short", hc: "#1d1d1f", ot: "hanbok", oc: "#95d5b2", st: "shoe", sh: "#6d4423" }) },
  kongjwi2: { n: "고운 옷 콩쥐", look: L({ jg: "#ffffff", hs: "long", hc: "#1d1d1f", ot: "hanbok", oc: "#ff8fab", st: "shoe", sh: "#ff8fab", pn: "flower", ls: 1 }) },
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
/** 풀 한 포기(색칠된 풀잎) */
const tuft = (x: number, y: number, c = "#52b788") => P(`M${x - 5} ${y}Q${x - 5} ${y - 5} ${x - 2} ${y - 7}Q${x - 2} ${y - 3} ${x} ${y - 2}Q${x + 1} ${y - 8} ${x + 3} ${y - 9}Q${x + 3} ${y - 4} ${x + 2} ${y - 2}Q${x + 4} ${y - 5} ${x + 6} ${y - 5}Q${x + 5} ${y - 2} ${x + 5} ${y}Z`, c, 1.4);
const bloom = (x: number, y: number, c = "#ff8fab") => S(`M${x} ${y}v-5`, 1.2) + [0, 72, 144, 216, 288].map((a) => C(x + 2.4 * Math.cos((a * Math.PI) / 180), y - 6 + 2.4 * Math.sin((a * Math.PI) / 180), 1.7, c, 1)).join("") + C(x, y - 6, 1.3, "#ffd23f", 0.8);
const moonC = (x: number, y: number, r = 8) => P(`M${x} ${y - r}A${r} ${r} 0 1 0 ${x + r * 0.9} ${y + r * 0.4}A${r * 0.8} ${r * 0.8} 0 0 1 ${x} ${y - r}Z`, "#fff3b0", 2);
const sunC = (x: number, y: number, r = 8) => C(x, y, r, "#ffd23f", 2);
const treeB = (x: number, y: number, s = 1, c = "#52b788") => R(x - 2.4 * s, y - 4 * s, 4.8 * s, 16 * s, "#a0703f", 1, 2) + C(x - 6 * s, y - 8 * s, 7 * s, c, 2) + C(x + 6 * s, y - 8 * s, 7 * s, c, 2) + C(x, y - 15 * s, 9 * s, c, 2);
const pine = (x: number, y: number, s = 1, c = "#2d6a4f") => R(x - 2 * s, y - 4 * s, 4 * s, 8 * s, "#6d4423", 1, 1.8) + P(`M${x - 11 * s} ${y - 3 * s}L${x} ${y - 30 * s}L${x + 11 * s} ${y - 3 * s}Z`, c, 2);
const win = (x: number, y: number, w = 20, h = 22, c = "#bde0fe") => R(x, y, w, h, c, 2, 2.4) + S(`M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}`, 1.6);
const nightSky = (c = "#2e3166") => sky(c) + twinkle(10, 10) + twinkle(30, 22, 2.4) + twinkle(56, 8, 2.4) + twinkle(90, 30, 2.4) + twinkle(44, 30, 1.8) + twinkle(70, 16, 2);
const BG = {
  room: (wall = "#fde2e4", floor = "#e9c46a", w = true) => sky(wall) + R(-2, 74, 104, 28, floor, 0, 2.4) + S("M-2 84h104M-2 94h104M20 74v10M50 84v10M80 74v10M35 94v8M65 94v8", 1.2) + (w ? win(66, 16, 22, 24) : ""),
  kitchen: () => sky("#f6e7d0") + R(-2, 76, 104, 26, "#c9a27a", 0, 2.4) + S("M-2 86h104M18 76v10M48 86v12M78 76v10", 1.2) +
    R(4, 30, 40, 46, "#c96f53", 2, 2.4) + S("M4 40h40M4 50h40M4 60h40M14 30v10M34 30v10M24 40v10M14 50v10M34 50v10", 1.2) + P("M12 76V58Q24 46 36 58V76Z", "#3d3355", 2.2) +
    P("M18 76Q16 66 22 62Q22 68 26 66Q26 60 30 58Q34 66 30 76Z", "#ff7b3a", 1.6) + R(0, 26, 48, 6, "#a0673a", 1, 2.2) + win(62, 18, 24, 24) + R(56, 50, 40, 4, "#a0673a", 1, 2) + C(66, 46, 3.6, "#fff", 1.6) + C(78, 46, 3.6, "#ffd6a5", 1.6),
  palace: (wall = "#fff0f7") => sky(wall) + R(-2, 76, 104, 26, "#ffd6e0", 0, 2.4) + P("M38 76L30 102H70L62 76Z", "#e63946", 2) +
    [8, 84].map((x) => R(x, 12, 8, 64, "#ffffff", 2, 2.4) + R(x - 2, 10, 12, 5, "#ffd23f", 1, 2) + R(x - 2, 72, 12, 5, "#ffd23f", 1, 2)).join("") +
    P("M18 0Q34 22 50 4Q66 22 82 0Z", "#c8a2ff", 2.2) + twinkle(30, 30) + twinkle(70, 32) + twinkle(50, 20, 2.4),
  stairs: () => sky("#2e3166") + twinkle(12, 10) + twinkle(40, 8, 2.4) + twinkle(86, 40, 2) + [0, 1, 2, 3, 4, 5].map((i) => R(-2 + i * 14, 40 + i * 10, 104, 12, i % 2 ? "#f1e3ff" : "#ffffff", 0, 2)).join("") + R(-2, 96, 104, 6, "#ffffff", 0, 2),
  night: (g = "#2d6a4f") => nightSky() + hill(80, g, 4),
  meadow: (c = "#b7e4c7") => sky() + hill(66, c, 5) + tuft(8, 96) + tuft(92, 90) + bloom(16, 82) + bloom(86, 76, "#c8a2ff"),
  forest: (dark = false) => sky(dark ? "#cfe3d4" : "#e3f6e8") + pine(8, 64, 1.2, dark ? "#1b4332" : "#40916c") + pine(26, 58, 1, dark ? "#2d6a4f" : "#52b788") + pine(78, 60, 1.1, dark ? "#2d6a4f" : "#52b788") + pine(94, 66, 1.3, dark ? "#1b4332" : "#40916c") +
    hill(70, dark ? "#95d5b2" : "#b7e4c7", 4) + tuft(10, 96) + tuft(90, 94) + bloom(70, 92),
  village: () => sky() + P("M-2 60L22 34L40 52L62 28L84 46L102 36V70H-2Z", "#a7c4a0", 2.2) + hill(70, "#c7e9b0", 3) + P("M36 102Q46 82 66 70H74Q56 84 52 102Z", "#f6e2b3", 1.6) + tuft(10, 94) + tuft(90, 96),
  desert: () => sky("#ffe8cc") + P("M-2 66Q30 52 60 64T102 58V102H-2Z", "#f4c27a", 2.4) + P("M-2 82Q40 72 70 84T102 80V102H-2Z", "#e9b949", 2.4) + sunC(86, 14, 7),
  town: () => sky("#ffe8cc") + sunC(88, 12, 6) + [[4, 30, 20, "#ffd6a5"], [26, 36, 18, "#fff3d6"], [74, 32, 22, "#ffe0c2"]].map(([x, y, w, c]) =>
    R(x as number, y as number, w as number, 70 - (y as number), c as string, 1, 2.2) + P(`M${x} ${y}Q${(x as number) + (w as number) / 2} ${(y as number) - 14} ${(x as number) + (w as number)} ${y}Z`, "#4cc9f0", 2) + R((x as number) + (w as number) / 2 - 3, 56, 6, 14, "#a0673a", 3, 1.6)).join("") +
    R(-2, 70, 104, 32, "#f4d6a0", 0, 2.4),
  cave: () => sky("#4b3a5a") + P("M-2 100V40Q20 10 50 12Q80 10 102 40V100Z", "#6d597a", 2.4) + P("M10 100V58Q30 34 50 36Q70 34 90 58V100Z", "#2b2240", 2.4) +
    P("M24 84l4 -8l4 8z", "#4cc9f0", 1.4) + P("M74 90l5 -10l5 10z", "#ff8fab", 1.4) + C(60, 92, 3, "#ffd23f", 1.4) + C(34, 94, 2.6, "#ffd23f", 1.4),
  clouds: () => sky("#cfe8ff") + E(20, 88, 30, 14, "#ffffff", 2.4) + E(60, 92, 34, 14, "#ffffff", 2.4) + E(96, 86, 22, 12, "#ffffff", 2.4) + R(-2, 94, 104, 8, "#ffffff", 0, 0) + E(24, 20, 10, 5, "#fff", 2) + E(70, 12, 8, 4, "#fff", 2),
  hall: () => sky("#e8dcc8") + R(-2, 80, 104, 22, "#a0673a", 0, 2.4) + S("M-2 90h104", 1.4) + R(10, 8, 10, 72, "#c9b79c", 1, 2.2) + R(80, 8, 10, 72, "#c9b79c", 1, 2.2) + win(36, 10, 28, 30, "#cfe8ff"),
  road: () => sky() + hill(56, "#b7e4c7", 4) + P("M-2 74Q50 62 102 70V90Q50 82 -2 94Z", "#f6e2b3", 2.2) + tuft(8, 100) + tuft(60, 100) + tuft(94, 66) + bloom(30, 64),
  sea: () => BOOKS.sea.bg,
  seaPalace: () => BOOKS.sea.bg + P("M58 86V50Q58 40 66 40H90Q98 40 98 50V86Z", "#ffc8dd", 2.2) + P("M62 40Q78 18 94 40Z", "#ff8fab", 2.2) + R(72, 62, 12, 24, "#ff9f1c", 6, 2) + C(66, 50, 3, "#bde0fe", 1.6) + C(90, 50, 3, "#bde0fe", 1.6),
  pond: () => BOOKS.pond.bg,
  lake: () => sky("#e3f6ff") + P("M-2 50L20 30L36 44L60 22L84 40L102 30V60H-2Z", "#b8c9a3", 2.2) + R(-2, 52, 104, 50, "#b7e4c7", 0, 2.4) +
    E(62, 66, 40, 15, "#8ecae6", 2.4) + S("M40 64q4 -3 8 0M66 70q4 -3 8 0M76 60q4 -3 8 0", 1.4) + E(36, 70, 6, 2.4, "#74c69d", 1.4) +
    T("M96 72V52", "#a0703f", 1.6) + E(96, 50, 2, 5, "#a0703f", 1.4) + tuft(6, 98) + tuft(52, 98) + tuft(94, 96) + bloom(30, 94),
  shore: () => sky() + P("M-2 54H50Q60 62 58 102H-2Z", "#8ecae6", 2.4) + S("M8 64q4 -3 8 0M24 76q4 -3 8 0M10 88q4 -3 8 0", 1.4) + P("M50 54Q62 50 102 56V102H58Q60 62 50 54Z", "#b7e4c7", 2.4) + tuft(90, 96),
  yard: () => sky("#e8f6ff") + R(-2, 62, 104, 40, "#f6e2b3", 0, 2.4) + R(-2, 50, 104, 14, "#d9a066", 0, 2.2) + S("M8 50v14M24 50v14M40 50v14M56 50v14M72 50v14M88 50v14", 1.2),
  korea: (c = "#fff4e0") => sky(c) + P("M-2 62L18 36L34 52L56 24L80 48L102 34V70H-2Z", "#b8c9a3", 2.2) + hill(72, "#d8f3dc", 3) + tuft(8, 98) + tuft(94, 96),
  koreaNight: () => nightSky("#2b2f5e") + P("M-2 62L18 36L34 52L56 24L80 48L102 34V72H-2Z", "#3a4a6b", 2.2) + hill(74, "#4f6d5a", 3) + moonC(84, 14, 7),
  hanok: (night = false) => sky(night ? "#4a4470" : "#fff3d6") + R(-2, 78, 104, 24, "#e9c46a", 0, 2.4) + S("M-2 88h104", 1.2) + R(6, 10, 40, 58, "#a0673a", 2, 2.4) + R(10, 14, 32, 50, night ? "#e8e2c8" : "#fffaf0", 1, 2) +
    S("M10 30h32M10 47h32M26 14v50M18 14v50M34 14v50", 1.2) + R(58, 26, 36, 4, "#a0673a", 1, 2) + R(64, 14, 10, 12, "#ffd6a5", 2, 1.6) + R(78, 16, 10, 10, "#c8e6c9", 2, 1.6),
  bukeok: () => sky("#f3e1c7") + R(-2, 78, 104, 24, "#c9a27a", 0, 2.4) + P("M8 78V54H52V78Z", "#b07a45", 2.4) + P("M22 78V66Q30 58 38 66V78Z", "#3d3355", 2) + P("M26 78Q24 70 30 66Q32 72 34 78Z", "#ff7b3a", 1.4) +
    E(30, 52, 18, 6, "#3d3355", 2.2) + P("M14 50Q30 34 46 50Z", "#4a4e69", 2.2) + R(64, 40, 28, 38, "#d9a066", 2, 2.2) + S("M64 52h28M64 64h28", 1.2),
  field: () => sky() + hill(54, "#cfe1b9", 3) + R(-2, 60, 104, 42, "#c9a27a", 0, 2.4) + S("M-2 70Q50 64 102 70M-2 82Q50 76 102 82M-2 94Q50 88 102 94", 1.4) +
    [[12, 74], [40, 66], [70, 78], [86, 92], [24, 90], [58, 96]].map(([x, y]) => E(x, y, 4, 2.6, "#adb5bd", 1.6)).join(""),
  stream: () => sky() + hill(60, "#c7e9b0", 3) + P("M-2 74Q30 64 60 74T102 70V86Q70 80 40 90T-2 88Z", "#8ecae6", 2.2) + S("M14 78q4 -3 8 0M54 80q4 -3 8 0M80 76q4 -3 8 0", 1.4) + tuft(8, 98) + tuft(70, 98),
  heaven: () => sky("#bde0fe") + E(20, 92, 30, 12, "#ffffff", 2.4) + E(70, 96, 36, 12, "#ffffff", 2.4) + E(10, 20, 10, 5, "#fff", 2) + E(86, 30, 12, 5, "#fff", 2),
  sorghum: () => sky("#ffe8cc") + sunC(14, 14, 7) + hill(60, "#d8f3dc", 3) + R(-2, 66, 104, 36, "#e9c46a", 0, 2.4)
};
/** 장면 꾸밈: 눈물 · 반짝 · 바람 · 쿨쿨 · 음표 · 하트 · 땀 · 놀람 */
const FX = {
  tears: (x: number, y: number) => P(`M${x} ${y}q-2 4 0 5q2 -1 0 -5z`, "#8ecae6", 1.2) + P(`M${x + 9} ${y + 2}q-2 4 0 5q2 -1 0 -5z`, "#8ecae6", 1.2),
  spark: (x: number, y: number, r = 4) => P(star5(x, y, r, r * 0.42), "#ffe066", 1.4),
  sparks: (pts: number[][]) => pts.map(([x, y, r]) => FX.spark(x, y, r || 3.4)).join(""),
  wind: (x: number, y: number, dir = 1) => `<g fill="none" stroke="#8ecae6" stroke-width="2.6" stroke-linecap="round"><path d="M${x} ${y}h${16 * dir}q${6 * dir} 0 ${6 * dir} -5"/><path d="M${x - 2 * dir} ${y + 7}h${22 * dir}"/><path d="M${x} ${y + 14}h${14 * dir}q${6 * dir} 0 ${6 * dir} 5"/></g>`,
  zzz: (x: number, y: number) => `<g fill="none" stroke="#5a6bd6" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M${x} ${y}h4l-4 4h4"/><path d="M${x + 6} ${y - 6}h5l-5 5h5"/><path d="M${x + 13} ${y - 13}h6l-6 6h6"/></g>`,
  notes: (x: number, y: number) => `<g fill="#9b6bff" stroke="#3d3355" stroke-width="1.2"><ellipse cx="${x}" cy="${y}" rx="2.4" ry="1.8"/><ellipse cx="${x + 10}" cy="${y - 6}" rx="2.4" ry="1.8"/></g><path d="M${x + 2.2} ${y}v-9M${x + 12.2} ${y - 6}v-9" stroke="#3d3355" stroke-width="1.4"/>`,
  hearts: (pts: number[][]) => pts.map(([x, y, r = 3]) => P(`M${x} ${y + r}C${x - r * 2} ${y - r * 0.2} ${x - r * 0.8} ${y - r * 1.6} ${x} ${y - r * 0.4}C${x + r * 0.8} ${y - r * 1.6} ${x + r * 2} ${y - r * 0.2} ${x} ${y + r}Z`, "#ff5c8a", 1.2)).join(""),
  sweat: (x: number, y: number) => P(`M${x} ${y}q-2 4 0 5q2 -1 0 -5z`, "#bde0fe", 1.2),
  wow: (x: number, y: number) => `<g stroke="#e63946" stroke-width="2" stroke-linecap="round"><path d="M${x} ${y}v-6M${x - 5} ${y + 1}l-3 -4M${x + 5} ${y + 1}l3 -4"/></g>`,
  q: (x: number, y: number) => `<text x="${x}" y="${y}" font-size="10" font-weight="700" fill="#9b6bff" stroke="#3d3355" stroke-width=".6" font-family="sans-serif">?</text>`,
  speed: (x: number, y: number) => `<g stroke="#9aa5b8" stroke-width="2" stroke-linecap="round"><path d="M${x} ${y}h-10M${x - 2} ${y + 6}h-14M${x} ${y + 12}h-10"/></g>`,
  glow: (x: number, y: number, r: number, c = "#fff3b0") => `<circle class="glow" cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".6"/>`,
  bub: (x: number, y: number) => C(x, y, 2, "#fff", 1.2) + C(x + 3, y - 6, 1.4, "#fff", 1) + C(x - 1, y - 11, 2.4, "#fff", 1.2)
};

type TSpot = Spot & { r?: number; sh?: boolean };
/** 땅(g)에 서 있게: 발끝이 g에 닿아요(그림자도 함께) */
const on = (k: string, x: number, g: number, s: number, o: { f?: boolean; v?: number; r?: number } = {}): TSpot =>
  ({ k, x, y: g - (PEOPLE[k] ? 0.6 : 0.45) * s, s, flip: o.f, v: o.v, r: o.r, sh: true });
/** 공중·벽에 놓기(그림자 없음) */
const at = (k: string, x: number, y: number, s: number, o: { f?: boolean; v?: number; r?: number } = {}): TSpot => ({ k, x, y, s, flip: o.f, v: o.v, r: o.r });

function spotSvg(i: TSpot) {
  let g = anyAt(i);
  if (i.r) g = `<g transform="rotate(${i.r} ${i.x} ${i.y})">${g}</g>`;
  if (i.sh && !i.r) g = `<ellipse cx="${i.x}" cy="${(i.y + (PEOPLE[i.k] ? 0.6 : 0.45) * i.s - 0.6).toFixed(1)}" rx="${(i.s * 0.3).toFixed(1)}" ry="${Math.max(1.2, i.s * 0.045).toFixed(1)}" fill="#3d3355" opacity=".14"/>` + g;
  return g;
}

/** 장면: n 이름 · bg 배경 · it 그림들 · fg 꾸밈 */
interface Scene { n: string; bg: string; it: TSpot[]; fg?: string; alts?: Record<string, string> }
const sc = (n: string, bg: string, it: TSpot[], fg = ""): Scene => ({ n, bg, it, fg });

/** 🌊 바다 이야기: 그림이 오기 전에는 연한 바다색 바탕에 쪽 번호만(그림을 대신 그리지 않아요) · n은 그림 설명(한글 대체 텍스트), alts는 중간 그림 설명 */
const seaBg = (p: string) => `<defs><linearGradient id="seag${p}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9f3f8"/><stop offset="1" stop-color="#9fd8e8"/></linearGradient></defs>` +
  `<rect width="100" height="100" fill="url(#seag${p})"/><text x="50" y="58" text-anchor="middle" font-size="22" font-weight="700" fill="#4b98b0" font-family="sans-serif">${p}</text>`;
const sea = (p: number, n: string, alts: Record<string, string> = {}): Scene => ({ n, bg: seaBg(String(p).padStart(2, "0")), it: [], alts });
/** 🦖 공룡 이야기: 그림이 오기 전에는 연한 초록 바탕에 쪽 번호만 */
const dinoBg = (p: string) => `<defs><linearGradient id="dinog${p}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef7dc"/><stop offset="1" stop-color="#cfe8b4"/></linearGradient></defs>` +
  `<rect width="100" height="100" fill="url(#dinog${p})"/><text x="50" y="58" text-anchor="middle" font-size="22" font-weight="700" fill="#6c9a45" font-family="sans-serif">${p}</text>`;
const dinoS = (p: number, n: string, alts: Record<string, string> = {}): Scene => ({ n, bg: dinoBg(String(p).padStart(2, "0")), it: [], alts });
const DINO_COVER = { n: "빛나는 공룡 책을 든 주환이 뒤로 커다란 티라노사우루스가 다정하게 고개를 숙이고, 나무 사이로 친구들이 얼굴을 내밀어요.", bg: dinoBg("00") };
/** 🏮 푸언니 마을 이야기: 그림이 오기 전에는 남색 밤하늘에 노란 등불빛(글자 · 숫자 없음) */
const puBg = (p: string) => `<defs><radialGradient id="pug${p}" cx="50%" cy="62%" r="70%"><stop offset="0" stop-color="#ffe7a3"/><stop offset=".18" stop-color="#f3c35a" stop-opacity=".85"/><stop offset=".5" stop-color="#2c3a6e"/><stop offset="1" stop-color="#172049"/></radialGradient></defs>` +
  `<rect width="100" height="100" fill="url(#pug${p})"/>` + [[14, 16], [30, 9], [72, 12], [86, 24], [58, 7], [22, 30], [80, 38]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 0.9 : 1.3}" fill="#fff6d6" opacity=".85"/>`).join("") +
  `<path d="M0 86Q25 74 50 80T100 76V100H0Z" fill="#101838" opacity=".75"/><rect x="45" y="52" width="10" height="13" rx="3" fill="#ffd36b" opacity=".9"/><path d="M44 52H56L53 48H47Z" fill="#7a5a2e"/>`;
const puS = (p: number, n: string): Scene => ({ n, bg: puBg(String(p).padStart(2, "0")), it: [] });
/** 🩰 「손잡고, 하나 둘 셋!」: 그림이 오기 전에는 분홍빛 무대 조명(글자 · 숫자 없음) */
const balBg = (p: string) => `<defs><radialGradient id="bag${p}" cx="50%" cy="60%" r="75%"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#fbe3ef"/><stop offset="1" stop-color="#cfdcf7"/></radialGradient></defs><rect width="100" height="100" fill="url(#bag${p})"/><ellipse cx="50" cy="80" rx="34" ry="8" fill="#fff" opacity=".8"/>`;
const balS = (p: number, n: string, alts: Record<string, string> = {}): Scene => ({ n, bg: balBg(String(p).padStart(2, "0")), it: [], alts });
const BALLET_COVER = { n: "꽃과 풍선으로 꾸민 어린이집 무대에서 색색의 발레 옷을 입은 다섯 친구가 손잡고 폴짝 뛰어올라요.", bg: balBg("00") };
const PU3_COVER = { n: "밤하늘 아래 초록빛 추억의 길을 손잡고 걷는 채빈이와 채은이, 파란 등불을 든 파랑이, 길 끝 우산꽃 아래 작게 보이는 푸언니", bg: puBg("00") };
const PU2_COVER = { n: "솜구름 배를 타고 파란 실을 따라가는 채빈이와 채은이, 망토를 휘날리는 푸언니, 뒤로 거대한 털실 고래와 거꾸로 숲", bg: puBg("00") };
const PU_COVER = { n: "언덕 위에서 푸언니를 사이에 두고 손을 잡은 채빈이와 채은이의 뒷모습, 아래로 노란 등불이 가득한 마을", bg: puBg("00") };
export const SEA_COVER = { n: "결이와 새봄이가 엄마와 함께 반짝이는 바닷속에서 손을 잡고 헤엄치고, 위로 만타가오리가 날아가요.", bg: seaBg("00") };

/** 이야기 → 쪽마다 장면 한 장 */
export const TALE_SCENES: Record<string, Scene[]> = {
  cinderella: [
    sc("청소하는 신데렐라", BG.kitchen(), [at("broom", 40, 72, 28), on("cinder", 26, 92, 32), on("stepmom", 66, 92, 32, { f: true }), on("sis1", 88, 94, 22, { f: true })], FX.sweat(18, 52)),
    sc("생쥐 친구들", BG.kitchen(), [on("cinder", 52, 92, 34), on("mouse", 24, 96, 14), on("mouse", 80, 96, 13, { f: true, v: 1 }), at("broom", 76, 70, 24, { f: true })], FX.notes(64, 40) + FX.notes(30, 46)),
    sc("성에서 온 초대장", BG.room("#fde2e4", "#e9c46a"), [on("stepmom", 30, 94, 32), on("sis1", 56, 94, 28), on("sis2", 80, 94, 28, { f: true }), at("letter", 30, 30, 22)], FX.sparks([[18, 20], [44, 22, 2.6]])),
    sc("혼자 남은 신데렐라", BG.night(), [at("castle", 80, 52, 26), on("cinder", 36, 94, 36)], moonC(16, 16, 7) + FX.tears(32, 52)),
    sc("요정 할머니", BG.night(), [on("fairygm", 64, 94, 36, { f: true }), on("cinder", 30, 94, 32)], FX.glow(64, 64, 26) + FX.sparks([[48, 30], [84, 34, 2.6], [70, 22, 2.4], [52, 50, 2]]) + moonC(16, 14, 6)),
    sc("요정 할머니의 마법", BG.night(), [on("mouse", 12, 96, 12), on("coach", 50, 92, 46), on("cinderball", 84, 96, 28, { f: true })], FX.sparks([[40, 24], [70, 18, 2.6], [88, 50, 2.4], [14, 40, 2.4]])),
    sc("열두 시 약속", BG.night(), [at("clock", 74, 30, 30), on("fairygm", 30, 94, 34), on("cinderball", 66, 96, 30, { f: true })], FX.spark(52, 20)),
    sc("무도회", BG.palace(), [on("prince", 38, 94, 34), on("cinderball", 64, 94, 34, { f: true })], FX.hearts([[50, 24, 3.4], [40, 36, 2.4], [62, 38, 2.4]]) + FX.notes(22, 50) + FX.notes(76, 54)),
    sc("땡땡땡! 열두 시", BG.stairs(), [at("clock", 20, 22, 26), on("cinderball", 76, 70, 30, { f: true }), on("slipper", 40, 92, 16)], FX.speed(92, 44) + FX.sparks([[34, 80, 2.4], [48, 82, 2]])),
    sc("유리 구두의 주인", BG.room("#e7f0ff", "#d9a066"), [on("prince", 26, 94, 32), on("sis1", 58, 94, 28, { f: true }), on("sis2", 82, 94, 24, { f: true }), on("slipper", 44, 96, 14)], FX.q(56, 40) + FX.sweat(66, 58)),
    sc("꼭 맞은 유리 구두", BG.room("#e7f0ff", "#d9a066"), [on("prince", 32, 94, 32), on("cinder", 66, 94, 32, { f: true }), on("slipper", 52, 97, 14)], FX.sparks([[50, 80, 4], [60, 72, 2.6], [42, 70, 2.4]]) + FX.hearts([[50, 40, 3]])),
    sc("오래오래 행복하게", BG.palace(), [on("prince", 36, 94, 34), on("cinderball", 62, 94, 34, { f: true }), on("mouse", 14, 97, 12), on("mouse", 88, 97, 12, { f: true })], FX.hearts([[50, 22, 4], [24, 36, 2.6], [76, 34, 2.6]]) + FX.sparks([[36, 14, 2.4], [64, 12, 2.4]]))
  ],
  snowwhite: [
    sc("눈처럼 하얀 공주", BG.palace(), [on("snow", 50, 94, 36), at("bird", 22, 40, 14, { v: 1 }), at("bird", 80, 44, 12, { f: true })], FX.sparks([[30, 22, 2.4], [70, 22, 2.4]]) + FX.hearts([[50, 30, 2.6]])),
    sc("말하는 요술 거울", BG.palace("#efe6ff"), [at("mirror", 30, 50, 40), on("queen", 70, 94, 36, { f: true })], FX.sparks([[30, 16, 2.6], [46, 30, 2]])),
    sc("화가 난 왕비", BG.palace("#efe6ff"), [on("queen", 34, 94, 36), on("hunter", 72, 94, 32, { f: true }), at("mirror", 12, 40, 18)], FX.wow(34, 30) + FX.sweat(80, 54)),
    sc("착한 사냥꾼", BG.forest(true), [on("hunter", 26, 94, 32), on("snow", 70, 94, 30, { f: true })], FX.speed(92, 66)),
    sc("숲속 오두막", BG.forest(), [on("hstick", 66, 86, 46), on("snow", 26, 94, 30)], FX.q(36, 36)),
    sc("일곱 난쟁이", BG.room("#f6e2b3", "#c98b5a", false), [at("bed", 74, 52, 30), on("snow", 50, 92, 30), on("dwarf", 18, 96, 20), on("dwarf2", 32, 98, 18), on("dwarf", 72, 98, 18, { f: true, v: 1 }), on("dwarf2", 88, 96, 20, { f: true })], win(12, 12, 18, 18)),
    sc("즐거운 오두막", BG.meadow("#c7f0c2"), [on("hstick", 82, 70, 30), on("snow", 46, 94, 32), on("dwarf", 18, 96, 20), on("dwarf2", 74, 96, 20, { f: true })], FX.notes(28, 44) + FX.notes(62, 40) + FX.hearts([[46, 30, 2.6]])),
    sc("독사과", BG.night("#3a2a5a"), [on("hag", 38, 94, 34), at("apple", 66, 60, 22), at("mirror", 82, 36, 22)], FX.glow(66, 60, 14, "#d0f4c4") + FX.sparks([[60, 44, 2.4], [74, 48, 2]])),
    sc("사과 한 입", BG.forest(), [on("hstick", 80, 76, 34), on("hag", 26, 94, 30), on("snow", 58, 94, 30, { f: true }), on("apple", 42, 96, 12)], FX.q(64, 36)),
    sc("깊은 잠", BG.forest(), [at("snow", 50, 80, 30, { r: -90 }), on("dwarf", 18, 96, 20), on("dwarf2", 84, 96, 20, { f: true }), on("flower", 34, 97, 10), on("flower", 66, 97, 10, { v: 1 })], FX.tears(14, 70) + FX.tears(80, 70) + FX.zzz(60, 60)),
    sc("지나가던 왕자님", BG.forest(), [on("prince", 32, 94, 34), on("snow", 66, 94, 30, { f: true }), at("apple", 84, 40, 10, { r: 30 })], FX.speed(90, 40) + FX.sparks([[70, 30, 2.4]])),
    sc("다시 깨어난 공주", BG.palace(), [on("snow", 42, 92, 32), on("prince", 66, 92, 32, { f: true }), on("dwarf", 14, 97, 18), on("dwarf2", 88, 97, 18, { f: true })], FX.hearts([[54, 24, 3.4], [30, 34, 2.4], [80, 32, 2.4]]))
  ],
  aladdin: [
    sc("가난한 알라딘", BG.town(), [on("aladdin", 36, 94, 32), on("aladmom", 66, 94, 32, { f: true })], ""),
    sc("낯선 마법사", BG.town(), [on("aladdin", 30, 94, 30), on("magician", 68, 94, 34, { f: true })], FX.q(36, 40)),
    sc("보물 동굴", BG.cave(), [on("coins", 22, 96, 26), on("jewels", 82, 96, 20), on("aladdin", 50, 92, 30), on("lamp", 72, 96, 16)], FX.sparks([[16, 70, 2.6], [88, 74, 2.4], [74, 82, 2.4]])),
    sc("닫혀 버린 동굴", BG.cave(), [on("aladdin", 50, 94, 30), at("magician", 84, 22, 22, { f: true }), at("rock", 50, 16, 30)], FX.wow(50, 50) + FX.sweat(40, 60)),
    sc("램프의 요정", BG.cave(), [on("aladdin", 26, 94, 28), on("lamp", 46, 96, 14), at("genie", 66, 44, 46)], FX.glow(66, 46, 30, "#e7dcff") + FX.sparks([[44, 70, 2.6], [88, 20, 2.4], [50, 24, 2]])),
    sc("집으로!", BG.town(), [on("aladdin", 40, 94, 30), on("aladmom", 66, 94, 30, { f: true }), at("genie", 84, 28, 26, { f: true })], FX.hearts([[54, 36, 2.6]]) + FX.sparks([[20, 30, 2.4]])),
    sc("시장의 공주님", BG.town(), [on("aladdin", 30, 94, 30), on("princessA", 68, 94, 32, { f: true }), on("basket", 50, 96, 12)], FX.hearts([[50, 40, 2.8], [42, 50, 2]])),
    sc("멋진 궁전", BG.desert(), [on("palace2", 52, 74, 56), on("aladdin", 22, 96, 24), on("princessA", 82, 96, 24, { f: true }), at("genie", 14, 26, 18)], FX.sparks([[50, 10, 3], [80, 30, 2.4]]) + FX.hearts([[52, 84, 2.6]])),
    sc("헌 램프 삽니다", BG.town(), [on("magician", 38, 94, 34), on("lamp", 66, 96, 14), on("lamp", 80, 96, 12, { f: true }), on("lamp", 58, 80, 10)], FX.notes(16, 50)),
    sc("사라진 궁전", BG.desert(), [on("magician", 28, 94, 32), at("genie", 64, 50, 34, { f: true }), at("palace2", 78, 20, 26)], FX.wind(40, 22, 1) + FX.wow(28, 34)),
    sc("램프를 되찾아요", BG.palace("#e9e4f2"), [at("magician", 66, 84, 28, { r: 90 }), on("aladdin", 22, 94, 28), on("princessA", 44, 94, 28), at("lamp", 34, 52, 14)], FX.zzz(70, 62) + FX.sparks([[34, 40, 2.6]])),
    sc("오래오래 행복하게", BG.palace(), [on("aladdin", 34, 94, 32), on("princessA", 60, 94, 32, { f: true }), at("genie", 84, 40, 26, { f: true })], FX.hearts([[48, 24, 3.4]]) + FX.sparks([[20, 26, 3], [70, 16, 2.4], [30, 14, 2]]))
  ],
  pigs: [
    sc("엄마 돼지의 말", BG.meadow(), [on("house", 76, 70, 34), on("pig", 40, 92, 34), on("pig", 16, 96, 16, { v: 1 }), on("pig", 62, 96, 16), on("pig", 86, 97, 14, { f: true })], FX.hearts([[40, 40, 2.6]])),
    sc("지푸라기 집", BG.meadow(), [on("hstraw", 34, 84, 40), on("pig", 72, 94, 24, { f: true }), on("ball", 88, 96, 10)], FX.notes(70, 50)),
    sc("나뭇가지 집", BG.meadow("#c7e9b0"), [on("hstick", 36, 84, 40), on("pig", 72, 94, 24, { f: true, v: 1 }), on("hstraw", 90, 66, 14)], FX.notes(70, 50)),
    sc("튼튼한 벽돌집", BG.meadow(), [on("hbrick", 40, 84, 44), on("pig", 78, 94, 24, { f: true })], R(64, 88, 8, 5, "#e76f51", 1, 1.4) + R(66, 83, 8, 5, "#e76f51", 1, 1.4) + FX.sweat(70, 56)),
    sc("후우! 지푸라기 집", BG.meadow(), [on("wolf", 24, 94, 36), at("hstraw", 72, 46, 30, { r: 30 }), on("pig", 86, 96, 18, { f: true })], FX.wind(44, 56, 1) + `<path d="M58 70l6 -4M66 78l8 -2M60 84l6 2" stroke="#e9b949" stroke-width="2.4" stroke-linecap="round"/>`),
    sc("와르르 나무 집", BG.meadow("#c7e9b0"), [on("wolf", 22, 94, 34), at("hstick", 68, 70, 34, { r: 18 }), on("pig", 84, 97, 16, { f: true }), on("pig", 94, 97, 14, { f: true, v: 1 })], FX.wind(40, 54, 1) + FX.sweat(88, 82)),
    sc("끄떡없는 벽돌집", BG.meadow(), [on("wolf", 22, 94, 34), on("hbrick", 68, 84, 46)], FX.wind(40, 50, 1) + FX.sweat(14, 58) + `<circle cx="58" cy="65" r="3" fill="#ffc2d1" stroke="#3d3355" stroke-width="1"/><circle cx="77" cy="65" r="3" fill="#ffc2d1" stroke="#3d3355" stroke-width="1"/>`),
    sc("펄펄 끓는 물", BG.kitchen(), [on("pot", 26, 82, 24), on("pig", 60, 96, 22), on("pig", 78, 97, 18, { v: 1 }), on("pig", 92, 97, 14), at("wolf", 24, 12, 18, { r: 180 })], FX.wow(60, 78)),
    sc("앗, 뜨거!", BG.meadow(), [on("hbrick", 30, 84, 40), at("wolf", 78, 66, 30, { f: true }), on("pig", 20, 97, 14)], FX.speed(62, 62) + FX.sweat(70, 48) + FX.sweat(88, 50) + `<path d="M66 82l-4 3M70 86l-2 4" stroke="#ff7b3a" stroke-width="2" stroke-linecap="round"/>`),
    sc("사이좋은 삼형제", BG.meadow(), [on("hbrick", 50, 76, 44), on("pig", 22, 96, 22), on("pig", 50, 98, 22, { v: 1 }), on("pig", 78, 96, 22, { f: true })], sunC(14, 14, 7) + FX.hearts([[36, 80, 2.4], [64, 80, 2.4]]))
  ],
  redhood: [
    sc("빨간 모자", BG.village(), [on("redhood", 44, 94, 36), on("tree", 84, 70, 30)], bloom(20, 90) + bloom(28, 94, "#c8a2ff") + FX.hearts([[60, 36, 2.4]])),
    sc("할머니 심부름", BG.room("#fff3e0", "#e9c46a"), [on("redmom", 30, 94, 34), on("redhood", 66, 94, 30, { f: true }), on("basket", 48, 96, 16)], ""),
    sc("숲길에서 만난 늑대", BG.forest(), [on("redhood", 30, 94, 30), on("wolf", 70, 94, 32, { f: true }), on("basket", 46, 96, 12)], FX.q(80, 44)),
    sc("예쁜 꽃 좀 봐", BG.meadow("#c7f0c2"), [on("redhood", 28, 94, 30), on("flower", 50, 96, 14), on("tulip", 62, 96, 12), at("wolf", 84, 60, 20, { f: true })], FX.speed(98, 58) + bloom(40, 98) + bloom(72, 98, "#ffd23f")),
    sc("할머니로 변장한 늑대", BG.room("#fff3c4", "#d9a066"), [on("bed", 46, 96, 64), at("wolf", 30, 64, 26), at("nightcap", 28, 51, 16)], FX.q(64, 40)),
    sc("귀가 왜 이렇게 커요?", BG.room("#fff3c4", "#d9a066"), [on("bed", 44, 96, 56), at("wolf", 30, 62, 24), at("nightcap", 28, 50, 14), on("redhood", 82, 94, 28, { f: true })], FX.q(70, 50) + FX.q(76, 44)),
    sc("너를 잡아먹으려고!", BG.room("#ffe5d9", "#d9a066"), [on("bed", 30, 96, 44), at("wolf", 56, 64, 34), on("redhood", 86, 94, 26, { f: true })], FX.wow(86, 52) + FX.sweat(80, 66)),
    sc("드르렁 쿨쿨", BG.room("#fff3c4", "#d9a066"), [on("bed", 36, 96, 52), at("wolf", 34, 72, 28, { r: -80 }), on("hunter", 80, 94, 32, { f: true })], FX.zzz(48, 52)),
    sc("모두 무사해요", BG.room("#fff3c4", "#d9a066"), [on("grandma", 22, 94, 28), on("redhood", 46, 94, 28), on("hunter", 76, 94, 32, { f: true })], FX.hearts([[34, 50, 2.4]]) + FX.sparks([[60, 30, 2.4]])),
    sc("약속할게요", BG.village(), [on("redmom", 22, 94, 28), on("redhood", 46, 94, 28), on("grandma", 70, 94, 26, { f: true }), at("wolf", 92, 46, 12, { f: true })], FX.hearts([[34, 50, 2.4], [58, 50, 2.4]]) + FX.speed(98, 44))
  ],
  jack: [
    sc("잭과 늙은 소", BG.village(), [on("jackmom", 24, 94, 30), on("jack", 48, 94, 28), on("cow", 78, 94, 30, { f: true, v: 1 })], ""),
    sc("시장 가는 길", BG.road(), [on("jack", 22, 90, 26), on("cow", 46, 88, 26, { v: 1 }), on("oldman", 78, 92, 30, { f: true })], FX.q(86, 42)),
    sc("요술 콩 다섯 알", BG.road(), [on("jack", 28, 92, 30), on("oldman", 74, 92, 30, { f: true }), at("beans", 51, 54, 16)], FX.sparks([[44, 44, 2.4], [60, 42, 2]])),
    sc("창밖으로 휙!", BG.room("#fde2e4", "#e9c46a"), [on("jackmom", 46, 94, 34), on("jack", 20, 94, 24), at("beans", 78, 30, 12)], FX.wow(46, 40) + FX.speed(70, 34)),
    sc("하늘까지 자란 콩나무", BG.village(), [on("house", 22, 82, 28), at("beanstalk", 62, 50, 100), on("jack", 84, 94, 22, { f: true })], FX.wow(84, 66)),
    sc("구름 위의 성", BG.clouds(), [at("beanstalk", 18, 70, 70), on("castle", 70, 92, 44), at("jack", 24, 50, 16)], FX.sparks([[50, 30, 2.4]])),
    sc("킁킁, 사람 냄새!", BG.hall(), [on("giant", 34, 96, 58), at("basket", 78, 90, 14), on("jack", 88, 96, 14, { f: true })], FX.q(56, 26) + FX.sweat(92, 76)),
    sc("황금 알을 낳는 암탉", BG.hall(), [on("giant", 30, 96, 56), on("hen", 66, 96, 20), on("goldegg", 82, 97, 10)], FX.sparks([[82, 82, 3], [74, 74, 2]])),
    sc("살금살금 도망!", BG.clouds(), [on("giant", 22, 96, 50), on("jack", 72, 94, 24, { f: true }), at("hen", 82, 70, 12, { f: true })], FX.speed(96, 70) + FX.wow(22, 36)),
    sc("콩나무를 베어요", BG.village(), [at("beanstalk", 58, 50, 100), on("jack", 34, 94, 28), at("axeiron", 46, 74, 16), on("jackmom", 84, 94, 26, { f: true })], FX.wow(66, 80)),
    sc("황금 알 부자", BG.village(), [at("beanstalk", 70, 90, 60, { r: 80 }), on("jack", 26, 92, 28), on("jackmom", 50, 92, 28, { f: true }), on("hen", 76, 72, 16), on("goldegg", 86, 72, 8)], FX.hearts([[38, 50, 2.6]]) + sunC(14, 14, 7))
  ],
  race: [
    sc("깡충깡충 토끼", BG.meadow(), [on("bunny", 30, 90, 26), on("turtle", 72, 94, 22, { f: true })], FX.speed(16, 70)),
    sc("달리기 시합 할래?", BG.road(), [on("bunny", 30, 90, 26), on("turtle", 66, 92, 24, { f: true })], FX.q(44, 50)),
    sc("준비, 출발!", BG.road(), [on("bear", 50, 70, 22), on("fox", 76, 70, 18, { f: true }), on("bunny", 24, 92, 20), on("turtle", 46, 94, 18), at("flag", 90, 34, 18)], FX.notes(64, 44)),
    sc("저만치 앞서간 토끼", BG.road(), [on("bunny", 78, 82, 22), on("turtle", 18, 94, 18)], FX.speed(66, 66) + FX.sweat(28, 78)),
    sc("나무 그늘 낮잠", BG.road(), [on("tree", 36, 78, 38), at("bunny", 36, 86, 20, { r: -80 }), on("turtle", 86, 94, 14, { f: true })], FX.zzz(46, 72)),
    sc("한 걸음, 또 한 걸음", BG.road(), [on("tree", 22, 78, 34), at("bunny", 22, 86, 18, { r: -80 }), on("turtle", 64, 90, 22)], FX.zzz(30, 72) + FX.sweat(72, 74)),
    sc("깜짝 놀란 토끼", BG.meadow("#c7f0c2"), [on("bunny", 22, 94, 24), on("turtle", 64, 92, 20), at("flag", 84, 60, 26)], FX.wow(22, 64) + FX.q(32, 60)),
    sc("거북이가 이겼다!", BG.meadow("#c7f0c2"), [at("flag", 60, 56, 30), on("turtle", 56, 92, 24), on("bunny", 18, 96, 18), on("bear", 86, 94, 20, { f: true })], FX.sparks([[40, 30, 3], [80, 26, 2.6], [70, 46, 2.4]]) + FX.speed(8, 84)),
    sc("놀려서 미안해", BG.meadow(), [on("bunny", 36, 94, 26), on("turtle", 66, 94, 24, { f: true })], FX.hearts([[50, 50, 3], [44, 40, 2]]))
  ],
  sunmoon: [
    sc("엄마와 오누이", BG.korea(), [on("choga", 74, 80, 40), on("hmom", 30, 94, 32), on("brother", 52, 96, 22), on("sister", 66, 97, 18, { f: true })], sunC(14, 14, 7)),
    sc("떡 하나 주면", BG.koreaNight(), [on("hmom", 26, 94, 30), on("tiger", 70, 94, 36, { f: true }), on("basket", 42, 96, 12)], FX.sweat(20, 54)),
    sc("고개를 넘을 때마다", BG.koreaNight(), [on("tiger", 52, 94, 40), on("basket", 20, 96, 14), at("ricecake", 76, 50, 12)], FX.wow(50, 40)),
    sc("엄마 왔다, 문 열어라", BG.koreaNight(), [on("choga", 36, 84, 50), on("tiger", 78, 94, 30, { f: true })], `<path d="M70 77Q78 66 86 77Z" fill="#fff" stroke="#3d3355" stroke-width="1.4"/>` + FX.notes(56, 50)),
    sc("털이 숭숭 난 손", BG.hanok(true), [at("tigerdoor", 26, 44, 66), on("brother", 66, 94, 24, { f: true }), on("sister", 84, 96, 20, { f: true })], FX.wow(74, 58) + FX.sweat(64, 66)),
    sc("몰래 빠져나온 오누이", BG.koreaNight(), [on("well", 24, 94, 22), on("tree", 64, 86, 56), on("brother", 30, 92, 18), on("sister", 42, 94, 15)], FX.sweat(22, 72)),
    sc("나무 위의 오누이", BG.koreaNight(), [on("tree", 50, 88, 80), at("brother", 40, 30, 16), at("sister", 58, 30, 14, { f: true }), on("tiger", 80, 96, 24, { f: true })], FX.sweat(74, 74)),
    sc("튼튼한 동아줄", BG.koreaNight(), [at("rope", 30, 10, 40), on("tree", 50, 88, 80), at("brother", 38, 30, 14), at("sister", 56, 30, 12, { f: true }), at("tiger", 70, 66, 22, { f: true }), at("axeiron", 84, 56, 12)], FX.sparks([[24, 8, 3], [42, 12, 2.4]])),
    sc("하늘로 올라가요", BG.heaven(), [at("rope", 30, 40, 100), at("brother", 30, 38, 16), at("sister", 30, 62, 14), at("rope2", 72, 46, 70), at("tiger", 72, 76, 22)], FX.sparks([[18, 20, 3], [44, 14, 2.4]])),
    sc("수수밭에 쿵!", BG.sorghum(), [on("sorghum", 22, 100, 34), on("sorghum", 78, 100, 34), at("tiger", 50, 72, 30, { r: 160 }), at("rope2", 50, 20, 30)], FX.wow(50, 50)),
    sc("해님과 달님", BG.heaven(), [at("sun", 26, 32, 34), at("moon", 74, 32, 30), on("sister", 30, 88, 22), on("brother", 70, 88, 24, { f: true })], FX.sparks([[50, 14, 3], [86, 60, 2.4], [12, 60, 2.4]]))
  ],
  heungbu: [
    sc("착한 흥부, 욕심쟁이 놀부", BG.korea(), [on("giwa", 76, 80, 40), on("nolbu", 60, 96, 30, { f: true }), on("heungbu", 22, 94, 30), on("coins", 84, 96, 14)], FX.sweat(16, 54)),
    sc("작은 초가집", BG.korea(), [on("choga", 72, 80, 42), on("heungbu", 22, 94, 30), on("hwife", 42, 94, 28), on("sister", 58, 97, 16), on("brother", 88, 97, 16, { f: true })], FX.hearts([[32, 48, 2.4]])),
    sc("다리 다친 아기 제비", BG.korea(), [on("heungbu", 30, 94, 34), at("swallow", 64, 70, 22)], `<rect x="59" y="76" width="7" height="3.4" rx="1" fill="#fff" stroke="#3d3355" stroke-width="1"/>` + FX.hearts([[54, 50, 2.6]])),
    sc("주렁주렁 박", BG.korea(), [on("choga", 50, 84, 60), at("gourd", 30, 30, 16), at("gourd", 56, 26, 18), at("gourd", 74, 32, 14), at("swallow", 86, 14, 14, { f: true }), on("heungbu", 14, 97, 20)], FX.sparks([[42, 18, 2.4]])),
    sc("슬근슬근 톱질하세", BG.yard(), [on("heungbu", 18, 94, 28), on("hwife", 82, 94, 28, { f: true }), on("gourdgold", 50, 94, 34)], FX.sparks([[36, 54, 3], [64, 52, 3], [50, 44, 2.6]]) + `<path d="M28 70L72 70" stroke="#9aa5b8" stroke-width="2.6" stroke-dasharray="3 2"/>`),
    sc("나누는 흥부", BG.yard(), [on("heungbu", 26, 94, 30), on("sack", 46, 94, 18), on("villager", 70, 94, 28, { f: true }), on("rice", 88, 96, 12)], FX.hearts([[48, 50, 2.6], [58, 44, 2]])),
    sc("심술궂은 놀부", BG.yard(), [on("nolbu", 32, 94, 32), at("swallow", 68, 72, 20, { f: true })], `<rect x="62" y="82" width="8" height="4" rx="1" fill="#fff" stroke="#3d3355" stroke-width="1"/>` + FX.tears(66, 62)),
    sc("놀부네 박", BG.korea(), [on("giwa", 52, 84, 62), at("gourd", 32, 30, 16), at("gourd", 58, 26, 18), at("gourd", 76, 32, 14), on("nolbu", 12, 97, 20)], FX.notes(18, 60)),
    sc("도깨비가 우르르!", BG.yard(), [on("nolbu", 20, 94, 28), at("goblin", 60, 60, 30), at("goblin", 84, 70, 22, { f: true }), on("gourd", 72, 96, 16)], FX.wow(20, 48) + FX.sweat(30, 58)),
    sc("따뜻하게 맞아 준 흥부", BG.korea(), [on("nolbu", 28, 94, 30), on("heungbu", 64, 94, 32, { f: true }), on("choga", 88, 80, 26)], FX.tears(24, 62) + FX.hearts([[46, 46, 2.6]])),
    sc("사이좋은 형제", BG.korea(), [on("nolbu", 24, 94, 28), on("heungbu", 48, 94, 28), on("hwife", 72, 94, 26, { f: true }), on("sister", 90, 97, 14, { f: true })], FX.hearts([[36, 46, 2.6], [60, 44, 2.6]]) + sunC(86, 14, 7))
  ],
  axe: [
    sc("정직한 나무꾼", BG.korea(), [on("tree", 70, 82, 44), on("woodcutter", 32, 94, 34), at("axeiron", 50, 66, 14)], ""),
    sc("퐁당!", BG.lake(), [on("tree", 14, 64, 30), on("woodcutter", 26, 96, 30), at("axeiron", 58, 54, 14, { r: 40 })], `<path d="M50 70q6 -8 12 0q6 -8 12 0" stroke="#fff" stroke-width="2.6" fill="none"/>` + FX.wow(26, 52)),
    sc("엉엉 우는 나무꾼", BG.lake(), [on("woodcutter", 24, 96, 34)], FX.tears(20, 58) + `<circle cx="62" cy="66" r="4" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="62" cy="66" r="8" fill="none" stroke="#fff" stroke-width="1.2"/>`),
    sc("이 금도끼가 네 도끼냐?", BG.lake(), [at("spirit", 62, 46, 32), at("axegold", 86, 26, 20), on("woodcutter", 18, 97, 28)], FX.glow(62, 48, 24) + FX.sparks([[90, 12, 2.6]])),
    sc("이 은도끼가 네 도끼냐?", BG.lake(), [at("spirit", 62, 46, 32), at("axesilver", 86, 26, 20), on("woodcutter", 18, 97, 28)], FX.glow(62, 48, 24) + FX.sparks([[90, 12, 2.6]])),
    sc("네, 제 도끼예요!", BG.lake(), [at("spirit", 62, 46, 32), at("axeiron", 86, 26, 20), on("woodcutter", 18, 97, 28)], FX.glow(62, 48, 24) + FX.hearts([[28, 50, 2.6]])),
    sc("정직한 상", BG.korea(), [on("woodcutter", 30, 94, 34), on("axegold", 56, 96, 18), on("axesilver", 72, 96, 18), on("axeiron", 88, 96, 16)], FX.sparks([[56, 70, 3], [72, 72, 2.6], [42, 30, 2.4]])),
    sc("욕심쟁이 이웃", BG.lake(), [at("spirit", 62, 46, 30), at("axegold", 86, 26, 18), on("greedy", 20, 97, 28), at("axeiron", 44, 60, 12, { r: 60 })], FX.glow(62, 48, 22) + FX.notes(30, 50)),
    sc("거짓말쟁이 같으니!", BG.lake(), [on("greedy", 24, 96, 32)], FX.sparks([[60, 48, 3], [70, 40, 2.4], [54, 36, 2]]) + FX.tears(20, 58) + FX.q(40, 50))
  ],
  kongjwi: [
    sc("마음씨 고운 콩쥐", BG.yard(), [on("kongjwi", 26, 94, 32), at("broom", 42, 74, 22), on("smom", 64, 94, 30, { f: true }), on("patjwi", 86, 94, 24, { f: true })], FX.sweat(18, 52)),
    sc("검은 소가 도와줘요", BG.field(), [on("kongjwi", 22, 94, 30), on("hoe", 40, 96, 14), on("blackcow", 70, 90, 36, { f: true })], FX.hearts([[48, 52, 2.4]])),
    sc("밑 빠진 독", BG.yard(), [on("jarhole", 40, 94, 32), on("kongjwi", 18, 94, 26), on("smom", 70, 94, 26, { f: true }), on("patjwi", 88, 94, 22, { f: true })], FX.wow(18, 46)),
    sc("두꺼비가 막아 줄게", BG.yard(), [on("kongjwi", 24, 94, 30), on("jarhole", 58, 92, 30), on("toad", 82, 96, 16, { f: true })], FX.tears(20, 56) + FX.q(86, 74)),
    sc("가득 찬 독", BG.yard(), [on("jar", 34, 92, 30), on("toad", 52, 96, 12), on("kongjwi", 76, 94, 28, { f: true }), on("sack", 14, 96, 16)], FX.sparks([[34, 60, 2.6]]) + FX.sweat(68, 56)),
    sc("콕콕 참새들", BG.yard(), [on("sack", 40, 94, 26), at("bird", 22, 62, 14), at("bird", 58, 58, 14, { f: true }), at("bird", 40, 50, 12, { v: 1 }), on("kongjwi", 80, 94, 28, { f: true })], FX.notes(64, 40)),
    sc("하늘에서 온 선녀님", BG.heaven(), [at("seonnyeo", 62, 48, 34), on("kongjwi", 24, 92, 28), at("kshoe", 44, 62, 12)], FX.sparks([[80, 20, 3], [46, 20, 2.4], [86, 60, 2.4]]) + FX.glow(62, 48, 24)),
    sc("냇가에 떨어진 꽃신", BG.stream(), [on("kongjwi2", 24, 94, 28), at("kshoe", 50, 78, 12), on("palanquin", 82, 64, 30)], FX.wow(24, 48) + FX.speed(14, 72)),
    sc("꽃신의 주인을 찾아라", BG.village(), [on("magistrate", 30, 94, 32), on("patjwi", 66, 94, 28, { f: true }), on("kshoe", 50, 96, 12)], FX.sweat(70, 54) + FX.q(78, 40)),
    sc("꼭 맞은 꽃신", BG.village(), [on("magistrate", 30, 94, 32), on("kongjwi2", 66, 94, 30, { f: true }), on("kshoe", 50, 96, 12)], FX.hearts([[48, 44, 3], [40, 54, 2]]) + FX.sparks([[50, 84, 2.6]]))
  ],
  jara: [
    sc("병이 난 용왕님", BG.seaPalace(), [on("dragonking", 32, 92, 34), on("turtle", 72, 94, 22, { f: true }), at("fish", 70, 28, 14, { f: true })], FX.sweat(22, 54) + FX.sweat(42, 50)),
    sc("자라가 길을 떠나요", BG.sea(), [at("turtle", 50, 50, 30, { r: -20 })], FX.bub(30, 70) + FX.bub(70, 60) + FX.speed(30, 50)),
    sc("산속에서 만난 토끼", BG.korea(), [on("turtle", 30, 94, 26), on("bunny", 68, 94, 26, { f: true })], FX.notes(46, 44) + FX.q(80, 50)),
    sc("자라 등에 업혀", BG.sea(), [at("turtle", 50, 62, 34), at("bunny", 52, 42, 22)], FX.bub(20, 70) + FX.bub(80, 56) + FX.wow(52, 26)),
    sc("네 간이 필요하구나", BG.seaPalace(), [on("dragonking", 70, 92, 34, { f: true }), on("bunny", 28, 94, 24), on("turtle", 46, 96, 16)], FX.wow(28, 64) + FX.sweat(38, 72)),
    sc("토끼의 꾀", BG.seaPalace(), [on("bunny", 30, 94, 26), on("dragonking", 70, 92, 32, { f: true })], `<ellipse cx="34" cy="30" rx="18" ry="12" fill="#fff" stroke="#3d3355" stroke-width="1.4"/><circle cx="26" cy="46" r="2.6" fill="#fff" stroke="#3d3355" stroke-width="1"/>` + `<path d="M22 36q4 -10 12 -8q10 -2 12 8z" fill="#adb5bd" stroke="#3d3355" stroke-width="1.2"/>` + FX.notes(52, 30)),
    sc("다시 육지로", BG.sea(), [at("turtle", 46, 56, 32, { r: -14 }), at("bunny", 48, 38, 20)], FX.bub(80, 70) + FX.speed(26, 56) + FX.sweat(60, 30)),
    sc("나 잡아 봐라!", BG.shore(), [on("turtle", 34, 80, 24), at("bunny", 72, 58, 24, { r: 12 })], FX.speed(60, 66) + FX.notes(82, 36)),
    sc("꾀 많은 토끼", BG.forest(), [on("bunny", 72, 92, 26), on("turtle", 22, 96, 20)], FX.q(28, 66) + FX.speed(58, 70) + FX.hearts([[82, 54, 2.4]]))
  ],
  // 🐦 파랑새반 이야기: 그림은 모두 새로 그린 그림(art/tales/jungle)이라 SVG 장면은 배경만 둬요
  jungle: [
    sc("작은 초록 문", BG.forest(), []),
    sc("가방에 뭐가 있어?", BG.forest(), []),
    sc("정글 속을 걸어요", BG.forest(), []),
    sc("이게 무슨 소리지?", BG.forest(), []),
    sc("개구리와 폴짝폴짝", BG.forest(), []),
    sc("아기 코끼리와 쿵쿵쿵", BG.forest(), []),
    sc("아야! 내 무릎!", BG.forest(), []),
    sc("길을 잃었어요", BG.forest(), []),
    sc("쉿! 커다란 발자국", BG.forest(), []),
    sc("깜깜한 동굴", BG.forest(), []),
    sc("호랑이다!", BG.forest(), []),
    sc("같이 먹자!", BG.forest(), []),
    sc("다 함께 걸어요", BG.forest(), []),
    sc("내일 또 만나!", BG.forest(), [])
  ],
  santa: [
    sc("아직 육십 밤", BG.room(), []),
    sc("어떻게 생겼을까?", BG.room(), []),
    sc("뭘 받고 싶어?", BG.room(), []),
    sc("열 밤 남았어요", BG.room(), []),
    sc("나만 못 받으면 어떡해?", BG.room(), []),
    sc("꾹! 후! 할 수 있어!", BG.room(), []),
    sc("하율이의 성", BG.room(), []),
    sc("마지막 쿠키", BG.room(), []),
    sc("이순신 장군처럼", BG.room(), []),
    sc("내 공룡 빌려줄게", BG.room(), []),
    sc("채은이와 푸언니", BG.room(), []),
    sc("이제 한 밤", BG.room(), []),
    sc("딸랑딸랑!", BG.room(), []),
    sc("안녕, 루돌프!", BG.room(), []),
    sc("선물이다!", BG.room(), []),
    sc("지아의 선물", BG.room(), []),
    sc("우리의 약속", BG.room(), [])
  ],
  dino: [
    dinoS(1, "어린이집 교실에서 주환이가 공룡 장난감 앞에 앉아 있고, 친구들이 둘러앉아 있어요.", {"b": "채빈이가 장난감 스테고사우루스를 들고 묻자, 주환이가 바로 대답해요.", "c": "하율이가 안킬로사우루스를 내밀자, 주환이가 팔짱을 끼고 어깨를 으쓱해요."}),
    dinoS(2, "이불이 깔린 낮잠 방에서 채빈이가 발이 덜렁거리는 장난감 티라노를 들어 보여요.", {"b": "걱정스러운 채빈이 옆에서 주환이가 장난감은 안 아프다고 말해요. 뒤에서는 친구들이 이불에 누워 있어요.", "c": "주환이가 자기 이불 위에 앉아 파란 손수건을 반바지 오른쪽 주머니에 쏙 넣어요. 둘레 이불에는 친구 여섯 명이 누워 있어요."}),
    dinoS(3, "커튼을 친 낮잠 방에서 주환이 베개 밑으로 금빛이 반짝 새어 나와요.", {"b": "처음 보는 공룡 책이 저절로 펼쳐지고, 채빈이와 하율이가 졸린 눈을 비비며 다가와요.", "c": "책에서 터져 나온 금빛 소용돌이에 일곱 친구가 깜짝 놀라며 빨려 들어가요."}),
    dinoS(4, "빌딩만큼 큰 나무 숲 풀밭에 일곱 친구가 쿵 떨어져 어리둥절하고, 독수리만 한 잠자리가 날아요.", {"b": "채빈이가 푸언니를 꼭 안고, 주환이는 눈을 반짝반짝 빛내요.", "c": "주환이가 허리에 손을 얹고 씩씩하게 말하지만, 뒤의 친구들은 아직 불안해요."}),
    dinoS(5, "바스락거리는 풀숲에서 닭만 한 공룡이 톡 튀어나와 세 친구가 깜짝 놀라요.", {"b": "작은 공룡이 푸언니 머리 위에 폴짝 올라앉자 채빈이가 내려오라고 해요.", "c": "주환이가 씩 웃으며 이름을 말하자 책의 첫 번째 별이 반짝 켜져요."}),
    dinoS(6, "아기 트리케라톱스가 아장아장 걸어오고, 하율이가 손가락 세 개를 펴고 뿔을 세어요.", {"b": "주환이가 트리케라톱스라고 외치자 두 번째 별이 켜져요.", "c": "아기 공룡이 시우 얼굴 쪽으로 에취! 재채기를 해서 시우 얼굴이 젖어요."}),
    dinoS(7, "지친 소민이가 커다란 나무에 기댔는데, 그 나무는 사실 공룡 다리예요.", {"b": "올려다보니 나무보다 높은 곳에 브라키오사우루스의 얼굴이 있어요. 세 친구는 공룡 발목에도 못 미쳐요.", "c": "브라키오사우루스가 서 있고, 채빈 · 소민 · 주환이가 높이 든 머리에서 긴 목을 타고 등 쪽으로 주르륵 미끄러져 내려와요. 맨 앞은 채빈이에요."}),
    dinoS(8, "꽝! 꽝! 공룡 두 마리가 머리로 박치기를 하고, 친구들이 고사리 뒤에서 지켜봐요.", {"b": "로운이가 헬멧이냐고 묻자, 주환이가 머리뼈라고 손가락으로 설명해요.", "c": "박치기한 공룡 두 마리가 어질어질 빙글빙글 돌다가 털썩 주저앉아요."}),
    dinoS(9, "파란 하늘 아래 언덕에 커다란 날개 그림자가 휘익 지나가고, 친구들이 하늘을 가리켜요.", {"b": "책에서 삐 소리가 나고, 주환이가 쟤는 공룡이 아니라고 손가락을 저어요.", "c": "파란 하늘을 나는 프테라노돈을 주환이가 자신 있게 가리키자 다섯 번째 별이 켜져요."}),
    dinoS(10, "빽빽한 숲 그늘이 갑자기 조용해지고, 풀숲에서 노란 눈 세 쌍이 번쩍여요.", {"b": "칠면조만 한 깃털 공룡 벨로키랍토르 세 마리가 나타나고, 여섯 번째 별이 켜져도 아무도 웃지 않아요."}),
    dinoS(11, "랍토르들이 우뚝 멈춰 덜덜 떨더니 꽁지 빠지게 달아나요.", {"b": "쿵! 쿵! 쿵! 땅이 흔들리고, 친구들이 서로 꼭 붙잡아요.", "c": "나무 사이로 거대한 티라노사우루스가 햇빛 속으로 나와 울부짖고, 주환이는 티라노 무릎에도 못 미쳐요."}),
    dinoS(12, "일곱 친구가 커다란 바위 뒤에 몸을 낮추고 숨어서 겁먹은 얼굴로 속삭여요.", {"b": "주환이가 티라노사우루스를 외치지만 책의 일곱 번째 별은 깜깜해요.", "c": "주환이가 머리를 긁적이며 당황하고, 친구들이 걱정스럽게 바라봐요."}),
    dinoS(13, "책에서 따뜻한 하트 모양 빛이 솟아올라요.", {"b": "주환이가 바위 너머를 살짝 보니, 멀리서 거대한 티라노가 오른발을 들고 절뚝거려요.", "c": "주환이는 아직 바위 뒤에 숨어 있고, 멀리 있는 티라노의 눈에 눈물이 그렁그렁해요. 주환이가 발이 아픈 거라고 깨달아요."}),
    dinoS(14, "친구들이 가지 말라며 주환이 옷을 붙잡아요.", {"b": "주환이가 떨리는 손을 내밀며 한 발, 또 한 발 거대한 티라노에게 다가가요.", "c": "티라노(왼쪽, 오른쪽을 봄)의 커다란 콧구멍이 주환이 코앞까지 와서 킁킁 냄새를 맡고, 아픈 오른발(보는 사람 쪽 발)을 천천히 들어 보여요."}),
    dinoS(15, "티라노 발바닥에 박힌 커다란 나무 가시를 주환이가 힘껏 당겨요.", {"b": "지아가 주환이 허리를 잡고, 친구들이 기차처럼 줄줄이 붙어 함께 가시를 당겨요.", "c": "가시가 쏘옥 빠지고 일곱 친구가 뒤로 발라당 넘어져요."}),
    dinoS(16, "주환이가 파란 손수건을 꺼내 티라노의 오른발에 꼭 묶어 줘요.", {"b": "티라노가 고개를 숙여 주환이를 할짝 핥자, 주환이 머리가 뾰족 솟아요.", "c": "친구들이 깔깔 웃고, 드디어 일곱 번째 별이 켜져요."}),
    dinoS(17, "티라노가 숲을 향해 크앙! 친구들을 부르고, 일곱 친구는 옆 풀밭에 서서 바라봐요.", {"b": "아기 트리케라톱스와 커다란 브라키오사우루스가 숲에서 다가오고, 로운이가 신나서 두 팔을 들고 소리쳐요.", "c": "모두 함께 천천히 걸어요. 티라노는 손수건 묶은 오른발로 조심조심, 브라키오사우루스와 아기 트리케라톱스도 함께, 하늘에는 프테라노돈이 빙글빙글."}),
    dinoS(18, "노을 진 하늘로 별 일곱 개가 반짝이며 날아올라요.", {"b": "티라노가 머리를 땅에 내려놓고, 주환이가 커다란 코를 꼭 안아 줘요.", "c": "티라노가 짧은 앞발을 파닥파닥 흔들고, 친구들이 금빛 속으로 슈우웅 날아올라요."}),
    dinoS(19, "낮잠 방에서 소미 선생님이 웃으며 주환이를 깨워요.", {"b": "주환이가 눈을 비비며 둘러보니 공룡도 빛나는 책도 없어요.", "c": "선생님과 친구들이 뾰족 솟은 주환이 머리를 보고 웃어요."}),
    dinoS(20, "주환이가 장난감 티라노에게 달려가 미안하다고 말해요.", {"b": "텅 빈 주머니를 뒤집어 본 주환이가, 장난감 티라노 발에 묶인 파란 손수건을 발견해요.", "c": "채빈이가 공룡 이름을 묻자, 장난감 티라노를 든 주환이가 씩 웃어요."}),
  ],
  ballet: [
    balS(1, "커다란 공연장에서 분홍 막이 열리고 무대에서 빛이 쏟아져요.", {"b": "발레리나가 빛나는 나비 날개와 함께 높이 뛰어올라요.", "c": "채빈이가 두 손을 모으고 무대를 바라봐요.", "d": "채은이가 벌떡 일어나 한 팔을 번쩍 들어요."}),
    balS(2, "어린이집 잔디 마당에서 지아가 친구들에게 이야기해요.", {"b": "소민이가 손을 번쩍 들고, 채빈이는 푸언니를 안고 있어요.", "c": "하율이가 발레 책을 펼치고 팔을 우아하게 들어요.", "d": "푸언니를 안은 채빈이와 지아가 마주 보며 웃어요."}),
    balS(3, "다섯 친구가 나란히 발레 교실로 걸어가요.", {"b": "발레 선생님이 큰 별 문과 작은 별 문을 알려 줘요.", "c": "채은이가 언니를 꼭 붙잡고, 채빈이가 옆 교실을 가리켜요.", "d": "두 자매가 새끼손가락을 걸고 약속해요."}),
    balS(4, "발레 선생님과 친구들이 무릎을 살짝 굽혀요.", {"b": "소민이와 지아가 앉아서 발끝을 쭉 뻗어요.", "c": "발레 선생님이 한 발로 서서 다리를 뒤로 쭉 뻗어요.", "d": "엉덩방아를 찧은 소민이가 깔깔 웃고, 친구들은 한 발로 비틀거려요."}),
    balS(5, "채은이가 엉덩이를 살랑살랑 흔들며 춤을 춰요.", {"b": "채은이가 둥글게 모은 두 팔을 보며 동그란 빵을 떠올려요.", "c": "채은이가 배를 만지며 김이 모락모락 나는 밥을 떠올려요."}),
    balS(6, "발레 선생님이 다섯 친구에게 대회 이야기를 해요.", {"b": "소민이는 신나서 뛰고, 채빈이는 눈을 반짝여요."}),
    balS(7, "소민이와 지아가 엉덩이를 쿵 부딪쳐요.", {"b": "네 친구가 꽃, 나비, 바람, 별 그림을 둘러앉아 봐요.", "c": "하율이 둘레에서 그림이 반짝이며 살아나요.", "d": "채빈이가 노란 별 그림을 들고 활짝 웃어요."}),
    balS(8, "친구들은 벌써 춤을 추고, 채빈이는 고개를 갸웃해요.", {"b": "지아가 채빈이에게 손을 내밀어요.", "c": "네 친구가 손을 잡고 처음으로 함께 움직여요."}),
    balS(9, "채은이가 집에서 한 바퀴 돌아요.", {"b": "채빈이가 식탁 위의 빵 세 개를 보고 방긋 웃고, 채은이는 고개를 갸웃해요.", "c": "채빈이가 동그란 빵을 들어 채은이에게 보여 줘요."}),
    balS(10, "채빈이의 둥근 팔 옆에 동그란 빵이 떠올라요.", {"b": "다리를 뒤로 뻗은 채은이 위에 기다란 빵이 떠올라요.", "c": "빙그르르 도는 채은이 옆에 꽈배기 빵이 떠올라요.", "d": "두 자매가 거실에서 빵 구름과 함께 춤춰요.", "e": "채빈이는 빵을, 채은이는 밥을 맛있게 먹어요."}),
    balS(11, "밤에 잠이 오지 않는 채빈이를 채은이가 바라봐요.", {"b": "푸언니를 사이에 두고 두 자매가 손을 꼭 잡아요."}),
    balS(12, "채은이가 막 사이로 커다란 무대를 바라봐요.", {"b": "채빈이가 채은이 앞에 앉아 꽃 화관을 고쳐 줘요.", "c": "채은이가 자기 두 손을 꼭 맞잡고 용기를 내요."}),
    balS(13, "채은이가 음악 물결이 흐르는 무대에서 춤을 시작해요.", {"b": "채은이가 다리를 뒤로 뻗고, 뒤에 빵 모양 빛이 반짝여요.", "c": "채은이가 무대에서 엉덩방아를 찧고 눈이 동그래졌어요.", "d": "채빈이가 푸언니를 꼭 안고 채은이를 응원해요."}),
    balS(14, "채은이가 벌떡 일어나 활짝 웃어요.", {"b": "채은이가 반짝이는 빛 속에서 빙그르르 돌아요.", "c": "채은이가 끝까지 춤을 추고 멋지게 멈춰요.", "d": "사람들이 채은이에게 크게 손뼉을 쳐요."}),
    balS(15, "채빈이가 무대 앞에서 발을 떼지 못해요.", {"b": "지아가 채빈이에게 작은 소리로 속삭여요.", "c": "네 친구가 가까이 모여 떨린다고 이야기해요."}),
    balS(16, "채빈이가 벌떡 일어나던 채은이를 떠올려요.", {"b": "채빈이가 활짝 웃으며 먼저 손을 내밀어요.", "c": "네 친구가 손을 잡고 환한 무대로 걸어 나가요."}),
    balS(17, "네 친구가 꽃처럼 굽히고 나비처럼 뛰어요.", {"b": "네 친구가 바람처럼 돌고 별처럼 뻗어요.", "c": "꽃과 나비와 별빛이 가득한 무대에서 네 친구가 함께 춤춰요.", "d": "무대 옆에서 채은이가 언니들을 크게 응원해요."}),
    balS(18, "발레 선생님이 채은이에게 금메달을 걸어 줘요.", {"b": "채은이가 금메달을 쿠키처럼 바라봐요.", "c": "채빈이가 금메달을 건 채은이를 꼭 안아 줘요."}),
    balS(19, "발레 선생님이 네 친구에게 트로피를 줘요.", {"b": "소민이가 폴짝 뛰고 하율이가 손뼉을 쳐요.", "c": "네 친구가 트로피를 함께 들고, 지아가 눈물을 닦아요."}),
    balS(20, "채은이가 언니들의 트로피를 살짝 만져 봐요.", {"b": "파란 하늘 아래 다섯 친구가 손을 한데 모아요.", "c": "지아가 어린이집 공연을 떠올리고, 채은이가 폴짝폴짝 뛰어요."}),
    balS(21, "공연이 열리는 하얀 어린이집에 풍선과 꽃이 가득해요.", {"b": "소미 선생님과 향경 선생님, 시우와 로운이와 주환이가 공연을 보러 왔어요.", "c": "하린이와 윤식이가 맨 앞에 앉아 있어요.", "d": "다섯 친구가 무대에서 손을 잡아요.", "e": "음악이 멈춰 다섯 친구가 깜짝 놀라요."}),
    balS(22, "네 친구가 가운데 선 채빈이를 바라봐요.", {"b": "채빈이가 의자에 앉은 푸언니를 보며 숨을 크게 쉬어요.", "c": "채빈이의 노래가 분홍빛 물결이 되어 퍼져요.", "d": "채은이가 노래에 맞춰 엉덩이를 살랑살랑 흔들어요.", "e": "다섯 친구가 둥글게 손잡고 춤추고 모두가 손뼉을 쳐요."}),
    balS(23, "다섯 친구가 치마를 잡고 발레 인사를 해요.", {"b": "채빈이가 두근두근 웃고 친구들이 손을 번쩍 들어요.", "c": "채은이가 배를 톡톡 두드리고 언니들이 크게 웃어요.", "d": "다섯 친구가 손잡고 햇살 속으로 달려가요."})
  ],
  pu3: [
    puS(1, "녹아 가는 눈 옆으로 노란 개나리가 핀 길에서 안전모를 쓰고 활짝 웃으며 자전거를 타는 채빈이"),
    puS(2, "침대 위에 앉아 있는 푸언니와, 문가에서 손을 흔들고 나가는 채빈이"),
    puS(3, "푸언니 볼에 뽀뽀하는 채은이와 그 모습을 보고 웃는 채빈이"),
    puS(4, "나무 벤치에 푸언니를 앉히고 손가락 하나를 세우며 말하는 채빈이, 뒤에 커다란 미끄럼틀"),
    puS(5, "빈 벤치 위에서 노랗게 반짝이는 동그란 발자국 하나, 그 앞에 선 채빈이와 아빠의 뒷모습"),
    puS(6, "남색 별 이불이 들리며 그 속에 초록빛 길이 열리는 순간, 놀란 두 자매"),
    puS(7, "어두운 길 위로 하나둘 켜지는 동그란 발자국, 폴짝 뛰는 채은이와 채빈이와 파랑이"),
    puS(8, "반짝이는 유리 집 안에서 인형들 사이에 앉은 푸언니, 유리 밖에서 손잡고 다가오는 남자와 여자"),
    puS(9, "두 팔로 집게를 꼭 붙잡고 대롱대롱 매달린 푸언니"),
    puS(10, "비행기 의자에 앉은 푸언니에게 안전띠를 매 주는 아빠와 옆자리의 엄마"),
    puS(11, "겨울 바닷가에서 손안의 초록 단추를 보는 채빈이와 깜짝 놀란 파랑이, 멀리 파도를 보는 푸언니"),
    puS(12, "높은 탑 창가에 앉아 노란 불빛이 켜진 강을 보는 푸언니, 뒤에서 고개를 갸웃하는 채빈이"),
    puS(13, "눈 오는 밤, 푸언니에게 커다란 방울 모자를 씌워 주는 엄마와 전구 줄을 든 아빠, 엉덩이춤을 추는 채은이"),
    puS(14, "따뜻한 어둠에 손을 넣은 채빈이, 손끝에서 은은하게 번지는 주황빛"),
    puS(15, "노래하는 채빈이와, 노래가 금빛 실처럼 흘러 하나씩 켜지는 발자국"),
    puS(16, "엄마의 동그란 배에 귀를 대고 노래하는 푸언니, 문가에서 놀라 바라보는 채빈이"),
    puS(17, "엄마 아빠가 잠든 밤, 아기 침대 옆에서 작은 회색 꿈 구름을 쫓는 푸언니"),
    puS(18, "둥근 빛 속 추억들에 둘러싸여 눈물을 글썽이며 웃는 채빈이"),
    puS(19, "보슬비 내리는 놀이터, 커다란 우산꽃 아래 벤치에서 콧노래하며 옆자리를 닦는 푸언니"),
    puS(20, "우산꽃 아래에서 와락 껴안은 채빈이와 푸언니"),
    puS(21, "언니와 푸언니를 한꺼번에 끌어안은 채은이, 볼을 맞대고 웃는 셋"),
    puS(22, "푸언니를 안고 눈을 감은 채빈이, 원피스에서 은은하게 빛나는 초록 단추"),
    puS(23, "아침 햇살이 드는 침대에서 푸언니를 발견하고 활짝 웃는 채빈이, 옆에서 자는 채은이"),
    puS(24, "푸언니를 무릎에 꼭 안고 커다란 미끄럼틀을 내려오는 채빈이")
  ],
  pu2: [
    puS(1, "빨간 나뭇잎이 떨어지는 창가, 푸언니를 안고 멀리 바라보는 채빈이, 작아진 신발을 신어 보는 채은이"),
    puS(2, "쏟아진 장난감 더미 속에서 희미하게 빛나는 파란 단추, 놀란 두 자매"),
    puS(3, "다시 깨어난 푸언니를 와락 안고 기쁜 눈물이 맺힌 채빈이, 깜짝 놀라 펄쩍 뛰는 채은이 (망토는 아직 없음)"),
    puS(4, "별 망토를 두른 푸언니 앞에서 두 단추를 함께 누르는 두 자매, 이불 속에서 터져 나오는 파란 빛"),
    puS(5, "채은이가 든 파란 단추의 빛에 낡은 지도의 그림이 떠오르는 순간, 들여다보는 채빈이와 푸언니 가족, 창밖의 깜깜한 파랑이네 집"),
    puS(6, "구름 바다에서 입을 크게 벌린 거대한 털실 고래와 그 앞의 조그만 솜구름 배, 채은이를 안은 푸언니"),
    puS(7, "별이 가득한 고래 배 속, 피아노 건반처럼 놓인 별 위를 뛰는 채은이와 별을 살짝 만지는 채빈이"),
    puS(8, "나무가 하늘에서 거꾸로 자라는 숲, 위로 올라가는 비, 나뭇가지 사이의 분홍 물고기, 머리카락이 쏟아진 채은이"),
    puS(9, "은빛 호수에서 거품 세수를 하는 둥근 달, 솜구름 배를 타고 무지개를 넘으며 손을 흔드는 두 자매"),
    puS(10, "양말 새들이 날고 우산 꽃이 핀 섬, 손을 흔드는 작은 분홍 장갑과 놀란 채빈이"),
    puS(11, "부엉이 할머니 앞에서 분홍 장갑을 가슴에 안은 채빈이, 멀리 깜깜섬으로 이어지는 파란 실"),
    puS(12, "안개 속에서 배를 도는 하얀 이불 유령들, 푸언니 손을 잡은 채빈이와 납작 엎드린 사과푸"),
    puS(13, "노란 빛 속에서 이불 유령을 꼭 안아 주는 푸언니, 깔깔 웃는 유령들, 주먹을 쥔 채은이"),
    puS(14, "산처럼 커다란 그림자 앞으로 날아오르는 작은 푸언니, 아래에서 응원하는 두 자매"),
    puS(15, "힘이 빠져 떨어지는 푸언니를 두 팔로 받는 채빈이"),
    puS(16, "푸언니를 품에 안고 별 망토를 두른 채빈이, 겁나지만 단단한 눈빛"),
    puS(17, "파란 실이 그림자 밑의 작은 발로 이어진 것을 발견한 채빈이, 뒤에서 푸언니를 안은 채은이"),
    puS(18, "노래하며 걸어가는 채빈이, 노래가 금빛 실처럼 퍼지며 작아지는 그림자"),
    puS(19, "작은 파랑이를 꼭 안아 주는 채빈이, 손에 든 별빵"),
    puS(20, "한 팔에 푸언니를 안고 단추를 내민 채은이와 가슴의 단추를 누르는 파랑이, 깜깜섬 가득 번지는 파란 빛"),
    puS(21, "노란 등불 마을에 처음 켜진 파란 등불, 집 앞에서 파랑이를 안은 푸언니 엄마, 하늘에 떠 있는 털실 고래"),
    puS(22, "언덕 잔치, 별 배지를 단 채빈이와 방울 양말을 신고 춤추는 채은이"),
    puS(23, "별빛 이불 길 위에서 꼭 안은 채빈이와 푸언니, 사이로 쏙 들어온 채은이"),
    puS(24, "아침 햇살이 드는 방, 창가의 장갑과 별 배지, 이불을 번쩍 든 채빈이와 초록 단추를 든 채은이, 찡긋한 푸언니")
  ],
  pu: [
    puS(1, "아늑한 침대에서 푸언니를 안고 노래하는 채빈이, 침대 위에서 엉덩이춤을 추는 채은이"),
    puS(2, "창문으로 들어온 노란 불빛, 채빈이 볼을 두드리는 푸언니, 깜짝 놀라 일어난 두 자매"),
    puS(3, "창가에 앉아 먼 곳의 노란 불빛을 바라보는 푸언니, 그 옆에서 놀란 얼굴의 채빈이"),
    puS(4, "이불 속으로 이어지는 별빛 터널, 신나게 먼저 기어 들어가는 채은이와 망설이는 채빈이"),
    puS(5, "천으로 만든 마을 전경, 솜구름과 털실 나무와 단추 꽃, 입을 벌리고 바라보는 두 자매"),
    puS(6, "할아버지 곰을 와락 안은 채은이, 웃음을 터뜨린 빵집 아저씨 곰과 아기 곰, 배를 잡고 웃는 채빈이"),
    puS(7, "두 팔을 벌리고 달려온 엄마 품에 폭 안긴 푸언니, 옆에서 눈물을 글썽이는 아빠, 바라보는 두 자매"),
    puS(8, "푹신한 베개 언덕을 데굴데굴 구르는 콩이, 몽이, 푸언니, 채빈이와 파란 단추를 들어 보는 채은이"),
    puS(9, "등불 켜진 부엌, 김이 나는 별빵과 보라색 수프, 작은 의자에 앉은 푸언니와 엄마 아빠, 수프를 먹는 채은이와 망설이는 채빈이"),
    puS(10, "창가의 노란 등불 앞에 선 엄마 곰과 채빈이, 창밖으로 혼자 깜깜한 파랑이네 집"),
    puS(11, "언덕에서 마을 사람들과 신나게 춤추는 채은이, 조금 떨어져 수프 그릇을 든 채 불안한 얼굴로 푸언니를 보는 채빈이"),
    puS(12, "거센 남색 바람에 하나씩 꺼지는 등불, 서로 붙어 선 두 자매와 놀란 마을 사람들"),
    puS(13, "바람에 굴러 내려오는 콩이, 꼭대기에 꺼진 큰 등불이 있는 깜깜한 언덕을 올려다보는 채빈이"),
    puS(14, "바람을 맞으며 손을 잡고 언덕을 오르는 두 자매, 채빈이 품에서 빛나는 푸언니의 눈"),
    puS(15, "커다란 등불 앞에서 눈을 감은 채빈이, 등불 속에 켜진 콩알만 한 불빛"),
    puS(16, "푸언니를 사이에 두고 꼭 안은 두 자매, 뒤에서 환하게 터져 나오는 노란 빛"),
    puS(17, "다시 등불이 켜진 마을과 빛나는 이불 길, 환호하는 마을 사람들, 한쪽에 깜깜한 파랑이네 집"),
    puS(18, "기뻐서 눈물이 찔끔 난 채빈이의 볼을 작은 손으로 닦아 주는 푸언니, 은은한 등불빛"),
    puS(19, "푸언니의 오른발에 노란 단추를 달아 주는 엄마 곰, 옆에 나란히 선 두 자매와 아빠 곰"),
    puS(20, "이불 길 위에서 돌아보는 푸언니와 두 자매, 저 멀리 작게 손을 흔드는 엄마 아빠와 노란 등불 하나"),
    puS(21, "아침 햇살 드는 침대, 푸언니를 받아 안고 활짝 웃는 채은이와 다정하게 바라보는 채빈이, 오른발의 노란 단추"),
    puS(22, "밤 창가, 하늘의 노란 별 하나와 채은이 주머니에서 새어 나오는 파란 빛, 한쪽 눈을 찡긋한 푸언니"),
  ],
  ocean: [
    sea(1, "바다 탐험가 엄마가 커다란 잠수 가방을 들고 집에 돌아오자 결이와 새봄이가 달려가요.", {"b": "엄마가 소파에서 바다 이야기를 들려주고, 쌍둥이가 눈을 반짝이며 들어요.", "c": "엄마 머리 위 꿈 구름 속에서 버스만큼 커다란 범고래가 헤엄쳐요."}),
    sea(2, "새봄이가 침대 위에서 폴짝폴짝 뛰며 바다에 가고 싶어 해요.", {"b": "결이가 이불 속에서 빼꼼 내다보고, 작은 구름 속에 깊고 캄캄한 바다가 보여요."}),
    sea(3, "엄마가 작은 물안경 두 개를 꺼내 쌍둥이에게 보여 줘요.", {"b": "새봄이는 후다닥 가방을 싸고, 결이는 물안경을 들고 가만히 서 있어요.", "c": "새봄이가 결이의 손을 꼭 잡고 활짝 웃어요."}),
    sea(4, "비행기가 구름 위로 슈웅 날아올라요.", {"b": "인도네시아의 작은 섬에 도착하니 바다가 별처럼 반짝반짝 빛나요.", "c": "새봄이가 하늘과 바다를 가리키며 바다가 더 파랗다고 감탄해요."}),
    sea(5, "배 위에서 엄마가 쌍둥이에게 물안경과 오리발을 씌워 줘요.", {"b": "장비를 다 입은 쌍둥이가 펭귄처럼 뒤뚱뒤뚱 걸으며 서로 보고 웃어요.", "c": "엄마가 손가락으로 동그라미를 만들어 '괜찮아' 신호를 알려 줘요."}),
    sea(6, "엄마와 새봄이가 배에서 바다로 풍덩 뛰어들어요.", {"b": "다리가 후들후들 떨리던 결이도 하나, 둘, 셋, 풍덩 뛰어들어요.", "c": "물속에서 결이 뒤로 공기방울이 뽀글뽀글 올라와 새봄이가 깔깔 웃어요."}),
    sea(7, "셋이 공기방울을 뽀글뽀글 내며 산호 위로 천천히 내려가요.", {"b": "분홍·노랑·초록 산호가 꽃밭처럼 피어 있고, 결이가 손가락으로 동그라미를 만들어요.", "c": "결이가 '괜찮아' 손 신호를 하고 눈으로 활짝 웃어요."}),
    sea(8, "조금 더 깊은 푸른 바다로 셋이 내려가요.", {"b": "귀가 아픈 결이가 얼굴을 찡그리며 손가락으로 귀를 가리켜요.", "c": "엄마가 결이의 손을 잡고 셋이 함께 천천히 올라가요."}),
    sea(9, "배 위에서 눈물이 글썽한 결이를 엄마가 다정하게 달래요.", {"b": "엄마가 물안경 위로 코를 잡고 살살 바람을 넣는 법을 보여 줘요.", "c": "코를 잡고 흥 하는 새봄이의 얼굴이 찐빵처럼 부풀어 결이가 푸하하 웃어요."}),
    sea(10, "결이가 엄마 손과 새봄이 손을 잡고 조금 내려가서 코를 잡고 흥 해요.", {"b": "조금 더 내려가 다시 흥 하자, 결이의 귀가 하나도 안 아파요.", "c": "해낸 결이가 눈을 반짝이며 자랑스러워해요."}),
    sea(11, "말미잘 속에서 흰동가리가 까꿍 하고 나오고 결이가 깜짝 놀라요.", {"b": "결이가 커다란 바위 뒤에 숨었는데, 바위가 움직이기 시작해요.", "c": "바위가 아니라 커다란 바다거북이 눈을 깜빡이며 결이를 봐요."}),
    sea(12, "엄마가 분홍 산호를 가리키며 누가 숨어 있는지 물어요.", {"b": "쌍둥이가 고개를 갸웃거리며 찾다가 분홍 해마를 발견해요.", "c": "손가락보다 작은 분홍 해마가 산호에 꼭 숨어 있어요."}),
    sea(13, "작은 복어가 새봄이의 물안경 앞으로 헤엄쳐 와 눈이 딱 마주쳐요.", {"b": "깜짝 놀란 복어가 공처럼 빵빵하게 부풀었어요.", "c": "결이가 빵빵한 복어와 새봄이를 번갈아 보며 웃음을 참아요."}),
    sea(14, "바닷속에서 물고기 패션쇼가 열리고 쌍둥이가 구경해요.", {"b": "무지개 옷을 입은 만다린피시가 살랑살랑 뽐내요.", "c": "지느러미로 뒤뚱뒤뚱 걷는 씬벵이 뒤에서 결이도 오리발로 뒤뚱거려요."}),
    sea(15, "모래 위 작은 조개껍데기가 달싹달싹 열려요.", {"b": "조개 안에서 까만 눈 두 개가 쏙 나와요. 아기 문어예요!", "c": "손톱만 한 아기 문어가 작은 다리를 흔들며 인사해요."}),
    sea(16, "작은 빨간 문어가 스르륵 엄마 쪽으로 다가오고, 쌍둥이가 손가락으로 가리켜요.", {"b": "작은 빨간 문어가 엄마 머리 위에 철퍼덕 앉아 우스꽝스러운 모자 같아요.", "c": "아무것도 모르는 엄마 옆에서 쌍둥이가 배를 잡고 웃어요."}),
    sea(17, "갑자기 바다가 어두워지고 문어와 물고기들이 휙 숨어요.", {"b": "커다란 그림자가 다가오고 새봄이가 덜덜 떨어요.", "c": "결이가 새봄이의 손을 꼭 잡고 용감한 눈빛을 보내요."}),
    sea(18, "그림자는 엄마 만타가오리였어요. 같은 곳을 빙글빙글 돌아요.", {"b": "바위 아래에서 낡은 그물에 걸린 아기 만타를 결이가 발견해요."}),
    sea(19, "캄캄한 바위 아래에서 결이의 가슴이 쿵쿵 뛰어요.", {"b": "무섭지만 아기 만타를 생각하며 결이가 코를 잡고 손전등을 딸깍 켜요.", "c": "결이가 엄마와 새봄이와 함께 아래로 내려가요."}),
    sea(20, "결이가 불을 비추고 새봄이가 엉킨 줄을 가리켜요.", {"b": "엄마가 잠수 가위로 그물 줄을 싹둑싹둑 잘라요.", "c": "셋이 힘을 모아 마지막 줄을 싹둑 자르는 순간이에요."}),
    sea(21, "빠져나온 아기 만타를 엄마 만타가 날개로 감싸 안아요.", {"b": "열 마리 만타가 셋의 머리 위에서 빙글빙글 춤을 춰요.", "c": "숨어 있던 바다 친구들이 모두 나와 구경해요."}),
    sea(22, "셋이 배로 돌아오고, 엄마가 결이에게 어떻게 해냈는지 물어요.", {"b": "결이가 함께라서 용기가 났다고 말하고, 새봄이가 씩 웃어요.", "c": "쌍둥이가 손을 꼭 잡고 웃고, 엄마가 둘을 꼭 안아요."}),
    sea(23, "멀리서 물이 푸슈우 솟고, 까맣고 하얀 범고래 등이 보여요.", {"b": "범고래가 하늘 높이 펄쩍 뛰어올라요.", "c": "물벼락을 맞은 셋이 흠뻑 젖어 깔깔 웃어요."}),
    sea(24, "밤이 되어 집에 돌아오고, 결이가 이불을 번쩍 들어 올려요.", {"b": "이불을 날개처럼 펄럭이는 결이와 범고래 흉내를 내는 새봄이가 신나게 놀아요.", "c": "빨간 모자를 머리에 올린 엄마가 문어 흉내를 내요.", "d": "셋이 꿈속에서 다시 바다로 풍덩 뛰어들어 만타·범고래와 헤엄쳐요."})
  ]
};

/** 새로 더한 세계 명작 · 전래동화: 그린 그림만 써요(설명은 data/classics.ts) */
for (const [k, L] of Object.entries(CLASSIC_ALT)) TALE_SCENES[k] = L.map((x) => ({ ...x, bg: sky("#f6ead2"), it: [] }));

/** 장면 그림 한 장 */
/** 그림이 4:3(가로로 긴)인 책의 세로 비율 · 다른 책은 정사각형 */
const artH = (k: string) => (k === "pu" || k === "pu2" || k === "pu3" ? 75 : 100);
export function taleArt(k: string, i = 0, size = 300, cls = "book", cut = "") {
  const list = TALE_SCENES[k]; if (!list) return "";
  const b = list[Math.max(0, Math.min(list.length - 1, i))];
  const id = `tk-${k}-${i}${cut}-${size}`;
  // 새로 그린 그림이 있으면 그 그림을 써요
  const url = paintedScene(k, Math.max(0, Math.min(list.length - 1, i)), cut);
  const alt = (isBlueClass() && CLASSIC_ALT_CLS[k]?.[`${i}${b.alts?.[cut] ? cut : ""}`]) || (cut && b.alts?.[cut]) || b.n; // 그림마다 한글 설명
  if (url) return imgSvg(url, size, `${cls} painted`, alt, 6, id, artH(k));
  // 빛(glow)은 사람 뒤에 깔아요
  const glows = (b.fg || "").match(/<circle class="glow"[^>]*\/>/g)?.join("") || "";
  const fg = (b.fg || "").replace(/<circle class="glow"[^>]*\/>/g, "");
  return `<svg class="${cls}" viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="${alt}"><clipPath id="${id}"><rect width="100" height="100" rx="6"/></clipPath><g clip-path="url(#${id})">${b.bg}${glows}${b.it.filter((x) => x.s > 0).map(spotSvg).join("")}${fg}</g></svg>`;
}

/** 🌊 바다 이야기 표지(ocean-p00) · 그림이 없으면 바다색 바탕 */
export function seaCover(k: string, size = 300, cls = "book") {
  const C = k === "dino" ? DINO_COVER : k === "pu" ? PU_COVER : k === "pu2" ? PU2_COVER : k === "pu3" ? PU3_COVER : k === "ballet" ? BALLET_COVER : SEA_COVER; // 🦖 공룡 이야기도 같은 방법
  const url = paintedCover(k);
  if (url) return imgSvg(url, size, `${cls} painted`, C.n, 6, `tc-${k}-${size}`, artH(k));
  return `<svg class="${cls}" viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="${C.n}"><clipPath id="tc-${k}-${size}"><rect width="100" height="100" rx="6"/></clipPath><g clip-path="url(#tc-${k}-${size})">${C.bg}</g></svg>`;
}
