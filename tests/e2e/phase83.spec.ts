import { test, expect, type Page } from "@playwright/test";
import { LOCAL, closeStamp, toMap, enter, fakeSpeech, info, noHorizontalOverflow, stage, subj } from "./helpers";

const lv = (p: Page, s: string, n: number, t: string) => p.evaluate(([s, n, t]) => { const k = (window as any).__kk, ok = k.demoLv(s, n, t); k.play.currentStage().hints = 3; k.play.draw(); return ok; }, [s, n, t] as const);
test.describe("83단계: 누리가 보여 주는 힌트", () => {
  test("더하기는 구슬 · 규칙은 뛰어 세기 · 글은 읽을 문장을 보여 주고, 한 번 더 누르면 보기가 둘만 남아요", async ({ page: p }) => {
    await p.addInitScript(fakeSpeech); await p.goto(LOCAL); await enter(p, "누리힌트"); await subj(p, "m", 2);
    expect(await lv(p, "m", 2, "lv:madd")).toBe(true);
    await p.locator(".hintb").click();
    await expect(p.locator(".hpic .hb.b").last()).toHaveText("?"); await expect(p.locator(".opt.hoff")).toHaveCount(0);
    const h = await p.locator(".hb.a").first().boundingBox(), h2 = await p.locator(".hb.b").first().boundingBox(); expect(Math.abs(h!.x - h2!.x) + Math.abs(h!.y - h2!.y)).toBeGreaterThan(20); // 구슬이 겹치지 않아요
    await noHorizontalOverflow(p);
    await p.locator(".hintb").click(); const q = (await info(p))!, s = (await stage(p))!;
    expect(q.n - s.hid.length).toBe(2); expect(s.hints).toBe(1); await expect(p.locator(".hintb")).toBeDisabled();
    await p.locator(`.opts .opt[data-arg="${q.k}"]`).click(); await expect(p.locator(".fb.good")).toBeVisible();
    expect(await lv(p, "m", 4, "lv:mskip")).toBe(true); await expect(p.locator(".hpic")).toHaveCount(0);
    await p.locator(".hintb").click(); await expect(p.locator(".hhop .q")).toHaveText("?"); await noHorizontalOverflow(p);
    expect(await lv(p, "h", 4, "lv:hstory")).toBe(true); await p.locator(".hintb").click(); await expect(p.locator("mark.hspot")).toHaveCount(1); await noHorizontalOverflow(p);
  });
  test("세는 문제는 그림이 하나씩 반짝이고, 마지막 수는 아이가 말해요 · 처음 틀리면 저절로(힌트 수 그대로)", async ({ page: p }) => {
    await p.addInitScript(fakeSpeech); await p.goto(LOCAL); await enter(p, "누리세기"); await subj(p, "m", 1);
    await expect(p.locator(".card.play")).not.toContainText("선생님");
    expect(await p.evaluate(() => { const k = (window as any).__kk; for (let i = 0; i < 40; i++) { k.demoLv("m", 1, "lv:mframe"); const n = Number(k.play.currentStage().q.ans); if (n > 2 && n < 6) return true; } return false; })).toBe(true);
    const q = (await info(p))!, bad = [...Array(q.n).keys()].find((x) => x !== q.k)!, n0 = await p.locator(".hintb small").textContent();
    await p.locator(`.opts .opt[data-arg="${bad}"]`).click();
    await expect(p.locator(".hnum.q")).toHaveText("?", { timeout: 15000 });
    const n = Number(await p.evaluate(() => (window as any).__kk.play.currentStage().q.ans));
    await expect(p.locator(".plate .hglow")).toHaveCount(n); expect(await p.locator(".hintb small").textContent()).toBe(n0);
  });
  test("이야기 모험: 뜻을 묻는 문제는 보기까지 차례로 읽어 줘요", async ({ page: p }) => {
    await p.addInitScript(fakeSpeech); await p.goto(LOCAL); await enter(p, "보기읽기");
    await closeStamp(p); await p.evaluate(() => { const k = (window as any).__kk, P = k.st.P[k.st.me]; P.rg = "42" + "0".repeat(34); P.pg = 6; k.render(); });
    await toMap(p); await p.locator('.reg[data-arg="1"]').click(); await p.locator("#regm [data-act=regGo]").click();
    await p.waitForFunction(() => (window as any).__kk.quest());
    await p.evaluate(() => { const X = (window as any).__kk.quest(); X.i = X.list.findIndex((s: any) => s.k === "pick" && s.opts.every((o: any) => o.txt && !o.pic)); (window as any).__o = X.list[X.i].opts.map((x: any) => x.txt); (window as any).__said.length = 0; });
    await p.locator('.quest [data-act=q][data-arg="say"]').first().click();
    await expect.poll(() => p.evaluate(() => { const w = window as any, l = w.__said.map((x: any) => x.text); return w.__o.every((o: string) => l.includes(o)) && l.indexOf(w.__o[0]) < l.indexOf(w.__o[2]); }), { timeout: 15000 }).toBe(true);
  });
});
