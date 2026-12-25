import { expect, test, type Page } from "@playwright/test";
import { closeStamp, enter, LOCAL, noHorizontalOverflow, toMap } from "./helpers";

/** 🧭 84단계: 나침반 섬 — 새 놀이(시계 맞추기 · 길 찾기 · 짝 기억하기 · 글 카드 나누기 · 요일 기차)와 여섯 곳 24편
 *  (앞의 네 시험은 첫 이야기 속에 새 놀이를 끼워 넣어 하나씩 자세히 봐요) */
const tap = (p: Page, a: string) => p.locator(`.quest [data-act=q][data-arg="${a}"]`).click({ force: true });
const g = (p: Page) => p.evaluate(() => JSON.parse(JSON.stringify((window as any).__kk.quest()?.g || null)));
async function open(p: Page, step: object) {
  await p.goto(LOCAL); await enter(p, "나침반"); await closeStamp(p);
  await toMap(p); await p.locator('.reg[data-arg="0"]').click(); await p.locator("#regm [data-act=regGo]").click(); await expect(p.locator(".quest .qnext")).toBeVisible();
  await p.evaluate((s) => { const x = (window as any).__kk.quest(); x.list = [x.list[0], { part: 2, ...s }, x.list[x.list.length - 1]]; }, step);
  await tap(p, "next"); await noHorizontalOverflow(p);
}
const inside = (p: Page, sel: string) => p.evaluate((q) => { const s = document.querySelector(".qstage")!.getBoundingClientRect(); return [...document.querySelectorAll(q)].filter((e) => { const r = e.getBoundingClientRect(); return r.top < s.top - 1 || r.bottom > s.bottom + 1 || r.left < s.left - 1 || r.right > s.right + 1; }).length; }, sel);
const passed = (p: Page) => p.waitForFunction(() => (window as any).__kk.quest()?.i === 2, null, { timeout: 15_000 });

