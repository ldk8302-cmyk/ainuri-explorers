import { palAt } from "../../src/art/avatar";
import { palBox } from "../../src/art/shopPics";
import { describe, expect, test } from "vitest";
import { BASE, keepTries, HERO_OPEN, BASICS, CATS, conflicts, equip, IT, ITEMS, packEq, packId, RETIRED, SETS, tierOf, wornSets } from "../../src/data/items";
import { PETS, sceneBody } from "../../src/art/extras";
import { blank, lookOf, lookWith, normalize, owns } from "../../src/game/player";
import { av } from "../../src/art/avatar";
import { itemCond } from "../../src/game/unlock";
import { WORN_FIT } from "../../src/art/shopPics";
import { existsSync, readFileSync } from "node:fs";

describe("아이템", () => {
  test("모든 아이템은 꾸미기 분류 중 하나에 들어 있고 id가 겹치지 않아요", () => {
    const slots = new Set(CATS.flatMap((c) => c[1]));
    expect(ITEMS.filter((i) => !slots.has(i.slot)).map((i) => i.id)).toEqual([]);
    expect(new Set(ITEMS.map((i) => i.id)).size).toBe(ITEMS.length);
  });
  test("예전 아이템 id 72개가 모두 그대로 있어요(기존 기록 호환)", () => {
    const old = ["h_short", "h_bob", "h_long", "h_pig", "h_bun", "h_pony", "h_curly", "h_spike", "c_black", "c_brown", "c_pink", "c_blue", "c_gold", "c_purple", "c_red", "c_mint", "o_tee", "o_dino", "o_car", "o_robot", "o_ball", "o_sport", "o_hood", "o_rain", "o_bear", "o_dress", "o_heart", "o_flower", "o_gown", "o_ice", "o_star", "m_blush", "m_lip", "m_shadow", "m_shpink", "m_shblue", "m_glitter", "t_cap", "t_magic", "t_straw", "t_grad", "p_ribbon", "p_flower", "p_star", "p_heart", "p_bfly", "p_berry", "p_rainbow", "a_glass", "a_sun", "a_heart", "a_crown", "b_pack", "b_bag", "s_white", "s_red", "s_blue", "s_pink", "s_boot", "k_red", "k_blue", "k_purple", "d_bear", "d_bunny", "d_uni", "d_robot", "d_dino", "d_car", "d_fairy", "d_princess", "d_cat", "d_rocket"];
    expect(old.filter((id) => !IT[id])).toEqual([]);
    expect(ITEMS.length).toBe(HERO_OPEN ? 239 : 227); // Pu언니 인형 13가지 · 코로 동물 친구 8가지 · 새 옷 34벌 + 새 모양 39벌 · 새 신발 7 · 새 가방 7 · 새 모자 8
    expect(ITEMS.filter((i) => i.ss).length).toBe(7);
  });
  test("세트 아이템은 모두 있는 아이템이고, 세트를 다 입으면 세트로 인식돼요", () => {
    for (const s of SETS) {
      for (const id of s.items) expect(IT[id], `${s.name}: ${id}`).toBeTruthy();
      const eq: Record<string, string> = {};
      for (const id of s.items) equip(eq, IT[id]);
      expect(wornSets(eq).map((x) => x.id)).toContain(s.id);
    }
  });
  test("옷은 모두 상점 그림과 입은 그림이 있어요", () => {
    for (const i of ITEMS.filter((x) => x.slot === "ot")) {
      expect(existsSync(`public/art/items/it-shop-${i.id}.webp`), i.id).toBe(true);
      expect(existsSync(`public/art/wear/wr-${i.id}.webp`), i.id).toBe(true);
      expect(WORN_FIT[i.id], i.id).toBeTruthy();
    }
  });
  test("기본 옷은 처음부터 누구나 골라 입고, 저장했다 불러와도 그대로예요", () => {
    for (const g of ["m", "f"] as const) for (const b of BASICS) {
      const p = { ...blank("x"), n: "테스트", g, own: ["o_gown"], eq: { ot: "o_gown" } as Record<string, string> };
      expect(owns(p, b.id)).toBe(true);
      equip(p.eq, b);
      const q = normalize("x", JSON.parse(JSON.stringify(p)));
      expect(q.eq.ot).toBe(b.id); expect(q.own).toEqual(["o_gown"]);
      expect(av(lookOf(q))).toContain(`wr-o_base_${b.id.slice(-1)}.webp`);
      expect(b.id).toMatch(/^[a-z]_[a-z]+$/); // 서버(Apps Script)가 받아 주는 모양
    }
  });
  test("☁️ 입고 데리고 있는 아이템은 모두 서버에 다녀와도 그대로예요(Pu언니 인형 · 코로도)", () => {
    const gs = readFileSync("apps-script-code.gs", "utf8"), re = new RegExp(/typeof d\.eq\[k\] === 'string' && \/(.+?)\/\.test\(d\.eq\[k\]\)/.exec(gs)![1]);
    const all = [...ITEMS, ...BASICS];
    expect(new Set(all.map((i) => packId(i.id))).size).toBe(all.length); // 서로 겹치지 않아요
    for (const i of all.filter((x) => !RETIRED.has(x.id))) {
      const sent = packEq({ [i.slot]: i.id });
      expect(sent[i.slot], i.id).toMatch(re);
      expect(normalize("x", { ...blank("x"), n: "테스트", own: [i.id], eq: sent }).eq, i.id).toEqual({ [i.slot]: i.id });
    }
  });
  test("🧣 망토는 옷 위 · 머리 밑에 두르고, 손가방은 상점 그림을 손에 들어요", () => {
    const p = blank("망토"); p.own = ["o_tee", "k_red", "b_bag"]; p.eq = { ot: "o_tee", cp: "k_red", bg: "b_bag" };
    const h = av(lookOf(p)), at = (x: string) => { const i = h.indexOf(x); expect(i, x).toBeGreaterThan(0); return i; };
    expect(at("wear/k_red")).toBeGreaterThan(at("wr-o_tee")); expect(at('class="eyes"')).toBeGreaterThan(at("wear/k_red"));
    // 가방: 망토를 두르면 손이 망토 속에 있으니 옷 위 · 망토 밑(망토 위에 붕 떠 보이지 않게 — 사용자 요청), 망토가 없으면 옷 위에 들어요
    expect(at("it-shop-b_bag")).toBeGreaterThan(at("wr-o_tee")); expect(at("it-shop-b_bag")).toBeLessThan(at("wear/k_red")); expect(h.split("it-shop-b_bag").length).toBe(2);
    delete (p.eq as Record<string, string>).cp; const g = av(lookOf(p)); expect(g.indexOf("it-shop-b_bag")).toBeGreaterThan(g.indexOf("wr-o_tee")); expect(g.split("it-shop-b_bag").length).toBe(2);
  });
  test("👓 안경은 모자 · 핀과 함께 써 봐요(써 보기에서도 앞에 쓴 것이 남아요)", () => {
    for (const h of ITEMS.filter((x) => x.slot === "ht" || x.slot === "pn")) for (const g of ITEMS.filter((x) => x.slot === "ac")) {
      expect(keepTries([], h.id, g.id), h.name).toEqual([h.id]); expect(keepTries([], g.id, h.id)).toEqual([g.id]);
      const eq: Record<string, string> = {}; equip(eq, h); equip(eq, g); expect(eq[h.slot]).toBe(h.id); expect(eq.ac).toBe(g.id);
    }
    expect(keepTries(["a_glass"], "t_cap", "t_magic")).toEqual(["a_glass"]); // 모자끼리는 바꿔 쓰기
    expect(keepTries(["a_glass"], "t_cap", "t_cap")).toEqual(["a_glass"]); // 또 누르면 그것만 벗기
    expect(keepTries(["a_glass"], "t_cap", "a_crown")).toEqual(["a_glass"]); // 모자와 왕관은 같이 못 써요
  });
  test("👟👜🎩 신발 · 손가방 · 모자는 모두 상점 그림과 신은 · 든 그림이 있어요", () => {
    for (const i of ITEMS.filter((x) => ["sh", "bg", "ht"].includes(x.slot) && !RETIRED.has(x.id))) {
      expect(existsSync(`public/art/items/it-shop-${i.id}.webp`), i.id).toBe(true);
      const p = blank("신발"); p.own = [i.id]; p.eq = { [i.slot]: i.id };
      expect(av(lookOf(p)), i.name).toContain(i.slot !== "bg" ? `wear/${i.id}.webp` : `it-shop-${i.id}.webp`);
    }
  });
  test("인형은 캐릭터 오른쪽 아래에 있어요", () => {
    for (const ot of ITEMS.filter((x) => x.slot === "ot")) {
      const s = av(lookOf({ ...blank("x"), n: "테스트", g: "f", own: [ot.id, "d_bear"], eq: { ot: ot.id, dl: "d_bear" } }));
      const m = s.match(/it-shop-d_bear\.webp" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)"/)!;
      const V = s.match(/viewBox="([^"]+)"/)![1].split(" ").map(Number);
      expect(+m[1], ot.id).toBeGreaterThan(60);
      const [bx, by, bw, bh] = palBox("dl", "bear"), z = +m[3]; // 그림 여백을 뺀 진짜 그림 자리
      expect(+m[1] + (bx + bw) * z, ot.id).toBeLessThanOrEqual(V[0] + V[2]);
      expect(+m[2] + (by + bh) * z, ot.id).toBeLessThanOrEqual(V[1] + V[3]);
    }
  });
  test("🐾🧸 동물 친구와 인형은 같은 크기 · 같은 바닥에 좌우 대칭으로 서 있어요", () => {
    const seen = (slot: "dl" | "pe", v: string, cx: number) => { const q = palAt(slot, v, cx, 119.5), b = palBox(slot, v); expect(b, v).toBeTruthy(); return { mid: q.x + (b[0] + b[2] / 2) * q.z, foot: q.y + (b[1] + b[3]) * q.z, w: b[2] * q.z, h: b[3] * q.z }; };
    for (const d of ITEMS.filter((i) => i.slot === "dl")) for (const e of ITEMS.filter((i) => i.slot === "pe")) {
      const D = seen("dl", d.v, 91), E = seen("pe", e.v, 9);
      expect(D.mid + E.mid, d.id + e.id).toBeCloseTo(100, 1); expect(D.foot).toBeCloseTo(E.foot, 1);
      for (const x of [D, E]) { expect(x.w).toBeLessThan(34.1); expect(x.h).toBeLessThan(35.1); expect(x.w > 33.9 || x.h > 34.9, d.id + e.id).toBe(true); }
    }
  });
  test("등급이 한쪽에 쏠리지 않아요: 치마 · 겉옷 · 인형도 처음부터 살 수 있는 것이 있고, 등급과 열리는 단계가 맞아요", () => {
    for (const i of ITEMS.filter((x) => !x.ss)) expect([["", "reg:0", "reg:1", "reg:2"], ["reg:3", "ch:0"], ["ch:1", "ch:2"]][tierOf(i) - 1], i.name).toContain(itemCond(i));
    const groups: [string, (i: (typeof ITEMS)[number]) => boolean][] = [["치마", (i) => i.slot === "ot" && ["dress", "gown", "fairy", "hanbok"].includes(i.v.t)], ["겉옷·운동복", (i) => i.slot === "ot" && ["hoodie", "sport"].includes(i.v.t)], ["인형", (i) => i.slot === "dl"]];
    for (const [n, f] of groups) {
      const L = ITEMS.filter((i) => !i.ss && f(i));
      expect(L.filter((i) => tierOf(i) === 1).length / L.length, n + " 기본").toBeGreaterThanOrEqual(0.25);
      expect(L.filter((i) => itemCond(i) === "").length, n + " 처음부터").toBeGreaterThanOrEqual(3);
    }
  });
  test("펫·배경 그림이 모두 있어요", () => {
    for (const i of ITEMS.filter((x) => x.slot === "pe" && !x.id.startsWith("e_ko"))) expect(PETS[i.v], i.id).toBeTruthy();
    for (const i of ITEMS.filter((x) => x.slot === "sc")) expect(sceneBody(i.v), i.id).not.toBe("");
  });
  test("등급: 가격에 따라 기본·특별·전설", () => {
    expect(tierOf(IT.h_short)).toBe(1);
    expect(tierOf(IT.o_rain)).toBe(2);
    expect(tierOf(IT.o_gown)).toBe(3);
  });
  test("왕관과 머리를 누르는 모자는 같이 쓰지 않아요(머리띠는 괜찮아요)", () => {
    const eq: Record<string, string> = { cr: "a_crown" };
    equip(eq, IT.t_cap);
    expect(eq).toEqual({ ht: "t_cap" });
    equip(eq, IT.a_crown);
    expect(eq).toEqual({ cr: "a_crown" });
    equip(eq, IT.t_bunny);
    expect(eq).toEqual({ cr: "a_crown", ht: "t_bunny" });
    expect(conflicts(IT.a_crown, { ht: "t_bunny" })).toEqual([]);
  });
  test("미리 입어 보기는 같이 못 쓰는 것을 벗기고 보여 줘요", () => {
    const p = { ...blank("x"), n: "테스트", g: "f" as const, own: ["t_helmet", "a_crown"], eq: { ht: "t_helmet" } };
    expect(lookOf(p, "a_crown").ht).toBeUndefined();
    expect(lookOf(p, "a_crown").cr).toBe(1);
    expect(lookWith(p, []).ht).toBe("helmet");
    expect(p.eq).toEqual({ ht: "t_helmet" }); // 원래 기록은 그대로
  });
  test("모든 아이템을 남/여 캐릭터에 입혀도 그림이 만들어져요", () => {
    for (const g of ["m", "f"] as const) for (const i of ITEMS) {
      const p = { ...blank("x"), n: "테스트", g, own: [i.id], eq: { [i.slot]: i.id } };
      const s = av(lookOf(p));
      expect(s.startsWith("<svg"), i.id).toBe(true);
      expect(s).not.toContain("undefined");
      expect(s).not.toContain("NaN");
    }
  });
});

