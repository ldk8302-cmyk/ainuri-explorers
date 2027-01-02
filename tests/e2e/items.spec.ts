import { expect, test, type Page } from "@playwright/test";
import { enter, LOCAL, noHorizontalOverflow, subj } from "./helpers";

const me = (p: Page) => p.evaluate(() => { const k = (window as any).__kk; return k.st.P[k.st.me]; });
const rich = (p: Page) => p.evaluate(() => { const k = (window as any).__kk; Object.assign(k.st.P[k.st.me], { pt: 9000, pg: 60, lo: 60 }); k.render(); });

test.describe("2단계: 일러스트·아이템", () => {
  test("문제·화면의 이모지가 Fluent 일러스트로 보여요(깨진 그림 없음)", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "그림친구");
    await subj(p, "h");
    await p.evaluate(() => (window as any).__kk.demo("h", 1, "pic"));
    const img = p.locator(".plate img.emo");
    await expect(img).toHaveCount(1);
    await expect.poll(() => img.evaluate((e: HTMLImageElement) => e.complete && e.naturalWidth > 0)).toBe(true);
    await p.locator("[data-act=quit]").click();
    // 홈 화면의 모든 이모지 그림이 잘 불러와져요
    await p.waitForTimeout(500);
    const broken = await p.evaluate(() => [...document.querySelectorAll("img.emo")].filter((e) => !(e as HTMLImageElement).complete || (e as HTMLImageElement).naturalWidth === 0).map((e) => (e as HTMLImageElement).alt));
    expect(broken).toEqual([]);
    expect(await p.locator("img.emo").count()).toBeGreaterThan(5);
  });

  test("모자를 쓰면 왕관을 벗고, 왕관을 쓰면 머리를 누르는 모자를 벗어요", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "왕관친구", "f");
    await rich(p);
    await p.locator(".tabs [data-arg=shop]").click();
    await p.locator("[data-act=cat][data-arg='4']").click();
    await p.locator("[data-act=preview][data-arg=a_crown]").click();
    await p.locator("[data-act=buy]").click();
    expect((await me(p)).eq.cr).toBe("a_crown");
    await p.locator("[data-act=preview][data-arg=t_cap]").click();
    await p.locator("[data-act=buy]").click();
    let eq = (await me(p)).eq;
    expect(eq.ht).toBe("t_cap"); expect(eq.cr).toBeUndefined();
    // 머리띠는 왕관과 같이 쓸 수 있어요
    await p.locator("[data-act=preview][data-arg=t_bunny]").click();
    await p.locator("[data-act=buy]").click();
    await p.locator("[data-act=preview][data-arg=a_crown]").click();
    await p.locator("[data-act=wear]").click();
    eq = (await me(p)).eq;
    expect(eq.ht).toBe("t_bunny"); expect(eq.cr).toBe("a_crown");
  });

  test("동물 친구: 코로 8가지를 묶음으로 보여 주고, 데려오면 놀이터에 나와요", async ({ page: p }) => {
    await p.goto(LOCAL); await enter(p, "코로친구", "m"); await rich(p);
    await p.locator(".tabs [data-arg=shop]").click(); await p.locator("[data-act=cat][data-arg='7']").click();
    await expect(p.locator("h3.subcat").first()).toContainText("코로");
    await expect(p.locator("[data-act=preview][data-arg^=e_ko]")).toHaveCount(8);
    await p.locator("[data-act=preview][data-arg=e_ko1]").click();
    await expect(p.locator(".shopstage .petwrap svg.pet image")).toHaveAttribute("href", "art/stickers/r1.webp");
    await p.locator("[data-act=buy]").click(); await noHorizontalOverflow(p);
    await p.locator(".tabs [data-arg=home]").click();
    await p.locator("[data-act=petpoke]").dispatchEvent("click"); await expect(p.locator("body")).toContainText("코로: 야옹!");
  });
  test("동물 친구·배경·세트: 사고 입으면 놀이터에 보이고 반짝여요", async ({ page: p }) => {
    await p.goto(LOCAL);
    await enter(p, "세트친구", "m");
    await rich(p);
    await p.locator(".tabs [data-arg=shop]").click();
    await p.locator("[data-act=cat][data-arg='7']").click();
    await p.locator("[data-act=preview][data-arg=e_puppy]").click();
    await expect(p.locator(".shopstage .petwrap svg.pet")).toBeVisible();
    await p.locator("[data-act=buy]").click();
    await p.locator("[data-act=cat][data-arg='8']").click();
    await p.locator("[data-act=preview][data-arg=g_space]").click();
    await p.locator("[data-act=buy]").click();
    // 세트: 하나씩 사서 세트 입기
    await p.locator("[data-act=cat][data-arg='9']").click();
    await noHorizontalOverflow(p);
    for (const id of ["o_dino", "t_dino", "d_dino"]) {
      await p.locator(`.setcard [data-act=preview][data-arg=${id}]`).first().click();
      await p.locator(id === "d_dino" ? "[data-act=claim]" : "[data-act=buy]").click(); // 공룡 장난감은 새싹 섬 보물(도전 선물)
    }
    await p.locator("[data-act=previewSet][data-arg=dino]").click();
    await p.locator("[data-act=wearSet][data-arg=dino]").click();
    await p.locator("[data-act=tab][data-arg=home]").click();
    await expect(p.locator(".stage.alive.hasbg svg.scene")).toHaveCount(1);
    await expect(p.locator(".stage.alive .aura")).toHaveCount(1);
    await expect(p.locator("#sbub")).toHaveText("크아앙! 공룡 세트 완성!");
    await p.locator(".petwrap").click({ force: true });
    await expect(p.locator("#sbub")).toContainText("멍멍");
    await noHorizontalOverflow(p);
  });
});

