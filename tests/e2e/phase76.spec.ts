import { expect, test, type Page } from "@playwright/test";
import { closeStamp, enter, LOCAL, noHorizontalOverflow, toMap } from "./helpers";

/** 📖 76단계: 이야기 모험(동물 농장) — 네 편을 끝까지, 지도 기록과 다시 보기 */
const set = (p: Page, n: number) => p.evaluate((n) => { const k = (window as any).__kk, P = k.st.P[k.st.me]; P.rg = "44" + n + "0".repeat(33); P.pg = 8 + n; k.render(); }, n);
const cur = (p: Page) => p.evaluate(() => { const x = (window as any).__kk.quest(); return x && { i: x.i, w: x.w, s: x.list[x.i], at: x.g?.at }; });
const tap = (p: Page, a: string) => p.locator(`.quest [data-act=q][data-arg="${a}"]`).click({ force: true });
async function step(p: Page, s: any, at: number[]) {
  if (s.k === "tell") return tap(p, "next");
  if (s.k === "pick") return tap(p, "o:" + s.ans);
  if (s.k === "listen") { await tap(p, "o:" + s.ans); return tap(p, "ok"); }
  if (s.k === "give") { for (let j = 0; j < s.n; j++) await tap(p, "f:" + j); return tap(p, "ok"); }
  if (s.k === "order") { for (const n of s.seq) await tap(p, "o:" + s.opts.findIndex((o: any) => o.n === n)); return; }
  if (s.k === "hide") { for (const a of at) await tap(p, "h:" + a); return; }
  if (s.k === "trail") { for (let j = 1; j <= s.n; j++) await tap(p, "t:" + j); return; }
  if (s.k === "jump") { // 놓치면 양이 다시 뛰어오니까 넘을 때까지 눌러요
    const ok = () => p.evaluate(() => { const x = (window as any).__kk.quest(), g = x?.g; return !g || g.ok === undefined || x.lock ? 99 : g.ok; });
    for (let t = 0; t < 40 && (await ok()) < s.n; t++) { await p.waitForFunction(() => { const x = (window as any).__kk.quest(); return !x || x.lock || (x.g && !x.g.up && x.g.x > 13 && x.g.x < 28); }, null, { polling: 30 }); if ((await ok()) < s.n) await tap(p, "j"); await p.waitForTimeout(950); }
    return;
  }
  for (let r = 2; r <= 4; r++) { await p.waitForFunction((r) => { const g = (window as any).__kk.quest()?.g; return g && g.len === r && g.seq.length === r && !g.busy; }, r, { timeout: 30000 }); for (const n of await p.evaluate(() => (window as any).__kk.quest().g.seq)) await tap(p, "b:" + n); }
}
async function playEp(p: Page) {
  await expect(p.locator(".quest")).toBeVisible();
  for (let n = 0; n < 16; n++) {
    const c = await cur(p); if (!c) break;
    await noHorizontalOverflow(p);
    await step(p, c.s, c.at);
    await p.waitForFunction((i) => { const x = (window as any).__kk.quest(); return !x || x.i !== i; }, c.i, { timeout: 12000 });
  }
  await expect(p.locator(".result")).toBeVisible();
}
const rg = (p: Page) => p.evaluate(() => { const k = (window as any).__kk; return k.st.P[k.st.me].rg[2]; });

for (const e of [0, 1, 2, 3]) test(`이야기 ${e + 1}편을 끝까지 하면 지도 한 단계를 통과해요`, async ({ page: p }) => {
  test.setTimeout(150_000);
  await p.goto(LOCAL); await enter(p, "농장" + "가나다라"[e]); await closeStamp(p); await set(p, e);
  await toMap(p); await p.locator('.reg[data-arg="2"]').click();
  await expect(p.locator(".qeps li")).toHaveCount(4); await expect(p.locator(".qeps li.d")).toHaveCount(e);
  await p.locator("#regm [data-act=regGo]").click();
  await playEp(p);
  expect(await rg(p)).toBe(String(e + 1));
  if (e < 3) await expect(p.locator(".result .rmain")).toContainText("다음 이야기");
});