describe("코로 동물 친구", () => {
  test("코로 8가지는 동물 친구 칸에 있고, 코로 스티커 그림과 이름을 그대로 써요", async () => {
    const { shopPicUrl, petUrl } = await import("../../src/art/shopPics");
    const { STK_BY } = await import("../../src/data/stickers");
    const fs = await import("node:fs");
    const ko = ITEMS.filter((i) => i.id.startsWith("e_ko"));
    expect(ko.length).toBe(8);
    ko.forEach((i, k) => {
      expect(i.slot).toBe("pe"); expect(i.name).toBe(STK_BY[`r${k + 1}`][2]);
      expect(petUrl(i.v)).toBe(shopPicUrl(i.id)); expect(fs.existsSync("public/" + shopPicUrl(i.id)), i.id).toBe(true);
    });
  });
});

describe("39단계: Pu언니 인형", () => {
  test("Pu언니 13가지는 인형 칸에 있고, 모두 그림이 있어요", async () => {
    const { shopPicUrl } = await import("../../src/art/shopPics");
    const fs = await import("node:fs");
    const pu = ITEMS.filter((i) => i.id.startsWith("d_pu_"));
    expect(pu.length).toBe(13);
    for (const i of pu) {
      expect(i.slot).toBe("dl");
      const u = shopPicUrl(i.id);
      expect(u, i.id).toMatch(/^art\/chars\/ch-pu-/);
      expect(fs.existsSync("public/" + u), u).toBe(true);
    }
  });
});

