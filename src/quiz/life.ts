/**
 * 12단계: 생활 주제 + 코딩 놀이
 * - 🤖 코딩 놀이: 로봇 명령 따라가기, 장애물 피해 길 찾기, 반복(🔁), 버그 고치기, 만약 ~라면, 가장 짧은 길, 명령 순서 카드
 * - 📅 시간·달력: 요일, 어제·오늘·내일, 주말, 계절, 시계 보기(정각·30분)
 * - 🛒 돈·가게 놀이: 동전 구별하기, 물건 사고 거스름돈 받기, 살 수 있는 물건, 아껴 쓰기
 * - 👩‍🚒 직업 탐험: 하는 일·쓰는 물건·일하는 곳 맞히기, “우리 반 친구가 ○○이 되면?”
 */
import { R, rp, sh } from "../core/util";
import { callName, josa, topic } from "../core/hangul";
import { bank, classify, o4, type BankRow, type Cat } from "./common";
import { clock, coins } from "../art/quizArt";
import { FRIENDS } from "./fun";
import type { QIn } from "./types";

type TQ = QIn & { t: string };
const T = (t: string, q: QIn): TQ => ({ ...q, t });
/** 친구 이름 + 조사 */
const nmJ = (n: string, pair: string) => josa(callName(n), pair);
const friend = () => rp(FRIENDS);

// ─────────────────────────── 🤖 코딩 놀이 ───────────────────────────
type Dir = "R" | "L" | "U" | "D";
const ARW: Record<Dir, string> = { R: "➡️", L: "⬅️", U: "⬆️", D: "⬇️" };
const DV: Record<Dir, [number, number]> = { R: [1, 0], L: [-1, 0], U: [0, -1], D: [0, 1] };
const DIRS4: Dir[] = ["R", "L", "U", "D"];
const OPP: Record<Dir, Dir> = { R: "L", L: "R", U: "D", D: "U" };
const arrows = (p: Dir[]) => p.map((d) => ARW[d]).join("");
type Pt = [number, number];
const same = (a: Pt, b: Pt) => a[0] === b[0] && a[1] === b[1];

/** 명령대로 움직이기 → 도착 칸(칸 밖으로 나가거나 나무에 부딪히면 null) */
export function runPath(n: number, start: Pt, path: Dir[], walls: Pt[] = []): Pt | null {
  let [x, y] = start;
  for (const d of path) {
    x += DV[d][0]; y += DV[d][1];
    if (x < 0 || y < 0 || x >= n || y >= n) return null;
    if (walls.some((w) => w[0] === x && w[1] === y)) return null;
  }
  return [x, y];
}
/** 가장 짧은 길(없으면 null) */
function bfs(n: number, s: Pt, g: Pt, walls: Pt[]): Dir[] | null {
  const key = (p: Pt) => p[0] + "," + p[1];
  const prev = new Map<string, [string, Dir] | null>([[key(s), null]]);
  const q: Pt[] = [s];
  while (q.length) {
    const c = q.shift()!;
    if (same(c, g)) break;
    for (const d of sh(DIRS4)) {
      const nx: Pt = [c[0] + DV[d][0], c[1] + DV[d][1]];
      if (nx[0] < 0 || nx[1] < 0 || nx[0] >= n || nx[1] >= n || walls.some((w) => same(w, nx)) || prev.has(key(nx))) continue;
      prev.set(key(nx), [key(c), d]); q.push(nx);
    }
  }
  if (!prev.has(key(g))) return null;
  const out: Dir[] = [];
  let k = key(g);
  while (prev.get(k)) { const [pk, d] = prev.get(k)!; out.unshift(d); k = pk; }
  return out;
}
/** 칸 그림: marks[“x,y”] = 그림 */
function grid(n: number, marks: Record<string, string>, cls: Record<string, string> = {}) {
  const cells = [...Array(n * n)].map((_, i) => { const k = (i % n) + "," + Math.floor(i / n); return `<i class="${cls[k] || ""}">${marks[k] || ""}</i>`; }).join("");
  return `<div class="posg robo${n === 4 ? " g4" : ""}">${cells}</div>`;
}
const K = (p: Pt) => p[0] + "," + p[1];
const randPt = (n: number): Pt => [R(0, n - 1), R(0, n - 1)];
const FRUIT: [string, string][] = [["🍎", "사과"], ["🍌", "바나나"], ["🍇", "포도"], ["🍓", "딸기"], ["🍉", "수박"], ["🥕", "당근"], ["🍩", "도넛"], ["🧀", "치즈"]];

/** ① 명령 따라가기: 로봇이 어디에 도착할까요? */
function codeGo(d: number): TQ | null {
  const n = d >= 3 ? 4 : 3, len = d >= 4 ? R(3, 5) : d >= 2 ? R(2, 3) : 2;
  const s = randPt(n), path: Dir[] = [];
  let c: Pt = s;
  for (let t = 0; path.length < len && t < 40; t++) {
    const dd = rp(DIRS4), nx: Pt = [c[0] + DV[dd][0], c[1] + DV[dd][1]];
    if (nx[0] < 0 || nx[1] < 0 || nx[0] >= n || nx[1] >= n || (path.length && dd === OPP[path[path.length - 1]])) continue;
    path.push(dd); c = nx;
  }
  if (path.length < 2 || same(c, s)) return null;
  const fr = sh(FRUIT).slice(0, 4), marks: Record<string, string> = { [K(s)]: "🤖", [K(c)]: fr[0][0] };
  for (const f of fr.slice(1)) {
    let p: Pt, t = 0;
    do { p = randPt(n); } while ((marks[K(p)] !== undefined) && t++ < 30);
    if (marks[K(p)] !== undefined) return null;
    marks[K(p)] = f[0];
  }
  const big = `<div class="rbox">${grid(n, marks, { [K(s)]: "me" })}<div class="prog">${arrows(path)}</div></div>`;
  return T("t:rgo", { big, bk: "html", sub: "🤖 로봇이 화살표 명령대로 움직이면 어디에 도착할까요?", opts: sh(fr.map((f) => f[0] + " " + f[1])), ans: fr[0][0] + " " + fr[0][1], voice: "로봇이 화살표 명령대로 한 칸씩 움직이면 어디에 도착할까요?" });
}