/** 🌱 78단계: 새싹 섬 다섯 곳 — 놀이 하나를 끝까지 */
const PAIR: Record<string, string> = { "key-cir": "cir", "key-tri": "tri", "key-sq": "sq", "key-star": "star", bibim: "비빔밥", soup: "국", grill: "생선", fruit: "과일", helmet: "자전거", vest: "물놀이", pads: "스케이트" };
const pk = (c: any) => c.shape || PAIR[c.pic] || c.txt;
const st = (p: Page) => p.evaluate(() => JSON.parse(JSON.stringify((window as any).__kk.quest()?.g || null)));
async function playNew(p: Page, s: any) {
  if (s.k === "find") { const g = await st(p); for (let i = 0; i < g.it.length; i++) if (g.it[i].y) await tap(p, "p:" + i); return; }
  if (s.k === "sort") { for (const x of s.items) await tap(p, "b:" + x.b); return; }
  if (s.k === "match") { for (let i = 0; i < s.top.length; i++) { await tap(p, "u:" + i); await tap(p, "d:" + s.bot.findIndex((c: any) => pk(c) === pk(s.top[i]))); } return; }
  if (s.k === "arc") { for (let i = 0; i < 7; i++) await tap(p, "c:" + i); return; }
  if (s.k === "mix") { for (let i = 0; i < s.todo.length; i++) { await p.waitForFunction((i) => { const g = (window as any).__kk.quest()?.g; return g && g.i === i && !g.res; }, i); for (const n of s.todo[i].of) await tap(p, "m:" + n); } return; }
  if (s.k === "light") { for (let t = 0; t < 30; t++) { const g = await st(p); if (!g || g.n === undefined || g.n >= s.n) return; if (g.on === "green") await tap(p, "w"); else await p.waitForTimeout(200); } }
  if (s.k === "rub") { for (let i = 0; i < s.items.length; i++) for (let t = 0; t < 40; t++) { const g = await st(p); if (!g?.left || g.left[i] <= 0) break; await tap(p, "r:" + i); } return; }
  return step(p, s, (await st(p))?.at);
}
const NAME = ["무지개 마을", "냠냠 숲", "", "반짝 바닷가", "안전 마을", "새싹 성"];
for (const r of [0, 1, 3, 4, 5]) test(`${NAME[r]}: 네 편의 놀이를 모두 할 수 있어요`, async ({ page: p }) => {
  test.setTimeout(170_000);
  await p.goto(LOCAL); await enter(p, "새싹" + "가나다라마바"[r]); await closeStamp(p);
  await p.evaluate((r) => { const k = (window as any).__kk, P = k.st.P[k.st.me]; P.rg = "4".repeat(r) + "3" + "0".repeat(35 - r); P.pg = 4 * r + 3; k.render(); }, r);
  for (let e = 0; e < 4; e++) {
    await toMap(p); await p.locator(`.reg[data-arg="${r}"]`).click(); await expect(p.locator("#regm")).toContainText(NAME[r]);
    await p.locator(e < 3 ? `.qeps [data-act=questGo][data-arg="${r}:${e}"]` : "#regm [data-act=regGo]").click({ timeout: 8000 }); await expect(p.locator(".quest .qnext")).toBeVisible();
    // 이야기 앞부분은 건너뛰고 놀이로 가요
    const i = await p.evaluate(() => { const x = (window as any).__kk.quest(), i = x.list.findIndex((s: any) => s.part === 2); x.i = i - 1; x.list[i - 1] = x.list[0]; return i; });
    await tap(p, "next"); const c = await cur(p); expect(c!.i).toBe(i);
    if (c!.s.k === "band") { for (let n = 2; n <= 4; n++) { await p.waitForFunction((n) => { const g = (window as any).__kk.quest()?.g; return g && g.len === n && g.seq.length === n && !g.busy; }, n, { timeout: 25_000 }); for (const q of (await st(p)).seq) await tap(p, "b:" + q); } }
    else await playNew(p, c!.s);
    await p.waitForFunction((i) => (window as any).__kk.quest()?.i === i + 1, i, { timeout: 12_000 });
    await noHorizontalOverflow(p);
    await p.locator("[data-act=qquit]").click(); await expect(p.locator(".v-map")).toBeVisible();
  }
});

