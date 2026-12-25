/**
 * 20단계: 코딩 1~5단계(언플러그드 코딩) — 과학은 lvsci.ts, 예체능은 lvart.ts
 * 코딩: 1 화살표·순서 → 2 명령대로 길 찾기 → 3 반복 블록 → 4 만약 ~이면 → 5 디버깅·종합
 */
import { R, rp, sh } from "../core/util";
import { jo } from "../core/hangul";
import { countRows } from "../art/quizArt";
import { lab, match, slots, sort, findall, keypad } from "./interactive";
import { PLANT, FOOD as SFOOD, HOME, SENSE } from "./science";
import { ANIM } from "./hangul";
import { bank, nums, type BankRow } from "./common";
import { type LRow, pick, opt, ox } from "./lvkit";
import type { QOut } from "./types";

const L = (x: readonly [string, string]) => lab(x[0], x[1]);
const OXB = (t: string, B: [string, boolean, string][]) => () => { const b = rp(B); return ox(t, b[0], b[1], b[2]); };
const bk = (t: string, B: readonly BankRow[]) => () => ({ ...bank(B), long: true, t });
const growLab = (x: string) => { const [e, ...w] = x.split(" "); return lab(e, w.join(" ")); };

/** 동물 소리(흉내 말을 들려줘요) */
const SOUND = ANIM.filter((x) => ["🐶", "🐱", "🐷", "🐮", "🐔", "🐸", "🦆", "🐑", "🐴", "🐭", "🦁", "🐦"].includes(x[0]));

