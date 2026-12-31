import { test, expect, type Page } from "@playwright/test";
import { LOCAL, enter, openBook } from "./helpers";

/** 🌊 「바다야, 안녕!」(파랑새반 3권): 파랑새반 코드 또는 ?preview=on 에서만 보이고, 어느 화면에서도 그림 · 한글 · 영어가 잘리지 않아요 */
const SIZES = [
  { n: "phone-portrait", w: 360, h: 740 }, { n: "phone-land", w: 740, h: 360 },
  { n: "phone2-portrait", w: 390, h: 844 }, { n: "phone2-land", w: 844, h: 390 },
  { n: "tablet-portrait", w: 768, h: 1024 }, { n: "tablet-land", w: 1024, h: 768 },
];
const shelf = async (p: Page) => { await p.locator("[data-act=stories]").first().click(); await expect(p.locator(".shelf")).toBeVisible(); };
/** 그림 · 글 · 버튼이 화면 안에 다 보이는지(글 칸은 스크롤하면 끝까지 보여요) */
const fits = (p: Page) => p.evaluate(() => {
  const vw = innerWidth, vh = innerHeight, out: string[] = [];
  const art = document.querySelector<HTMLElement>("#bigv .bv-art svg, .reader .sart svg");
  const box = document.querySelector<HTMLElement>("#bvtext, .stextw");
  const ko = document.querySelector<HTMLElement>("#stext"), en = document.querySelector<HTMLElement>("#stextEn");
  const r = (e: Element | null) => e?.getBoundingClientRect();
  for (const [n, e] of [["그림", art], ["글 칸", box]] as const) { const b = r(e); if (!b || b.width < 40 || b.height < 30) { out.push(n + " 없음"); continue; } if (b.left < -1 || b.right > vw + 1 || b.top < -1 || b.bottom > vh + 1) out.push(`${n} 화면 밖 ${Math.round(b.left)},${Math.round(b.top)},${Math.round(b.right)},${Math.round(b.bottom)}`); }
  const a = r(art), t = r(box);
  if (a && t && !(a.bottom <= t.top + 1 || a.right <= t.left + 1 || t.bottom <= a.top + 1 || t.right <= a.left + 1)) out.push("글이 그림을 가려요");
  if (!ko || !en) out.push("한글/영어 없음");
  if (box) { box.scrollTop = box.scrollHeight; const eb = r(en)!, bb = r(box)!; if (eb.bottom > bb.bottom + 2) out.push("영어 끝이 잘려요"); box.scrollTop = 0; const kb = r(ko)!; if (kb.top < bb.top - 2) out.push("한글 위가 잘려요"); }
  if (document.documentElement.scrollWidth > vw + 1) out.push("가로로 넘쳐요");
  for (const s of ["prev", "next"]) { const b = r(document.querySelector(`[data-s="${s}"]`)); if (!b || b.bottom > vh + 1 || b.right > vw + 1) out.push(s + " 버튼이 안 보여요"); }
  return out;
});

test("🔒 파랑새반이 아니면(미리 보기 주소도 없으면) 바다 이야기는 보이지 않아요", async ({ page: p }, info) => {
  test.skip(info.project.name !== "w390", "한 번만");
  await p.goto(LOCAL); await enter(p, "바다");
  await expect(p.locator("[data-act=stories]").first()).toContainText("/ 22");
  await shelf(p);
  await expect(p.locator('#storym [data-ks~="ocean"], [data-s="o:ocean"]')).toHaveCount(0);
  await expect(p.locator(".shelf")).not.toContainText("파랑새반 이야기");
});