/** 아이템 모아 보기(검수용) → shots/items/ */
test("아이템 모아 보기 이미지", async ({ page: p }, info) => {
  test.skip(info.project.name !== "w390", "한 번만 만들어요");
  test.setTimeout(120000);
  await p.setViewportSize({ width: 1200, height: 800 });
  await p.goto(LOCAL); await p.waitForFunction(() => (window as any).__kk?.art); // 앱은 boot.ts 가 이어서 불러와요
  const n = await p.evaluate(() => {
    const k = (window as any).__kk.art;
    const cell = (html: string, name: string) => `<div style="display:inline-block;width:150px;text-align:center;font:13px sans-serif;margin:4px;vertical-align:top">${html}<div>${name}</div></div>`;
    const groups: [string, string[]][] = [["머리", ["hs", "hc"]], ["옷", ["ot"]], ["얼굴", ["fs", "ey", "mo"]], ["메이크업", ["bl", "lp", "sd", "sp"]], ["악세사리", ["ht", "pn", "cr", "ac"]], ["신발가방", ["sh", "bg", "cp"]], ["인형", ["dl"]], ["동물배경", ["pe", "sc"]]];
    const sheets: [string, string][] = groups.map(([g, sl]) => [g, k.ITEMS.filter((i: any) => sl.includes(i.slot)).map((i: any) => {
      const look = (gd: string) => { const l = { ...k.BASE[gd] }; k.applyItem(l, i); return l; };
      const h = i.slot === "pe" ? `<div style="display:inline-block">${k.av(look("m"), { size: 70 })}${k.pet(i.v, 40)}</div>` : i.slot === "sc" ? k.stageHtml(look("f"), false, 90, "stage small") : k.av(look("m"), { size: 70 }) + k.av(look("f"), { size: 70 });
      return cell(h, `${i.name} ${i.price}P`);
    }).join("")]);
    const hats = k.ITEMS.filter((i: any) => i.slot === "ht" || i.slot === "cr");
    const hairs = ["short", "bob", "long", "pig", "bun", "pony", "curly", "spike", "wave"];
    sheets.push(["모자x머리", hats.map((h: any) => `<div style="white-space:nowrap">${hairs.map((hs) => { const l = { ...k.BASE.f, hs }; k.applyItem(l, h); return k.av(l, { size: 64, vb: "6 -14 88 88" }); }).join("")}<span style="font:13px sans-serif">${h.name}</span></div>`).join("")]);
    sheets.push(["세트", k.SETS.map((s: any) => { const a = { ...k.BASE.m }, b = { ...k.BASE.f }; s.items.forEach((id: string) => { k.applyItem(a, k.IT[id]); k.applyItem(b, k.IT[id]); }); return cell(k.av(a, { size: 70, aura: true }) + k.av(b, { size: 70, aura: true }), s.name); }).join("")]);
    (window as any).__sheets = sheets;
    return sheets.length;
  });
  for (let g = 0; g < n; g++) {
    const name = await p.evaluate((g) => { const [nm, html] = (window as any).__sheets[g]; document.body.innerHTML = `<div id="sh" style="background:#fff;padding:8px;width:1180px">${html}</div>`; return nm; }, g);
    await p.locator("#sh").screenshot({ path: `shots/items/${String(g + 1).padStart(2, "0")}-${name}.png`, animations: "disabled" });
  }
});
test("기본 옷은 상점 옷 칸 맨 위에서 언제든 골라 입어요", async ({ page: p }, ti) => {
  await p.goto(LOCAL); await enter(p, "기본옷");
  await p.locator("[data-act=tab][data-arg=shop]").first().click();
  await p.locator("[data-act=cat]").getByText("옷", { exact: true }).click();
  const g = await p.evaluate(() => { const k = (window as any).__kk; return k.st.P[k.st.me].g; });
  const [mine, other] = g === "f" ? ["o_basef", "o_basem"] : ["o_basem", "o_basef"];
  await expect(p.locator(`.item[data-arg=${mine}]`)).toContainText("착용 중");
  await p.locator(`.item[data-arg=${other}]`).click();
  await p.locator(`[data-act=wear][data-arg=${other}]`).click();
  await expect(p.locator(`.item[data-arg=${other}]`)).toContainText("착용 중");
  await expect(p.locator(`.item[data-arg=${mine}]`)).toContainText("내 것");
  await p.waitForTimeout(500); await p.screenshot({ path: `shots/items/${ti.project.name}-basic.png` });
  await p.locator(`.item[data-arg=${mine}]`).click();
  await p.locator(`[data-act=wear][data-arg=${mine}]`).click();
  await expect(p.locator(".pvbar")).toContainText("입고 있어요");
});

