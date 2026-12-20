/**
 * 그림책 장면 12가지 (배경 + 그림 친구들)
 * - 색칠 공부 밑그림 · 다른 그림 찾기 · 그림 퍼즐에 같이 써요
 * - 장면은 100×100 칸: 배경(bg) → 그림(items) → 앞쪽 꾸밈(fg)
 */
import { pen, toyAt, TOYS } from "./toy";
const { P, C, E, R, S, DZ, star5 } = pen;

export interface Spot { k: string; x: number; y: number; s: number; v?: number; flip?: boolean }
export interface Book { n: string; bg: string; items: Spot[]; fg?: string }

const sky = (c = "#dff3ff") => R(0, 0, 100, 100, c, 0, 0);
const hill = (y: number, c: string, amp = 6) => P(`M-2 ${y}Q25 ${y - amp} 50 ${y}T102 ${y - 2}V102H-2Z`, c, 2.4);
const raindrop = (x: number, y: number) => P(`M${x} ${y}q-2.4 4 0 5.4q2.4 -1.4 0 -5.4z`, "#8ecae6", 1.4);
const flake = (x: number, y: number, r = 3) => S(`M${x - r} ${y}h${r * 2}M${x} ${y - r}v${r * 2}M${x - r * 0.7} ${y - r * 0.7}l${r * 1.4} ${r * 1.4}M${x + r * 0.7} ${y - r * 0.7}l${-r * 1.4} ${r * 1.4}`, 1.4);
const twinkle = (x: number, y: number, r = 4, f = "#ffe066") => P(star5(x, y, r, r * 0.45), f, 1.4);
const grassTuft = (x: number, y: number) => S(`M${x - 3} ${y}l1.6 -4.4M${x} ${y}v-5.4M${x + 3} ${y}l-1.6 -4.4`, 1.6);
const bush = (x: number, y: number, w: number, c = "#74c69d") => P(`M${x - w} ${y}q0 -${w * 0.9} ${w * 0.6} -${w * 0.8}q${w * 0.3} -${w * 0.6} ${w * 0.8} -${w * 0.3}q${w * 0.6} -${w * 0.2} ${w * 0.6} ${w * 1.1}Z`, c, 2.2);
const pballoon = (x: number, y: number, c: string) => S(`M${x} ${y + 9}q-2 6 1 12`, 1.2) + E(x, y, 6.4, 8, c, 2) + P(`M${x - 1.6} ${y + 8}h3.2l-1.6 2z`, c, 1.2) + DZ(`<ellipse cx="${x - 2.2}" cy="${y - 3}" rx="1.6" ry="2.6" fill="#fff" opacity=".6"/>`);