/** ② 나무를 피해서 ⭐까지(정답 길은 하나) */
function codeMaze(d: number): TQ | null {
  const n = d >= 3 ? 4 : 3, nw = n === 4 ? R(2, 3) : 1;
  const s = randPt(n);
  let g: Pt = randPt(n), t = 0;
  while ((Math.abs(g[0] - s[0]) + Math.abs(g[1] - s[1]) < 2 || Math.abs(g[0] - s[0]) + Math.abs(g[1] - s[1]) > (n === 4 ? 5 : 3)) && t++ < 40) g = randPt(n);
  const walls: Pt[] = [];
  for (let k = 0; walls.length < nw && k < 40; k++) { const w = randPt(n); if (!same(w, s) && !same(w, g) && !walls.some((x) => same(x, w))) walls.push(w); }
  const best = bfs(n, s, g, walls);
  if (!best || best.length < 2 || best.length > 6) return null;
  // 나무 때문에 ‘그냥 곧장’ 가는 길은 막혔어야 재미있어요
  const ans = arrows(best);
  const bad = new Set<string>();
  const tryBad = (p: Dir[]) => { const a = arrows(p); if (p.length && a !== ans) { const e = runPath(n, s, p, walls); if (!e || !same(e, g)) bad.add(a); } };
  for (let k = 0; k < 60 && bad.size < 6; k++) {
    const p = [...best], m = R(0, 3), i = R(0, p.length - 1);
    if (m === 0) p[i] = rp(DIRS4.filter((x) => x !== p[i]));
    else if (m === 1) p.splice(i, 1);
    else if (m === 2) p.splice(i, 0, rp(DIRS4));
    else sh(p);
    tryBad(m === 3 ? sh(p) : p);
  }
  if (bad.size < 3) return null;
  const marks: Record<string, string> = { [K(s)]: "🤖", [K(g)]: "⭐" };
  walls.forEach((w) => (marks[K(w)] = "🌳"));
  return T("t:rmaze", { big: grid(n, marks, { [K(s)]: "me", [K(g)]: "goal" }), bk: "html", sub: "🌳 나무는 지나갈 수 없어요. 로봇이 ⭐까지 가는 바른 명령은?", opts: sh([ans, ...sh([...bad]).slice(0, 3)]), ans, voice: "나무는 지나갈 수 없어요. 로봇이 별까지 가는 바른 명령을 골라요." });
}

/** ③ 반복 🔁 */
function codeLoop(d: number): TQ {
  const k = R(0, 2);
  if (k === 0) {
    const dd = rp(DIRS4), m = R(2, d >= 3 ? 5 : 4);
    const ans = `🔁 ${ARW[dd]} × ${m}`;
    const pool = [`🔁 ${ARW[dd]} × ${m + 1}`, `🔁 ${ARW[dd]} × ${m - 1}`, `🔁 ${ARW[OPP[dd]]} × ${m}`, `🔁 ${ARW[rp(DIRS4.filter((x) => x !== dd && x !== OPP[dd]))]} × ${m}`];
    return T("t:rloop", { big: `<div class="prog">${ARW[dd].repeat(m)}</div>`, bk: "html", sub: "똑같은 명령이 계속돼요. 🔁 반복 블록으로 짧게 쓰면?", opts: sh([ans, ...sh(pool).slice(0, 3)]), ans, voice: "똑같은 화살표가 계속돼요. 반복 블록으로 짧게 쓰면 어떻게 될까요?" });
  }
  if (k === 1) {
    // 동작 반복: 👏🦶 × 2
    const ACT = ["👏", "🦶", "🙌", "🤸", "💃"];
    const [a, b] = sh(ACT), m = d >= 3 ? 3 : 2;
    const ans = (a + b).repeat(m);
    const pool = [(a + b).repeat(m + 1), (b + a).repeat(m), a.repeat(m) + b.repeat(m), (a + b).repeat(m - 1) + a];
    return T("t:rloop2", { big: `<div class="prog">🔁 ( ${a} ${b} ) × ${m}</div>`, bk: "html", sub: `🔁 반복 명령이에요. ( ${a} ${b} )를 ${m}번 하면?`, opts: sh([ans, ...pool.filter((x) => x !== ans).slice(0, 3)]), ans, voice: `괄호 안의 동작을 ${m}번 반복하면 어떻게 될까요?`, long: true });
  }
  // 반복 블록 실행: 로봇이 몇 칸 갈까요?
  const m = R(2, d >= 3 ? 4 : 3), r = R(2, 3);
  const n = m * r;
  return T("t:rloop3", { big: `<div class="prog">🔁 ${"➡️".repeat(r)} × ${m}</div>`, bk: "html", sub: `➡️ ${r}칸 가기를 ${m}번 반복해요. 로봇은 모두 몇 칸 갈까요?`, opts: o4(n + "칸", [n - 1, n + 1, n + r, n - r, m + r].filter((x) => x > 0 && x !== n).map((x) => x + "칸")), ans: n + "칸" });
}

