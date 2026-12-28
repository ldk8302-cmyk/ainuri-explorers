import { test, expect, type Page } from "@playwright/test";
import { LOCAL, enter, toLearn, info, solveIx, noHorizontalOverflow } from "./helpers";

const open = async (p: Page, s: string, l: number) => { await p.locator(`[data-act=lvpick][data-arg="${s}"]`).first().click(); await p.locator(`[data-act=lvGo][data-arg="${s}:${l}"]`).click(); await expect(p.locator("#lzm .lzmap")).toBeVisible(); };
const wide = (p: Page) => p.locator(".lzbox").evaluate((e) => e.scrollWidth - e.clientWidth);
const next = (p: Page) => p.locator("#lznext").click();

// 과목마다 다섯 단계를 처음부터 끝까지: 눌러 보고, 연습을 진짜로 풀고, 끝까지 가요
for (const [s, name] of [["h", "국어"], ["m", "수학"], ["e", "영어"], ["s", "과학"], ["a", "예체능"], ["c", "코딩"]] as const)
  test(`📖 ${name} 수업 다섯 개: 배우고 연습까지 모두 할 수 있어요`, async ({ page: p }) => {
    test.setTimeout(150_000);
    const errs: string[] = []; p.on("pageerror", (e) => errs.push(e.message));
    await p.goto(LOCAL); await enter(p, "수업" + name); await toLearn(p);
    for (let l = 1; l <= 5; l++) {
      await open(p, s, l);
      const n = await p.locator(".lzmap > button").count(); expect(n).toBeGreaterThanOrEqual(5);
      await p.locator('.lzfoot [data-g="open:0"]').click();
      for (let i = 0; i < n; i++) {
        await expect(p.locator(".tcdots i.c")).toHaveCount(1); await expect(p.locator("#lzsay")).not.toBeEmpty();
        const q = await info(p);
        if (q) {
          expect(await wide(p), `${s}${l} ${i + 1}쪽`).toBeLessThanOrEqual(0);
          if (q.f === "mc") await p.locator(`#lzfig [data-g="opt:${q.k}"]`).click(); else await solveIx(p, q, i % 2 === 0 && q.f !== "move" && !(q.f === "code" && q.x.make));
          await expect(p.locator("#lznext.bob"), `${s}${l} ${i + 1}쪽 연습`).toBeVisible();
        } else if (i) { await p.locator("#lzfig [data-g]").last().click(); expect(await wide(p), `${s}${l} ${i + 1}쪽`).toBeLessThanOrEqual(0); }
        await next(p);
      }
      await expect(p.locator("#lzm h2")).toContainText("다 배웠어요"); await expect(p.locator(".tcgain")).toContainText("+10P"); await expect(p.locator(".lzmis")).toBeVisible(); await noHorizontalOverflow(p);
      await p.locator('[data-g="list"]').click(); await expect(p.locator(".tcprog")).toContainText(`${n} / ${n}`); await p.locator(".mx").click(); await expect(p.locator("#lzm")).toHaveCount(0);
    }
    await p.locator(`[data-act=lvpick][data-arg="${s}"]`).first().click(); await expect(p.locator("#lvm .lvlz")).toHaveCount(5);
    expect(errs).toEqual([]);
  });

