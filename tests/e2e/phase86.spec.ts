import { expect, test, type Page } from "@playwright/test";
import { closeStamp, enter, LOCAL, noHorizontalOverflow, toMap } from "./helpers";

/** 💎 86단계: 수정 섬 — 새 놀이(별자리 잇기 · 끝말잇기 기차 · 새는 물 잠그기 · 말한 자리에 놓기 · 그림자 짝) */
const tap = (p: Page, a: string) => p.locator(`.quest [data-act=q][data-arg="${a}"]`).click({ force: true });
const g = (p: Page) => p.evaluate(() => JSON.parse(JSON.stringify((window as any).__kk.quest()?.g || null)));
async function open(p: Page, step: object) {
  await p.goto(LOCAL); await enter(p, "수정이"); await closeStamp(p);
  await toMap(p); await p.locator('.reg[data-arg="0"]').click(); await p.locator("#regm [data-act=regGo]").click(); await expect(p.locator(".quest .qnext")).toBeVisible();
  await p.evaluate((s) => { const x = (window as any).__kk.quest(); x.list = [x.list[0], { part: 2, ...s }, x.list[x.list.length - 1]]; }, step);
  await tap(p, "next"); await noHorizontalOverflow(p);
}
const inside = (p: Page, sel: string) => p.evaluate((q) => { const s = document.querySelector(".qstage")!.getBoundingClientRect(); return [...document.querySelectorAll(q)].filter((e) => { const r = e.getBoundingClientRect(); return r.top < s.top - 1 || r.bottom > s.bottom + 1 || r.left < s.left - 1 || r.right > s.right + 1; }).length; }, sel);
const passed = (p: Page) => p.waitForFunction(() => (window as any).__kk.quest()?.i === 2, null, { timeout: 15_000 });
const calm = (p: Page) => p.waitForFunction(() => (window as any).__kk.quest().g.bad < 0);

test("별자리 잇기: 차례가 틀리면 알려 주고, 다 이으면 그림이 완성돼요", async ({ page: p }) => {
  await open(p, { k: "stars", say: "둘씩 뛰어 세며 별을 이어요!", by: 2, pts: [[14, 36], [30, 18], [70, 18], [86, 36], [50, 36], [50, 68], [20, 48]], more: [[6, 4], [4, 0]], done: "완성!" });
  expect(await inside(p, ".qs")).toBe(0); await expect(p.locator(".qs b").first()).toHaveText("2");
  await tap(p, "s:3"); await expect(p.locator(".qsay.tip")).toContainText("이 번은 어디 있을까요?"); await calm(p); expect((await g(p)).n).toBe(0);
  for (let i = 0; i < 7; i++) { await tap(p, "s:" + i); expect((await g(p)).n).toBe(i + 1); }
  await expect(p.locator(".qsky line")).toHaveCount(8); await passed(p);
});
test("끝말잇기 기차: 끝 글자로 시작하는 말만 이어져요", async ({ page: p }) => {
  await open(p, { k: "chain", say: "끝 글자로 시작하는 낱말을 골라요.", first: "사과", todo: [{ ans: "과자", no: ["포도", "나비"] }, { ans: "자전거", no: ["버스", "모자"] }], hint: "앞 낱말의 마지막 글자를 봐요.", done: "달려요!" });
  expect(await inside(p, ".car, .qopt")).toBe(0);
  await p.locator(".qch .qopt", { hasText: "포도" }).click(); await expect(p.locator(".qsay.tip")).toContainText("마지막 글자"); await calm(p);
  await p.locator(".qch .qopt", { hasText: "과자" }).click(); await expect(p.locator(".car:not(.q)")).toHaveCount(2);
  await p.locator(".qch .qopt", { hasText: "자전거" }).click(); await expect(p.locator(".car:not(.q)")).toHaveCount(3); await passed(p);
});
test("새는 물 잠그기: 나오는 것만 잠기고 또 새어 나와요", async ({ page: p }) => {
  await open(p, { k: "off", say: "물이 나오는 꼭지를 눌러요!", on: "bell", off: "gear", n: 5, hint: "나오는 것을 눌러요.", done: "다 잠갔어요!" });
  expect(await inside(p, ".qtap")).toBe(0);
  const shut = [0, 1, 2, 3, 4, 5].find((i) => i && i !== 4)!; if (!(await g(p)).on.includes(shut)) { await tap(p, "x:" + shut); expect((await g(p)).n).toBe(0); }
  for (let k = 0; k < 5; k++) { await p.waitForFunction(() => (window as any).__kk.quest().g?.on?.length > 0); const q = await g(p); await tap(p, "x:" + q.on[0]); await p.waitForFunction((n) => (window as any).__kk.quest().g.n > n, q.n); }
  await passed(p);
});
test("말한 자리에 놓기: 다른 칸이면 힌트, 맞으면 다음 것", async ({ page: p }) => {
  await open(p, { k: "place", say: "말하는 자리에 놓아요.", w: 3, h: 3, todo: [{ pic: "gem-red", at: 0, say: "빨간 보석은 맨 위 왼쪽에 놓아요." }, { pic: "gem-blue", at: 7, say: "파란 보석은 맨 아래 한가운데에 놓아요." }], hint: "위와 아래를 다시 살펴봐요.", done: "다 놓았어요!" });
  expect(await inside(p, ".qgoal, .qshelf button")).toBe(0);
  await tap(p, "c:2"); await expect(p.locator(".qsay.tip")).toContainText("다시 살펴봐요"); await calm(p);
  await tap(p, "c:0"); await expect(p.locator(".qgoal")).toContainText("파란 보석"); await tap(p, "c:7"); await passed(p);
});
test("그림자 짝: 그림과 까만 그림자를 이어요", async ({ page: p }) => {
  const c = ["fox", "turtle", "owl", "deer"].map((pic) => ({ pic, key: "s-" + pic }));
  await open(p, { k: "match", say: "친구와 그림자를 이어 줘요.", top: c, bot: [...c].reverse().map((x) => ({ ...x, sil: true })), hint: "모양을 견주어 봐요.", done: "찾았어요!" });
  await expect(p.locator(".csil img")).toHaveCount(4); expect(await inside(p, ".qopt")).toBe(0);
  for (let i = 0; i < 4; i++) { await tap(p, "u:" + i); await tap(p, "d:" + (3 - i)); }
  await passed(p);
});
test("그림이 아직 없는 섬은 예전처럼 10문제 퀴즈예요", async ({ page: p }) => {
  await p.goto(LOCAL); await enter(p, "수정이"); await closeStamp(p);
  const has = await p.evaluate(async () => (await fetch("art/quest/star/sk-hill.webp")).headers.get("content-type")?.includes("image"));
  await p.evaluate(() => { const k = (window as any).__kk, P = k.st.P[k.st.me]; P.rg = "4".repeat(12) + "0".repeat(24); P.pg = 48; k.render(); });
  await toMap(p); await p.locator(".chp", { hasText: "수정 섬" }).click(); await p.locator('.reg[data-arg="12"]').click();
  await expect(p.locator("#regm")).toContainText("별빛 하늘"); await expect(p.locator("#regm .qeps li")).toHaveCount(has ? 4 : 0);
});
