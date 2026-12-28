import { test, expect, type Page } from "@playwright/test";
import { LOCAL, SERVER, enter } from "./helpers";
// @ts-ignore
import { makeGas } from "../gas-mock.cjs";

/** 🧚 세계 명작 「피터 팬」(미리 보기 ?preview=on): 19쪽 88화면 · 퀴즈 5개 · 글이 그림을 가리지 않아요 · 🔒 반 친구 이름은 파랑새반에서만 */
const NAMES = /채빈|채은|지아|로운|시우|주환|Chaebin|Chae-eun|Jia|Roun|Siwoo|Juhwan/;
const ALL = 88;
/** 지금 화면에 있는 글 · 그림 설명 · 이름표 모두 */
const seen = (p: Page) => p.evaluate(() => { const m = document.querySelector("#storym")!; return m.textContent + " " + [...m.querySelectorAll("[aria-label],[alt],[title]")].map((e) => ["aria-label", "alt", "title"].map((a) => e.getAttribute(a) || "").join(" ")).join(" "); });

for (const [nm, w, h] of [["휴대폰 세로", 390, 844], ["휴대폰 가로", 844, 390], ["태블릿 세로", 820, 1180], ["태블릿 가로", 1180, 820]] as const) {
  test(`🧚 피터 팬 ${nm}: 표지부터 퀴즈까지, 글이 그림을 가리지 않고 실제 이름이 없어요`, async ({ page: p }) => {
    test.setTimeout(240_000); p.setDefaultTimeout(10000);
    const bad: string[] = []; p.on("response", (r) => { if (r.status() >= 400 && /art\//.test(r.url())) bad.push(r.url()); });
    const shot = (n: string) => (process.env.SHOTS ? p.screenshot({ path: `${process.env.SHOTS}/pp-${w}-${n}.png` }) : null);
    await p.setViewportSize({ width: w, height: h }); await p.goto(LOCAL + "?preview=on"); await enter(p, "명작");
    await p.locator("[data-act=stories]").first().click(); await shot("shelf");
    await p.locator('[data-s="o:peterpan"]').click(); await expect(p.locator("#sresume")).toBeVisible(); await p.waitForTimeout(500); await shot("cover");
    await p.locator("#sresume .srfirst").click();
    const next = p.locator('#storym [data-s="next"]');
    for (let i = 0; i < ALL; i++) {
      const r = await p.evaluate(() => {
        const a = document.querySelector(".bv-art svg, .sart svg")!.getBoundingClientRect(), t = document.querySelector("#bvtext, #stextw") as HTMLElement, tr = t.getBoundingClientRect(), en = document.querySelector("#stextEn")!.getBoundingClientRect();
        return { cover: !(tr.right <= a.left + 1 || tr.left >= a.right - 1 || tr.bottom <= a.top + 1 || tr.top >= a.bottom - 1), fit: en.bottom <= tr.bottom + 1 || t.scrollHeight > t.clientHeight };
      });
      expect(r, `${nm} ${i}`).toEqual({ cover: false, fit: true });
      expect(await seen(p), `${nm} ${i}`).not.toMatch(NAMES);
      if ([0, 41, 48, 74].includes(i)) { await p.waitForTimeout(500); await shot("p" + i); }
      await next.click();
    }
    let q = 0;
    for (const a of ["His shadow", "An acorn button", "The crocodile", "They clapped.", "In spring"]) { await p.waitForTimeout(500); await shot("q" + ++q); await p.locator("#storym button", { hasText: a }).first().click(); await p.waitForTimeout(2600); }
    await expect(p.locator(".sdone")).toBeVisible({ timeout: 15000 }); await expect(p.locator(".sdone")).toContainText("5개를 한 번에");
    expect(bad).toEqual([]);
  });
}

for (const [code, blue] of [["blue", true], ["sun2027", false]] as const) {
  test(`🔒 피터 팬 ${blue ? "파랑새반" : "다른 반"}: 작게 보기까지 ${blue ? "친구 이름이 나와요" : "이름이 하나도 없어요"}`, async ({ page: p }, info) => {
    test.skip(info.project.name !== "w390", "한 번만 실행"); test.setTimeout(240_000);
    const gas = makeGas("blue"); Object.assign(gas.props, { CLASS_NAME: "파랑새반", CLASSES: "해님반=sun2027" });
    await p.route("https://mock.sheet.test/**", async (route) => {
      const req = route.request();
      if (req.method() !== "GET") { gas.post(req.postData() || ""); return route.fulfill({ status: 200, contentType: "application/json", body: "{}" }); }
      const u = new URL(req.url()), all: any = {}; u.searchParams.forEach((v, k) => { if (k !== "k" && k !== "t") all[k] = v; });
      return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(gas.get(u.searchParams.get("k") || "", all)) });
    });
    await p.goto(SERVER + "?preview=on"); await p.evaluate(() => localStorage.setItem("kk-bk", "s")); // 작게 보기(동그라미 그림이 보여요)
    await p.locator("#cc").fill(code); await p.locator("[data-act=setCode]").click(); await enter(p, "서윤", "f");
    await p.locator("[data-act=stories]").first().click(); await p.locator('[data-s="o:peterpan"]').click(); await p.locator("#sresume .srfirst").click();
    await expect(p.locator("#storym .reader .spop")).toBeVisible();
    let text = "";
    for (let i = 0; i < ALL; i++) { text += await seen(p); if (i < ALL - 1) await p.locator('#storym [data-s="next"]').click(); }
    if (blue) for (const n of ["인어 채빈이가 말했어요", "Jia the mermaid", "선원 로운이가", "선원 시우가", "Juhwan the sailor", "채은이가 침대에", "로운이가 나무통에"]) expect(text).toContain(n);
    else { expect(text).not.toMatch(NAMES); for (const n of ["분홍 인어가 말했어요", "꼬마 선원들이 말했어요", "한 아이가 침대에"]) expect(text).toContain(n); }
  });
}