test("시계 맞추기: 틀리면 힌트, 맞히면 다음 시간", async ({ page: p }) => {
  await open(p, { k: "clock", say: "숫자를 눌러 짧은바늘을 옮겨요.", todo: [{ h: 8, say: "일어나는 시간은 여덟 시예요." }, { h: 12, say: "점심 먹는 시간은 열두 시예요." }], hint: "짧은바늘을 맞춰 봐요.", done: "다 했어요!" });
  expect(await inside(p, ".qdial button")).toBe(0);
  await tap(p, "n:3"); await expect(p.locator(".qsay.tip")).toContainText("짧은바늘");
  await p.waitForFunction(() => !(window as any).__kk.quest().g.bad); await tap(p, "n:8");
  await p.waitForFunction(() => (window as any).__kk.quest().g.i === 1); await expect(p.locator(".qgoal")).toContainText("열두 시"); await tap(p, "n:12"); await passed(p);
});
test("길 찾기: 벽은 못 지나가고, 셋을 모두 주워야 도착해요", async ({ page: p }) => {
  await open(p, { k: "maze", say: "화살표를 눌러 길을 찾아요.", who: "nuri", goal: "house", w: 5, h: 5, get: "acorn", done: "도착했어요!" });
  expect(await inside(p, ".qmaze, .qpad button")).toBe(0);
  const m = await g(p), W = 5, D = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  const wall = m.wall[m.at].findIndex((x: boolean) => x); await tap(p, "g:" + wall); expect((await g(p)).at).toBe(m.at);
  const way = (a: number, b: number) => { const from = new Map<number, [number, number]>([[a, [-1, -1]]]), q = [a]; while (q.length) { const c = q.shift()!; for (let d = 0; d < 4; d++) { const n = c + D[d][0] + D[d][1] * W; if (!m.wall[c][d] && !from.has(n)) { from.set(n, [c, d]); q.push(n); } } } const l: number[] = []; for (let c = b; c !== a; c = from.get(c)![0]) l.unshift(from.get(c)![1]); return l; };
  let at = m.at; for (const d of way(at, m.goal)) await tap(p, "g:" + d); at = m.goal;
  if ((await g(p)).get.length) await expect(p.locator(".qsay.tip")).toContainText("주울 것");
  for (const x of [...(await g(p)).get, m.goal]) { for (const d of way(at, x)) await tap(p, "g:" + d); at = x; }
  await passed(p);
});
test("짝 기억하기: 다르면 다시 덮이고, 모두 찾으면 끝나요", async ({ page: p }) => {
  await open(p, { k: "pairs", say: "똑같은 그림끼리 짝지어요.", pics: ["apple", "banana", "drum", "piano", "fish", "hen"], hint: "", done: "모두 찾았어요!" });
  expect(await inside(p, ".qmem button")).toBe(0);
  const it: string[] = (await g(p)).it, no = it.findIndex((x) => x !== it[0]);
  await tap(p, "f:0"); await tap(p, "f:" + no); await expect(p.locator(".qmem .up")).toHaveCount(2); await expect(p.locator(".qmem .up")).toHaveCount(0);
  for (const x of [...new Set(it)]) { const n = (await g(p)).got.length; await tap(p, "f:" + it.indexOf(x)); await tap(p, "f:" + it.lastIndexOf(x)); if (n < 10) await p.waitForFunction((n) => (window as any).__kk.quest().g?.got?.length > n, n); }
  await passed(p);
});
test("글 카드 나누기와 요일 기차", async ({ page: p }) => {
  test.setTimeout(60_000);
  await open(p, { k: "sort", say: "고운 말과 미운 말을 나누어요.", items: [{ txt: "같이 놀자", b: 0 }, { txt: "저리 가", b: 1 }], bins: [{ txt: "꽃밭", col: "#ffd6e6" }, { txt: "휴지통", col: "#dde" }], hint: "들으면 어떤 마음일까요?", done: "잘했어요!" });
  await expect(p.locator(".qword")).toHaveText("같이 놀자"); expect(await inside(p, ".qword, .qbin")).toBe(0);
  await tap(p, "b:0"); await expect(p.locator(".qchip")).toHaveText("같이 놀자"); await tap(p, "b:1"); await passed(p);
  await p.evaluate(() => { const x = (window as any).__kk.quest(); x.list = [x.list[0], { part: 2, k: "trail", say: "월요일부터 차례대로 눌러요!", who: "hen", n: 7, marks: [..."월화수목금토일"], done: "이어졌어요!" }, x.list[2]]; x.i = 0; x.end = false; x.lock = false; });
  await tap(p, "next"); await expect(p.locator(".qt b").first()).toHaveText("월");
  for (let j = 1; j <= 7; j++) await tap(p, "t:" + j);
  await passed(p);
});

