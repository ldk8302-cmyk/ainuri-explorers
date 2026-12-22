import { test, expect, type Page } from "@playwright/test";
import { LOCAL, enter, nextPic } from "./helpers";

// 40단계: 그림책은 열면 바로 전체 화면이에요. 이 파일은 작은 읽기 화면을 시험해서 예전 화면으로 열어요
test.beforeEach(async ({ page }) => { await page.addInitScript(() => localStorage.setItem("kk-bk", "s")); });

/** 30단계: 세계 명작·옛이야기 그림책을 새로 그린 그림(과슈+색연필)으로 보여 줘요 */
const quiet = (p: Page) => p.addInitScript(() => { localStorage.setItem("kk-vo", "0"); });
/** 그림 주소가 실제로 받아지는지(깨진 그림 없음) */
const loads = (p: Page, sel: string) => p.evaluate(async (s) => {
  const urls = [...document.querySelectorAll(s)].map((x) => x.getAttribute("href") || "");
  const ok = await Promise.all(urls.map((u) => new Promise<boolean>((res) => { const i = new Image(); i.onload = () => res(i.naturalWidth > 100); i.onerror = () => res(false); i.src = u; })));
  return { n: urls.length, ok: ok.every(Boolean), urls };
}, sel);

test.describe("30단계: 세계 명작 새 그림", () => {
  test("책꽂이 표지·장면·동그라미 그림이 새 그림이고, 모두 받아져요", async ({ page: p }) => {
    await quiet(p);
    await p.goto(LOCAL); await enter(p, "새그림");
    await p.locator("[data-act=stories]").click();
    // 세계 명작 7권 + 옛이야기 5권 표지는 새 그림
    await expect(p.locator('[data-s="o:redhood"]')).toBeVisible();
    const covers = await loads(p, '.sbook svg.painted image');
    expect(covers.n).toBeGreaterThanOrEqual(12); expect(covers.ok).toBe(true); // 36단계부터 다른 책 표지도 그린 그림
    await p.locator('[data-s="o:redhood"]').click();
    await expect(p.locator(".sart > svg.painted image")).toHaveAttribute("href", /art\/tales\/redhood\/redhood-p01\.webp$/);
    await expect(p.locator(".spop svg.painted image")).toHaveAttribute("href", /art\/chars\/ch-redhood\.webp$/);
    for (let i = 0; i < 9; i++) {
      const r = await loads(p, ".sart image, .spop image");
      expect(r.ok, r.urls.join(",")).toBe(true);
      await nextPic(p);
    }
    await expect(p.locator(".sart > svg.painted image")).toHaveAttribute("href", /redhood-p10\.webp$/);
  });

  test("모든 세계 명작·옛이야기 쪽에 새 장면 그림이 있어요", async ({ page: p }) => {
    await quiet(p);
    await p.goto(LOCAL); await enter(p, "전체쪽");
    await p.locator("[data-act=stories]").click();
    for (const k of ["cinderella", "snowwhite", "aladdin", "pigs", "jack", "race", "sunmoon", "heungbu", "axe", "kongjwi", "jara"]) {
      await p.locator(`[data-s="o:${k}"]`).click();
      for (let i = 0; i < 12; i++) {
        await expect(p.locator(".sart > svg.painted image")).toHaveCount(1);
        const next = p.locator('[data-s="next"]');
        if (!(await next.count()) || /질문|퀴즈|끝/.test((await next.textContent()) || "")) break;
        await nextPic(p); // 33단계: 그림마다 한 번씩(같은 그림의 글 화면은 건너뛰어요)
        if (await p.locator(".squiz").count()) break;
      }
      await p.locator('[data-s="x"]').click();
      await p.locator("[data-act=stories]").click().catch(() => {});
    }
  });

  test("옛이야기도 새 그림: 해님 달님 첫 쪽과 호랑이 동그라미 그림", async ({ page: p }) => {
    await quiet(p);
    await p.goto(LOCAL); await enter(p, "옛이야기");
    await p.locator("[data-act=stories]").click();
    await p.locator('[data-s="o:sunmoon"]').click();
    await expect(p.locator(".sart > svg.painted image")).toHaveAttribute("href", /art\/tales\/sunmoon\/sunmoon-p01\.webp$/);
    const r = await loads(p, ".sart image, .spop image");
    expect(r.ok, r.urls.join(",")).toBe(true);
  });
});
