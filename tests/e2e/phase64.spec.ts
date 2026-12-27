import { test, expect, type Page } from "@playwright/test";
import { LOCAL, enter, subj, toLearn, quizNow } from "./helpers";

const rs = (p: Page) => p.locator("#ratext").innerText();
const fast = (p: Page) => p.addInitScript(() => {
  // 시험에서는 녹음을 바로 끝난 것으로 해요
  localStorage.setItem("kk-vo", "1"); (window as any).__played = 0; (HTMLMediaElement.prototype as any).play = function () { if (/voice\//.test(this.src)) (window as any).__played++; setTimeout(() => { this.onplaying?.(new Event("playing")); this.onended?.(new Event("ended")); this.dispatchEvent(new Event("ended")); }, 60); return Promise.resolve(); };
});

test("국어 단계 고르기: 이름과 다섯 단계 제목", async ({ page: p }) => {
  await p.goto(LOCAL); await enter(p, "국어반"); await toLearn(p);
  await p.locator('[data-act=lvpick][data-arg="h"]').first().click();
  await expect(p.locator("#lvm h2")).toHaveText("국어");
  const t = await p.locator("#lvm .lvt").allInnerTexts();
  ["자음 모음", "단어", "문장", "읽기, 듣기, 쓰기", "말하기"].forEach((x, i) => expect(t[i]).toContain(x));
});

test("5단계 말하기: 문장 → 먼저 큰소리로 읽기 → 맞는지 듣기 → 다음, 열 개면 해냈어요", async ({ page: p }) => {
  await fast(p);
  await p.goto(LOCAL); await enter(p, "말하기반"); await toLearn(p);
  await p.locator('[data-act=lvpick][data-arg="h"]').first().click();
  await p.waitForTimeout(300); await p.evaluate(() => { (window as any).__played = 0; }); // "국어 단계를 골라요" 안내(녹음)는 세지 않아요
  await p.locator('[data-act=lvGo][data-arg="h:5"]').click(); await p.waitForTimeout(300); await p.evaluate(() => { (window as any).__played = 0; }); /* 수업 첫인사도 세지 않아요 */ await quizNow(p);
  await expect(p.locator("#readm .rask")).toContainText("먼저 큰소리로 읽어 보세요");
  const n = () => p.evaluate(() => (window as any).__played as number);
  await p.waitForTimeout(1500); const before = await n(); expect(before).toBeLessThanOrEqual(1); // 안내 한 마디뿐, 문장은 읽어 주지 않아요
  if (process.env.SHOT) await p.screenshot({ path: "shots/topics/speak-1.png" });
  await expect(p.locator("#readm .opt, #readm [data-act=hint]")).toHaveCount(0); // 정답 고르기·힌트가 없어요
  const seen = new Set<string>();
  for (let i = 0; i < 10; i++) {
    const s = await rs(p); seen.add(s);
    if (i) { const k = await n(); await p.waitForTimeout(400); expect(await n(), "저절로 읽지 않아요").toBe(k); }
    const k0 = await n(); await p.locator("#racheck").click(); await expect.poll(n).toBeGreaterThan(k0);
    await expect(p.locator("#rask")).toContainText("맞게 읽었나요", { timeout: 20_000 });
    // 그림·문장·버튼이 모두 한 화면 안에 있어요
    const nb = (await p.locator("#ranext").boundingBox())!, vh = p.viewportSize()!.height;
    expect(nb.y + nb.height, s).toBeLessThanOrEqual(vh);
    expect(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await p.locator("#ranext").click();
    if (i < 9) await expect.poll(() => rs(p)).not.toBe(s);
  }
  expect(seen.size).toBe(10);
  await expect(p.locator("#readm")).toContainText("문장 10개를 큰소리로 읽었어요");
  await expect(p.locator("#readm")).toContainText("5단계");
  await p.locator('[data-r="more"]').click(); await expect(p.locator("#ratext")).toBeVisible();
  await p.locator('[data-r="x"]').first().click(); await expect(p.locator("#readm")).toHaveCount(0);
  await expect(p.locator("#lvm h2")).toHaveText("국어"); // 중간에 닫으면 단계 고르기로
});

test("5단계 말하기: 듣지 않고 막 넘기면 별이 차지 않아요", async ({ page: p }) => {
  await p.goto(LOCAL); await enter(p, "빨리빨리"); await toLearn(p);
  await p.locator('[data-act=lvpick][data-arg="h"]').first().click();
  await p.locator('[data-act=lvGo][data-arg="h:5"]').click(); await quizNow(p);
  for (let i = 0; i < 12; i++) await p.locator("#ranext").click();
  await expect(p.locator("#ratext")).toBeVisible();
  await expect(p.locator("#rastars i.on")).toHaveCount(0);
});

test("그만하기: 과목 문제는 그 과목의 단계 고르기로 돌아가요(1~5단계 · 섞어서 · 코딩)", async ({ page: p }) => {
  await p.goto(LOCAL); await enter(p, "그만반");
  for (const [s, lv, name] of [["m", 3, "수학"], ["e", 0, "영어"], ["c", 0, "코딩"]] as const) {
    await toLearn(p);
    await subj(p, s, lv);
    await expect(p.locator(".card.play")).toBeVisible();
    await p.locator("[data-act=quit]").click();
    await expect(p.locator("#lvm h2")).toHaveText(name);
    await p.locator("#lvm [data-act=lvX]").click();
    await expect(p.locator(".v-learn")).toBeVisible();
  }
});