test("🏅 도전 선물: 책을 읽으면 포인트 없이 받고, 아직이면 무엇을 하면 되는지 알려 줘요", async ({ page: p }) => {
  await p.goto(LOCAL); await enter(p, "선물친구");
  await p.evaluate(() => { const k = (window as any).__kk; Object.assign(k.st.P[k.st.me], { pt: 5, bk: { jungle: 3 } }); k.render(); });
  await p.locator(".tabs [data-arg=shop]").click(); await p.locator(".cats .giftb").click();
  await expect(p.locator(".giftc")).toHaveCount(7);
  await p.locator(".item[data-arg=o_general]").click();
  await expect(p.locator(".lockmsg")).toContainText("위인 15명을 만나면"); await expect(p.locator(".waygo")).toContainText("위인");
  await p.locator(".item[data-arg=d_pu_wave]").click(); await p.locator("[data-act=claim]").click();
  await expect(p.locator(".item[data-arg=d_pu_wave]")).toContainText("착용 중");
  const m = await me(p); expect(m.own).toEqual(["d_pu_wave"]); expect(m.pt).toBe(5);
  await noHorizontalOverflow(p);
});

test("👟 신발 · 가방 · 망토는 따로 묶여 있고, 저마다 쉬운 것부터 차례로 나와요", async ({ page: p }) => {
  await p.goto(LOCAL); await enter(p, "정리왕");
  await p.locator(".tabs [data-act=tab][data-arg=shop]").click(); await p.getByText("신발·가방").first().click();
  await expect(p.locator(".subcat")).toHaveText([/신발/, /가방/, /망토/]);
  await expect(p.locator(".lockh")).toHaveCount(0);
  for (const [n, id] of [[0, "s_"], [1, "b_"], [2, "k_"]] as const) {
    const ids = await p.locator(".g3").nth(n).locator(".item").evaluateAll((L) => L.map((e) => (e as HTMLElement).dataset.arg!));
    expect(ids.length).toBeGreaterThan(2); expect(ids.every((x) => x.startsWith(id)), ids.join()).toBe(true);
  }
  await p.locator('.item[data-arg="s_rocket"]').click(); await expect(p.locator(".shopstage")).toContainText("별 45개"); // 받는 길은 누르면 나와요
  await noHorizontalOverflow(p);
});

test("👓 상점에서 모자 · 안경 · 핀을 차례로 누르면 함께 써 봐요", async ({ page: p }) => {
  await p.goto(LOCAL); await enter(p, "안경친구");
  await p.locator(".tabs [data-act=tab][data-arg=shop]").click(); await p.getByText("악세사리").first().click();
  for (const id of ["t_bunny", "a_glass", "p_star"]) await p.locator(`.item[data-arg=${id}]`).click();
  const st = p.locator(".shopstage .stagewrap");
  await expect(st.locator('image[href*="t_bunny"]')).toHaveCount(1); await expect(st.locator('image[href*="a_glass"]')).toHaveCount(1); await expect(st.locator('image[href*="p_star"]')).toHaveCount(1);
  await p.screenshot({ path: "shots/items/together.png" });
  await p.locator("[data-act=tryOff]").click(); await expect(st.locator('image[href*="a_glass"]')).toHaveCount(0);
  await noHorizontalOverflow(p);
});

test("🏷️ 홈 이름표는 신발을 가리지 않아요", async ({ page: p }) => {
  await p.goto(LOCAL); await enter(p, "신발보기");
  for (const s of ["", "s_rocket", "s_red"]) {
    await p.evaluate((id) => { const k = (window as any).__kk, me = k.st.P[k.st.me]; if (id) { me.own.push(id); me.eq.sh = id; } k.render(); }, s);
    await p.locator(".v-home .stage.alive").waitFor();
    const r = await p.evaluate(() => {
      const av = document.querySelector(".v-home .stage.alive svg.av") as SVGSVGElement, m = av.getScreenCTM()!, rb = document.querySelector(".v-home .ribbon")!.getBoundingClientRect(), st = document.querySelector(".v-home .stage.alive")!.getBoundingClientRect();
      return { shoe: m.d * 120.2 + m.f, top: rb.top, frame: st.bottom };
    });
    expect(r.shoe).toBeLessThan(r.top + 1); expect(r.top).toBeLessThan(r.frame + 6); // 신발 아래에, 틀에는 걸쳐요
  }
  await p.screenshot({ path: `shots/ribbon-${test.info().project.name}.png` });
});