test("📖 수업 → 퀴즈: 건너뛸 수도 있고, 보상은 처음 한 번, 남은 것은 다시 할 수 있어요", async ({ page: p }) => {
  await p.goto(LOCAL); await enter(p, "수업이"); await toLearn(p);
  // Pu언니와 랑이(색동옷 호랑이)가 나와요 · 글자를 누르면 그림과 말이 바뀌어요
  await open(p, "h", 1); await expect(p.locator(".lzpu")).toBeVisible(); await expect(p.locator(".lzko")).toBeVisible();
  await p.locator('.lzmap [data-g="open:0"]').click(); await expect(p.locator(".lzskit img")).toHaveCount(2); await next(p); await next(p);
  await p.locator("#lzfig button").nth(1).click(); await expect(p.locator("#lzsay")).toContainText("나비"); await expect(p.locator("#lzfig")).toContainText("나비");
  // ✕ 는 바로 앞 화면(차례 → 학습방), 이어서 배우기
  await p.locator(".mx").click(); await expect(p.locator(".lzmap .done").first()).toBeVisible(); await expect(p.locator(".lzfoot .pri")).toContainText("이어서 배우기");
  // 연습을 건너뛰면 포인트 대신 "남은 것 마저 하기"
  const n = await p.locator(".lzmap > button").count(); await p.locator(".lzmap > button").nth(n - 1).click(); await next(p);
  await expect(p.locator("#lzm h2")).toContainText("다 배웠어요"); await expect(p.locator(".tcgain")).toHaveCount(0); await expect(p.locator("#lzm")).toContainText("남은 것 마저 하기");
  // 퀴즈 풀기 → 그 단계 문제
  await p.locator('#lzm [data-g="quiz"]').click(); await expect(p.locator("#lzm")).toHaveCount(0); await expect(p.locator(".lvchip")).toBeVisible();
});

test("📖 틀리면 다시 해 보라고 하고, 세 번 틀리면 같이 해 줘요", async ({ page: p }) => {
  await p.goto(LOCAL); await enter(p, "천천히"); await toLearn(p); await open(p, "s", 1);
  await p.locator(".lzmap > button", { hasText: "동물과 식물" }).click();
  const q = (await info(p))!; expect(q.f).toBe("sort");
  for (let i = 0; i < 3; i++) { await expect(p.locator('#lzfig [data-arg="s:0"]')).toBeVisible(); await p.locator('#lzfig [data-arg="s:0"]').click(); await p.locator(`#lzfig [data-arg="b:${1 - q.x.items[0][1]}"]`).click(); if (i < 2) await expect(p.locator("#lzsay")).toContainText("괜찮아요"); }
  await expect(p.locator("#lzsay")).toContainText("같이 했어요"); await expect(p.locator('#lzfig .sortpool [data-arg^="s:"]')).toHaveCount(q.x.items.length - 1);
});

test("📖 2단계부터는 지난 단계 복습으로 시작하고, 끝에는 별을 눌러 정리해요", async ({ page: p }) => {
  await p.goto(LOCAL); await enter(p, "복습이"); await toLearn(p); await open(p, "m", 2);
  await p.locator(".lzmap > button").nth(1).click(); await expect(p.locator("#lzm h2")).toContainText("지난번에 배운 것"); await expect(p.locator("#lzsay")).toContainText("기억나요");
  await p.locator(".mx").click(); await p.locator(".lzmap > button").last().click(); await next(p);
  const B = p.locator(".lzstars button"); await expect(B).toHaveCount(5); await B.nth(0).click(); await expect(p.locator("#lzsay")).toContainText("모으는 것을 더하기라고 해요"); await expect(B.nth(0)).toHaveClass(/on/); await noHorizontalOverflow(p);
});

test("📖 퀴즈가 어려우면 배운 것을 보고, 풀던 문제로 돌아와요", async ({ page: p }) => {
  await p.goto(LOCAL); await enter(p, "돌아와"); await toLearn(p); await open(p, "h", 2); await p.locator('#lzm [data-g="quiz"]').click(); await expect(p.locator(".lvchip")).toBeVisible();
  await expect(p.locator(".lvpeek")).toHaveCount(0); // 틀리기 전에는 없어요
  await p.evaluate(() => { (window as any).__kk.play.currentStage().w = 1; (window as any).__kk.play.draw(); });
  const q = await p.locator(".qtext").innerText(); await p.locator(".lvpeek").click(); await expect(p.locator("#lzm")).toContainText("풀던 퀴즈로 돌아가기");
  await p.locator(".lzmap > button").nth(2).click(); await p.locator("#lzfig button").nth(1).click(); await p.locator(".mx").click();
  await p.locator('#lzm [data-g="quiz"]').click(); await expect(p.locator("#lzm")).toHaveCount(0); await expect(p.locator(".qtext")).toHaveText(q);
});
