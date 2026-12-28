/**
 * 71단계: 코딩 문제의 바탕 — 명령 실행기 · 길 찾기(정답 확인) · 판과 명령 카드 그림
 * - 화면(widgets·play)과 문제 은행(lvcode)과 테스트가 모두 같은 실행기(run)를 써서, 보이는 대로 움직이고 답이 어긋나지 않아요.
 * - 명령: R L U D(오른쪽·왼쪽·위·아래 한 칸) · 뒤에 숫자는 되풀이(R3) · 앞에 J는 폴짝(두 칸, 사이의 것을 뛰어넘어요)
 */
import { R, rp, sh } from "../core/util";
import { INK, DEFS, part } from "../art/scene";
import { lg, sm } from "../art/sciArt";

export type V = [number, number];
export const DIR: Record<string, V> = { R: [1, 0], L: [-1, 0], U: [0, -1], D: [0, 1] };
export const DIRS = ["R", "L", "U", "D"];
export const OPP: Record<string, string> = { R: "L", L: "R", U: "D", D: "U" };
export const DKO: Record<string, string> = { R: "오른쪽", L: "왼쪽", U: "위", D: "아래" };
export const TOKO: Record<string, string> = { R: "오른쪽으로", L: "왼쪽으로", U: "위로", D: "아래로" };
export const NKO = ["", "한", "두", "세", "네", "다섯", "여섯", "일곱", "여덟", "아홉", "열"];
const COL: Record<string, string> = { R: "#ff8fab", L: "#7ddc8f", U: "#74b9ff", D: "#ffb760" };

// ── 판 ──
export type HeroK = "robot" | "puppy" | "koro" | "bunny" | "dino" | "tiger";
interface Hero { n: string; img: string; goal: string; gn: string; wall: string; wn: string; bg: [string, string]; e: string }
const I = (f: string) => `art/items/it-${f}.webp`;
export const HERO: Record<HeroK, Hero> = {
  robot: { n: "로봇", img: "art/code/cr-D.webp", goal: I("flag"), gn: "깃발", wall: I("rock"), wn: "바위", bg: ["#dfe3fb", "#cfd5f7"], e: "🤖" },
  puppy: { n: "강아지", img: I("shop-e_puppy"), goal: I("house"), gn: "집", wall: I("tree"), wn: "나무", bg: ["#dff3cf", "#cdeab8"], e: "🐶" },
  koro: { n: "코로", img: "art/stickers/r1.webp", goal: I("fish"), gn: "물고기", wall: I("rock"), wn: "바위", bg: ["#fdf0d3", "#f8e4b8"], e: "🐱" },
  bunny: { n: "토끼", img: "art/chars/ch-bunny.webp", goal: I("carrot"), gn: "당근", wall: I("tree"), wn: "나무", bg: ["#e6f5dc", "#d5edc6"], e: "🐰" },
  dino: { n: "아기 공룡", img: I("shop-d_dino"), goal: I("goldegg"), gn: "황금알", wall: I("rock"), wn: "바위", bg: ["#fbe9d4", "#f5dcbc"], e: "🦖" },
  tiger: { n: "랑이", img: "art/quest/museum/tiger.webp", goal: I("fish"), gn: "물고기", wall: I("rock"), wn: "바위", bg: ["#fdf0d3", "#f8e4b8"], e: "🐯" } // 수업에서만 나와요
};
/** 로봇은 가는 쪽을 보고 걷고, 움직임마다 다른 모습이에요(다른 주인공은 늘 같은 그림) */
export type Pose = "R" | "L" | "U" | "D" | "jump" | "sit" | "wave" | "dance" | "sleep" | "cheer" | "wow" | "dizzy";
export const poseImg = (h: HeroK, p: Pose) => (h === "robot" ? `art/code/cr-${p}.webp` : HERO[h].img);
/** 애니메이션 움직임 → 로봇 모습 */
export const ACT_POSE: Record<string, Pose> = { go: "R", jump: "jump", hi: "wave", nap: "sleep", shake: "dance", hide: "wow", wow: "cheer" };
export const HEROES = (Object.keys(HERO) as HeroK[]).filter((k) => k !== "tiger");
export interface Board { w: number; h: number; hero: HeroK; me: V; goal: V | null; wall: V[]; get: V[]; /** 놓인 그림 [x, y, 이모지] */ things?: [number, number, string][]; /** 색 발판 [x, y, 색 이름] */ tile?: [number, number, string][] }
export const same = (a: V, b: V) => a[0] === b[0] && a[1] === b[1];
const has = (l: V[], p: V) => l.some((q) => same(q, p));
const inside = (b: Board, p: V) => p[0] >= 0 && p[1] >= 0 && p[0] < b.w && p[1] < b.h;
export const free = (b: Board, p: V) => inside(b, p) && !has(b.wall, p);

