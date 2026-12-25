/**
 * 70단계: 예체능 그림 — 몸동작 · 종이접기 · 색칠 그림 · 리듬 막대처럼 답이 그림에서 정확히 나오게 계산해서 그려요
 * 작은 그림은 sciArt의 sm(160×120), 큰 그림은 lg(320×200) 틀을 함께 써요.
 */
import { ART_GLYPH, type Glyph } from "../data/strokes";
import { HALF, type Half } from "./mathArt";
import { INK, part } from "./scene";
import { lg, sm, ST } from "./sciArt";
const T2 = `stroke="${INK}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"`;
const f1 = (v: number) => (Math.round(v * 10) / 10).toString();

// ── 색 ──
export const HEX: Record<string, string> = { 빨강: "#ff5a5f", 주황: "#ff9f43", 노랑: "#ffd43b", 초록: "#51cf66", 파랑: "#339af0", 보라: "#9775fa", 분홍: "#ff9ccb", 갈색: "#a5764b", 하늘색: "#9adcff", 검정: "#3a3a44", 회색: "#aab0bb", 하양: "#ffffff" };
export const pal = (...n: string[]): [string, string][] => n.map((x) => [x, HEX[x]]);
/** 물감 한 덩이 */
export const blob = (c: string) => sm(`<path d="M48 34q22-22 46-10q34-8 34 24q14 26-14 40q-18 16-42 6q-30 6-36-20q-12-22 12-40z" fill="${c}" ${ST}/><ellipse cx="66" cy="44" rx="10" ry="6" fill="#fff" opacity=".55" transform="rotate(-25 66 44)"/>`, "물감");
/** 물감 두 덩이를 섞는 그림 */
export const mixPic = (a: string, b: string, c = "") => lg(`<path d="M22 150q-10-60 40-92q60-40 140-26q90 14 100 84q4 62-60 60q-30-2-34-22q-6-22-34-14q-20 8-20 24q-10 28-60 22q-60-4-72-36z" fill="#f4d9b0" ${ST}/><circle cx="92" cy="78" r="27" fill="${a}" ${ST}/><text x="136" y="90" font-size="30" text-anchor="middle" fill="${INK}" font-family="Jua,sans-serif">+</text><circle cx="180" cy="72" r="27" fill="${b}" ${ST}/><text x="222" y="92" font-size="30" text-anchor="middle" fill="${INK}" font-family="Jua,sans-serif">=</text><circle cx="262" cy="104" r="27" fill="${c || "#fff"}" ${ST} ${c ? "" : 'stroke-dasharray="7 6"'}/>${c ? "" : `<text x="262" y="115" font-size="30" text-anchor="middle" fill="${INK}" font-family="Jua,sans-serif">?</text>`}`, "물감 섞기");