/** ④ 버그 고치기: 몇 번째 명령이 틀렸을까요? */
function codeBug(d: number): TQ | null {
  const n = d >= 3 ? 4 : 3;
  const s = randPt(n);
  let g: Pt = randPt(n), t = 0;
  while ((Math.abs(g[0] - s[0]) + Math.abs(g[1] - s[1]) < 2 || Math.abs(g[0] - s[0]) + Math.abs(g[1] - s[1]) > 4) && t++ < 40) g = randPt(n);
  const dx = g[0] - s[0], dy = g[1] - s[1];
  if (Math.abs(dx) + Math.abs(dy) < 2) return null;
  const good: Dir[] = [...Array(Math.abs(dx)).fill(dx > 0 ? "R" : "L"), ...Array(Math.abs(dy)).fill(dy > 0 ? "D" : "U")];
  const i = R(0, good.length - 1), bad = [...good];
  bad[i] = OPP[good[i]]; // 반대 방향 화살표 하나 → 고칠 곳은 딱 하나예요
  const nums = ["①", "②", "③", "④", "⑤"];
  const prog = bad.map((x, j) => `<span class="pn">${nums[j]}${ARW[x]}</span>`).join("");
  const marks = { [K(s)]: "🤖", [K(g)]: "⭐" };
  const opts = good.map((_, j) => `${j + 1}번째`);
  return T("t:rbug", { big: `<div class="rbox">${grid(n, marks, { [K(s)]: "me", [K(g)]: "goal" })}<div class="prog">${prog}</div></div>`, bk: "html", sub: "🐞 버그를 찾아요! 로봇이 ⭐에 못 가요. 몇 번째 화살표를 고쳐야 할까요?", opts: opts.length > 4 ? o4(opts[i], opts) : opts, ans: opts[i], voice: "버그를 찾아요! 로봇이 별에 가지 못했어요. 몇 번째 화살표를 고쳐야 할까요?" });
}

/** ⑤ 가장 짧은 길(여러 길이 모두 ⭐에 가요) */
function codeShort(d: number): TQ | null {
  const n = d >= 3 ? 4 : 3, s = randPt(n);
  let g: Pt = randPt(n), t = 0;
  while ((Math.abs(g[0] - s[0]) + Math.abs(g[1] - s[1]) < 2 || Math.abs(g[0] - s[0]) + Math.abs(g[1] - s[1]) > 4) && t++ < 40) g = randPt(n);
  const best = bfs(n, s, g, []);
  if (!best || best.length < 2) return null;
  const ans = arrows(best), L = best.length;
  const longer = new Set<string>();
  for (let k = 0; k < 80 && longer.size < 5; k++) {
    // 한 번 옆으로 갔다가 돌아오는 길 → 더 길지만 ⭐에 도착해요
    const p = [...best], i = R(0, p.length), dd = rp(DIRS4);
    p.splice(i, 0, dd); p.splice(R(i + 1, p.length), 0, OPP[dd]);
    const e = runPath(n, s, p);
    if (e && same(e, g) && p.length > L) longer.add(arrows(p));
  }
  if (longer.size < 2) return null;
  const marks = { [K(s)]: "🤖", [K(g)]: "⭐" };
  return T("t:rshort", { big: grid(n, marks, { [K(s)]: "me", [K(g)]: "goal" }), bk: "html", sub: "길은 여러 가지예요! 모두 ⭐에 가지만, 그중 가장 짧은 길은?", opts: sh([ans, ...sh([...longer]).slice(0, d >= 3 ? 3 : 2)]), ans, voice: "로봇이 별까지 가는 길은 여러 가지예요. 그중 가장 짧은 길을 골라요." });
}

/** ⑥ 몇 번 눌러야 할까요?(숫자 쓰기) */
function codeCount(d: number): TQ | null {
  const n = d >= 3 ? 4 : 3, s = randPt(n);
  let g: Pt = randPt(n), t = 0;
  while ((g[0] === s[0] || g[1] === s[1]) && t++ < 40) g = randPt(n);
  if (g[0] === s[0] || g[1] === s[1]) return null;
  const horiz = Math.random() < 0.5, dx = g[0] - s[0], dy = g[1] - s[1];
  const dir = horiz ? (dx > 0 ? "➡️" : "⬅️") : (dy > 0 ? "⬇️" : "⬆️");
  const cnt = horiz ? Math.abs(dx) : Math.abs(dy);
  const marks = { [K(s)]: "🤖", [K(g)]: "⭐" };
  return T("t:rcount", { f: "keypad", x: { n: cnt }, big: grid(n, marks, { [K(s)]: "me", [K(g)]: "goal" }), bk: "html", sub: `가장 짧은 길로 ⭐까지 가려면 ${dir} 화살표가 몇 개 필요할까요?`, opts: [], ans: String(cnt), voice: "가장 짧은 길로 별까지 가려면 이 화살표가 몇 개 필요할까요? 숫자로 써요." });
}