// ═════════════ 코딩 ═════════════
type V = [number, number];
const AR: Record<string, V> = { "➡️": [1, 0], "⬅️": [-1, 0], "⬆️": [0, -1], "⬇️": [0, 1] };
const AR_KO: Record<string, string> = { "➡️": "오른쪽으로", "⬅️": "왼쪽으로", "⬆️": "위로", "⬇️": "아래로" };
const ARROWS = Object.keys(AR);
/** 격자 그림: cells[y][x] */
function grid(n: number, at: (x: number, y: number) => [string, string]) {
  return `<div class="posg robo${n === 4 ? " g4" : ""}">${[...Array(n * n)].map((_, i) => { const [c, e] = at(i % n, Math.floor(i / n)); return `<i class="${c}">${e}</i>`; }).join("")}</div>`;
}
/** 로봇 → ⭕ 길 찾기(가로 먼저, 그다음 세로) */
function robot(t: string, n: number, lo: number, hi: number, loop = false): QOut {
  let sx = 0, sy = 0, tx = 0, ty = 0, d = 0;
  do { sx = R(0, n - 1); sy = R(0, n - 1); tx = R(0, n - 1); ty = R(0, n - 1); d = Math.abs(tx - sx) + Math.abs(ty - sy); } while (d < lo || d > hi);
  const hx = tx >= sx ? "➡️" : "⬅️", vy = ty >= sy ? "⬇️" : "⬆️", dx = Math.abs(tx - sx), dy = Math.abs(ty - sy);
  const fmt = (h: number, v: number, H = hx, Vv = vy) => loop ? [h ? `${H}×${h}` : "", v ? `${Vv}×${v}` : ""].filter(Boolean).join(" ") : H.repeat(h) + Vv.repeat(v);
  const ans = fmt(dx, dy);
  const alt = [fmt(dx + 1, dy), fmt(dx, dy + 1), fmt(Math.max(0, dx - 1), dy), fmt(dx, Math.max(0, dy - 1)), fmt(dx, dy, hx === "➡️" ? "⬅️" : "➡️"), fmt(dx, dy, hx, vy === "⬇️" ? "⬆️" : "⬇️")];
  const cand = new Set([ans]);
  for (const a of sh(alt)) { if (cand.size >= 4) break; if (a && a !== ans) cand.add(a); }
  const big = grid(n, (x, y) => (x === sx && y === sy ? ["me", "🤖"] : x === tx && y === ty ? ["goal", "⭐"] : ["", ""]));
  return { t, big, bk: "html", sub: loop ? "🤖가 ⭐까지 가는 명령을 골라요 (➡️×2 = ➡️ 두 번 반복)" : "🤖가 ⭐까지 가는 길을 골라요 (화살표 한 개 = 한 칸)", voice: loop ? "로봇이 별까지 가는 명령을 골라요. 곱하기 2는 두 번 반복한다는 뜻이에요." : "로봇이 별까지 가는 길을 골라요. 화살표 한 개는 한 칸이에요.", opts: sh([...cand]), ans };
}
/** 명령대로 가면 어디에 도착할까요?(과일 칸) */
const FRUIT = ["🍎", "🍌", "🍇", "🍓", "🍊", "🍉", "🍒", "🍑", "🍐", "🥝", "🍋", "🍍", "🥦", "🥕", "🌽", "🍄"];
function follow(t: string, n: number, steps: number) {
  for (;;) {
    const sx = R(0, n - 1), sy = R(0, n - 1);
    let x = sx, y = sy; const seq: string[] = [];
    for (let i = 0; i < steps; i++) {
      const ok = ARROWS.filter((a) => { const [vx, vy] = AR[a]; return x + vx >= 0 && x + vx < n && y + vy >= 0 && y + vy < n && !(seq.length && AR[seq[seq.length - 1]][0] === -vx && AR[seq[seq.length - 1]][1] === -vy); });
      const a = rp(ok); seq.push(a); x += AR[a][0]; y += AR[a][1];
    }
    if (x === sx && y === sy) continue;
    const fr = sh(FRUIT), at = (cx: number, cy: number) => fr[(cy * n + cx) % fr.length];
    const big = grid(n, (cx, cy) => (cx === sx && cy === sy ? ["me", "🤖"] : ["", at(cx, cy)]));
    const end = at(x, y);
    const near: string[] = [];
    for (let cy = 0; cy < n; cy++) for (let cx = 0; cx < n; cx++) if (!(cx === sx && cy === sy) && !(cx === x && cy === y)) near.push(at(cx, cy));
    return { t, big: `${big}<div class="cmdline">${seq.join(" ")}</div>`, bk: "html" as const, sub: `🤖가 명령대로 움직이면 어디에 도착할까요?`, voice: `로봇이 ${seq.map((a) => AR_KO[a]).join(", ")} 한 칸씩 움직여요. 어디에 도착할까요?`, opts: opt(end, near), ans: end };
  }
}
/** 같은 쪽으로 가는 명령 모두 찾기(칸 수가 달라 카드가 모두 달라요) */
function cfind(t: string) {
  const a = rp(ARROWS), card = (x: string, k: number) => `${x} ${k}칸`;
  return findall(t, `${AR_KO[a]} 가는 명령을 모두 찾아요`, [1, 2, 3].map((k) => card(a, k)), ARROWS.filter((x) => x !== a).flatMap((x) => [1, 2, 3].map((k) => card(x, k))), 8, 3);
}
const C1_OX: [string, boolean, string][] = [["⬅️ 화살표는 왼쪽으로 한 칸 가요.", true, "⬅️"], ["⬇️ 화살표는 아래로 한 칸 가요.", true, "⬇️"], ["➡️ 화살표는 왼쪽으로 한 칸 가요.", false, "➡️"], ["⬆️ 화살표는 아래로 한 칸 가요.", false, "⬆️"], ["⬆️ 화살표는 위로 한 칸 가요.", true, "⬆️"], ["➡️ 화살표는 오른쪽으로 한 칸 가요.", true, "➡️"], ["⬇️ 화살표는 위로 한 칸 가요.", false, "⬇️"], ["⬅️ 화살표는 오른쪽으로 한 칸 가요.", false, "⬅️"]];
const ROUTINE: string[][] = [
  ["🌱 씨앗을 심어요", "💧 물을 줘요", "🌷 꽃이 피어요"], ["🥚 달걀을 깨요", "🍳 프라이팬에 익혀요", "🍽️ 접시에 담아요"], ["🧦 양말을 신어요", "👟 신발을 신어요", "🚶 밖으로 나가요"],
  ["✉️ 편지를 써요", "📮 우체통에 넣어요", "😊 친구가 받아요"], ["💧 손에 물을 묻혀요", "🧼 비누로 씻어요", "🤗 수건으로 닦아요"]
];
const IF_B: BankRow[] = [
  ["만약 신호등이 🔴 빨간불이면 어떻게 할까요?", "멈춰요", "건너요", "뛰어가요", "🚦"], ["만약 신호등이 🟢 초록불이면 어떻게 할까요?", "좌우를 보고 건너요", "계속 멈춰 있어요", "찻길에서 놀아요", "🚦"],
  ["만약 비가 오면 우산을 써요. 지금 ☀️ 해가 쨍쨍해요. 우산을 쓸까요?", "아니요, 안 써요", "네, 써요", "비옷도 입어요", "☀️"], ["만약 손이 더러우면 손을 씻어요. 흙놀이를 해서 손이 더러워요. 어떻게 할까요?", "손을 씻어요", "그냥 밥을 먹어요", "옷에 닦아요", "🧼"],
  ["만약 🍎를 만나면 줍고, 🧱를 만나면 피해요. 로봇 앞에 🧱가 있어요. 로봇은?", "피해서 가요", "주워요", "부딪쳐요", "🤖"], ["만약 졸리면 잠을 자요. 지금 하나도 안 졸려요. 어떻게 할까요?", "더 놀아요", "바로 자요", "이불을 덮어요", "🧸"]
];
const C4_OX: [string, boolean, string][] = [["빨간불이면 멈추기로 했어요. 지금 빨간불이에요. 그러면 멈춰야 해요.", true, "🚦"], ["비가 오면 우산을 쓰기로 했어요. 지금은 해가 쨍쨍해요. 그러면 우산을 써야 해요.", false, "☀️"], ["배가 고프면 밥을 먹기로 했어요. 지금 배가 고파요. 그러면 밥을 먹어야 해요.", true, "🍚"], ["추우면 외투를 입기로 했어요. 지금은 아주 더워요. 그러면 외투를 입어야 해요.", false, "🥵"], ["손이 더러우면 손을 씻기로 했어요. 흙놀이를 해서 손이 더러워요. 그러면 손을 씻어야 해요.", true, "🧼"], ["목이 마르면 물을 마시기로 했어요. 지금 목이 말라요. 그러면 물을 마셔야 해요.", true, "🥤"], ["졸리면 침대에 눕기로 했어요. 지금은 하나도 안 졸려요. 그러면 침대에 누워야 해요.", false, "🛏️"], ["방이 어두우면 불을 켜기로 했어요. 지금은 방이 아주 밝아요. 그러면 불을 켜야 해요.", false, "💡"]];
const COND_ITEMS = { fruit: [["🍎", "사과"], ["🍌", "바나나"], ["🍇", "포도"], ["🍓", "딸기"], ["🍊", "귤"]] as [string, string][], toy: [["⚽", "공"], ["🧸", "곰 인형"], ["🪀", "요요"], ["🎈", "풍선"], ["🚗", "장난감 차"]] as [string, string][] };
/** 틀린 화살표 찾기(반대 방향으로 바꾼 한 개만 틀려요 → 고칠 곳이 하나뿐) */
function debug(t: string) {
  for (;;) {
    const r = robot(t, 3, 3, 4), seq = [...r.ans.matchAll(/➡️|⬅️|⬆️|⬇️/gu)].map((m) => m[0]);
    if (seq.length < 3) continue;
    const i = R(0, seq.length - 1), opp: Record<string, string> = { "➡️": "⬅️", "⬅️": "➡️", "⬆️": "⬇️", "⬇️": "⬆️" };
    const bad = seq.map((a, k) => (k === i ? opp[a] : a));
    const ORD = ["첫째", "둘째", "셋째", "넷째", "다섯째"];
    return { t, big: `${r.big}<div class="cmdline">${bad.map((a, k) => `<b>${k + 1}</b>${a}`).join(" ")}</div>`, bk: "html" as const, sub: "🤖가 ⭐에 가려고 했는데 화살표 하나가 틀렸어요. 몇째 화살표일까요?", voice: "로봇이 별에 가려고 했는데 화살표 하나가 틀렸어요. 몇째 화살표일까요?", opts: ORD.slice(0, bad.length), ans: ORD[i] };
  }
}

