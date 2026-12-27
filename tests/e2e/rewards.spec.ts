import { expect, test } from "@playwright/test";
import { enter, LOCAL, noHorizontalOverflow, openParentStep, readRace, toTopics } from "./helpers";

/** 🎁 보상 다시 잡기: 책 · 위인 카드 · 스티커북 · 게임 안내의 보상 표 */
test.beforeEach(({ page }) => page.setDefaultTimeout(10_000));
const me = (p: any) => p.evaluate(() => { const k = (window as any).__kk, P = k.st.P[k.st.me]; return { pt: P.pt, dg: P.dg, stk: [...P.stk], id: k.st.me }; });
test("책을 읽으면 오늘의 목표가 올라가고, 세 권째에 책벌레 배지를 받아요", async ({ page: p }, ti) => {
  await p.goto(LOCAL); await enter(p, "책벌레");
  const a = await me(p); expect(a.dg).toBe(0);
  await p.locator("[data-act=stories]").first().click();
  await expect(p.locator('#storym .sbook[data-s="o:race"]')).toBeVisible(); // 책장이 다 뜬 뒤에 책 이름을 읽어요
  const two = await p.locator("#storym .sbook").evaluateAll((L: Element[]) => L.map((e) => e.getAttribute("data-s")!.slice(2)).filter((k) => k !== "race").slice(0, 2));
  await p.evaluate(([id, x, y]: string[]) => localStorage.setItem("kk-bk-" + id, JSON.stringify({ [x]: 3, [y]: 2 })), [a.id, ...two]);
  await readRace(p);
  await expect(p.locator(".sdone .bonus")).toContainText("책벌레 배지");
  await noHorizontalOverflow(p); await p.waitForTimeout(500); await p.screenshot({ path: `shots/rewards/${ti.project.name}-book.png` });
  const b = await me(p); expect(b.dg).toBe(1); expect(b.stk).toContain("xo"); expect(b.pt - a.pt).toBeGreaterThanOrEqual(70);
});
test("위인 한 명을 처음 끝내면 포인트를 받고, 다시 하면 또 받지는 않아요", async ({ page: p }, ti) => {
  const { PERSON } = await import("../../src/data/people");
  await p.goto(LOCAL); await enter(p, "위인왕"); await toTopics(p); await p.locator("[data-act=topic][data-arg=great]").click();
  const a = await me(p);
  const once = async () => { await p.locator('[data-tc="open:sejong"]').first().click(); await p.locator('[data-tc="quiz"]').click(); for (const q of PERSON.sejong.quiz) { await p.locator(".tcopts .opt", { hasText: q[1] }).click(); await p.locator('[data-tc="next"]').click(); } };
  await once(); await expect(p.locator(".tcgain")).toContainText("+10P"); await p.waitForTimeout(400); await p.screenshot({ path: `shots/rewards/${ti.project.name}-person.png` });
  expect((await me(p)).pt - a.pt).toBe(10);
  await p.locator('[data-tc="list"]').click(); await once(); await expect(p.locator(".tcgain")).toHaveCount(0); expect((await me(p)).pt - a.pt).toBe(10);
});
test("새 배지는 스티커북에 있고 누르면 얻는 법과 바로 가기가 나와요 · 게임 안내에 보상 표", async ({ page: p }, ti) => {
  await p.goto(LOCAL); await enter(p, "배지왕");
  await p.evaluate(() => { const k = (window as any).__kk, P = k.st.P[k.st.me]; P.stk = ["xw", "xp", "xu", "xf", "xy"]; localStorage.setItem("kk-stkg-" + k.st.me, "1"); k.render(); });
  await p.locator("[data-act=tab][data-arg=book], [data-act=book]").first().click();
  await p.locator('[data-act=stkZoom][data-arg="xu"]').scrollIntoViewIfNeeded(); await p.waitForTimeout(400); await p.screenshot({ path: `shots/rewards/${ti.project.name}-badges.png` });
  await p.locator('.bdgm summary').click(); await p.locator('[data-act=stkHow][data-arg="xo"]').click(); await expect(p.locator("#stkm")).toContainText("책 3권 다 읽기");
  await p.locator("#stkm [data-act=stkGo]").click(); await expect(p.locator("#storym .shelf")).toBeVisible();
  await p.locator('#storym [data-s="x"]').click();
  await openParentStep(p, "guide"); await p.locator(".rwguide summary").click();
  await expect(p.locator(".rwguide li")).toHaveCount(12); await noHorizontalOverflow(p); await p.locator(".rwguide").scrollIntoViewIfNeeded(); await p.screenshot({ path: `shots/rewards/${ti.project.name}-guide.png` });
});
test("선생님 미션이 책 읽기인 날: 하기 → 책장 → 다 읽으면 미션 성공", async ({ page: p }) => {
  const { todayMission } = await import("../../src/game/missions");
  let d = 1; while (todayMission(0, `2027-03-${String(d).padStart(2, "0")}`).id !== "bk") d++;
  await p.clock.install({ time: new Date(2027, 2, d, 10) });
  await p.goto(LOCAL); await enter(p, "책미션");
  await p.locator('[data-act=mgo][data-arg="0"]').click(); await readRace(p);
  await expect(p.locator(".sdone .bonus")).toContainText("선생님 미션 성공");
  expect(await p.evaluate(() => { const k = (window as any).__kk; return k.st.P[k.st.me].th; })).toBe(1);
});