// ── 실행기 ──
export interface Step { x: number; y: number; ev: "move" | "jump" | "get" | "bump"; d: string; k: number }
export interface Run { steps: Step[]; at: V; got: V[]; bump: boolean; ok: boolean }
/** R3 → R R R */
export const unroll = (prog: string[]) => prog.flatMap((c, k) => { const m = c.match(/^(J?[RLUD])(\d*)$/)!; return Array(m[2] ? +m[2] : 1).fill([m[1], k]) as [string, number][]; });
const ended = (b: Board, at: V, got: V[], bump: boolean) => !bump && !!b.goal && same(at, b.goal) && got.length === b.get.length;
/** 명령대로 움직여요(부딪히면 그 자리에서 멈춰요). rep: 묶음 전체를 되풀이하는 횟수 */
export function run(b: Board, prog: string[], rep = 1): Run {
  let at: V = [...b.me] as V; const steps: Step[] = [], got: V[] = [];
  for (let t = 0; t < rep; t++) for (const [c, k] of unroll(prog)) {
    const j = c[0] === "J", d = j ? c[1] : c, n = j ? 2 : 1, to: V = [at[0] + DIR[d][0] * n, at[1] + DIR[d][1] * n];
    if (!free(b, to)) { steps.push({ x: at[0], y: at[1], ev: "bump", d, k }); return { steps, at, got, bump: true, ok: false }; }
    at = to;
    const g = has(b.get, at) && !has(got, at); if (g) got.push(at);
    steps.push({ x: at[0], y: at[1], ev: g ? "get" : j ? "jump" : "move", d, k });
  }
  return { steps, at, got, bump: false, ok: ended(b, at, got, false) };
}
/** 색 발판 규칙: 스스로 앞으로 가다가, 색 발판을 밟으면 정한 쪽으로 돌아요. 목적지에 닿으면 멈춰요 */
export function runRule(b: Board, start: string, rule: Record<string, string>): Run {
  let at: V = [...b.me] as V, d = start; const steps: Step[] = [], got: V[] = [];
  for (let i = 0; i < 30; i++) {
    const to: V = [at[0] + DIR[d][0], at[1] + DIR[d][1]];
    if (!free(b, to)) { steps.push({ x: at[0], y: at[1], ev: "bump", d, k: 0 }); return { steps, at, got, bump: true, ok: false }; }
    at = to; const g = has(b.get, at) && !has(got, at); if (g) got.push(at);
    steps.push({ x: at[0], y: at[1], ev: g ? "get" : "move", d, k: 0 });
    if (b.goal && same(at, b.goal)) return { steps, at, got, bump: false, ok: ended(b, at, got, false) };
    const t = b.tile?.find((q) => q[0] === at[0] && q[1] === at[1]); if (t) d = rule[t[2]] || d;
  }
  return { steps, at, got, bump: false, ok: false };
}
/** 가장 짧은 명령(별을 모두 모으고 목적지까지). all이면 가장 짧은 길을 모두 */
export function solve(b: Board, cmds: string[] = DIRS, all = false): string[][] {
  if (!b.goal) return [];
  type N = { p: V; m: number; c: string[] };
  const bit = (p: V) => { const i = b.get.findIndex((g) => same(g, p)); return i < 0 ? 0 : 1 << i; }, full = (1 << b.get.length) - 1;
  let q: N[] = [{ p: b.me, m: 0, c: [] }]; const seen = new Map<string, number>([[`${b.me}|0`, 0]]), out: string[][] = [];
  while (q.length && !out.length) {
    const nx: N[] = [];
    for (const n of q) for (const c of cmds) {
      let to: V = n.p, m = n.m, hit = false;
      for (const [u] of unroll([c])) { const j = u[0] === "J", d = DIR[j ? u[1] : u]; to = [to[0] + d[0] * (j ? 2 : 1), to[1] + d[1] * (j ? 2 : 1)]; if (!free(b, to)) { hit = true; break; } m |= bit(to); }
      if (hit) continue;
      const k = `${to}|${m}`, L = n.c.length + 1;
      if (seen.has(k) && (!all || seen.get(k)! < L)) continue;
      seen.set(k, L); const z = { p: to, m, c: [...n.c, c] };
      if (m === full && same(to, b.goal)) { out.push(z.c); if (!all) return out; }
      nx.push(z);
    }
    q = nx;
  }
  return out;
}
/** R R R U → R3 U */
export const pack = (p: string[]) => { const o: string[] = []; for (const c of p) { const l = o[o.length - 1], m = l?.match(/^([RLUD])(\d*)$/); if (m && m[1] === c) o[o.length - 1] = c + ((+m[2] || 1) + 1); else o.push(c); } return o; };
export const cmdKo = (c: string) => { if (!/^J?[RLUD]\d*$/.test(c)) return "물음표"; const m = c.match(/^(J?)([RLUD])(\d*)$/)!; return m[1] ? `${TOKO[m[2]]} 폴짝` : m[3] ? `${TOKO[m[2]]} ${NKO[+m[3]]} 칸` : `${TOKO[m[2]]} 한 칸`; };
export const progKo = (p: string[]) => pack(p).map(cmdKo).join(", ");

