import { test, expect } from "@playwright/test";
import { LOCAL, enter, toTopics } from "./helpers";

test("⏰ 시계 읽기: 보는 방법을 먼저 배우고 퀴즈로 가요", async ({ page: p }) => {
  await p.goto(LOCAL); await enter(p, "시계왕"); await toTopics(p);
  await p.locator("[data-act=topic][data-arg=clock]").click();
  await expect(p.locator("#tgm h2")).toContainText("시계 읽기");
  await expect(p.locator(".psubj")).toHaveCount(0);
  const n = await p.locator(".tgl").count(); expect(n).toBeGreaterThanOrEqual(8);
  // 첫 시계 수업(전체 화면): 바늘 달기 → 배우기 → 같이 하기 → 혼자 하기 → 선물
  await p.evaluate(() => { (window as any).__cfFast = 1; }); await p.locator(".tgfoot .pri").click(); await expect(p.locator("#cfm")).toBeVisible();
  const ans = (n: number) => expect(p.locator("#cfm")).toHaveAttribute("data-ans", String(n)), key = (n: number) => p.locator(`.cfk[data-n="${n}"]`).click();
  await p.locator(".cfdrop").click(); await ans(3); await key(4); await expect(p.locator(".cfb")).toHaveText("숫자 3을 찾아봐요."); await p.waitForTimeout(200); await key(3);
  await p.locator(".cfo.go").click(); await ans(5); await key(7); await expect(p.locator(".cfb")).toHaveText("숫자 5를 찾아봐요."); await p.waitForTimeout(200); await key(5);
  // 8시는 바늘을 끌어서 맞춰요
  await ans(8); await expect(p.locator(".cfb")).toContainText("이번에는 8시"); await p.waitForTimeout(700);
  const q = (await p.locator(".cfclock circle").first().boundingBox())!, cx = q.x + q.width / 2, cy = q.y + q.height / 2, R = q.width * 0.3;
  await p.mouse.move(cx + R * 0.5, cy + R * 0.86); await p.mouse.down(); await p.mouse.move(cx, cy + R, { steps: 4 }); await p.mouse.move(cx - R * 0.87, cy + R * 0.5, { steps: 4 }); await p.mouse.up();
  await expect(p.locator(".cfo.pick")).toHaveCount(3); await ans(2); await p.locator('.pick[data-n="10"]').click(); await expect(p.locator(".pick.no")).toHaveCount(1); await p.waitForTimeout(200); await p.locator('.pick[data-n="2"]').click();
  await ans(10); await key(10); await ans(6); await p.locator('.pick[data-n="6"]').click();
  await p.locator(".cfgift").dispatchEvent("click"); // 통통 튀는 상자라 바로 눌러요
  await expect(p.locator(".cfgain")).toContainText("+10P"); await p.locator(".cfo.go").click(); await expect(p.locator("#cfm")).toHaveCount(0);
  // 이어서 몇 시(3쪽) → 몇 시 30분(4쪽)
  await expect(p.locator("#tgm h2")).toContainText("시계와 인사하기"); await p.locator('[data-g="step:1"]').click();
  await p.locator('#tgfig [data-g="n:8"]').click(); await expect(p.locator("#tgsay")).toHaveText("8시");
  await p.locator('[data-g="step:1"]').click();
  await p.locator('#tgfig [data-g="n:12"]').click(); await expect(p.locator("#tgsay")).toHaveText("12시 30분");
  // 화면마다 옆으로 넘치지 않아요
  for (let i = 3; i < n - 1; i++) { await p.locator('[data-g="step:1"]').click(); expect(await p.locator(".tgbox").evaluate((e) => e.scrollWidth - e.clientWidth)).toBeLessThanOrEqual(0); }
  // 마음대로 시계: + 1시간, 긴 바늘 끌기(12 → 3, 정각에서 15분)
  await expect(p.locator("#tgsay")).toHaveText("10시 10분");
  await p.locator('[data-g="add:60"]').click(); await expect(p.locator("#tgsay")).toHaveText("11시 10분");
  const b = (await p.locator("#tgfig .tgclock").boundingBox())!, x = b.x + b.width / 2, y = b.y + b.height / 2, r = b.width * 0.24;
  await p.mouse.move(x + r * 0.87, y - r * 0.5); await p.mouse.down(); await p.mouse.move(x + r, y, { steps: 4 }); await p.mouse.up();
  await expect(p.locator("#tgsay")).toHaveText("11시 15분");
  // 끝까지 배우면 포인트, 두 번째에는 없어요
  await p.waitForTimeout(100);
  await p.locator('[data-g="step:1"]').click(); await expect(p.locator(".tcgain")).toContainText("+15P");
  await p.locator('[data-g="list"]').click(); await expect(p.locator(".tcprog")).toContainText(`${n} / ${n}`);
  await p.locator(".tgl").last().click(); await p.locator('[data-g="step:1"]').click();
  await expect(p.locator("#tgm h2")).toContainText("다 배웠어요"); await expect(p.locator(".tcgain")).toHaveCount(0);
  // 퀴즈 → 그만하면 다시 안내 목록 → ✕ 는 주제 고르기
  await p.locator('[data-g="quiz"]').click(); await expect(p.locator(".psubj")).toContainText("시계 읽기");
  await p.locator("[data-act=quit]").first().click(); await expect(p.locator("#tgm h2")).toContainText("시계 읽기");
  await p.locator("#tgm .mx").click(); await expect(p.locator("#tgm")).toHaveCount(0); await expect(p.locator(".topics")).toBeVisible();
});

test("📅 달력: 보는 방법을 먼저 배우고, 날짜를 누르면 요일을 알려 줘요", async ({ page: p }) => {
  await p.goto(LOCAL); await enter(p, "달력왕"); await toTopics(p);
  await p.locator("[data-act=topic][data-arg=cal]").click();
  await p.locator('.tgl[data-g="open:2"]').click();
  await p.locator('#tgfig [data-g="d:24"]').click(); await expect(p.locator("#tgsay")).toHaveText("4월 24일 금요일");
  await p.locator("#tgm .mx").click(); await expect(p.locator(".tgl").first()).toBeVisible();
  await p.locator(".tgl").last().click(); const d = new Date();
  await p.locator(`#tgfig [data-g="d:${d.getDate()}"]`).click();
  await expect(p.locator("#tgsay")).toHaveText(`오늘은 ${d.getMonth() + 1}월 ${d.getDate()}일 ${"일월화수목금토"[d.getDay()]}요일`);
  // 이미 아는 친구는 바로 퀴즈로
  await p.locator("#tgm .mx").click(); await p.locator('[data-g="quiz"]').click(); await expect(p.locator(".psubj")).toContainText("달력");
});