/** ⑦ 만약 ~라면(조건) */
const COND_B: BankRow[] = [
  ["만약 신호등이 🔴 빨간불이면 로봇은?", "멈춰요", "건너요", "뛰어가요", "🚦"], ["만약 신호등이 🟢 초록불이면 로봇은?", "좌우를 보고 건너요", "그냥 멈춰 있어요", "뒤로 가요", "🚦"],
  ["만약 비가 오면 로봇은 무엇을 챙길까요?", "우산", "선글라스", "수영복", "🌧️"], ["만약 앞에 벽이 있으면 로봇은?", "방향을 바꿔요", "벽에 계속 부딪혀요", "잠을 자요", "🧱"],
  ["만약 손이 더러우면 로봇이 할 일은?", "손을 씻어요", "밥을 먹어요", "그냥 놀아요", "🧼"], ["만약 배터리가 거의 없으면 로봇은?", "충전해요", "더 빨리 달려요", "물을 마셔요", "🔋"],
  ["만약 공이 빨간색이면 빨간 상자에, 아니면 파란 상자에! 🔴 공은 어디로?", "빨간 상자", "파란 상자", "쓰레기통", "📦"], ["만약 공이 빨간색이면 빨간 상자에, 아니면 파란 상자에! 🟡 노란 공은 어디로?", "파란 상자", "빨간 상자", "노란 상자", "📦"],
  ["만약 날씨가 추우면 로봇은 무엇을 입을까요?", "따뜻한 외투", "반소매", "수영복", "🥶"], ["만약 친구가 넘어지면 로봇은?", "괜찮냐고 물어보고 도와줘요", "웃어요", "모르는 척해요", "🤕"],
  ["만약 밤이 되면 로봇은 무엇을 켤까요?", "불(전등)", "선풍기", "에어컨", "🌙"], ["만약 숫자가 5보다 크면 ⭐, 아니면 🌙! 숫자 7은?", "⭐", "🌙", "둘 다", "🔢"],
  ["만약 숫자가 5보다 크면 ⭐, 아니면 🌙! 숫자 3은?", "🌙", "⭐", "둘 다", "🔢"], ["만약 장난감을 다 놀았으면 로봇은?", "제자리에 정리해요", "바닥에 그냥 둬요", "던져요", "🧸"]
];
/** ⑧ 명령 순서 카드(순서 놓기) */
const ALGO: [string, string[]][] = [
  ["🤖 로봇에게 이 닦는 순서를 알려 줘요", ["🦷 칫솔에 치약 짜기", "😁 이 구석구석 닦기", "💧 물로 입 헹구기"]],
  ["🤖 로봇에게 손 씻는 순서를 알려 줘요", ["🚰 물로 손 적시기", "🧼 비누로 문지르기", "💧 물로 헹구기", "🧻 수건으로 닦기"]],
  ["🤖 로봇에게 라면 끓이는 순서를 알려 줘요", ["🥘 냄비에 물 붓기", "🔥 물 끓이기", "🍜 면과 수프 넣기", "🥢 그릇에 담기"]],
  ["🤖 로봇에게 꽃 키우는 순서를 알려 줘요", ["🕳️ 흙에 구멍 파기", "🌰 씨앗 넣기", "🟫 흙 덮기", "💧 물 주기"]],
  ["🤖 로봇에게 샌드위치 만드는 순서를 알려 줘요", ["🍞 빵 한 장 놓기", "🥬 채소 올리기", "🧀 치즈 올리기", "🍞 빵 덮기"]],
  ["🤖 로봇에게 편지 보내는 순서를 알려 줘요", ["✏️ 편지 쓰기", "✉️ 봉투에 넣기", "📮 우체통에 넣기"]],
  ["🤖 로봇에게 아침 준비 순서를 알려 줘요", ["⏰ 일어나기", "🧼 세수하기", "👕 옷 입기", "🎒 가방 메고 출발"]],
  ["🤖 로봇에게 그림 그리는 순서를 알려 줘요", ["📄 종이 꺼내기", "🖍️ 그림 그리기", "🧺 크레파스 정리하기"]]
];

function codeOrder(d: number): TQ {
  const pick = rp(ALGO.filter((a) => (d <= 2 ? a[1].length === 3 : true)));
  const need = pick[1];
  return T("t:ralgo", { f: "order", x: { slots: need.map(() => null), need, pool: sh(need), wide: true }, big: "🤖", sub: pick[0], opts: [], ans: need.join(" "), voice: pick[0].replace("🤖 ", "") + ". 카드를 차례로 놓아요." });
}

export function codeQ(d: number): TQ {
  const pool: ((d: number) => TQ | null)[] = [codeGo, codeMaze, codeLoop, codeBug, codeShort, codeOrder, () => T("t:rcond", { ...bank(COND_B), long: true })];
  if (d >= 2) pool.push(codeCount);
  for (let t = 0; t < 20; t++) { const q = rp(pool)(d); if (q) return q; }
  return codeLoop(d);
}