export const C_LV: LRow[][] = [
  // 1단계: 화살표와 방향 · 순서
  [
    { g: () => { const a = rp(ARROWS); return { t: "lv:cdir", big: a, sub: "이 화살표는 어느 쪽으로 가라는 뜻일까요?", opts: ARROWS.map((x) => AR_KO[x]), ans: AR_KO[a] }; } },
    { g: () => { const a = rp(ARROWS); return { t: "lv:cdirl", f: "listen", x: { say: `${AR_KO[a]} 한 칸 가요`, lang: "ko-KR" }, big: "🎧", sub: "잘 듣고 알맞은 화살표를 골라요", voice: `${AR_KO[a]} 한 칸 가요. 알맞은 화살표를 골라요`, opts: [...ARROWS], ans: a }; } },
    { g: () => match("lv:cdirm", "화살표와 뜻을 이어요", pick(ARROWS, 3).map((a) => [a, AR_KO[a]] as [string, string])) },
    { g: () => robot("lv:crobot1", 3, 1, 1) },
    { g: () => { const r = rp(ROUTINE); return slots("lv:corder", "order", "순서대로 명령 카드를 놓아요", [null, null, null], r.map(growLab), []); } },
    { g: OXB("lv:cox1", C1_OX) },
    { g: () => { const k = R(2, 3); return keypad("lv:ctrack1", "🤖가 ⭐까지 가려면 ➡️로 몇 칸 가야 할까요? 숫자를 눌러요", k, `<div class="track">🤖${"<i></i>".repeat(k - 1)}⭐</div>`, undefined, "html"); } },
    { g: () => { const a = rp(ARROWS), opp: Record<string, string> = { "➡️": "⬅️", "⬅️": "➡️", "⬆️": "⬇️", "⬇️": "⬆️" }; return { t: "lv:copp", big: a, sub: "이 화살표와 반대쪽을 가리키는 화살표는?", opts: [...ARROWS], ans: opp[a] }; } },
    { g: () => { const u = pick(ARROWS, 2), seq = [u[0], u[1], u[0], u[1], u[0]]; return { t: "lv:cseq", big: `<div class="cpat">${seq.join(" ")} <b>❓</b></div>`, bk: "html", sub: "화살표 규칙을 보고 ❓에 올 화살표를 골라요", opts: [...ARROWS], ans: u[1] }; } }
  ],
  // 2단계: 명령대로 길 찾기
  [
    { g: () => robot("lv:crobot2", 3, 2, 3), w: 2 },
    { g: () => follow("lv:cfollow", 3, 2), w: 2 },
    { g: () => { const k = R(2, 5); return keypad("lv:ctrack", "🤖가 ⭐까지 가려면 ➡️로 몇 칸 가야 할까요? 숫자를 눌러요", k, `<div class="track">🤖${"<i></i>".repeat(k - 1)}⭐</div>`, undefined, "html"); } },
    { g: () => { const pool = ["➡️ 1칸", "➡️ 2칸", "⬅️ 1칸", "⬅️ 3칸", "⬆️ 1칸", "⬆️ 2칸", "⬇️ 1칸", "⬇️ 3칸"]; return sort("lv:csort", "가로로 움직이는 명령과 세로로 움직이는 명령을 나누어 담아요", "⬅️➡️ 가로", "⬆️⬇️ 세로", pool.filter((x) => /➡️|⬅️/.test(x)), pool.filter((x) => /⬆️|⬇️/.test(x)), 6); } },
    { g: () => cfind("lv:cfind") },
    { g: () => { const a = rp(ARROWS), n = R(2, 3), ans = a.repeat(n); const o = new Set([ans, a.repeat(n === 2 ? 3 : 2), rp(ARROWS.filter((x) => x !== a)).repeat(n), a]); return { t: "lv:cdirl2", f: "listen" as const, x: { say: `${AR_KO[a]} ${n === 2 ? "두" : "세"} 칸 가요`, lang: "ko-KR" }, big: "🎧", sub: "잘 듣고 알맞은 명령을 골라요", voice: `${AR_KO[a]} ${n === 2 ? "두" : "세"} 칸 가요. 알맞은 명령을 골라요`, opts: sh([...o]), ans }; } },
    { g: () => { const q = follow("lv:cox2", 3, 2), yes = Math.random() < 0.5, said = yes ? q.ans : rp(q.opts.filter((x) => x !== q.ans)); return ox("lv:cox2", `🤖가 명령대로 가면 ${said}에 도착해요.`, yes, q.big); } }
  ],
  // 3단계: 반복 블록
  [
    { g: () => { const a = rp(ARROWS), n = R(3, 5), mk = (x: string, k: number) => `🔁 ${x} ${k}번`; const o = new Set([mk(a, n)]); for (const c of sh([mk(a, n - 1), mk(a, n + 1), mk(rp(ARROWS.filter((x) => x !== a)), n)])) o.add(c); return { t: "lv:cloop", big: `<div class="cmdline">${a.repeat(n)}</div>`, bk: "html", sub: "같은 명령을 반복 블록으로 바꾸면 어느 것일까요?", opts: sh([...o]), ans: mk(a, n) }; } },
    { g: () => { const k = R(2, 4), c = R(2, 3); return keypad("lv:cloopk", `손뼉 ${c}번 치기를 ${k}번 반복해요. 손뼉을 모두 몇 번 칠까요?`, k * c, `<div class="cmdline">🔁 ${k}번 { ${"👏".repeat(c)} }</div>`, `${k}번 반복해요. 한 번에 손뼉을 ${c}번 쳐요. 손뼉을 모두 몇 번 칠까요?`, "html"); } },
    { g: () => { const P = rp([["👏", "🦶"], ["👏", "👏", "🦶"], ["🙌", "👏"], ["🦶", "🦶", "👏"]]), seq = [...P, ...P, ...P].slice(0, P.length * 2 + 1), nx = [...P, ...P, ...P][seq.length]; return { t: "lv:cpat", big: `<div class="cmdline">${seq.join(" ")} ❓</div>`, bk: "html", sub: "규칙대로 반복해요. ❓에 올 동작은?", opts: ["👏", "🦶", "🙌"], ans: nx }; } },
    { g: () => robot("lv:crobotl", 4, 3, 5, true) },
    { g: () => { const a = rp(ARROWS), n = R(2, 4), yes = Math.random() < 0.5, m = yes ? n : n + 1; return ox("lv:cox3", `🔁 ${a} ${n}번 은 ${a.repeat(m)} 와 같아요.`, yes, "🔁"); } },
    { g: () => { const a = rp(ARROWS), n = R(3, 5), K = ["", "", "두", "세", "네", "다섯"]; const mk = (x: string, k: number) => `🔁 ${x} ${k}번`; const o = new Set([mk(a, n), mk(a, n - 1), mk(rp(ARROWS.filter((x) => x !== a)), n), mk(a, n + 1)]); return { t: "lv:cloopL", f: "listen" as const, x: { say: `${AR_KO[a]} 한 칸 가기를 ${K[n]} 번 반복해요`, lang: "ko-KR" }, big: "🎧", sub: "잘 듣고 알맞은 반복 블록을 골라요", voice: `${AR_KO[a]} 한 칸 가기를 ${K[n]} 번 반복해요. 알맞은 반복 블록을 골라요`, opts: sh([...o]), ans: mk(a, n) }; } },
    { g: () => { const P = sh(["👏", "🦶", "🙌"]), seq = [...P, P[0]]; return slots("lv:cpato", "order", "규칙대로 반복되도록 카드를 놓아요", [...seq, null, null], [P[1], P[2]], [], { voice: "규칙대로 반복되도록 카드를 놓아요" }); } },
    { g: () => match("lv:cloopm", "반복 블록과 같은 명령을 이어요", pick(ARROWS, 3).map((a, i) => { const n = i + 2; return [`🔁 ${a} ${n}번`, a.repeat(n)] as [string, string]; })) }
  ],
  // 4단계: 만약 ~이면
  [
    { g: bk("lv:cif", IF_B) },
    { g: () => sort("lv:cifs", "만약 과일이면 🧺 바구니에, 아니면 📦 상자에 담아요", "🧺 과일", "📦 과일 아님", COND_ITEMS.fruit.map(L), COND_ITEMS.toy.map(L), 6) },
    { g: OXB("lv:cox4", C4_OX) },
    { g: () => { const s = R(1, 3), m = R(1, 3); return keypad("lv:cifk", "⭐은 1점, 🌙은 2점이에요. 모두 더하면 몇 점일까요?", s + m * 2, `<div class="cmdline">${sh([...Array(s).fill("⭐"), ...Array(m).fill("🌙")]).join(" ")}</div>`, "별은 1점, 달은 2점이에요. 모두 더하면 몇 점일까요?", "html"); } },
    { g: () => match("lv:cifm", "만약 ~이면? 알맞은 행동을 이어요", pick([["🔴 빨간불이면", "멈춰요"], ["🌧️ 비가 오면", "우산을 써요"], ["🌙 밤이 되면", "잠을 자요"], ["🥶 추우면", "외투를 입어요"]] as [string, string][], 3)) },
    { g: () => { const c = rp([["🔴", "빨간", "왼쪽 상자"], ["🔵", "파란", "오른쪽 상자"], ["🟡", "노란", "가운데 상자"]]); return { t: "lv:cifl", f: "listen" as const, x: { say: `${c[1]} 공이 나왔어요`, lang: "ko-KR" }, big: "🎧", sub: "빨간 공은 왼쪽, 노란 공은 가운데, 파란 공은 오른쪽 상자에 넣어요. 잘 듣고 어느 상자인지 골라요", voice: `${c[1]} 공이 나왔어요. 빨간 공은 왼쪽, 파란 공은 오른쪽, 노란 공은 가운데 상자에 넣어요. 어느 상자에 넣을까요?`, opts: ["왼쪽 상자", "가운데 상자", "오른쪽 상자"], ans: c[2] }; } }
  ],
  // 5단계: 디버깅 · 종합
  [
    { g: () => robot("lv:crobot5", 4, 4, 6), w: 2 },
    { g: () => debug("lv:cdebug"), w: 2 },
    { g: () => follow("lv:cfollow5", 4, 4) },
    { g: () => { const r = robot("lv:cox5", 3, 2, 4), yes = Math.random() < 0.5, said = yes ? r.ans : rp(r.opts.filter((x) => x !== r.ans)); return ox("lv:cox5", `이 명령대로 가면 🤖가 ⭐에 도착해요. <span class="cmdline">${said}</span>`, yes, r.big); } },
    { g: () => match("lv:cloopm5", "반복 블록과 같은 명령을 이어요", pick(ARROWS, 3).map((a, i) => { const n = i + 3; return [`🔁 ${a} ${n}번`, a.repeat(n)] as [string, string]; })) },
    { g: () => { const n = R(3, 6); return keypad("lv:ctrack5", "🤖가 🔁 반복 블록으로 ⭐까지 가요. ➡️를 몇 번 반복해야 할까요?", n, `<div class="track">🤖${"<i></i>".repeat(n - 1)}⭐</div>`, undefined, "html"); } },
    { g: () => { const r = rp(ROUTINE.slice(0, 4)); return slots("lv:corder5", "order", "로봇에게 순서대로 명령해요. 명령 카드를 놓아요", [null, null, null], r.map(growLab), [], { voice: "로봇에게 순서대로 명령해요" }); } },
    { g: () => { const a = rp(ARROWS), b = rp(ARROWS.filter((x) => (AR[x][0] === 0) !== (AR[a][0] === 0))), n = R(2, 3), m = R(2, 3); const s = `${AR_KO[a]} ${n}칸, ${AR_KO[b]} ${m}칸`; const ans = `${a}×${n} ${b}×${m}`; return { t: "lv:cloopl", f: "listen" as const, x: { say: s, lang: "ko-KR" }, big: "🎧", sub: "잘 듣고 들은 명령을 골라요", voice: `${s}. 들은 명령을 골라요`, opts: sh([ans, `${a}×${m} ${b}×${n}`, `${b}×${n} ${a}×${m}`, `${a}×${n + 1} ${b}×${m}`].filter((x, i, arr) => arr.indexOf(x) === i)), ans }; } }
  ]
];
export const _sac = { SOUND, SENSE, HOME, SFOOD, PLANT, countRows, nums, jo };