export const BOOKS: Record<string, Book> = {
  sea: { n: "바닷속 친구들", bg: sky("#bde0fe") + S("M0 12q12 -4 25 0t25 0t25 0t25 0", 1.6) + P("M-2 86Q25 78 50 86T102 84V102H-2Z", "#ffe8a3", 2.4) +
      P("M10 86q-6 -14 2 -24q-4 12 4 24z", "#52b788", 2) + P("M88 84q8 -16 -2 -30q6 16 -4 30z", "#52b788", 2) + P("M94 86q-4 -10 2 -18q0 10 2 18z", "#74c69d", 2) +
      C(56, 14, 2.4, "#fff", 1.4) + C(60, 8, 3.4, "#fff", 1.4) + C(14, 40, 2.4, "#fff", 1.4) + P(star5(50, 92, 5, 2.4), "#ffb4a2", 1.4) + E(64, 94, 4, 2.4, "#ffd1dc", 1.4),
    items: [{ k: "whale", x: 32, y: 34, s: 44 }, { k: "fish", x: 76, y: 22, s: 26 }, { k: "octopus", x: 72, y: 62, s: 32 }, { k: "crab", x: 26, y: 80, s: 24 }, { k: "fish", x: 46, y: 64, s: 18, v: 1, flip: true }] },
  picnic: { n: "숲속 소풍", bg: sky() + hill(62, "#b7e4c7") + P("M26 92L36 76H86L96 92Z", "#ffd6e0", 2.4) + S("M46 76L44 92M56 76V92M66 76L68 92M76 76L80 92M31 84H91", 1.4) + grassTuft(10, 96) + grassTuft(94, 70),
    items: [{ k: "sun", x: 88, y: 12, s: 22 }, { k: "cloud", x: 40, y: 12, s: 22 }, { k: "tree", x: 16, y: 54, s: 42 }, { k: "bear", x: 48, y: 64, s: 34 }, { k: "bunny", x: 78, y: 62, s: 28 }, { k: "apple", x: 62, y: 84, s: 12 }, { k: "mushroom", x: 12, y: 88, s: 16 }] },
  party: { n: "생일 파티", bg: sky("#fff0f5") + S("M0 8Q50 22 100 8", 1.6) +
      [8, 22, 36, 50, 64, 78, 92].map((x, i) => P(`M${x - 5} ${8 + 14 * Math.sin((x / 100) * Math.PI) * 0.8}l5 9l5 -9z`, ["#ff8fab", "#ffd23f", "#8ecae6", "#b5e48c"][i % 4], 1.4)).join("") +
      R(10, 72, 80, 6, "#e9c46a", 2, 2.4) + R(16, 78, 6, 20, "#e9c46a", 2, 2.2) + R(78, 78, 6, 20, "#e9c46a", 2, 2.2) +
      pballoon(12, 34, "#ff5c8a") + pballoon(22, 28, "#4cc9f0") + pballoon(88, 32, "#ffd23f"),
    items: [{ k: "cake", x: 50, y: 52, s: 40 }, { k: "gift", x: 22, y: 62, s: 20 }, { k: "cupcake", x: 78, y: 62, s: 18 }, { k: "cat", x: 86, y: 86, s: 22, flip: true }, { k: "crown", x: 50, y: 22, s: 14 }] },
  space: { n: "우주 여행", bg: sky("#4b4a86") + C(80, 78, 14, "#ffb4a2", 2.4) + E(80, 78, 22, 5, "none", 2.2, -15) + C(76, 74, 3, "#ff8fab", 1.2) +
      twinkle(10, 12) + twinkle(30, 82, 3) + twinkle(56, 10, 3) + twinkle(92, 46, 3.4) + twinkle(14, 56, 2.6) + C(42, 90, 1.6, "#fff", 0) + C(66, 30, 1.4, "#fff", 0),
    items: [{ k: "rocket", x: 42, y: 48, s: 50 }, { k: "moon", x: 82, y: 22, s: 30 }, { k: "star", x: 14, y: 30, s: 16 }, { k: "star", x: 64, y: 88, s: 14, v: 1 }] },
  rain: { n: "비 오는 날", bg: sky("#e3edf7") + hill(82, "#b7e4c7", 3) + E(34, 92, 24, 5, "#8ecae6", 2.2) +
      [[14, 34], [36, 30], [50, 40], [86, 34], [8, 54], [92, 58], [44, 56]].map(([x, y]) => raindrop(x, y)).join(""),
    items: [{ k: "cloud", x: 26, y: 16, s: 38 }, { k: "cloud", x: 78, y: 12, s: 28, v: 1 }, { k: "umbrella", x: 66, y: 50, s: 44 }, { k: "frog", x: 66, y: 76, s: 26 }, { k: "duck", x: 26, y: 80, s: 30 }] },
  farm: { n: "즐거운 농장", bg: sky() + hill(60, "#b7e4c7", 4) + [6, 22, 38, 54].map((x) => R(x, 54, 5, 22, "#f6d2a2", 1.4, 2)).join("") + R(2, 58, 58, 4, "#f6d2a2", 1, 2) + R(2, 68, 58, 4, "#f6d2a2", 1, 2) + grassTuft(70, 96) + grassTuft(8, 92),
    items: [{ k: "sun", x: 12, y: 14, s: 20 }, { k: "house", x: 76, y: 46, s: 40 }, { k: "sheep", x: 30, y: 50, s: 26 }, { k: "pig", x: 28, y: 80, s: 28 }, { k: "chick", x: 56, y: 86, s: 16 }, { k: "dog", x: 84, y: 82, s: 24, flip: true }] },
  garden: { n: "꽃밭 나들이", bg: sky() + hill(72, "#c7f0c2", 3) + bush(8, 76, 12) + bush(92, 78, 10) + grassTuft(44, 96),
    items: [{ k: "sun", x: 88, y: 12, s: 20 }, { k: "butterfly", x: 30, y: 26, s: 28 }, { k: "bee", x: 66, y: 32, s: 24 }, { k: "flower", x: 18, y: 72, s: 32 }, { k: "tulip", x: 82, y: 74, s: 30 }, { k: "flower", x: 50, y: 80, s: 24, v: 1 }, { k: "ladybug", x: 62, y: 60, s: 12 }, { k: "snail", x: 36, y: 90, s: 14 }] },
  beach: { n: "여름 바닷가", bg: sky() + P("M-2 50H102V70Q75 64 50 70T-2 68Z", "#8ecae6", 2.4) + S("M10 58q4 -3 8 0M64 56q4 -3 8 0M40 62q4 -3 8 0", 1.4) + P("M-2 70Q25 64 50 70T102 68V102H-2Z", "#ffe8a3", 2.4) +
      E(84, 92, 5, 3, "#ffd1dc", 1.4) + P(star5(14, 94, 4, 2), "#ffb4a2", 1.2),
    items: [{ k: "sun", x: 84, y: 16, s: 24 }, { k: "cloud", x: 22, y: 14, s: 22 }, { k: "boat", x: 34, y: 46, s: 32 }, { k: "ball", x: 26, y: 84, s: 20 }, { k: "crab", x: 66, y: 84, s: 22 }, { k: "icecream", x: 86, y: 76, s: 16 }] },
  winter: { n: "눈 오는 날", bg: sky("#dbe7ff") + hill(70, "#ffffff", 5) + [[10, 12], [28, 28], [52, 10], [70, 26], [92, 14], [8, 44], [88, 44], [46, 38]].map(([x, y]) => flake(x, y)).join(""),
    items: [{ k: "snowman", x: 32, y: 62, s: 48 }, { k: "tree", x: 78, y: 56, s: 34 }, { k: "penguin", x: 70, y: 82, s: 24 }, { k: "bunny", x: 90, y: 86, s: 18, v: 1 }] },
  town: { n: "우리 동네", bg: sky() + hill(58, "#d8f3dc", 2) + R(-2, 70, 104, 30, "#ced4da", 0, 2.4) + S("M4 86h10M24 86h10M44 86h10M64 86h10M84 86h10", 2.2) + R(-2, 66, 104, 4, "#adb5bd", 0, 2),
    items: [{ k: "sun", x: 88, y: 12, s: 18 }, { k: "house", x: 24, y: 44, s: 38 }, { k: "tree", x: 54, y: 46, s: 28 }, { k: "house", x: 80, y: 46, s: 30, v: 1 }, { k: "bus", x: 70, y: 80, s: 36 }, { k: "car", x: 22, y: 82, s: 28 }] },
  castle: { n: "공주님의 성", bg: sky("#fff0f7") + ["#ff8fab", "#ffd166", "#b5e48c", "#8ecae6", "#c8a2ff"].map((c, i) => P(`M${-6 + i * 5} 78A${56 - i * 5} ${56 - i * 5} 0 0 1 ${106 - i * 5} 78L${100 - i * 5} 78A${50 - i * 5} ${50 - i * 5} 0 0 0 ${i * 5} 78Z`, c, 1.6)).join("") + hill(82, "#c7f0c2", 3),
    items: [{ k: "cloud", x: 16, y: 20, s: 20 }, { k: "cloud", x: 86, y: 22, s: 18, v: 1 }, { k: "castle", x: 50, y: 56, s: 50 }, { k: "flower", x: 14, y: 86, s: 18 }, { k: "tulip", x: 86, y: 86, s: 18 }, { k: "butterfly", x: 76, y: 66, s: 14 }] },
  pond: { n: "개굴개굴 연못", bg: sky("#d8f3dc") + E(52, 66, 46, 22, "#a9def9", 2.6) + E(30, 74, 12, 5, "#74c69d", 2) + E(70, 76, 10, 4, "#74c69d", 2) + S("M52 50q4 -2 8 0M38 82q4 -2 8 0", 1.4) +
      S("M90 70V40M94 72V46", 2) + E(90, 40, 2.4, 6, "#a0703f", 1.4) + E(94, 46, 2.4, 6, "#a0703f", 1.4) + grassTuft(6, 94) + grassTuft(96, 94),
    items: [{ k: "sun", x: 14, y: 12, s: 20 }, { k: "frog", x: 30, y: 64, s: 24 }, { k: "duck", x: 66, y: 58, s: 28 }, { k: "butterfly", x: 70, y: 18, s: 18 }, { k: "snail", x: 14, y: 90, s: 16 }, { k: "turtle", x: 80, y: 90, s: 18 }] }
};
export const BOOK_KEYS = Object.keys(BOOKS);

export function bookInner(b: Book, items = b.items) {
  return b.bg + items.map((i) => (TOYS[i.k] ? toyAt(i.k, i.x, i.y, i.s, i.v || 0, !!i.flip) : "")).join("") + (b.fg || "");
}
export function bookArt(k: string, size = 300, cls = "book") {
  const b = BOOKS[k];
  return `<svg class="${cls}" viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="${b.n}"><clipPath id="bk-${k}"><rect width="100" height="100" rx="6"/></clipPath><g clip-path="url(#bk-${k})">${bookInner(b)}</g></svg>`;
}