// ─────────────────────────── 📅 시간·달력 ───────────────────────────
export const DAYS = ["월요일", "화요일", "수요일", "목요일", "금요일", "토요일", "일요일"];
const SEASONS = ["봄", "여름", "가을", "겨울"];
const dayAt = (i: number) => DAYS[((i % 7) + 7) % 7];
const SEASON_B: BankRow[] = [
  ["🌸 벚꽃이 활짝 피는 계절은?", "봄", "겨울", "여름", "🌸"], ["🍉 수박을 먹고 바다에서 물놀이하는 계절은?", "여름", "겨울", "가을", "🍉"],
  ["🍁 나뭇잎이 빨갛고 노랗게 물드는 계절은?", "가을", "봄", "여름", "🍁"], ["⛄ 눈사람을 만드는 계절은?", "겨울", "여름", "봄", "⛄"],
  ["🦋 새싹이 돋고 나비가 날아다니는 계절은?", "봄", "가을", "겨울", "🦋"], ["🧤 장갑과 목도리를 하는 계절은?", "겨울", "여름", "봄", "🧤"],
  ["🌾 벼가 노랗게 익어 추수하는 계절은?", "가을", "봄", "겨울", "🌾"], ["🦟 모기가 많고 매미가 우는 계절은?", "여름", "겨울", "봄", "🌳"],
  ["🌰 밤과 도토리를 줍는 계절은?", "가을", "여름", "봄", "🌰"], ["🛷 눈썰매를 타는 계절은?", "겨울", "여름", "가을", "🛷"],
  ["여름 다음에 오는 계절은?", "가을", "봄", "겨울", "🍂"], ["겨울 다음에 오는 계절은?", "봄", "여름", "가을", "🌱"],
  ["봄 다음에 오는 계절은?", "여름", "겨울", "가을", "☀️"], ["가을 다음에 오는 계절은?", "겨울", "봄", "여름", "❄️"]
];
const SEASON_CAT: Cat[] = [
  { name: "봄", icon: "🌸", q: "봄에 볼 수 있는 것은?", nq: "봄과 어울리지 않는 것은?", items: [["🌸", "벚꽃"], ["🦋", "나비"], ["🌱", "새싹"], ["🐝", "꿀벌"]] },
  { name: "여름", icon: "☀️", q: "여름에 어울리는 것은?", nq: "여름과 어울리지 않는 것은?", items: [["🍉", "수박"], ["🏖️", "해수욕"], ["🍦", "아이스크림"], ["🌻", "해바라기"]] },
  { name: "가을", icon: "🍁", q: "가을에 볼 수 있는 것은?", nq: "가을과 어울리지 않는 것은?", items: [["🍁", "단풍잎"], ["🌰", "밤"], ["🍂", "낙엽"], ["🌾", "벼 이삭"]] },
  { name: "겨울", icon: "❄️", q: "겨울에 어울리는 것은?", nq: "겨울과 어울리지 않는 것은?", items: [["⛄", "눈사람"], ["🧤", "장갑"], ["🧣", "목도리"], ["🎄", "크리스마스 트리"]] }
];
const WHEN_B: BankRow[] = [
  ["오늘의 바로 전날은?", "어제", "내일", "모레", "⏪"], ["오늘의 바로 다음 날은?", "내일", "어제", "그저께", "⏩"],
  ["내일의 다음 날은?", "모레", "어제", "오늘", "📅"], ["어제의 전날은?", "그저께", "모레", "내일", "📅"],
  ["일주일은 며칠일까요?", "7일", "5일", "10일", "📅"], ["일주일 중 주말은?", "토요일과 일요일", "월요일과 화요일", "수요일과 목요일", "🏡"]
];

function calQ(d: number): TQ {
  const k = R(0, 7);
  if (k === 0 || k === 1) {
    // 오늘이 ○요일이면 내일/어제(모레/그저께)는?
    const i = R(0, 6), f = friend();
    const ask: [string, number][] = d >= 3 ? [["내일", 1], ["어제", -1], ["모레", 2], ["그저께", -2]] : [["내일", 1], ["어제", -1]];
    const [w, off] = rp(ask);
    const ans = dayAt(i + off);
    const lead = Math.random() < 0.5 ? `오늘은 ${DAYS[i]}이에요.` : `${nmJ(f, "이/가")} “오늘은 ${DAYS[i]}이야!” 하고 말했어요.`;
    return T("t:cday", { big: "📅", sub: `${lead} ${topic(w)} 무슨 요일일까요?`, opts: o4(ans, [dayAt(i), dayAt(i - off), dayAt(i + off + 1), dayAt(i + off - 1)].filter((x) => x !== ans)), ans, long: true });
  }
  if (k === 2) return T("t:cseason", { ...bank(SEASON_B), long: true });
  if (k === 3) return T("t:cseasonc", classify(SEASON_CAT));
  if (k === 4 || k === 5) {
    // 시계 보기: 정각 · 30분
    const h = R(1, 12), half = d >= 2 && Math.random() < 0.5;
    const lab = (hh: number, hf: boolean) => `${((hh + 11) % 12) + 1}시${hf ? " 30분" : ""}`;
    const ans = lab(h, half);
    const pool = [lab(h, !half), lab(h + 1, half), lab(h - 1, half), lab(h + 1, !half), lab(h - 1, !half)].filter((x) => x !== ans);
    return T("t:cclock", { big: clock(h, half ? 30 : 0), bk: "svg", sub: half ? "몇 시 몇 분일까요? (긴 바늘이 6에 있으면 30분)" : "몇 시일까요? (긴 바늘이 12에 있으면 정각)", opts: o4(ans, pool), ans });
  }
  if (k === 6) {
    // 1시간 뒤 / 30분 뒤
    const h = R(1, 11), f = friend();
    const ans = `${h + 1}시`;
    return T("t:clater", { big: clock(h, 0), bk: "svg", sub: `지금은 ${h}시예요. ${nmJ(f, "은/는")} 1시간 뒤에 놀이터에 가요. 몇 시에 갈까요?`, opts: o4(ans, [`${h}시`, `${h + 2 > 12 ? 1 : h + 2}시`, `${h}시 30분`, `${h === 1 ? 12 : h - 1}시`].filter((x) => x !== ans)), ans, long: true });
  }
  // 요일 순서 카드
  if (d >= 2 && Math.random() < 0.5) {
    const s = R(0, 6), m = d >= 3 ? 4 : 3, need = [...Array(m)].map((_, j) => dayAt(s + j));
    return T("t:cdays", { f: "order", x: { slots: need.map(() => null), need, pool: sh(need), wide: false }, big: "📅", sub: `${need[0]}부터 요일 순서대로 놓아요`, opts: [], ans: need.join(" ") });
  }
  return T("t:cwhen", { ...bank(WHEN_B), long: true });
}