// ── 색칠 그림 ──
export interface PaintPic { name: string; e: string; regs: string[]; over: string; col: string[] }
const eye = (x: number, y: number, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x + 1.6}" cy="${y - 1.8}" r="${r / 3}" fill="#fff"/>`;
const ci = (x: number, y: number, r: number) => `M${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}z`;
const el = (x: number, y: number, a: number, b: number) => `M${x - a} ${y}A${a} ${b} 0 1 1 ${x + a} ${y}A${a} ${b} 0 1 1 ${x - a} ${y}z`;
const bx = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}z`;
const ln = (d: string) => `<path d="${d}" fill="none" ${ST}/>`;
export const PAINTS: PaintPic[] = [
  { name: "집", e: "🏠", regs: ["M100 12L22 70H178z", "M36 70H164V148H36z", "M84 98h32v50H84z", "M50 84h24v24H50z", "M126 84h24v24h-24z"], over: `<circle cx="108" cy="124" r="2.6" fill="${INK}"/>` + ln("M62 84v24M50 96h24M138 84v24M126 96h24"), col: ["빨강", "노랑", "갈색", "파랑", "파랑"] },
  { name: "물고기", e: "🐟", regs: ["M142 80L186 44V116z", "M22 80C30 34 90 16 146 80C90 144 30 126 22 80z", "M78 42C92 14 118 18 122 54C108 44 94 40 78 42z", "M96 78C112 62 128 72 128 88C116 96 102 92 96 78z"], over: eye(50, 72, 6) + ln("M34 92q10 8 20 2M74 52q14 28 0 56"), col: ["빨강", "주황", "빨강", "노랑"] },
  { name: "꽃", e: "🌸", regs: [ci(100, 26, 20), ci(134, 50, 20), ci(121, 90, 20), ci(79, 90, 20), ci(66, 50, 20), ci(100, 61, 18), "M100 156C64 156 52 134 50 118C78 118 96 130 100 156z"], over: ln("M100 110V158"), col: ["분홍", "분홍", "분홍", "분홍", "분홍", "노랑", "초록"] },
  { name: "배", e: "⛵", regs: ["M20 104H180L156 146H44z", "M94 14L30 90H94z", "M106 34L160 90H106z", "M100 6h26l-8 8 8 8h-26z"], over: ln("M100 6V104"), col: ["갈색", "빨강", "파랑", "노랑"] },
  { name: "나비", e: "🦋", regs: ["M94 74C70 10 14 10 18 52C20 82 60 90 94 78z", "M106 74C130 10 186 10 182 52C180 82 140 90 106 78z", "M94 84C56 84 30 104 46 134C64 154 92 124 96 92z", "M106 84C144 84 170 104 154 134C136 154 108 124 104 92z", el(100, 84, 8, 38)], over: ln("M96 48q-6-22-20-28M104 48q6-22 20-28"), col: ["보라", "보라", "분홍", "분홍", "갈색"] },
  { name: "로켓", e: "🚀", regs: ["M100 6C78 24 72 46 72 58H128C128 46 122 24 100 6z", "M72 58H128V112H72z", "M72 82L42 124L72 116z", "M128 82L158 124L128 116z", ci(100, 82, 14), "M82 112H118L100 154z"], over: "", col: ["빨강", "하늘색", "빨강", "빨강", "노랑", "주황"] },
  { name: "아이스크림", e: "🍦", regs: ["M62 82H138L100 156z", ci(74, 62, 26), ci(126, 62, 26), ci(100, 34, 26)], over: ln("M78 82L118 122M122 82L82 122"), col: ["갈색", "분홍", "초록", "노랑"] },
  { name: "자동차", e: "🚗", regs: ["M14 116V84Q16 72 34 70H166Q184 72 186 90V116z", "M48 70L68 34H128L150 70z", ci(56, 118, 20), ci(146, 118, 20), "M104 42H124L138 66H104z", "M74 42H96V66H60z"], over: `<circle cx="56" cy="118" r="7" fill="#fff" ${T2}/><circle cx="146" cy="118" r="7" fill="#fff" ${T2}/>`, col: ["빨강", "주황", "검정", "검정", "하늘색", "하늘색"] },
  { name: "애벌레", e: "🐛", regs: [ci(164, 96, 20), ci(134, 90, 21), ci(102, 96, 21), ci(70, 90, 21), ci(38, 80, 27)], over: eye(30, 76) + eye(48, 76) + ln("M32 92q7 7 14 0M28 56q-4-18-12-22M46 54q4-18 12-22"), col: ["초록", "노랑", "초록", "노랑", "초록"] },
  { name: "로봇", e: "🤖", regs: ["M64 18H136V64H64z", "M56 72H144V126H56z", "M32 76H50V114H32z", "M150 76H168V114H150z", "M68 132H92V154H68z", "M108 132H132V154H108z", bx(82, 86, 36, 24)], over: eye(84, 40, 6) + eye(116, 40, 6) + ln("M88 54H112M100 18V6") + `<circle cx="100" cy="6" r="4" fill="${INK}"/>`, col: ["하늘색", "파랑", "노랑", "노랑", "빨강", "빨강", "노랑"] },
  { name: "열기구", e: "🎈", regs: ["M100 8C52 8 44 58 78 104H86C68 62 74 24 100 8z", "M100 8C126 24 132 62 114 104H86C68 62 74 24 100 8z", "M100 8C148 8 156 58 122 104H114C132 62 126 24 100 8z", bx(82, 126, 36, 26)], over: ln("M80 104L84 126M120 104L116 126"), col: ["빨강", "노랑", "빨강", "갈색"] },
  { name: "무지개", e: "🌈", regs: ["M12 140A88 88 0 0 1 188 140H166A66 66 0 0 0 34 140z", "M34 140A66 66 0 0 1 166 140H144A44 44 0 0 0 56 140z", "M56 140A44 44 0 0 1 144 140H122A22 22 0 0 0 78 140z"], over: "", col: ["빨강", "노랑", "파랑"] }
];
export const paintBy = (n: string) => PAINTS.find((p) => p.name === n)!;
/** 칠해 놓은 그림(본보기 · 보기). cols: 칸마다 색 이름 */
export const painted = (p: PaintPic, cols: string[], big = false) => {
  const inner = p.regs.map((d, i) => `<path d="${d}" fill="${HEX[cols[i]] || "#fffdf6"}" ${ST}/>`).join("") + p.over;
  return big ? lg(`<g transform="translate(60 18)">${inner}</g>`, `${p.name} 그림`) : sm(`<g transform="translate(10 4) scale(.7)">${inner}</g>`, `${p.name} 그림`);
};