// ── 판 만들기 ──
const allCells = (w: number, h: number): V[] => [...Array(w * h)].map((_, i) => [i % w, Math.floor(i / w)] as V);
export interface MkOpt { lo: number; hi: number; walls?: number; gets?: number; /** 곧장 갈 수 없게 */ detour?: boolean; hero?: HeroK; h?: number; /** 꺾는 곳 수 */ turns?: number; cmds?: string[]; jump?: boolean }
export interface Made { b: Board; sol: string[] }
const turnsOf = (p: string[]) => pack(p).length - 1;
/** 조건에 맞는 판을 만들어요(풀이가 늘 있어요) */
export function mk(n: number, o: MkOpt): Made {
  for (let t = 0; t < 4000; t++) {
    const h = o.h || n, c = sh(allCells(n, h)), b: Board = { w: n, h, hero: o.hero || rp(HEROES), me: c[0], goal: c[1], get: c.slice(2, 2 + (o.gets || 0)), wall: c.slice(2 + (o.gets || 0), 2 + (o.gets || 0) + (o.walls || 0)) };
    const s = solve(b, o.cmds || (o.jump ? [...DIRS, "JR", "JL", "JU", "JD"] : DIRS))[0];
    if (!s || s.length < o.lo || s.length > o.hi) continue;
    if (o.turns !== undefined && turnsOf(s) < o.turns) continue;
    if (o.detour) { const dx = b.goal![0] - b.me[0], dy = b.goal![1] - b.me[1], h1 = Array(Math.abs(dx)).fill(dx > 0 ? "R" : "L"), v1 = Array(Math.abs(dy)).fill(dy > 0 ? "D" : "U"); if (![[...h1, ...v1], [...v1, ...h1]].every((p) => run(b, p).bump)) continue; }
    if (o.jump && (!s.some((x) => x[0] === "J") || (solve(b)[0]?.length ?? 99) <= s.length)) continue;
    return { b, sol: s };
  }
  throw new Error("판을 못 만들었어요");
}
/** 다른 명령 줄 만들기(하나 바꾸기 · 빼기 · 더하기 · 뒤집기). 목적지에 닿지 않는 것만 */
export function wrongs(b: Board, sol: string[], n = 3): string[][] {
  const out: string[][] = [], key = new Set([sol.join()]);
  for (let t = 0; t < 400 && out.length < n; t++) {
    const p = [...sol], i = R(0, p.length - 1), m = R(0, 3);
    if (m === 0) p[i] = rp(DIRS.filter((d) => d !== p[i])); else if (m === 1 && p.length > 1) p.splice(i, 1); else if (m === 2) p.splice(i, 0, p[i]); else p[i] = OPP[p[i]] || p[i];
    if (key.has(p.join()) || run(b, p).ok || p.length > 8) continue;
    key.add(p.join()); out.push(p);
  }
  return out;
}