// ─────────────────────────── 🛒 돈·가게 놀이 ───────────────────────────
const GOODS: [string, string, number][] = [
  ["🍭", "막대 사탕", 30], ["🍬", "사탕", 20], ["🍪", "쿠키", 50], ["🥛", "우유", 70], ["🍌", "바나나", 40], ["✏️", "연필", 60], ["🧃", "주스", 80],
  ["🍦", "아이스크림", 90], ["🎈", "풍선", 50], ["🍎", "사과", 60], ["📒", "공책", 80], ["🧸", "곰 인형", 400], ["🚗", "장난감 자동차", 300], ["🍩", "도넛", 70],
  ["⚽", "공", 250], ["🖍️", "크레파스", 200], ["🍞", "빵", 150], ["🥤", "음료수", 120]
];
const SAVE_B: BankRow[] = [
  ["이를 닦을 때 물을 아끼려면?", "컵에 물을 받아서 헹궈요", "물을 계속 틀어 놔요", "물을 많이 버려요", "🚰"], ["방에서 나갈 때 할 일은?", "불을 꺼요", "불을 켜 둬요", "창문을 열어 둬요", "💡"],
  ["크레파스가 짧아졌어요. 어떻게 할까요?", "끝까지 아껴 써요", "바로 버려요", "친구 것을 가져와요", "🖍️"], ["장난감이 조금 망가졌어요.", "고쳐서 다시 써요", "바로 새로 사 달라고 해요", "던져 버려요", "🔧"],
  ["용돈을 받았어요. 먼저 할 일은?", "저금통에 조금 넣어요", "한 번에 다 써요", "잃어버려요", "🐷"], ["가게에서 사고 싶은 게 많아요.", "꼭 필요한 것부터 사요", "보이는 것을 다 사요", "울면서 떼써요", "🛒"],
  ["종이를 아끼려면?", "뒷면에도 그림을 그려요", "한 줄만 쓰고 버려요", "찢어서 놀아요", "📄"], ["밥을 먹을 때 음식을 아끼려면?", "먹을 만큼만 덜어요", "많이 받고 남겨요", "바닥에 흘려요", "🍚"],
  ["돈을 모아서 갖고 싶은 것을 사려면?", "조금씩 저금해요", "매일 과자를 사요", "돈을 숨겨요", "💰"], ["물건을 사고 거스름돈을 받으면?", "잘 세어 보고 지갑에 넣어요", "세지 않고 버려요", "바닥에 둬요", "👛"],
  ["가게에서 물건을 살 때 꼭 해야 하는 것은?", "돈을 내요", "그냥 들고 나가요", "물건을 숨겨요", "🏪"], ["다 쓴 빈 상자는 어떻게 할까요?", "만들기 놀이에 다시 써요", "길에 버려요", "불에 태워요", "📦"]
];
const won = (n: number) => n + "원";
/** 동전 묶음 → 그림 */
const coinArt = (list: number[]) => coins(list);