// ── 대칭 · 모자이크 색칠판 ──
/** n×m 칸 판의 길 */
export const cells = (cols: number, rows: number, z = 30): { d: string; at: [number, number] }[] => { const x0 = (200 - cols * z) / 2, y0 = (160 - rows * z) / 2; return [...Array(cols * rows)].map((_, i) => { const x = x0 + (i % cols) * z, y = y0 + Math.floor(i / cols) * z; return { d: bx(x, y, z, z), at: [x + z / 2, y + z * 0.68] }; }); };
export const cellPic = (cols: number, rows: number, c: (string | "")[]) => sm(`<g transform="translate(10 4) scale(.7)">${cells(cols, rows, Math.min(38, 150 / rows)).map((k, i) => `<path d="${k.d}" fill="${c[i] ? HEX[c[i]] : "#fffdf6"}" ${ST}/>`).join("")}</g>`, "칸 그림");

// ── 몸동작 ── (그림: public/art/arts/pose-<이름>-<옷 색 0~4 | s 그림자>.webp, 만드는 법: scripts/art/arts_quiz.py)
export type Face = "웃음" | "슬픔" | "화남" | "놀람" | "졸림" | "무서움";
const FACES: Record<Face, string> = { 웃음: "happy", 슬픔: "sad", 화남: "angry", 놀람: "wow", 졸림: "sleepy", 무서움: "scared" };
/** 동작 이름 → 그림 이름. 이름 뒤에 "!"를 붙이면 좌우를 뒤집은 모습이에요 */
export const POSES: Record<string, string> = {
  "차렷": "stand", "만세": "hooray", "두 팔 벌리기": "wide", "허리에 손": "hips", "손뼉 치기": "clap", "머리 위로 하트": "heart", "한 팔 들기": "onearm",
  "한 발로 서기": "oneleg", "쪼그려 앉기": "squat", "다리 벌리기": "legs", "옆으로 기울이기": "bend", "비행기 자세": "plane", "발차기": "kick", "폴짝 뛰기": "jump"
};
export const flip = (n: string) => (n.endsWith("!") ? n.slice(0, -1) : n + "!");
/** 가운데 (0,0)에 한 변 100으로 그린 어린이. c: 옷 색(0 분홍 · 1 파랑 · 2 초록 · 3 노랑 · 4 보라) 또는 그림자 */
export const kid = (n: string, c: number | "s" = 0) => `<image href="art/arts/pose-${POSES[n.replace("!", "")]}-${c}.webp" x="-50" y="-50" width="100" height="100"${n.endsWith("!") ? ' transform="scale(-1 1)"' : ""}/>`;
export const posePic = (n: string, c: number | "s" = 0) => sm(`<ellipse cx="80" cy="113" rx="30" ry="4" fill="#dfe6f5"/><g transform="translate(80 59) scale(1.2)">${kid(n, c)}</g>`, c === "s" ? "그림자" : "몸동작", "#f3f8ff");
/** 거울 앞에 선 어린이(거울 속은 물음표) */
export const mirrorAsk = (n: string, c = 0) => lg(`<path d="M160 14v172" stroke="#9bb8d8" stroke-width="6"/><rect x="176" y="18" width="126" height="164" rx="14" fill="#e3f3ff" stroke="#9bb8d8" stroke-width="5"/><path d="M190 60l30-28M196 84l54-50" stroke="#fff" stroke-width="5" stroke-linecap="round"/><text x="240" y="122" font-size="54" text-anchor="middle" fill="#7f9cc0" font-family="Jua,sans-serif">?</text><g transform="translate(80 100) scale(1.62)">${kid(n, c)}</g>`, "거울 앞에 선 어린이");
/** 얼굴만 크게 */
export const facePic = (f: Face) => sm(`<image href="art/arts/face-${FACES[f]}.webp" x="22" y="3" width="116" height="116"/>`, "얼굴 표정", "#fff6e6");
/** 춤추는 차례 줄(null은 물음표) */
export const danceRow = (a: (string | null)[]) => { const w = 304 / a.length; return lg(a.map((n, i) => n ? `<g transform="translate(${f1(8 + w * (i + 0.5))} 100) scale(${f1(Math.min(1.25, (w * 1.45) / 100))})">${kid(n, Object.keys(POSES).indexOf(n) % 5)}</g>` : `<rect x="${f1(12 + w * i)}" y="58" width="${f1(w - 8)}" height="84" rx="12" fill="#fff" stroke="#ff7a90" stroke-width="3" stroke-dasharray="7 6"/><text x="${f1(8 + w * (i + 0.5))}" y="112" font-size="34" text-anchor="middle" fill="#ff7a90" font-family="Jua,sans-serif">?</text>`).join(""), "춤 차례", "#f3f8ff"); };

// ── 종이접기 · 오리기 ──
const PAP = "#ffb3c7", BACK = "#ffe3ea", DASH = `stroke="#d6246e" stroke-width="2.6" stroke-dasharray="6 5" fill="none"`;
export type Fold = "세로" | "가로" | "비스듬히";
/** 접는 선이 그려진 색종이 → 접기 전 */
export const foldAsk = (f: Fold) => sm(`<path d="M42 22H118V98H42z" fill="${PAP}" ${ST}/><path d="${f === "세로" ? "M80 16V104" : f === "가로" ? "M36 60H124" : "M36 104L124 16"}" ${DASH}/><path d="${f === "세로" ? "M104 44Q80 20 58 42M58 42l2-10M58 42l10-1" : f === "가로" ? "M62 86Q38 60 60 38M60 38l-10 2M60 38l1 10" : "M106 88Q100 48 60 44M60 44l8-7M60 44l7 8"}" fill="none" stroke="#5b4636" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`, "접는 선이 있는 색종이");
export const FOLDED: Record<string, string> = {
  세로: `<path d="M61 22H99V98H61z" fill="${BACK}" ${ST}/>`, 가로: `<path d="M42 41H118V79H42z" fill="${BACK}" ${ST}/>`, 비스듬히: `<path d="M42 22L118 22L42 98z" fill="${BACK}" ${ST}/>`,
  그대로: `<path d="M42 22H118V98H42z" fill="${BACK}" ${ST}/>`, 동그라미: `<circle cx="80" cy="60" r="38" fill="${BACK}" ${ST}/>`, 작은네모: `<path d="M61 41H99V79H61z" fill="${BACK}" ${ST}/>`, 작은세모: `<path d="M53 34H107L80 61z" transform="translate(0 12)" fill="${BACK}" ${ST}/>`
};
export const foldedPic = (k: string) => sm(FOLDED[k], "접은 색종이");
/** 완성까지 접는 차례(그림 네 장씩) */
export const ORIG: Record<string, { e: string; s: string[] }> = {
  강아지: { e: "🐶", s: [`<path d="M80 12L128 60L80 108L32 60z" fill="#e8b98a" ${ST}/>`, `<path d="M28 38H132L80 92z" fill="#e8b98a" ${ST}/>`, `<path d="M42 38H118L132 38L80 92L28 38z" fill="#e8b98a" ${ST}/><path d="M28 38L52 38L40 74z" fill="#c98a4b" ${ST}/><path d="M132 38L108 38L120 74z" fill="#c98a4b" ${ST}/>`, `<path d="M48 38H112L122 50L80 92L38 50z" fill="#e8b98a" ${ST}/><path d="M28 38L52 38L40 74z" fill="#c98a4b" ${ST}/><path d="M132 38L108 38L120 74z" fill="#c98a4b" ${ST}/>${eye(68, 54, 4)}${eye(92, 54, 4)}<ellipse cx="80" cy="70" rx="7" ry="5" fill="${INK}"/>`] },
  종이비행기: { e: "✈️", s: [`<path d="M48 12H112V108H48z" fill="#a9d8ff" ${ST}/>`, `<path d="M80 12L112 44V108H48V44z" fill="#a9d8ff" ${ST}/><path d="M80 12L112 44H80zM80 12L48 44H80z" fill="#dff1ff" ${ST}/>`, `<path d="M80 8L112 108H48z" fill="#a9d8ff" ${ST}/><path d="M80 8L104 84L80 108zM80 8L56 84L80 108z" fill="#dff1ff" ${ST}/>`, `<path d="M20 70L142 30L64 84z" fill="#dff1ff" ${ST}/><path d="M142 30L64 84L74 104z" fill="#a9d8ff" ${ST}/><path d="M142 30L88 96L118 92z" fill="#dff1ff" ${ST}/>`] },
  부채: { e: "🌬️", s: [`<path d="M36 16H124V104H36z" fill="#c9b1ff" ${ST}/>`, `<path d="M36 16H124V104H36z" fill="#c9b1ff" ${ST}/>${[0, 1, 2, 3].map((i) => `<path d="M${36 + i * 22} 16h11v88h-11z" fill="#efe6ff" ${ST}/>`).join("")}`, `<path d="M66 16H94V104H66z" fill="#c9b1ff" ${ST}/><path d="M73 16V104M80 16V104M87 16V104" ${ST}/>`, `${[...Array(8)].map((_, i) => { const p = (k: number, r: number) => { const a = ((200 + k * 17.5) * Math.PI) / 180; return `${f1(80 + r * Math.cos(a))} ${f1(98 + r * Math.sin(a))}`; }; return `<path d="M80 98L${p(i, 78)}L${p(i + 1, 78)}z" fill="${i % 2 ? "#c9b1ff" : "#efe6ff"}" ${ST}/>`; }).join("")}<circle cx="80" cy="98" r="6" fill="#ff5a5f" ${ST}/>`] }
};
export const origPic = (k: string, i: number) => sm(ORIG[k].s[i], `${k} 접기`);
/** 반으로 접은 종이에 그린 반쪽(왼쪽이 접힌 쪽) → 오리기 전 */
export const cutAsk = (h: Half) => lg(`<path d="M150 16H262V184H150z" fill="#fff" ${ST}/><path d="M150 16V184" stroke="#d6246e" stroke-width="5"/><g transform="translate(150 100) scale(-1.55 1.55)">${HALF[h]}</g><text x="84" y="96" font-size="17" text-anchor="middle" fill="#d6246e" font-family="Jua,sans-serif">접힌 쪽 ▶</text>${part({ e: "✂️", x: 84, y: 138, s: 44 })}`, "반으로 접어 그린 그림");
/** ok: 바르게 펼친 모양 · 아니면 반쪽만 나온 모양 */
export const cutOpen = (h: Half, half = false) => sm(`<g transform="translate(80 60) scale(1.12)">${HALF[h]}${half ? "" : `<g transform="scale(-1 1)">${HALF[h]}</g>`}</g>`, "펼친 모양");
/** 구멍 뚫기: 접은 채로 뚫은 자리(오른쪽 반의 좌표) */
export const punchAsk = (hs: [number, number][]) => lg(`<path d="M34 24H104V164H34z" fill="${PAP}" ${ST}/><path d="M34 24H104V164H34z" fill="none" ${ST}/><path d="M104 24H174V164H104z" fill="none" stroke="#c9b6d8" stroke-width="2.5" stroke-dasharray="6 6"/><path d="M150 60Q104 26 66 56M66 56l3-12M66 56l12-1" fill="none" ${ST}/><path d="M196 94h22m-9-9l9 9-9 9" fill="none" ${ST}/><path d="M236 24H306V164H236z" fill="${BACK}" ${ST}/><path d="M306 24V164" stroke="#d6246e" stroke-width="5"/>${hs.map(([x, y]) => `<circle cx="${306 - x}" cy="${24 + y}" r="8" fill="#5b4636"/>`).join("")}`, "반으로 접어 구멍 뚫기", "#fffaf0", 188);
export const punchOpen = (hs: [number, number][]) => sm(`<g transform="translate(80 12) scale(.68)"><path d="M-70 0H70V140H-70z" fill="${PAP}" ${ST}/><path d="M0 0V140" ${DASH}/>${hs.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#5b4636"/>`).join("")}</g>`, "펼친 색종이");
/** 겹쳐 붙인 색종이(먼저 붙인 것부터) */
export const layers = (cs: string[], sh: number[]) => { const S = [`M-34 -34H34V34H-34z`, ci(0, 0, 38), "M0 -40L42 32H-42z", "M0 -48L44 0L0 48L-44 0z", "M-44 -24H44V24H-44z"], w = 52, x0 = 160 - (w * (cs.length - 1)) / 2; return lg(cs.map((c, i) => `<path transform="translate(${f1(x0 + w * i)} ${i % 2 ? 122 : 78}) scale(1.28)" d="${S[sh[i]]}" fill="${HEX[c]}" ${ST}/>`).join(""), "겹쳐 붙인 색종이"); };

// ── 음악 ──
/** 소리의 높낮이 길: 높은 음일수록 위에 있어요 */
export const contour = (ms: number[]) => { const lo = Math.min(...ms), hi = Math.max(...ms), w = 128 / ms.length, Y = (m: number) => (hi === lo ? 60 : 96 - ((m - lo) / (hi - lo)) * 72); return sm(`<path d="${ms.map((m, i) => `${i ? "L" : "M"}${f1(16 + w * (i + 0.5))} ${f1(Y(m))}`).join("")}" fill="none" stroke="#c9b6f0" stroke-width="6" stroke-linejoin="round"/>` + ms.map((m, i) => `<circle cx="${f1(16 + w * (i + 0.5))}" cy="${f1(Y(m))}" r="9" fill="#9b6bff" ${T2}/>`).join(""), "소리의 높낮이"); };
/** 리듬 막대: 2칸(길게) · 1칸(짧게) · 0(쉬기 한 칸) — 네 칸이 한 줄 */
export const beatBar = (b: number[], total = 0) => { const z = total > 4 ? 34 : 30, w = Math.max(total, b.reduce((a, x) => a + (x || 1), 0)); let x = 0; const o = b.map((v) => { const n = v || 1, r = `<rect x="${x * z + 3}" y="4" width="${n * z - 6}" height="30" rx="${v ? 12 : 6}" fill="${v === 2 ? "#ff8fab" : v === 1 ? "#74c0fc" : "#fff"}" ${T2}${v ? "" : ' stroke-dasharray="4 4"'}/>`; x += n; return r; }).join(""); const gap = total && x < total ? `<rect x="${x * z + 3}" y="4" width="${(total - x) * z - 6}" height="30" rx="8" fill="#fffbe6" stroke="#d6246e" stroke-width="2.6" stroke-dasharray="6 5"/><text x="${(x + (total - x) / 2) * z}" y="27" font-size="22" text-anchor="middle" fill="#d6246e" font-family="Jua,sans-serif">?</text>` : ""; return total ? lg(`<g transform="translate(${160 - (w * z) / 2 * 1.15} 34) scale(1.15)">${o}${gap}${[...Array(w)].map((_, i) => `<circle cx="${i * z + z / 2}" cy="44" r="3.6" fill="#b9a7d6"/>`).join("")}</g>`, "리듬 막대", "#fffaf0", 112) : sm(`<g transform="translate(${80 - (w * z) / 2} 41)">${o}</g>`, "리듬 막대"); };
/** 악기 그림(public/art/arts/in-<이름>.webp) */
export const inPic = (k: string, z = 56) => `<svg class="ins" viewBox="0 0 100 100" width="${z}" height="${z}" role="img" aria-label="악기"><image href="art/arts/in-${k}.webp" width="100" height="100"/></svg>`;
const KIN: Record<string, string> = { 장구: "janggu", 소고: "sogo", 징: "jing", 꽹과리: "kkwaenggwari", 가야금: "gayageum" };
export const kinst = (k: string) => sm(`<image href="art/arts/in-${KIN[k]}.webp" x="24" y="4" width="112" height="112"/>`, "우리나라 악기");
/** 음악과 어울리는 장면(public/art/arts/mood-<이름>.webp) */
export const moodPic = (k: string) => sm(`<image href="art/arts/mood-${k}.webp" width="160" height="120" preserveAspectRatio="xMidYMid slice"/>`, "장면");
/** 이모지 그림들을 차례로 붙여 놓은 큰 그림 */
export const stage = (items: [string, number, number, number][], label: string, bg = "#fffaf0", extra = "") => lg(extra + items.map(([e, x, y, s]) => part({ e, x, y, s })).join(""), label, bg);

// ── 선 · 그리는 차례 ──
export const GL = ART_GLYPH;
const gd = (s: [number, number][]) => "M" + s.map((p) => p.join(" ")).join("L");
/** 선 그림 카드 */
export const lineCard = (g: Glyph, c: string) => sm(`<g transform="translate(26 6) scale(1.08)">${g.map((s) => `<path d="${gd(s)}" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`).join("")}</g>`, "선");
/** 그리는 차례: 획 번호까지 그린 그림 넷 */
const cut = (n: string, ks: number[]) => ks.map((k) => ART_GLYPH[n].slice(0, k));
export const DRAW_STEPS: { name: string; s: Glyph[] }[] = [
  { name: "고양이", s: [[ART_GLYPH.고양이[2]], ART_GLYPH.고양이.slice(0, 3), ART_GLYPH.고양이.slice(0, 5), ART_GLYPH.고양이] },
  { name: "물고기", s: cut("물고기", [1, 2, 3]) }, { name: "눈사람", s: [[ART_GLYPH.눈사람[1]], ART_GLYPH.눈사람.slice(0, 2), ART_GLYPH.눈사람] },
  { name: "집", s: [[ART_GLYPH.집[1]], ART_GLYPH.집.slice(0, 2), ART_GLYPH.집] }, { name: "로켓", s: cut("로켓", [1, 2, 4, 5]) }, { name: "꽃", s: [ART_GLYPH.꽃.slice(0, 1), ART_GLYPH.꽃.slice(0, 6), ART_GLYPH.꽃] }
];
export const stepPic = (g: Glyph) => sm(`<g transform="translate(28 8) scale(1.04)">${g.map((s) => `<path d="${gd(s)}" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`).join("")}</g>`, "그리는 차례");
/** 활동 그림(듣기 · 부르기) */
export const actPic = (e: string) => sm(part({ e, x: 80, y: 60, s: 84 }), "활동", "#fff6e6");
