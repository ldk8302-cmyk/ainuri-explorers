/**
 * 따라 쓰기 글자 모양 (100×100 칸, 획 순서대로)
 * 한 획 = 점들의 목록. 둥근 획은 ell()로 만들어요.
 * 판정은 “획 순서”가 아니라 “안내선을 얼마나 덮었는지”로 너그럽게 해요.
 */
export type Pt = [number, number];
export type Glyph = Pt[][];

/** 타원 호: 각도는 도(0 = 오른쪽, 90 = 아래, -90 = 위). a1 < a0 이면 반대 방향 */
export function ell(cx: number, cy: number, rx: number, ry: number, a0: number, a1: number): Pt[] {
  const out: Pt[] = [];
  const n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / 12));
  for (let i = 0; i <= n; i++) {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    out.push([+(cx + rx * Math.cos(a)).toFixed(1), +(cy + ry * Math.sin(a)).toFixed(1)]);
  }
  return out;
}
const L = (...p: Pt[]): Pt[] => p;

export const GLYPH: Record<string, Glyph> = {
  // 자음
  "ㄱ": [L([20, 22], [78, 22], [76, 84])],
  "ㄴ": [L([24, 16], [24, 78], [82, 78])],
  "ㄷ": [L([24, 22], [78, 22]), L([24, 22], [24, 78], [80, 78])],
  "ㄹ": [L([22, 16], [76, 16], [76, 48]), L([24, 48], [76, 48]), L([24, 48], [24, 84], [80, 84])],
  "ㅁ": [L([24, 20], [24, 80]), L([24, 20], [76, 20], [76, 80]), L([24, 80], [76, 80])],
  "ㅂ": [L([26, 16], [26, 82]), L([74, 16], [74, 82]), L([26, 48], [74, 48]), L([26, 82], [74, 82])],
  "ㅅ": [L([50, 16], [22, 84]), L([48, 46], [80, 84])],
  "ㅇ": [ell(50, 50, 30, 30, -90, -450)], // 위에서 시작해 왼쪽으로(시계 반대 방향)
  "ㅈ": [L([22, 20], [78, 20], [24, 84]), L([52, 50], [80, 84])],
  "ㅊ": [L([50, 4], [50, 16]), L([22, 28], [78, 28], [24, 88]), L([52, 56], [80, 88])],
  "ㅋ": [L([22, 20], [78, 20], [76, 84]), L([22, 50], [77, 50])],
  "ㅌ": [L([24, 16], [78, 16]), L([24, 48], [76, 48]), L([24, 16], [24, 82], [80, 82])],
  "ㅍ": [L([16, 20], [84, 20]), L([36, 20], [36, 78]), L([64, 20], [64, 78]), L([14, 80], [86, 80])],
  "ㅎ": [L([50, 4], [50, 16]), L([20, 26], [80, 26]), ell(50, 62, 22, 22, -90, -450)],
  // 모음
  "ㅏ": [L([38, 10], [38, 90]), L([38, 50], [68, 50])],
  "ㅑ": [L([36, 10], [36, 90]), L([36, 38], [66, 38]), L([36, 62], [66, 62])],
  "ㅓ": [L([32, 50], [62, 50]), L([62, 10], [62, 90])],
  "ㅕ": [L([32, 38], [62, 38]), L([32, 62], [62, 62]), L([64, 10], [64, 90])],
  "ㅗ": [L([50, 30], [50, 62]), L([12, 64], [88, 64])],
  "ㅛ": [L([38, 30], [38, 62]), L([62, 30], [62, 62]), L([12, 64], [88, 64])],
  "ㅜ": [L([12, 38], [88, 38]), L([50, 38], [50, 76])],
  "ㅠ": [L([12, 36], [88, 36]), L([38, 36], [38, 76]), L([62, 36], [62, 76])],
  "ㅡ": [L([10, 50], [90, 50])],
  "ㅣ": [L([50, 10], [50, 90])],
  // 숫자
  "0": [ell(50, 50, 26, 38, -90, -450)],
  "1": [L([36, 24], [52, 12], [52, 88])],
  "2": [[...ell(50, 34, 24, 22, -170, 30), [24, 88], [78, 88]]],
  "3": [[...ell(48, 31, 22, 19, -160, 90), ...ell(48, 69, 25, 19, -90, 160)]],
  "4": [L([58, 12], [20, 64], [82, 64]), L([60, 32], [60, 90])],
  "5": [[[32, 14], [28, 46], ...ell(46, 64, 26, 22, -140, 150)], L([32, 14], [72, 14])],
  "6": [[[66, 12], [42, 34], ...ell(50, 66, 22, 22, 180, -180)]],
  "7": [L([22, 14], [78, 14], [42, 88])],
  "8": [[...ell(50, 30, 18, 17, -20, -270), ...ell(50, 68, 22, 20, -90, 270), ...ell(50, 30, 18, 17, 90, -20)]],
  "9": [ell(48, 34, 22, 20, -10, -370), L([70, 30], [68, 88])],
  // 영어 대문자
  "A": [L([50, 10], [18, 90]), L([50, 10], [82, 90]), L([30, 62], [70, 62])],
  "B": [L([24, 10], [24, 90]), [[24, 10], [56, 10], ...ell(56, 30, 20, 20, -90, 90), [24, 50]], [[24, 50], [60, 50], ...ell(60, 70, 20, 20, -90, 90), [24, 90]]],
  "C": [ell(56, 50, 32, 40, -40, -320)],
  "D": [L([24, 10], [24, 90]), [[24, 10], [44, 10], ...ell(44, 50, 36, 40, -90, 90), [24, 90]]],
  "E": [L([26, 10], [26, 90]), L([26, 10], [76, 10]), L([26, 50], [70, 50]), L([26, 90], [78, 90])],
  "F": [L([26, 10], [26, 90]), L([26, 10], [76, 10]), L([26, 50], [70, 50])],
  "G": [ell(52, 50, 32, 40, -40, -360), L([56, 54], [84, 54], [84, 84])],
  "H": [L([22, 10], [22, 90]), L([78, 10], [78, 90]), L([22, 50], [78, 50])],
  "I": [L([50, 10], [50, 90]), L([30, 10], [70, 10]), L([30, 90], [70, 90])],
  "J": [[[66, 10], [66, 66], ...ell(46, 66, 20, 22, 0, 180)]],
  "K": [L([24, 10], [24, 90]), L([76, 10], [24, 58]), L([42, 44], [78, 90])],
  "L": [L([26, 10], [26, 90], [76, 90])],
  "M": [L([18, 10], [18, 90]), L([18, 10], [50, 64], [82, 10], [82, 90])],
  "N": [L([22, 10], [22, 90]), L([22, 10], [78, 90], [78, 10])],
  "O": [ell(50, 50, 32, 40, -90, -450)],
  "P": [L([24, 10], [24, 90]), [[24, 10], [56, 10], ...ell(56, 30, 20, 20, -90, 90), [24, 50]]],
  "Q": [ell(50, 50, 32, 40, -90, -450), L([58, 66], [84, 92])],
  "R": [L([24, 10], [24, 90]), [[24, 10], [56, 10], ...ell(56, 30, 20, 20, -90, 90), [24, 50]], L([48, 50], [80, 90])],
  "S": [[...ell(50, 30, 26, 20, -20, -270), ...ell(50, 70, 28, 20, -90, 160)]],
  "T": [L([14, 12], [86, 12]), L([50, 12], [50, 90])],
  "U": [[[22, 10], [22, 62], ...ell(50, 62, 28, 28, 180, 0), [78, 10]]],
  "V": [L([18, 10], [50, 90], [82, 10])],
  "W": [L([10, 10], [28, 90], [50, 30], [72, 90], [90, 10])],
  "X": [L([22, 10], [78, 90]), L([78, 10], [22, 90])],
  "Y": [L([20, 10], [50, 50]), L([80, 10], [50, 50], [50, 90])],
  "Z": [L([20, 10], [80, 10], [20, 90], [82, 90])]
};