describe("39단계: 그린 스티커", () => {
  test("스티커 126장 모두 그림이 있고, Pu언니 기본 4장 + 등급 9장", async () => {
    const { STK, stkPic, tierOf: st } = await import("../../src/data/stickers");
    const fs = await import("node:fs");
    for (const s of STK) {
      const m = stkPic(s[0]).match(/src="([^"]+)"/);
      expect(m, s[0]).toBeTruthy();
      expect(fs.existsSync("public/" + m![1]), m![1]).toBe(true);
    }
    // 40단계: Pu언니 기본 4장(일반) + 등급 9장(특별 4 · 희귀 3 · 레어 1 · 전설 1)
    const pu = STK.filter((s) => s[3] === "pu");
    expect(pu.length).toBe(4);
    for (const s of pu) expect(st(s[0])).toBe(0);
    const tiers = STK.filter((s) => s[2].includes("Pu언니")).map((s) => st(s[0]));
    expect(tiers.length).toBe(13);
    expect([1, 2, 3, 4].map((t) => tiers.filter((x) => x === t).length)).toEqual([4, 3, 1, 1]);
  });
  test("41단계: 코로 스티커 8장 — 기본 4장(일반) + 등급 4장(특별 2 · 희귀 1 · 레어 1), 그림 있음", async () => {
    const { STK, stkPic, tierOf: st } = await import("../../src/data/stickers");
    const ko = STK.filter((s) => s[2].includes("코로"));
    expect(ko.map((s) => s[0])).toEqual(["r1", "r2", "r3", "r4", "r5", "r6", "r7", "r8"]);
    expect(ko.filter((s) => s[3] === "ko").length).toBe(4);
    expect([0, 1, 2, 3, 4].map((t) => ko.filter((s) => st(s[0]) === t).length)).toEqual([4, 2, 1, 1, 0]);
    for (const s of ko) expect(stkPic(s[0])).toContain(`art/stickers/${s[0]}.webp`);
    expect(STK.length).toBeLessThanOrEqual(300); // 서버 저장 한도(rewards.test.ts 의 LIVE)
  });
});

describe("🤿 스쿠버 세트", () => {
  const w = (...ids: string[]) => { const eq: Record<string, string> = {}; ids.forEach((id) => equip(eq, IT[id])); return eq; };
  test("잠수복 · 마스크 · 오리발을 모두 입으면 세트가 돼요", () => { expect(wornSets(w("o_scuba", "a_scuba", "s_fins")).map((s) => s.id)).toContain("scuba"); });
  test("고글은 모든 모자와 함께 써요 · 얼굴을 덮는 헬멧에서는 숨대롱만 빼고 마스크만 보여요", () => {
    for (const h of ["t_helmet", "t_dino", "t_cap"]) for (const a of ["a_scuba", "a_ski", "a_swim"]) expect(w(a, h)).toMatchObject({ ht: h, ac: a });
    const src = (h: string) => av({ ...BASE.f, ac: "scuba", ht: IT[h].v } as never);
    expect(src("t_helmet")).toContain("art/wear/a_scubain.webp"); expect(src("t_cap")).toContain("art/wear/a_scuba.webp");
  });
});