function shopQ(d: number): TQ {
  const k = R(0, d >= 2 ? 6 : 4);
  if (k === 0) {
    // 동전 구별하기
    const v = rp(d >= 2 ? [10, 50, 100, 500] : [10, 50, 100]);
    const set = d >= 2 ? [10, 50, 100, 500] : [10, 50, 100];
    const ask = rp(["big", "small", "one"] as const);
    if (ask === "one") return T("t:scoin", { big: coinArt([v]), bk: "svg", sub: "이 동전은 얼마일까요?", opts: o4(won(v), set.map(won)), ans: won(v) });
    const ans = ask === "big" ? Math.max(...set) : Math.min(...set);
    return T("t:scoin2", { big: coinArt(sh(set)), bk: "svg", sub: ask === "big" ? "가장 큰 돈은 어느 동전일까요?" : "가장 작은 돈은 어느 동전일까요?", opts: sh(set.map(won)), ans: won(ans) });
  }
  if (k === 1) {
    // 동전 바꾸기: 100원 = 10원 × 10
    const r = rp<[number, number, number]>(d >= 3 ? [[100, 10, 10], [100, 50, 2], [500, 100, 5], [50, 10, 5]] : [[100, 50, 2], [50, 10, 5], [100, 10, 10]]);
    const [big, small, n] = r;
    return T("t:sswap", { big: coinArt([big]), bk: "svg", sub: `${won(big)}은 ${won(small)}짜리 동전 몇 개와 같을까요?`, opts: o4(n + "개", [n - 1, n + 1, n + 2, n * 2, Math.max(1, n - 2)].filter((x) => x > 0 && x !== n).map((x) => x + "개")), ans: n + "개" });
  }
  if (k === 2 || k === 3) {
    // 물건 사고 거스름돈 받기
    const cheap = GOODS.filter((g) => g[2] < 100), g = rp(d >= 3 && Math.random() < 0.5 ? GOODS.filter((x) => x[2] < 500 && x[2] >= 100) : cheap);
    const pay = g[2] < 100 ? 100 : 500, ch = pay - g[2], f = friend();
    const opts = o4(won(ch), [ch + 10, ch - 10, ch + 50, ch - 50, g[2], ch + 100].filter((x) => x > 0 && x !== ch).map(won));
    return T("t:schange", { big: `<div class="shop"><span class="gd">${g[0]}<small>${won(g[2])}</small></span><span class="pay">➡️ ${coinArt([pay])}</span></div>`, bk: "html", sub: `${nmJ(f, "이/가")} ${won(g[2])}짜리 ${josa(g[1], "을/를")} 사고 ${won(pay)}을 냈어요. 거스름돈은 얼마일까요?`, opts, ans: won(ch), voice: `${nmJ(f, "이/가")} ${g[2]}원짜리 ${josa(g[1], "을/를")} 사고 ${pay}원을 냈어요. 거스름돈은 얼마일까요?`, long: true });
  }
  if (k === 4) return T("t:ssave", { ...bank(SAVE_B), long: true });
  if (k === 5) {
    // 가진 돈으로 살 수 있는 것
    const money = rp([100, 200, 300, 500]);
    const can = GOODS.filter((g) => g[2] <= money && g[2] > money / 3), cant = GOODS.filter((g) => g[2] > money);
    if (!can.length || cant.length < 3) return T("t:ssave", { ...bank(SAVE_B), long: true });
    const a = rp(can), lab = (g: (typeof GOODS)[number]) => `${g[0]} ${g[1]} ${won(g[2])}`;
    return T("t:scan", { big: "👛", sub: `지갑에 ${won(money)}이 있어요. 살 수 있는 것은?`, opts: sh([lab(a), ...sh(cant).slice(0, 3).map(lab)]), ans: lab(a), long: true });
  }
  // 두 가지 사면 모두 얼마?
  const [a, b] = sh(GOODS.filter((g) => g[2] <= (d >= 3 ? 300 : 90)));
  const sum = a[2] + b[2];
  return T("t:ssum", { big: `<div class="shop"><span class="gd">${a[0]}<small>${won(a[2])}</small></span><span class="gd">${b[0]}<small>${won(b[2])}</small></span></div>`, bk: "html", sub: `${josa(a[1], "과/와")} ${josa(b[1], "을/를")} 함께 사면 모두 얼마일까요?`, opts: o4(won(sum), [sum + 10, sum - 10, sum + 100, sum - 20, a[2], b[2]].filter((x) => x > 0 && x !== sum).map(won)), ans: won(sum), long: true });
}

// ─────────────────────────── 👩‍🚒 직업 탐험 ───────────────────────────
export interface Job { i: string; n: string; does: string; tool: string; place: string; say: string; want: string }
export const JOBS: Job[] = [
  { i: "👩‍🚒", n: "소방관", does: "불을 끄고 위험에 빠진 사람을 구해요", tool: "🚒 소방차", place: "🏢 소방서", say: "불이야! 안전하게 대피하세요!", want: "불을 끄고 사람들을 구하는" },
  { i: "👩‍⚕️", n: "의사", does: "아픈 사람을 진찰하고 치료해요", tool: "🩺 청진기", place: "🏥 병원", say: "어디가 아파서 왔나요?", want: "아픈 사람을 낫게 해 주는" },
  { i: "👨‍🍳", n: "요리사", does: "맛있는 음식을 만들어요", tool: "🍳 프라이팬", place: "🍽️ 식당", say: "맛있게 드세요!", want: "맛있는 음식을 만드는" },
  { i: "👮", n: "경찰관", does: "우리 동네를 안전하게 지켜요", tool: "🚓 경찰차", place: "🚨 경찰서", say: "길을 잃었니? 도와줄게!", want: "나쁜 일을 막고 동네를 지키는" },
  { i: "👩‍🏫", n: "선생님", does: "아이들을 가르치고 돌봐요", tool: "📚 책", place: "🏫 학교", say: "오늘은 무엇을 배워 볼까요?", want: "아이들에게 재미있게 가르쳐 주는" },
  { i: "👩‍🌾", n: "농부", does: "곡식과 채소, 과일을 길러요", tool: "🚜 트랙터", place: "🌾 논과 밭", say: "벼가 잘 익었어요!", want: "채소와 곡식을 기르는" },
  { i: "👩‍🚀", n: "우주비행사", does: "우주선을 타고 우주를 탐험해요", tool: "🚀 우주선", place: "🌌 우주", say: "우주에서 본 지구는 파래요!", want: "우주선을 타고 우주에 가는" },
  { i: "🐶", n: "수의사", does: "아픈 동물을 치료해요", tool: "💉 주사기", place: "🏥 동물 병원", say: "강아지야, 금방 나을 거야!", want: "아픈 동물을 치료하는" },
  { i: "🥖", n: "제빵사", does: "맛있는 빵과 케이크를 구워요", tool: "🥐 오븐과 반죽", place: "🍞 빵집", say: "갓 구운 빵 나왔어요!", want: "빵을 굽는" },
  { i: "👨‍✈️", n: "비행기 조종사", does: "비행기를 운전해 하늘을 날아요", tool: "✈️ 비행기", place: "🛫 공항", say: "곧 이륙하겠습니다!", want: "비행기를 운전하는" },
  { i: "👩‍🔬", n: "과학자", does: "실험하며 궁금한 것을 알아내요", tool: "🔬 현미경", place: "🧪 연구실", say: "왜 그럴까? 실험해 봐야지!", want: "실험으로 새로운 것을 알아내는" },
  { i: "👩‍💻", n: "프로그래머", does: "컴퓨터에 명령(코딩)을 해서 프로그램과 게임을 만들어요", tool: "💻 컴퓨터", place: "🏢 회사", say: "로봇아, 앞으로 세 칸 가!", want: "코딩으로 게임과 로봇을 만드는" },
  { i: "💇", n: "미용사", does: "머리카락을 자르고 예쁘게 꾸며 줘요", tool: "✂️ 가위", place: "💈 미용실", say: "어떤 머리 모양으로 해 줄까요?", want: "머리를 예쁘게 꾸며 주는" },
  { i: "🦷", n: "치과 의사", does: "이를 검사하고 충치를 치료해요", tool: "🔦 작은 손전등", place: "🦷 치과", say: "아~ 하고 입을 크게 벌려 볼까요?", want: "튼튼한 이를 지켜 주는" },
  { i: "👷", n: "건축가", does: "집과 건물을 설계하고 지어요", tool: "🏗️ 크레인", place: "🚧 공사장", say: "튼튼한 집을 지어 줄게요!", want: "멋진 집과 건물을 짓는" },
  { i: "🎤", n: "가수", does: "노래를 불러 사람들을 즐겁게 해요", tool: "🎤 마이크", place: "🎭 무대", say: "제 노래를 들어 주세요!", want: "노래로 사람들을 즐겁게 하는" }
];