// ── 그림 ──
const Z = 60, ST = `stroke="${INK}" stroke-linejoin="round" stroke-linecap="round"`;
export const TILE: Record<string, string> = { 빨강: "#ff8f8f", 파랑: "#7fb9ff", 노랑: "#ffe066", 초록: "#86dd8f", 보라: "#c4a3ff" };
const TIP: Record<string, number> = { R: 0, D: 90, L: 180, U: 270 };
/** 명령 카드 하나(x, y에 한 변 z). hot: 되풀이 수는 오른쪽 위 동그라미 */
export function chip(c: string, x: number, y: number, z: number): string {
  const m = c.match(/^(J?)([RLUD])(\d*)$/);
  if (!m) return `<g transform="translate(${x} ${y})"><rect x="2" y="2" width="${z - 4}" height="${z - 4}" rx="${z * 0.22}" fill="#fff" stroke="#d6246e" stroke-width="3" stroke-dasharray="6 5"/><text x="${z / 2}" y="${z * 0.7}" font-size="${z * 0.58}" text-anchor="middle" fill="#d6246e" font-family="Jua,sans-serif">?</text></g>`;
  const s = z / 48, a = TIP[m[2]];
  // 폴짝: 똑같은 화살표가 갈색 돌을 넘어가요. 방향이 한눈에 보이게 화살표는 늘 곧게 그려요
  const rock = m[1] ? `<ellipse cx="22" cy="24" rx="${/[RL]/.test(m[2]) ? 8 : 17}" ry="${/[RL]/.test(m[2]) ? 17 : 8}" fill="#a9825e" ${ST} stroke-width="2"/>` : "";
  const arrow = `${rock ? `<g transform="translate(24 24) translate(-22 -24)">${rock}</g>` : ""}<path transform="translate(24 24) rotate(${a})" d="${m[1] ? "M-17 -4H2V-13L17 0L2 13V4H-17z" : "M-15 -5H1V-14L16 0L1 14V5H-15z"}" fill="#fff" ${ST} stroke-width="2.6"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s.toFixed(3)})"><rect x="2" y="2" width="44" height="44" rx="11" fill="${COL[m[2]]}" ${ST} stroke-width="2.4"/>${arrow}${m[3] ? `<circle cx="38" cy="10" r="10.5" fill="#7a4fd0" stroke="#fff" stroke-width="2"/><text x="38" y="15.5" font-size="15" text-anchor="middle" fill="#fff" font-family="Jua,sans-serif">${m[3]}</text>` : ""}</g>`;
}
/** 카드 한 장짜리 그림(화면의 단추 · 낱말 카드 안) */
export const cmdPic = (c: string, z = 48) => `<svg class="cmdp" viewBox="0 0 48 48" width="${z}" height="${z}" role="img" aria-label="${cmdKo(c)}">${chip(c, 0, 0, 48)}</svg>`;
const rows = (p: string[], per: number) => [...Array(Math.ceil(p.length / per))].map((_, i) => p.slice(i * per, i * per + per));
/** 명령 줄(보기에 쓰는 작은 그림). 네 장마다 줄을 바꿔요 */
export function progPic(p: string[], rep = 0): string {
  const per = p.length <= 4 ? 4 : p.length <= 6 ? 3 : 4, r = rows(p, per), H = rep ? 78 : 104, z = Math.min(rep ? 40 : 46, 146 / Math.max(2.6, Math.max(...r.map((x) => x.length))), H / r.length), y0 = (rep ? 74 : 60) - (z * r.length) / 2;
  const inner = r.map((l, i) => l.map((c, k) => chip(c, 80 - (z * l.length) / 2 + k * z, y0 + i * z, z)).join("")).join("");
  return sm((rep ? `<rect x="6" y="6" width="148" height="108" rx="16" fill="#efe6ff" stroke="#7a4fd0" stroke-width="3"/><text x="80" y="27" font-size="18" text-anchor="middle" fill="#5b34ad" font-family="Jua,sans-serif">${rep}번 되풀이</text>` : "") + inner, (rep ? `${rep}번 되풀이: ` : "") + p.map(cmdKo).join(", "), "#fffaf0");
}
/** 판 그림(속만). me: 주인공을 그릴 자리 · tag: 주인공을 움직일 수 있게 묶어요 */
export function boardIn(b: Board, o: { me?: V | null; got?: V[]; tag?: boolean; pose?: Pose } = {}): string {
  const H = HERO[b.hero], im = (f: string, p: V, s: number, y = 0) => `<image href="${f}" x="${p[0] * Z + (Z - s) / 2}" y="${p[1] * Z + (Z - s) / 2 + y}" width="${s}" height="${s}"/>`;
  const me = o.me === undefined ? b.me : o.me;
  return allCells(b.w, b.h).map(([x, y]) => `<rect x="${x * Z}" y="${y * Z}" width="${Z}" height="${Z}" fill="${H.bg[(x + y) % 2]}" stroke="#fff" stroke-width="2"/>`).join("")
    + (b.tile || []).map(([x, y, c]) => `<rect x="${x * Z + 5}" y="${y * Z + 5}" width="${Z - 10}" height="${Z - 10}" rx="12" fill="${TILE[c]}" stroke="#fff" stroke-width="3"/>`).join("")
    + (b.goal ? im(H.goal, b.goal, 48) : "") + b.wall.map((p) => im(H.wall, p, 54)).join("")
    + b.get.map((p, i) => `<g class="cget" data-k="${i}" ${(o.got || []).some((q) => same(q, p)) ? 'opacity="0"' : ""}>${im(I("star"), p, 38)}</g>`).join("")
    + (b.things || []).map(([x, y, e]) => part({ e, x: x * Z + Z / 2, y: y * Z + Z / 2, s: 40 })).join("")
    + (me ? `<g ${o.tag ? 'class="cme"' : ""} style="transform:translate(${me[0] * Z}px,${me[1] * Z}px)"><circle cx="30" cy="31" r="27" fill="#fff" opacity=".6"/><image href="${o.pose ? poseImg(b.hero, o.pose) : H.img}" x="${b.hero === "robot" ? 1 : 4}" y="${b.hero === "robot" ? 0 : 4}" width="${b.hero === "robot" ? 58 : 52}" height="${b.hero === "robot" ? 58 : 52}"/></g>` : "");
}
export const boardPic = (b: Board, o: { me?: V | null; got?: V[]; tag?: boolean; pose?: Pose; extra?: string; label?: string } = {}) =>
  `<svg class="scene cbd${b.w >= 5 ? " w5" : ""}" viewBox="-4 -4 ${b.w * Z + 8} ${b.h * Z + 8}" width="${b.w * Z}" height="${b.h * Z}" role="img" aria-label="${o.label || `${HERO[b.hero].n}과 길`}">${DEFS}<rect x="-3" y="-3" width="${b.w * Z + 6}" height="${b.h * Z + 6}" rx="12" fill="#fff" stroke="${INK}" stroke-width="3"/>${boardIn(b, o)}${o.extra || ""}</svg>`;