export const CONS = [..."ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ"];
export const VOWS = [..."ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ"];
export const DIGS = [..."0123456789"];
export const UPS = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];

/** 안내선을 촘촘한 점으로(약 step 간격) */
export function sample(g: Glyph, step = 4): Pt[] {
  const out: Pt[] = [];
  for (const s of g) {
    for (let i = 0; i < s.length - 1; i++) {
      const [x0, y0] = s[i], [x1, y1] = s[i + 1];
      const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / step));
      for (let k = 0; k < n; k++) out.push([x0 + ((x1 - x0) * k) / n, y0 + ((y1 - y0) * k) / n]);
    }
    out.push(s[s.length - 1]);
  }
  return out;
}
export const glyphLen = (g: Glyph) => g.reduce((a, s) => a + s.slice(1).reduce((b, p, i) => b + Math.hypot(p[0] - s[i][0], p[1] - s[i][1]), 0), 0);

/** 길 없이 쓴 글씨를 안내선 크기·자리에 맞춰요(가로·세로 따로, 0.4~2.5배까지만). 한쪽으로 가는 글자(1, ㅡ)는 그쪽 크기만 맞춰요 */
export function fitInk(g: Glyph, ink: Pt[][]): Pt[][] {
  const box = (ps: Pt[]) => { const X = ps.map((p) => p[0]), Y = ps.map((p) => p[1]); return [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)]; };
  const a = ink.flat(), b = g.flat();
  if (a.length < 2 || !b.length) return ink;
  const A = box(a), B = box(b), W = A[2] - A[0], H = A[3] - A[1], w = B[2] - B[0], h = B[3] - B[1];
  const lim = (v: number) => Math.max(0.4, Math.min(2.5, v));
  const kx0 = W > 6 ? w / W : 1, ky0 = H > 6 ? h / H : 1;
  let kx = lim(w < 25 ? ky0 : kx0), ky = lim(h < 25 ? kx0 : ky0);
  // 옆으로만·위로만 심하게 늘리면 다른 글자가 비슷해져요(4 → 1): 가로·세로 배율 차이는 1.35배까지만
  if (kx / ky > 1.35) kx = ky * 1.35; else if (ky / kx > 1.35) ky = kx * 1.35;
  const cx = (A[0] + A[2]) / 2, cy = (A[1] + A[3]) / 2, dx = (B[0] + B[2]) / 2, dy = (B[1] + B[3]) / 2;
  return ink.map((s) => s.map((p) => [dx + (p[0] - cx) * kx, dy + (p[1] - cy) * ky] as Pt));
}

