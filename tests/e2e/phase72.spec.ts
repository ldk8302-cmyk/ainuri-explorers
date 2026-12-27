import { test, expect, type Page } from "@playwright/test";
import { LOCAL, enter, info, toLearn, quizNow } from "./helpers";

const snd = (p: Page) => p.evaluate(() => (window as any).__kk.sound());
const demo = (p: Page, l: number, t: string) => p.evaluate(([l, t]) => (window as any).__kk.demoLv("a", l, "lv:" + t), [l, t] as const);

test("음악 문제에서는 실제 악기 녹음이 나오고 배경음악이 쉬어요", async ({ page: p }) => {
  const got: string[] = []; p.on("response", (r) => { if (/audio\/inst\//.test(r.url())) got.push(r.status() + " " + r.url().split("/").pop()); });
  await p.goto(LOCAL); await enter(p, "악기반"); await toLearn(p); await p.locator('[data-act=lvpick][data-arg="a"]').first().click(); await p.locator('[data-act=lvGo][data-arg="a:1"]').click(); await quizNow(p);
  expect(await demo(p, 1, "b1cpaint")).toBe(true); expect((await snd(p)).quiet).toBe(false); expect((await snd(p)).lv.learn).toBeGreaterThan(0);
  expect(await demo(p, 2, "b2mxylo")).toBe(true);
  await expect.poll(async () => (await snd(p)).inst).toBeGreaterThan(0);
  const s = await snd(p); expect(s.quiet).toBe(true); expect(s.lv.learn).toBe(0);
  expect(got.length).toBeGreaterThan(0); expect(got.filter((x) => !/^(200|206|304)/.test(x))).toEqual([]);
  expect(await demo(p, 1, "b1cpaint")).toBe(true); await expect.poll(async () => (await snd(p)).lv.learn).toBeGreaterThan(0); // 다른 문제에서는 다시 나와요
  expect(await demo(p, 2, "b2minst")).toBe(true); await p.locator("[data-act=quit]").click(); expect((await snd(p)).quiet).toBe(false);
});

test("로봇은 가는 쪽을 보고 걷다가 도착하면 만세를 해요 · 이야기 카드는 두 줄 안에 나란히", async ({ page: p }) => {
  await p.goto(LOCAL); await enter(p, "로봇반"); await toLearn(p); await p.locator('[data-act=lvpick][data-arg="c"]').first().click(); await p.locator('[data-act=lvGo][data-arg="c:1"]').click(); await quizNow(p);
  const code = (t: string) => p.evaluate((t) => (window as any).__kk.demoLv("c", 1, "lv:" + t), t);
  expect(await code("c1story")).toBe(true); await expect(p.locator(".slots .slot")).toHaveCount(4);
  const ys = await p.locator(".slots .slot").evaluateAll((l) => l.map((e) => Math.round((e as HTMLElement).offsetTop))); expect(new Set(ys).size).toBe(1);
  expect(await p.locator(".tile svg.csp").first().evaluate((e) => e.getBoundingClientRect().width)).toBeGreaterThan(90);
  let q: any; for (let i = 0; i < 200; i++) { await code("c1dgo"); q = await info(p); if (q.x.b.hero === "robot") break; }
  expect(q.x.b.hero).toBe("robot"); await p.evaluate(() => { (window as any).__kkMoveMs = 500; });
  for (const c of q.x.sol) await p.locator(`.ccard[data-arg="c:${q.x.cards.indexOf(c)}"]`).click();
  const im = p.locator(".cbox .cme image"); await p.locator('[data-arg="cd:go"]').click();
  await expect(im).toHaveAttribute("href", new RegExp(`cr-${q.x.sol[0].slice(-1)}\\.webp`)); await expect(im).toHaveAttribute("href", /cr-cheer/);
});