/** 판 아래에 명령 줄을 붙인 큰 그림. num: 카드 밑에 번호 · rep: 묶음 되풀이 */
export function boardProg(b: Board, p: string[], o: { me?: V | null; num?: boolean; rep?: number } = {}): string {
  const W = b.w * Z, per = Math.min(8, Math.max(4, Math.ceil(p.length / Math.ceil(p.length / 7)))), z = Math.min(46, W / Math.max(4, Math.min(per, p.length))), r = rows(p, per), lh = z + (o.num ? 17 : 5), top = b.h * Z + (o.rep ? 38 : 12), H = top + r.length * lh + (o.rep ? 6 : 0);
  let n = 0;
  const line = r.map((l, i) => l.map((c, k) => { const x = W / 2 - (z * l.length) / 2 + k * z, y = top + i * lh; n++; return chip(c, x, y, z) + (o.num ? `<text x="${x + z / 2}" y="${y + z + 13}" font-size="15" text-anchor="middle" fill="#6b5a86" font-family="Jua,sans-serif">${n}번</text>` : ""); }).join("")).join("");
  return `<svg class="scene cbd cbp" viewBox="-4 -4 ${W + 8} ${H + 8}" width="${W}" height="${H}" role="img" aria-label="${HERO[b.hero].n}과 명령">${DEFS}<rect x="-3" y="-3" width="${W + 6}" height="${b.h * Z + 6}" rx="12" fill="#fff" stroke="${INK}" stroke-width="3"/>${boardIn(b, o)}${o.rep ? `<rect x="2" y="${b.h * Z + 9}" width="${W - 4}" height="${H - b.h * Z - 10}" rx="14" fill="#efe6ff" stroke="#7a4fd0" stroke-width="3"/><text x="${W / 2}" y="${b.h * Z + 31}" font-size="18" text-anchor="middle" fill="#5b34ad" font-family="Jua,sans-serif">${o.rep}번 되풀이</text>` : ""}${line}</svg>`;
}
/** 명령 줄만 크게 */
export function progBig(p: string[], o: { num?: boolean; rep?: number } = {}): string {
  const per = p.length <= 6 ? 6 : Math.ceil(p.length / 2), r = rows(p, per), z = Math.min(54, 300 / Math.max(5, per)), lh = z + (o.num ? 20 : 8), top = o.rep ? 42 : 12, H = top + r.length * lh + 8;
  let n = 0;
  return lg((o.rep ? `<rect x="8" y="8" width="304" height="${H - 16}" rx="16" fill="#efe6ff" stroke="#7a4fd0" stroke-width="3"/><text x="160" y="32" font-size="19" text-anchor="middle" fill="#5b34ad" font-family="Jua,sans-serif">${o.rep}번 되풀이</text>` : "") + r.map((l, i) => l.map((c, k) => { const x = 160 - (z * l.length) / 2 + k * z, y = top + i * lh; n++; return chip(c, x, y, z) + (o.num ? `<text x="${x + z / 2}" y="${y + z + 15}" font-size="16" text-anchor="middle" fill="#6b5a86" font-family="Jua,sans-serif">${n}번</text>` : ""); }).join("")).join(""), (o.rep ? `${o.rep}번 되풀이 ` : "") + p.map(cmdKo).join(", "), "#fffaf0", H);
}

