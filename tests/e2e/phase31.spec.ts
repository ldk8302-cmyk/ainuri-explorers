import { test, expect, type Page } from "@playwright/test";
import { LOCAL, enter, nextPic, openBook } from "./helpers";

/** 31단계: 명작·옛이야기 새 본문 + 📖 크게 보기 */
const quiet = (p: Page) => p.addInitScript(() => { localStorage.setItem("kk-vo", "0"); localStorage.setItem("kk-bk", "s"); });
const box = (p: Page, s: string) => p.locator(s).first().boundingBox();

test.describe("31단계: 크게 보기", () => {
  test("그림·한글·영어가 한 화면에, 쪽 넘기기·밀기·닫으면 읽던 쪽 그대로", async ({ page: p }) => {
    await quiet(p);
    await p.goto(LOCAL); await enter(p, "크게보기");
    await p.locator("[data-act=stories]").click();
    await openBook(p, "cinderella");
    await expect(p.locator(".reader #stext")).toContainText("옛날 옛날에 신데렐라");
    await expect(p.locator(".reader #stextEn")).toContainText("Once upon a time");
    await p.locator('[data-s="big"]').click();
    await expect(p.locator("#storym.big #bigv")).toBeVisible();
    // 그림 · 한글 · 영어 · 버튼이 모두 화면 안에 있고, 글이 그림을 덮지 않아요
    const vp = p.viewportSize()!;
    const art = (await box(p, ".bv-art > svg"))!, ko = (await box(p, "#stext"))!, bar = (await box(p, ".bv-bar"))!, txt = (await box(p, ".bv-text"))!;
    expect(art.y).toBeGreaterThanOrEqual(0); expect(bar.y + bar.height).toBeLessThanOrEqual(vp.height + 1);
    expect(ko.y).toBeLessThan(vp.height); expect(await p.locator("#stextEn").isVisible()).toBe(true);
    const overlap = !(txt.y >= art.y + art.height - 1 || txt.x >= art.x + art.width - 1);
    expect(overlap).toBe(false);
    // 다음 쪽 → 2쪽, 닫으면 같은 쪽의 보통 화면
    await nextPic(p);
    await expect(p.locator("#bigv > .bv-side .bv-pg")).toHaveText("2 / 12");
    await p.locator('.bv-bar [data-s="prev"]').click();
    await expect(p.locator("#bigv > .bv-side .bv-pg")).toHaveText("1 / 12");
    await p.locator('.bv-bar [data-s="next"]').click();
    await p.locator('[data-s="small"]').click();
    await expect(p.locator("#storym.big")).toHaveCount(0);
    await expect(p.locator(".reader .sdots i.on")).toHaveCount(1);
    expect(await p.evaluate(() => (window as any).__kk?.storyState?.().page ?? document.querySelectorAll(".reader .sdots i.d").length)).toBe(1);
  });

  test("가로로 돌려도 읽던 쪽은 그대로, 왼쪽 그림·오른쪽 글", async ({ page: p }) => {
    await quiet(p);
    await p.goto(LOCAL); await enter(p, "가로보기");
    await p.locator("[data-act=stories]").click();
    await openBook(p, "sunmoon");
    await p.locator('[data-s="big"]').click();
    await nextPic(p, 2);
    // 브라우저 전체 화면이 켜져 있으면 테스트 창 크기를 못 바꿔서, 잠깐 풀고 돌려요(화면은 덮은 그대로)
    await p.evaluate(() => document.fullscreenElement ? document.exitFullscreen() : null);
    await p.setViewportSize({ width: 844, height: 390 });
    await expect(p.locator("#storym.big #bigv")).toBeVisible();
    await expect(p.locator("#storym.rot")).toHaveCount(0); // 돌린 뒤 화면이 자리를 다 잡으면 재요
    await expect(p.locator("#bigv > .bv-side .bv-pg")).toHaveText("3 / 11");
    const art = (await box(p, ".bv-art > svg"))!, txt = (await box(p, ".bv-text"))!;
    expect(txt.x).toBeGreaterThanOrEqual(art.x + art.width - 1);
    await expect(p.locator("#stext")).toContainText("고개를 넘을 때마다");
  });
});
