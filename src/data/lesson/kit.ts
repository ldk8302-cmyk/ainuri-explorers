/**
 * 📚 단계별 수업(학습방 과목 6개 × 5단계)을 만드는 작은 도구들
 * - 한 쪽 = 캐릭터가 말풍선으로 하는 말(lines) + 그 말에 맞춰 바뀌는 그림(fig) + 직접 눌러 보기(taps · tap) 또는 연습(q)
 * - 연습(q)은 그 단계 퀴즈와 같은 문제를 점수 없이 해 봐요(practice)
 * - 그림은 앱에 이미 있는 그림만 써요. 화면과 동작: src/ui/lesson.ts
 */
import { genLevel, type LvSubj } from "../../quiz/levels";
import type { QOut } from "../../quiz/types";

/** 지금 쪽의 상태. on: 읽는 줄(다 읽으면 줄 수) · t: 누른 것(-1: 아직) · a, b, n: 쪽마다 자유롭게 */
export interface LS { on: number; t: number; a: number; b: number; n: number }
/** 하는 말. en: 영어 · s: 이어서 나는 소리(ani:동물 · 악기 말) · set: 말하기 전에 그림 바꾸기 */
export interface SayX { t: string; en?: 1; s?: string; set?: Partial<LS> }
export type Say = string | SayX;
export interface LPage {
  k: string; icon: string; name: string; lines: Say[];
  fig?: (s: LS) => string;
  /** data-g="t:번호" 를 눌렀을 때 하는 말(번호 차례) */ taps?: (Say | Say[])[];
  /** 다른 단추(data-g="글자:번호"). s 를 바꾸고 할 말을 돌려줘요 */ tap?: (s: LS, k: string, v: number) => Say | Say[];
  /** 다 듣고 나서 "눌러 봐요" 하는 말 */ ask?: string;
  init?: Partial<LS>;
  /** 연습 문제(그 단계 퀴즈와 같은 문제) */ q?: () => QOut;
}
export interface Lesson { hello: string; done: string; pages: LPage[] }

/** 그 단계 문제 은행에서 이 유형만 골라요 */
export const practice = (s: LvSubj, lv: number, ...ts: string[]) => (): QOut => {
  for (let i = 0; i < 6000; i++) { const q = genLevel(s, lv); if (ts.includes(q.t.replace(/^lv:/, ""))) return q; }
  throw new Error(`연습 문제가 없어요: ${s}${lv} ${ts}`);
};
export const drill = (k: string, icon: string, name: string, q: () => QOut): LPage => ({ k, icon, name, lines: [], q });

/** 그림체를 맞춰요: 새 그림이 없는 이모지는 앱에 있는 같은 화풍의 그림으로 바꿔요 */
export const ALT: Record<string, string> = {
  "🐰": "quest/heart/rabbit", "🐇": "quest/heart/rabbit", "🦊": "chars/ch-fox", "🐻": "chars/ch-bear", "🐭": "quest/library/mouse", "🐱": "items/it-cat", "🎩": "wear/t_magic", "👻": "chars/ch-p-ghost", "🐚": "quest/sea/shell", "🧲": "quest/lab/magnet",
  "🤖": "code/cr-wave", "😊": "arts/face-happy", "😢": "arts/face-sad", "😠": "arts/face-angry", "😴": "arts/face-sleepy", "👋": "chars/ch-pu-wave", "👏": "arts/pose-clap-0", "🦘": "quest/body/roo-jump", "🗺️": "items/it-rock", "🚩": "items/it-flag", "⭐": "quest/star/star", "🏷️": "quest/market/mk-tag", "💖": "items/it-pl-heart"
};
/** 그림 하나: 파일(art/…) · SVG · 이모지 */
export const pic = (e: string, cls = ""): string => { const p = ALT[e] ? `art/${ALT[e]}.webp` : e; return p.startsWith("art/") ? `<img class="lzp ${ALT[e] ? "al " : ""}${cls}" src="${p}" alt="" draggable="false">` : p.startsWith("<") ? `<span class="lzsvg ${cls}">${p}</span>` : `<span class="lze ${cls}">${p}</span>`; };
/** 누르는 카드들. hot: 빛나는 카드(누르기 전에 읽는 줄에 맞춰) */
export const cards = (L: readonly (readonly [string, string])[], s: LS, o: { n?: number; hot?: number[]; cls?: string; k?: string } = {}) =>
  `<div class="lzg n${o.n || 3} ${o.cls || ""}">${L.map(([p, w], i) => `<button data-g="${o.k || "t"}:${i}" class="${(s.t < 0 ? o.hot?.includes(i) : !o.k && s.t === i) ? "on" : ""}">${p ? pic(p) : ""}${w ? `<b>${w}</b>` : ""}</button>`).join("")}</div>`;
/** 고르는 단추 줄 */
export const picks = (k: string, L: readonly string[], at: number, cls = "") => `<div class="lzr ${cls}">${L.map((w, i) => `<button data-g="${k}:${i}" class="${at === i ? "on" : ""}">${w}</button>`).join("")}</div>`;
export const tag = (t: string) => `<p class="lztag">${t}</p>`;
export const tiles = (...L: string[]) => `<div class="lzt">${L.map((t) => (/^[+＋=→−-]$/.test(t) ? `<i>${t}</i>` : `<b${t.length > 3 ? ' class="s"' : ""}>${t}</b>`)).join("")}</div>`;
export const row = (...L: string[]) => `<div class="lzrow">${L.join("")}</div>`;
/** 여러 개를 하나씩 톡톡 놓아요. gone: 뒤에서부터 몇 개가 없어졌는지 */
export const many = (e: string, n: number, cls = "", gone = 0) => `<div class="lzmany ${cls}" data-n="${n}">${Array.from({ length: n }, (_, i) => `<span class="in" style="--i:${i}">${pic(e, i >= n - gone ? "gone" : "")}</span>`).join("")}</div>`;
export const go = (t: string, k = "go") => `<div class="lzr"><button data-g="${k}:0" class="lzgo">${t}</button></div>`;
/** 누른 것이 있으면 그것, 없으면 읽는 줄에 맞춘 것 */
export const now = (s: LS, by: number[]) => (s.t >= 0 ? s.t : by[Math.min(s.on, by.length - 1)] ?? 0);