test("새 놀이에서 틀리면 힌트가 나오고 이어서 할 수 있어요", async ({ page: p }) => {
  test.setTimeout(90_000);
  await p.goto(LOCAL); await enter(p, "새싹사"); await closeStamp(p);
  await toMap(p); await p.locator('.reg[data-arg="0"]').click(); await p.locator("#regm [data-act=regGo]").click(); await expect(p.locator(".quest .qnext")).toBeVisible();
  await p.evaluate(() => { const x = (window as any).__kk.quest(), i = x.list.findIndex((s: any) => s.k === "find"); x.i = i - 1; x.list[i - 1] = x.list[0]; });
  await tap(p, "next"); const g = await st(p);
  await tap(p, "p:" + g.it.findIndex((x: any) => !x.y)); await expect(p.locator(".qsay.tip")).toContainText("빨간");
  await tap(p, "p:" + g.it.findIndex((x: any) => x.y)); await expect(p.locator(".qleft")).toContainText("1 / 4");
});

test("틀리면 힌트가 나오고 다시 고를 수 있어요 · 그만하기는 지도로 · 끝낸 이야기 다시 보기", async ({ page: p }) => {
  test.setTimeout(90_000);
  await p.goto(LOCAL); await enter(p, "농장마"); await closeStamp(p); await set(p, 1);
  await toMap(p); await p.locator('.reg[data-arg="2"]').click();
  await p.locator('.qeps [data-act=questGo][data-arg="2:0"]').click();
  await tap(p, "next"); await tap(p, "next");
  const l = await cur(p); const bad = (l!.s.ans + 1) % 3;
  await tap(p, "o:" + bad); await tap(p, "ok");
  await expect(p.locator(".qsay.tip")).toContainText("닭 소리"); await expect(p.locator(".qopt.bad")).toHaveCount(1);
  expect((await cur(p))!.w).toBe(1);
  await p.locator("[data-act=qquit]").click();
  await expect(p.locator(".v-map")).toBeVisible(); expect(await rg(p)).toBe("1");
});

test("이야기 · 점수 화면은 끌어도 움직이지 않고, 점수 화면에서 지도 · 다시 하기 · 다음으로 가요", async ({ page: p }) => {
  test.setTimeout(90_000);
  await p.goto(LOCAL); await enter(p, "고정해"); await closeStamp(p);
  const still = async () => { await p.mouse.move(150, 400); await p.mouse.wheel(0, 400); await p.waitForTimeout(150); expect(await p.evaluate(() => [scrollY, document.documentElement.scrollTop, document.body.scrollTop])).toEqual([0, 0, 0]); };
  const fit = (sel: string) => p.evaluate((q) => [...document.querySelectorAll(q)].every((e) => { const r = e.getBoundingClientRect(); return r.top >= 0 && r.left >= 0 && r.bottom <= innerHeight && r.right <= innerWidth; }), sel);
  const done = (ri: number, ep: number) => p.evaluate(([ri, ep]) => { const k = (window as any).__kk; k.play.start("x", true, undefined, ri); const s = k.play.currentStage(); s.pts = 100; s.need = 1; k.play.finishQuest(s, ep); }, [ri, ep]);
  await toMap(p); await p.locator('.reg[data-arg="0"]').click(); await p.locator("#regm [data-act=regGo]").click(); await expect(p.locator(".quest .qnext")).toBeVisible();
  await still(); expect(await fit(".quest .qstage, .quest .qtop")).toBe(true);
  await p.locator("[data-act=qquit]").click();
  // 마을을 끝내면 다음 마을, 지도 · 다시 하기 버튼
  await p.evaluate(() => { const k = (window as any).__kk, P = k.st.P[k.st.me]; P.rg = "3" + "0".repeat(35); P.pg = 3; });
  await done(0, 3); await expect(p.locator(".rs2 .rmain")).toContainText("냠냠 숲"); await still(); expect(await fit(".rs2 .rstage, .rs2 .racts button, .rs2 .rgift")).toBe(true);
  await p.locator(".racts [data-act=questGo]").click(); await expect(p.locator(".quest .qstage")).toBeVisible(); await p.locator("[data-act=qquit]").click();
  await done(0, 3); await p.locator(".racts [data-arg=map]").click(); await expect(p.locator(".v-map")).toBeVisible();
  await done(1, 0); await expect(p.locator(".rs2 .rmain")).toContainText("다음 이야기"); await p.locator(".rs2 .rmain").click(); await expect(p.locator(".quest .qnext")).toBeVisible();
});