function jobQ(d: number): TQ {
  const k = R(0, d >= 3 ? 7 : 6), j = rp(JOBS), f = friend(), tn = j.tool.split(" ").slice(1).join(" ");
  const others = (pick: (x: Job) => string) => JOBS.filter((x) => x !== j).map(pick);
  switch (k) {
    case 0: return T("t:jdo", { big: j.i, sub: `${topic(j.n)} 무슨 일을 할까요?`, opts: o4(j.does, others((x) => x.does), 3), ans: j.does, long: true });
    case 1: return T("t:jwho", { big: j.tool.split(" ")[0], sub: `‘${tn}’${josa(tn, "을/를").slice(-1)} 쓰며 일하는 사람은?`, opts: o4(j.i + " " + j.n, others((x) => x.i + " " + x.n)), ans: j.i + " " + j.n, long: true });
    case 2: return T("t:jplace", { big: j.i, sub: `${topic(j.n)} 어디에서 일할까요?`, opts: o4(j.place, others((x) => x.place)), ans: j.place, long: true });
    case 3: return T("t:jfr", { big: j.i, sub: `${nmJ(f, "이/가")} ${josa(j.n, "이/가")} 되면 무슨 일을 할까요?`, opts: o4(j.does, others((x) => x.does), 3), ans: j.does, voice: `${nmJ(f, "이/가")} ${josa(j.n, "이/가")} 되면 무슨 일을 할까요?`, long: true });
    case 4: return T("t:jwant", { big: "🌟", sub: `${nmJ(f, "은/는")} 커서 ${j.want} 사람이 되고 싶어요. 어떤 직업일까요?`, opts: o4(j.i + " " + j.n, others((x) => x.i + " " + x.n)), ans: j.i + " " + j.n, long: true });
    case 5: return T("t:jtool", { big: j.i, sub: `${nmJ(f, "이/가")} ${josa(j.n, "이/가")} 되었어요! 어떤 물건이 필요할까요?`, opts: o4(j.tool, others((x) => x.tool)), ans: j.tool, long: true });
    case 6: return T("t:jsay", { big: j.i, sub: `${josa(j.n, "이/가")} 된 ${nmJ(f, "이/가")} 할 것 같은 말은?`, opts: o4(`“${j.say}”`, others((x) => `“${x.say}”`), 3), ans: `“${j.say}”`, long: true });
    default: {
      // 직업과 물건 잇기(줄 긋기)
      const pick = sh(JOBS).slice(0, d >= 4 ? 4 : 3);
      const ord = sh(pick.map((_, i) => i));
      const L = pick.map((x) => x.i + " " + x.n), Rr = ord.map((i) => pick[i].tool);
      return T("t:jmatch", { f: "match", x: { L, R: Rr, m: pick.map((_, i) => ord.indexOf(i)) }, big: "", sub: "직업과 일할 때 쓰는 물건을 이어요", opts: [], ans: pick.map((x) => x.i + " " + x.n + "=" + x.tool).join("|") });
    }
  }
}

/** 12단계 테마 */
export const LIFE_THEMES = {
  code2: { s: "m" as const, name: "코딩 놀이", g: codeQ },
  cal: { s: "m" as const, name: "시간·달력", g: calQ },
  shop: { s: "m" as const, name: "돈·가게 놀이", g: shopQ },
  // 직업 그림(👩‍🚒 같은 합친 이모지)도 한 글자처럼 크게 보여요
  job2: { s: "a" as const, name: "직업 탐험", g: (d: number): TQ => { const q = jobQ(d); return q.f ? q : { ...q, bk: "one" }; } }
};