/** 여섯 곳: 네 편의 놀이(3막)를 진짜 이야기 속에서 끝까지 해요 */
const NAME = ["마음 정원", "시계탑 마을", "우리 동네", "숲속 탐험", "꼬마 박물관", "나침반 성"];
const PAIR: Record<string, string> = { "job-doc": "pl-hosp", "job-fire": "pl-fire", "job-baker": "pl-bread", "job-police": "pl-police", "gem-red": "rabbit", "gem-yellow": "owl", "gem-blue": "mail", "gem-purple": "tiger", "pl-yut": "윷", "pl-kite": "연", "pl-top": "팽이", "pl-jegi": "제기" };
async function play(p: Page, s: any) {
  const moved = () => p.evaluate((n) => (window as any).__kk.quest()?.i !== n, s.at);
  switch (s.k) {
    case "clock": for (let i = 0; i < s.todo.length; i++) { await p.waitForFunction((i) => { const x = (window as any).__kk.quest(); return x.g?.i === i && !x.g.ok; }, i); await tap(p, "n:" + s.todo[i].h); } return;
    case "maze": { const m = await g(p); let at = m.at; for (const x of [...m.get, m.goal]) { for (const d of route(m.wall, s.w, at, x)) await tap(p, "g:" + d); at = x; } return; }
    case "pairs": { const it: string[] = (await g(p)).it; for (const x of [...new Set(it)]) { const n = (await g(p)).got.length; await tap(p, "f:" + it.indexOf(x)); await tap(p, "f:" + it.lastIndexOf(x)); if (n + 2 < it.length) await p.waitForFunction((n) => (window as any).__kk.quest().g?.got?.length > n, n); } return; }
    case "sort": for (const x of s.items) await tap(p, "b:" + x.b); return;
    case "find": { const q = await g(p); for (let i = 0; i < q.it.length; i++) if (q.it[i].y) await tap(p, "p:" + i); return; }
    case "match": for (let i = 0; i < s.top.length; i++) { await tap(p, "u:" + i); await tap(p, "d:" + s.bot.findIndex((c: any) => (c.pic || c.txt) === PAIR[s.top[i].pic])); } return;
    case "give": for (let j = 0; j < s.n; j++) await tap(p, "f:" + j); return tap(p, "ok");
    case "trail": for (let j = 1; j <= s.n; j++) await tap(p, "t:" + j); return;
    case "rub": for (let i = 0; i < s.items.length; i++) for (let t = 0; t < 40 && !(await moved()); t++) { const q = await g(p); if (!q?.left || q.left[i] <= 0) break; await tap(p, "r:" + i); } return;
    case "band": for (let r = 2; r <= 4; r++) { await p.waitForFunction((r) => { const q = (window as any).__kk.quest()?.g; return q && q.len === r && q.seq.length === r && !q.busy; }, r, { timeout: 30_000 }); for (const n of (await g(p)).seq) await tap(p, "b:" + n); } return;
    default: throw new Error("모르는 놀이: " + s.k);
  }
}
/** 미로 칸 a → b 로 가는 방향들 */
function route(wall: boolean[][], W: number, a: number, b: number): number[] {
  const D = [[0, -1], [1, 0], [0, 1], [-1, 0]], from = new Map<number, [number, number]>([[a, [-1, -1]]]), q = [a], out: number[] = [];
  while (q.length) { const c = q.shift()!; for (let d = 0; d < 4; d++) { const n = c + D[d][0] + D[d][1] * W; if (!wall[c][d] && !from.has(n)) { from.set(n, [c, d]); q.push(n); } } }
  for (let c = b; c !== a;) { const [f, d] = from.get(c)!; out.unshift(d); c = f; }
  return out;
}
for (let r = 6; r < 12; r++) test(`${NAME[r - 6]}: 네 편의 놀이를 모두 할 수 있고 그림이 다 보여요`, async ({ page: p }) => {
  test.setTimeout(170_000);
  const lost: string[] = []; p.on("response", (x) => { if (x.status() >= 400 && /art\//.test(x.url())) lost.push(x.url()); });
  await p.goto(LOCAL); await enter(p, "나침" + "가나다라마바"[r - 6]); await closeStamp(p);
  await p.evaluate((r) => { const k = (window as any).__kk, P = k.st.P[k.st.me]; P.rg = "4".repeat(r) + "3" + "0".repeat(35 - r); P.pg = 4 * r + 3; k.render(); }, r);
  for (let e = 0; e < 4; e++) {
    await toMap(p); await p.locator(`.reg[data-arg="${r}"]`).click(); await expect(p.locator("#regm")).toContainText(NAME[r - 6]); await expect(p.locator(".qeps li")).toHaveCount(4);
    await p.locator(e < 3 ? `.qeps [data-act=questGo][data-arg="${r}:${e}"]` : "#regm [data-act=regGo]").click({ timeout: 8000 }); await expect(p.locator(".quest .qnext")).toBeVisible();
    const s = await p.evaluate(() => { const x = (window as any).__kk.quest(), i = x.list.findIndex((s: any) => s.part === 2); x.i = i - 1; x.list[i - 1] = x.list[0]; return { at: i, ...JSON.parse(JSON.stringify(x.list[i])) }; });
    await tap(p, "next"); await p.waitForFunction((i) => (window as any).__kk.quest()?.i === i, s.at); await noHorizontalOverflow(p);
    await play(p, s);
    await p.waitForFunction((i) => (window as any).__kk.quest()?.i === i + 1, s.at, { timeout: 12_000 });
    await p.locator("[data-act=qquit]").click(); await expect(p.locator(".v-map")).toBeVisible();
  }
  expect(lost).toEqual([]); await expect(p.locator(".qnone")).toHaveCount(0);
});