export interface TraceScore { cover: number; outside: number; ratio: number; worst: number; pass: boolean }
/**
 * 판정(다 쓰기 전에는 넘어가지 않아요)
 * - cover: 안내선 점 중 내 선 가까이(10) 있는 비율 ≥ 0.75
 * - worst: 획마다 덮은 비율 중 가장 낮은 값 ≥ 0.6 (한 획이라도 빠뜨리면 안 돼요)
 * - outside: 내 선 점 중 안내선에서 멀리(15) 벗어난 비율 ≤ 0.35
 * - ratio: 내 선 길이 / 안내선 길이 ≥ 0.65 (점만 콕콕 찍으면 안 돼요)
 */
export function scoreTrace(g: Glyph, ink: Pt[][]): TraceScore {
  if (!g.length) return { cover: 0, outside: 1, ratio: 0, worst: 0, pass: false };
  const drawn = ink.flatMap((s) => sample([s], 3));
  if (!drawn.length) return { cover: 0, outside: 1, ratio: 0, worst: 0, pass: false };
  const near = (p: Pt, set: Pt[], r: number) => set.some((q) => (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2 <= r * r);
  // 내 선의 점마다 가장 가까운 획을 정해서, 그 획을 쓴 점으로만 그 획을 덮어요(옆 획 끝이 대신 덮지 않게)
  const strokePts = g.map((s) => sample([s], 3));
  const d2 = (p: Pt, set: Pt[]) => set.reduce((m, q) => Math.min(m, (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2), Infinity);
  const mine: Pt[][] = g.map(() => []);
  for (const p of drawn) { let bi = 0, bd = Infinity; strokePts.forEach((sp, i) => { const d = d2(p, sp); if (d < bd) { bd = d; bi = i; } }); mine[bi].push(p); }
  const per = g.map((s, i) => { const pts = sample([s], 4); return pts.filter((p) => near(p, mine[i], 10)).length / pts.length; });
  const guide = sample(g, 4);
  const cover = guide.filter((p) => near(p, drawn, 10)).length / guide.length;
  const outside = drawn.filter((p) => !near(p, guide, 15)).length / drawn.length;
  const inkLen = ink.reduce((a, s) => a + s.slice(1).reduce((b, p, i) => b + Math.hypot(p[0] - s[i][0], p[1] - s[i][1]), 0), 0);
  const ratio = inkLen / glyphLen(g);
  const worst = Math.min(...per);
  return { cover, outside, ratio, worst, pass: cover >= 0.75 && worst >= 0.6 && outside <= 0.35 && ratio >= 0.65 };
}

/** 길 없이 쓴 글씨 판정: 자리·크기는 너그럽게, 다른 글자의 획이 섞인 것(1 자리에 4)이나 마구 칠한 것은 안 돼요 */
export const scoreBlind = (g: Glyph, ink: Pt[][]) => [ink, fitInk(g, ink)].some((k) => { const s = scoreTrace(g, k); return s.pass && s.outside <= 0.15 && s.ratio <= 1.8 && ink.length <= g.length * 2 + 2; });

// ── 도형 그리기(동그라미 · 세모 · 네모) ──
const SHAPE_GLYPH: Record<string, Glyph> = {
  "○": [ell(50, 50, 38, 38, -90, -450)], "△": [L([50, 10], [10, 86]), L([10, 86], [90, 86]), L([90, 86], [50, 10])],
  "□": [L([14, 14], [14, 86]), L([14, 14], [86, 14], [86, 86]), L([14, 86], [86, 86])]
};
// ── 영어 소문자(4줄 공책: 위 8 · 가운데 38 · 바닥 74 · 아래 96) ──
export const LOW_GLYPH: Record<string, Glyph> = {
  a: [ell(48, 56, 20, 18, -20, -380), L([68, 38], [68, 74])],
  b: [L([30, 8], [30, 74]), ell(48, 56, 18, 18, 180, 540)],
  c: [ell(52, 56, 20, 18, -40, -320)],
  d: [ell(48, 56, 18, 18, -20, -380), L([66, 8], [66, 74])],
  e: [[[30, 56], [70, 56], ...ell(50, 56, 20, 18, 0, -300)]],
  f: [[...ell(58, 22, 12, 12, -30, -180), [46, 74]], L([32, 40], [62, 40])],
  g: [ell(48, 56, 18, 18, -20, -380), [[66, 38], [66, 82], ...ell(50, 82, 16, 12, 0, 150)]],
  h: [L([30, 8], [30, 74]), [[30, 54], ...ell(48, 54, 18, 16, 180, 360), [66, 74]]],
  i: [L([50, 18], [50, 23]), L([50, 38], [50, 74])],
  j: [L([56, 18], [56, 23]), [[56, 38], [56, 84], ...ell(44, 84, 12, 10, 0, 160)]],
  k: [L([32, 8], [32, 74]), L([66, 38], [32, 60]), L([44, 52], [68, 74])],
  l: [L([50, 8], [50, 74])],
  m: [L([22, 38], [22, 74]), [[22, 52], ...ell(36, 52, 14, 14, 180, 360), [50, 74]], [[50, 52], ...ell(64, 52, 14, 14, 180, 360), [78, 74]]],
  n: [L([32, 38], [32, 74]), [[32, 54], ...ell(50, 54, 18, 16, 180, 360), [68, 74]]],
  o: [ell(50, 56, 20, 18, -90, -450)],
  p: [L([32, 38], [32, 96]), ell(50, 56, 18, 18, 180, 540)],
  q: [ell(48, 56, 18, 18, -20, -380), L([66, 38], [66, 96])],
  r: [L([36, 38], [36, 74]), [[36, 56], ...ell(54, 56, 18, 16, 180, 300)]],
  s: [[...ell(50, 47, 16, 9, -20, -270), ...ell(50, 65, 17, 9, -90, 160)]],
  t: [L([46, 16], [46, 74], [62, 74]), L([30, 38], [64, 38])],
  u: [[[32, 38], [32, 58], ...ell(50, 58, 18, 16, 180, 0)], L([68, 38], [68, 74])],
  v: [L([28, 38], [50, 74], [72, 38])],
  w: [L([16, 38], [30, 74], [50, 48], [70, 74], [84, 38])],
  x: [L([30, 38], [70, 74]), L([70, 38], [30, 74])],
  y: [L([28, 38], [50, 74]), L([72, 38], [40, 96])],
  z: [L([30, 38], [70, 38], [30, 74], [72, 74])]
};
export const LOWS = [..."abcdefghijklmnopqrstuvwxyz"];

// ── 한글 글자(가, 곰 …): 자음·모음 모양을 칸에 맞게 줄여서 모아 써요 ──
const CHO = [..."ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"];
const JUNG = [..."ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ"];
const JONG = ["", ..."ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ"];
type Box = [number, number, number, number];
function bbox(g: Glyph): Box {
  const xs = g.flat().map((p) => p[0]), ys = g.flat().map((p) => p[1]);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}
/** 글자 g 로 칸 b 를 꽉 채워요(자음은 자리에 따라 납작하거나 홀쭉해져요). k: 가로세로가 이 배보다 더 찌그러지지는 않게. 가는 획(ㅡ·ㅣ)은 칸 길이만큼 */
function fit(g: Glyph, b: Box, k = 9): Glyph {
  const [x0, y0, x1, y1] = bbox(g);
  const w = x1 - x0, h = y1 - y0, bw = b[2] - b[0], bh = b[3] - b[1];
  let sx = w < 1 ? 0 : bw / w, sy = h < 1 ? 0 : bh / h;
  if (sx && sy) { const m = Math.min(sx, sy); sx = Math.min(sx, m * k); sy = Math.min(sy, m * k); }
  const cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2, gx = (x0 + x1) / 2, gy = (y0 + y1) / 2;
  return g.map((s) => s.map(([x, y]) => [+(sx ? cx + (x - gx) * sx : cx).toFixed(1), +(sy ? cy + (y - gy) * sy : cy).toFixed(1)] as Pt));
}
/** 세로 모음(ㅏ·ㅓ·ㅣ…) 왼쪽에 올 때 손글씨처럼 바뀌는 자음 모양: ㄱ·ㅋ 내리긋는 획은 왼쪽 아래로 비스듬히, ㅅ·ㅈ·ㅊ 오른쪽 다리는 짧게 */
const SIDE: Record<string, Glyph> = {
  "ㄱ": [L([16, 20], [76, 20], [73, 42], [60, 66], [30, 88])],
  "ㅋ": [L([16, 20], [76, 20], [73, 42], [60, 66], [30, 88]), L([18, 50], [70, 50])],
  "ㅅ": [L([52, 12], [18, 88]), L([42, 50], [78, 78])],
  "ㅈ": [L([22, 20], [76, 20], [22, 86]), L([50, 50], [78, 78])],
  "ㅊ": [L([50, 4], [50, 16]), L([22, 28], [76, 28], [22, 90]), L([50, 58], [78, 82])]
};
/** 받침 없는·쉬운 받침 글자를 자음·모음 획으로 만들어요(만들 수 없으면 null) */
export function syllableGlyph(ch: string): Glyph | null {
  const c = ch.charCodeAt(0) - 0xac00;
  if (ch.length !== 1 || c < 0 || c > 11171) return null;
  const a = CHO[Math.floor(c / 588)], v = JUNG[Math.floor((c % 588) / 28)], z = JONG[c % 28];
  if (!GLYPH[a] || !GLYPH[v] || (z && !GLYPH[z])) return null;
  const round = (j: string) => (j === "ㅇ" ? 1.5 : j === "ㅎ" ? 1.5 : undefined); // 동그라미는 많이 찌그러지지 않게
  const out: Glyph = [];
  // 활자 책의 글자 자리를 본떠 정했어요: 자음과 모음 사이는 칸의 10~20%, 받침은 모음 세로획 아래까지 넓게
  if ("ㅏㅑㅓㅕㅣ".includes(v)) {
    const left = "ㅓㅕ".includes(v), only = v === "ㅣ"; // 짧은 획이 자음 쪽으로 나오는 모음 · 세로획만
    const y0 = z ? 8 : 18, y1 = z ? 47 : 78, v1 = z ? 55 : 95;
    out.push(...fit(SIDE[a] || GLYPH[a], [10, y0, left ? 45 : only ? 58 : 54, y1], round(a)));
    out.push(...fit(GLYPH[v], only ? [80, 5, 80, v1] : left ? [58, 5, 80, v1] : [74, 5, 93, v1]));
  } else {
    const up = "ㅗㅛ".includes(v), flat = v === "ㅡ";
    out.push(...fit(GLYPH[a], z ? [24, 5, 76, 30] : [20, 8, 80, flat ? 54 : up ? 46 : 42], round(a)));
    out.push(...fit(GLYPH[v], z ? (up ? [8, 39, 92, 52] : flat ? [8, 47, 92, 47] : [8, 43, 92, 57]) : up ? [8, 58, 92, 82] : flat ? [8, 76, 92, 76] : [8, 58, 92, 95]));
  }
  if (z) out.push(...fit(GLYPH[z], [23, 67, 80, 95], round(z)));
  return out;
}
const SYL_CACHE: Record<string, Glyph | null> = {};
/** 따라 쓰기 글자 수(낱말이면 글자 수만큼 칸이 넓어져요) */
export const glyphCells = (g: string) => Math.max(1, [...g].length);
/** 따라 쓰기 글자 모양: 자음·모음·숫자·대문자 → 소문자 → 한글 글자 → 낱말 */
export function glyphOf(g: string): Glyph | undefined {
  if (GLYPH[g]) return GLYPH[g];
  if (SHAPE_GLYPH[g]) return SHAPE_GLYPH[g];
  const cs = [...g];
  if (cs.length > 1) {
    // 낱말(나비 · cat · 12): 글자마다 100칸씩 옆으로 이어 붙여요
    const parts = cs.map(glyphOf);
    if (parts.some((x) => !x)) return undefined;
    return parts.flatMap((G, i) => G!.map((st) => st.map(([x, y]) => [x + i * 100, y] as Pt)));
  }
  if (LOW_GLYPH[g]) return LOW_GLYPH[g];
  if (!(g in SYL_CACHE)) SYL_CACHE[g] = syllableGlyph(g);
  return SYL_CACHE[g] || undefined;
}