test("🌊 바다 이야기: 휴대폰 · 태블릿, 세로 · 가로 모두 잘리지 않고 끝까지 읽고 퀴즈까지", async ({ browser }, info) => {
  test.skip(info.project.name !== "w390", "한 번만");
  test.setTimeout(240_000);
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const p = await ctx.newPage(); p.setDefaultTimeout(8000);
  // 시험용 브라우저는 전체 화면이 되면 크기를 바꿀 수 없어서, 전체 화면 요청만 끄고 확인해요
  await p.addInitScript(() => { for (const P of [Element.prototype, HTMLElement.prototype] as any[]) { Object.defineProperty(P, "requestFullscreen", { value: undefined, configurable: true }); Object.defineProperty(P, "webkitRequestFullscreen", { value: undefined, configurable: true }); } });
  await p.goto(LOCAL + "?preview=on"); await enter(p, "바다");
  await expect(p.locator("[data-act=stories]").first()).toContainText("/ 27");
  await shelf(p);
  await expect(p.locator(".shelfh")).toHaveText([/푸언니 이야기/, /파랑새반 이야기/, /세계 명작/, /전래동화/]);
  await p.screenshot({ path: "shots/ocean/shelf.png" });
  await openBook(p, "ocean");
  await expect(p.locator("#bigv")).toBeVisible();
  await expect(p.locator("#stext")).toHaveText("결이와 새봄이는 쌍둥이예요. 하지만 얼굴은 완전히 달라요!");
  await expect(p.locator("#stextEn")).toHaveText("Gyeol and Saebom are twins. But they look very different!");
  // 그림 설명(대체 텍스트)
  await expect(p.locator("#bigv .bv-art svg[role=img]").first()).toHaveAttribute("aria-label", /결이와 새봄이/);
  // 가장 긴 24쪽 마지막 화면까지 옮겨 가서 모든 크기 확인(크게 보기 · 작게 보기)
  const st = () => p.evaluate(() => (window as any).__story?.() ?? null);
  void st;
  const go = async (n: number) => { for (let i = 0; i < n; i++) await p.locator('[data-s="next"]').click({ force: true }); };
  const sizes: string[] = [];
  for (const at of [0, 127]) {
    if (at) { await go(127); await expect(p.locator("#stext")).toHaveText("그날 밤, 셋은 꿈속에서 다시 바다로 풍덩 뛰어들었어요."); }
    for (const big of [true, false]) {
      if (!big && (await p.locator('[data-s="small"]').count())) await p.locator('[data-s="small"]').click();
      for (const s of SIZES) {
        await p.setViewportSize({ width: s.w, height: s.h }); await p.waitForTimeout(250);
        const bad = await fits(p); if (bad.length) sizes.push(`${at + 1}화면 ${big ? "크게" : "작게"} ${s.n}: ${bad.join(", ")}`);
        await p.screenshot({ path: `shots/ocean/${at + 1}-${big ? "big" : "small"}-${s.n}.png` });
      }
      await p.setViewportSize({ width: 390, height: 844 });
      if (!big) await p.locator('[data-s="big"]').click();
    }
  }
  expect(sizes).toEqual([]);
  // 앞 쪽 버튼
  await p.locator('[data-s="prev"]').click();
  await expect(p.locator("#stext")).not.toHaveText("그날 밤, 셋은 꿈속에서 다시 바다로 풍덩 뛰어들었어요.");
  await go(1);
  // 퀴즈 5개: 틀린 답은 아니라고, 맞는 답은 맞다고
  await p.locator('[data-s="next"]').click();
  const ans = ["An octopus (문어)", "Sea turtle (바다거북)", "In a net (그물)", "Gyeol (결이)", "An orca (범고래)"];
  for (let i = 0; i < 5; i++) {
    await expect(p.locator(".squiz h2")).toContainText(`질문 ${i + 1}/5`);
    if (i === 1) { await p.locator(".sopt", { hasNotText: ans[i].split(" (")[0] }).first().click(); await expect(p.locator(".sopt.no")).toHaveCount(1); await expect(p.locator(".sopt.yes")).toHaveCount(0); }
    await p.locator(".sopt", { hasText: ans[i].split(" (")[0] }).click(); await expect(p.locator(".sopt.yes")).toHaveCount(1);
    await expect(p.locator(".squiz h2, .sdone h2").first()).not.toContainText(`질문 ${i + 1}/5`, { timeout: 8000 });
  }
  await expect(p.locator(".sdone")).toContainText("질문 5개 중 4개");
  await expect(p.locator('.sstars img[alt="⭐"]')).toHaveCount(2); await expect(p.locator(".sstars")).toContainText("☆"); // 4/5 → 별 2개(3개 만점)
  await p.screenshot({ path: "shots/ocean/done.png" });
  await p.locator('.sdone [data-s="x"]').click();
  await expect(p.locator("#storym .sbox")).toHaveCount(0);
  // ?preview=off 로 다시 숨겨요
  await p.goto(LOCAL + "?preview=off"); await shelf(p);
  await expect(p.locator('#storym [data-ks~="ocean"], [data-s="o:ocean"]')).toHaveCount(0);
  await ctx.close();
});