// ── 🎬 애니메이션 ──
export const ACT: Record<string, [string, string, string]> = { // [카드 그림, 이름, 하는 말]
  go: ["👣", "앞으로 걷기", ""], jump: ["🦘", "폴짝 뛰기", ""], spin: ["🌀", "빙글 돌기", ""], big: ["🎈", "커졌다 작아지기", ""], hi: ["👋", "인사하기", "안녕!"],
  nap: ["💤", "잠자기", "쿨쿨…"], shake: ["💃", "흔들흔들 춤추기", "♪"], hide: ["🎩", "사라졌다 나타나기", "짠!"], wow: ["💖", "좋아하기", "좋아!"]
};
export const ACTS = Object.keys(ACT);
export const SCN: Record<string, [string, string]> = { 숲: ["#cfeef8", "#9fd58b"], 바닷가: ["#bfe6fb", "#f7e0a6"], 밤하늘: ["#39407a", "#6a74b8"], 눈밭: ["#d8ecfb", "#ffffff"] };
const DECO: Record<string, [string, number, number, number][]> = { 숲: [["🌳", 48, 88, 66], ["🌳", 278, 84, 58], ["🌷", 150, 158, 24]], 바닷가: [["⛱️", 52, 92, 62], ["🌊", 268, 92, 44], ["🐚", 280, 160, 24]], 밤하늘: [["🌙", 266, 38, 40], ["⭐", 60, 34, 22], ["⭐", 160, 26, 18]], 눈밭: [["⛄", 274, 88, 58], ["🌲", 46, 84, 62]] };
/** 무대. x0: 주인공이 선 자리(0~4칸) */
export const stagePic = (hero: HeroK, scn: string) => lg(`<path d="M2 104q80-18 158-4t158 0v80q0 18-18 18H20q-18 0-18-18z" fill="${SCN[scn][1]}"/>${DECO[scn].map(([e, x, y, s]) => part({ e, x, y, s })).join("")}<g class="anp" style="transform:translate(60px,132px)"><ellipse cx="0" cy="38" rx="30" ry="6" fill="#0002"/><g class="anh"><image href="${HERO[hero].img}" x="-42" y="-46" width="84" height="84"/></g><g class="anb" opacity="0"><rect x="-38" y="-88" width="76" height="34" rx="16" fill="#fff" stroke="${INK}" stroke-width="2.4"/><text y="-64" font-size="21" text-anchor="middle" fill="${INK}" font-family="Jua,sans-serif"></text></g></g>`, `${scn} 무대의 ${HERO[hero].n}`, SCN[scn][0]);
