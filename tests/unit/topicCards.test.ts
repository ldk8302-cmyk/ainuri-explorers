import { describe, expect, test } from "vitest";
import { existsSync, readFileSync, writeFileSync } from "fs";
import { DRAWN, PEOPLE, bigPhoto, personPhoto, personPic } from "../../src/data/people";
import { FLOWERS, flowerPic } from "../../src/data/flowers";
import { ANIMALS, DINOS, DINOS_ON, DINO_READY, PETS, PETS_ON, PET_READY, PLANTS, LANDS, SEAS, SEA_KINDS, animalPic, dinoPic, petPic, plantPic } from "../../src/data/nature";
import { FLOWER_MORE } from "../../src/data/tellMore";
import { LAND_STORY } from "../../src/data/landStory";
import { PLACE_STORY } from "../../src/data/placeStory";
import { HIDE, HOST, LAST, MID, MORE, PAL, READY, nextSay } from "../../src/data/topicStage";
import { ALL_CARDS, capAsk, capSay, cardQuiz, cardSay, CARD_DONE, doneSay, goodSay, HELLO, hookQ, introSay, landSay, MART_STEP, nameSay, NO_SAY, objSay, placeSay, TABS } from "../../src/ui/topicCards";
import { canSay, optText } from "../../src/ui/play";
import { PLACES, placePic } from "../../src/data/places";
import { COUNTRIES, FLAG_NEAR, flagPic, landPic } from "../../src/data/countries";
import { GOODS, MONEY, RECEIPT_INFO } from "../../src/data/money";
import { change, slip } from "../../src/quiz/moneyq";
import { PHOTO_KEYS, themeQ, themesOf } from "../../src/quiz/themes";
import { finish, validate, voiceOf } from "../../src/quiz";
import { smartHint } from "../../src/quiz/hint";
import { voiceHash } from "../../src/core/speech";
import { josa } from "../../src/core/hangul";
import { GROUPS, REG } from "../../src/data/regions";

/** 위인 · 꽃에서 읽어 주는 모든 글. 녹음 새로 만들기: TOPIC_OUT=t.json npx vitest run topicCards → scripts/voice/story_ko.py t.json … */
function corpus() {
  const S = new Set<string>(Object.values(HELLO));
  for (const p of PEOPLE) { for (const t of [introSay(p), ...(DRAWN.includes(p.k) ? [objSay(p)] : []), doneSay(p), ...p.did, ...p.quiz.flatMap((q) => [q[0], q[1], ...q[2].split("|")])]) S.add(t); }
  S.add(NO_SAY);
  // 🎭 무대에서 짝꿍과 안내 친구가 하는 말 · 사진첩 다음 카드 예고(그림을 기다리는 공룡 · 종류까지)
  for (const t of [HIDE, LAST, ...MID, MORE, READY]) S.add(t);
  for (const x of [...ALL_CARDS, ...DINOS, ...PETS]) S.add(nextSay(x.name));
  for (const f of ALL_CARDS) for (const t of cardSay(f)) S.add(t);
  // 아직 그림을 기다리는 공룡 · 종류도 녹음은 미리 해 둬요(그림만 넣으면 열려요)
  for (const x of [...DINOS, ...PETS]) for (const t of [...cardSay({ ...x, tell: x.look }), `${josa(x.name, "을/를")} 찾아봐요`, `${x.look} 누구일까요?`, x.name]) S.add(t);
  S.add(CARD_DONE);
  for (const c of COUNTRIES) { for (const t of landSay(c)) S.add(t); S.add(LAND_STORY[c.k].cap); }
  for (const [k, L] of [["world", COUNTRIES], ["spot", PLACES]] as const) for (const x of L) for (const q of cardQuiz(k, x.k)) for (const t of [q[0], q[1], ...q[2].split("|")]) S.add(t);
  for (const m of MONEY) { S.add(nameSay(m.name)); S.add(m.tell); }
  for (const g of GOODS) S.add(goodSay(g));
  for (const x of MART_STEP) S.add(x[1]);
  for (const x of RECEIPT_INFO) S.add(x[2]);
  for (const k of PHOTO_KEYS) for (let i = 0; i < 4000; i++) { const r = themeQ(k, 1 + (i % 5)); const q = finish(r.s, r); S.add(voiceOf(q).text); if (canSay(q)) for (const o of q.opts) S.add(optText(o)); }
  return Object.fromEntries([...S].sort().map((t) => [voiceHash(t), t]));
}
describe("👑 위인 · 🌸 꽃과 식물 · 🦁 동물·공룡", () => {
  test("🎭 무대: 안내 친구 · 배경 · 짝꿍 그림이 모두 있고, 퀴즈가 있는 카드는 짝꿍이 먼저 물어봐요", () => {
    for (const k of DRAWN) expect(existsSync(`public/${bigPhoto(k)}`), k + " 크게 보는 사진").toBe(true);
    for (const [k, h] of Object.entries(HOST)) for (const f of [h.bg, h.hi, h.tell, h.ask, h.joy, h.oops, ...h.pal]) expect(existsSync("public/" + f), k + f).toBe(true);
    for (const h of Object.values(HOST)) expect(h.pal.length, h.palName).toBe(Object.keys(PAL).length);
    for (const p of PEOPLE) expect(hookQ("great", p.k), p.k).toMatch(/\?$/);
    for (const c of COUNTRIES) expect(hookQ("world", c.k), c.k).toMatch(/\?$/);
    for (const c of PLACES) expect(hookQ("spot", c.k), c.k).toMatch(/\?$/);
  });
  test("위인마다 이야기 7~8줄 · 퀴즈 3문제, 꽃 이름은 겹치지 않아요", () => {
    expect(PEOPLE.filter((p) => p.kr).length).toBe(33); expect(PEOPLE.length).toBe(64); expect(FLOWERS.length).toBe(24); expect(PLACES.filter((p) => p.kr).length).toBe(36); expect(PLACES.length).toBe(77);
    for (const L of [PEOPLE, PLACES]) { expect(new Set(L.map((x) => x.k)).size).toBe(L.length); expect(new Set(L.map((x) => x.name)).size).toBe(L.length); }
    for (const p of PLACES) expect(p.tell).not.toContain(p.name);
    for (const p of PEOPLE) {
      expect(p.did.length, p.name).toBeGreaterThanOrEqual(7); expect(p.did.length, p.name).toBeLessThanOrEqual(8); expect(new Set(p.did).size).toBe(p.did.length); expect(p.quiz.length, p.name).toBe(3);
      for (const q of p.quiz) expect(new Set([q[1], ...q[2].split("|")]).size, q[0]).toBe(3);
      for (const t of p.did) expect(t.length, t).toBeLessThanOrEqual(45);
    }
    expect(new Set(FLOWERS.map((f) => f.name)).size).toBe(24);
    for (const f of FLOWERS) { expect(f.look).not.toContain(f.name); for (const n of f.near ?? []) expect(FLOWERS.some((x) => x.k === n), n).toBe(true); }
  });
  test("🦁 동물 40 · 🐠 수중동물 66 · 🌿 식물 24 · 🐶 개와 고양이 24 · 🦖 공룡 16: 이야기가 넉넉하고 이름이 겹치지 않아요", () => {
    expect([LANDS, SEAS, PLANTS, PETS, DINOS].map((L) => L.length)).toEqual([40, 66, 24, 24, 16]); expect(LANDS.length + SEAS.length).toBe(ANIMALS.length);
    for (const [k, , n] of SEA_KINDS) expect(SEAS.filter((x) => x.kind === k).length, n).toBeGreaterThanOrEqual(k === "ice" ? 3 : 5); // 고래 · 상어 · 문어는 여러 종류
    for (const L of [ANIMALS, PLANTS, PETS, DINOS] as { k: string; name: string; look: string; more: string[]; near?: string[]; easy?: boolean }[][]) {
      expect(new Set(L.map((x) => x.k)).size).toBe(L.length); expect(new Set(L.map((x) => x.name)).size).toBe(L.length); expect(L.filter((x) => x.easy).length).toBeGreaterThanOrEqual(8);
      for (const x of L) { expect(x.look, x.name).not.toContain(x.name); expect(x.more.length, x.name).toBeGreaterThanOrEqual(2); for (const n of x.near ?? []) expect(L.some((y) => y.k === n), n).toBe(true); }
    }
  });
  test("유명한 곳 · 나라 · 꽃 이야기도 빠짐없이 넉넉하고, 한 줄은 45자까지예요", () => {
    for (const [L, M, n] of [[FLOWERS, FLOWER_MORE, 2]] as const) { expect(Object.keys(M).sort()).toEqual(L.map((x) => x.k).sort()); for (const k in M) expect(M[k].length, k).toBeGreaterThanOrEqual(n); }
    const all = ALL_CARDS.flatMap((c) => [c.tell, ...c.more]);
    for (const t of all) { expect(t.length, t).toBeLessThanOrEqual(45); expect(t).toMatch(/[.!?]$/); }
    for (const c of ALL_CARDS) expect(new Set([c.tell, ...c.more]).size, c.name).toBe(1 + c.more.length);
  });
  test("문제는 늘 올바르고, 힌트에 정답이 없고, 과목 연습 · 탐험 지도에는 섞이지 않아요", () => {
    for (const k of PHOTO_KEYS) {
      const keys = new Set<string>();
      for (let i = 0; i < 1500; i++) {
        const r = themeQ(k, 1 + (i % 5)), q = finish(r.s, r);
        expect(validate(q), q.t + q.sub).toBeNull(); keys.add(q.key);
        if (["t:fname", "t:gface", "t:gwho", "t:flook", "t:pname", "t:ptell", "t:pwhere", ...["l", "z", "o", "b", "d"].flatMap((c) => [`t:${c}name`, `t:${c}look`])].includes(q.t)) expect(smartHint(q), q.t).not.toContain(q.ans);
      }
      expect(keys.size, k).toBeGreaterThan(k === "world-weather" ? 30 : 40);
      for (const s of ["h", "m", "e", "s", "a"] as const) expect(themesOf(s)).not.toContain(k);
      // 주제 버튼(카드) 또는 카드 안 탭의 퀴즈로 이어져요
      const [top, tab] = k.split("-"), g = GROUPS.find((x) => x.k === k)!;
      expect(g.th, k).toEqual([k]); expect(GROUPS.find((x) => x.k === top)!.cards).toBe(true); expect(!!g.hide, k).toBe(!!tab);
      if (tab) expect(TABS[top as "spot"]!.some((t) => t[0] === tab), k).toBe(true);
    }
  });
  test("🌏 나라 · 🏛️ 유명한 곳 카드: 이야기가 넉넉하고, 퀴즈 답은 하나예요", () => {
    expect(Object.keys(LAND_STORY).sort()).toEqual(COUNTRIES.map((c) => c.k).sort()); expect(Object.keys(PLACE_STORY).sort()).toEqual(PLACES.map((p) => p.k).sort());
    for (const c of COUNTRIES) {
      expect(landSay(c).length, c.name).toBe(12); expect(LAND_STORY[c.k].wow).not.toContain(c.name); expect(cardQuiz("world", c.k)[0][0]).toBe(capAsk(c.name));
      const s = LAND_STORY[c.k]; for (const t of [c.feat, capSay(c), s.eat, s.wild, s.fun, s.wow]) expect(t.length, t).toBeLessThanOrEqual(48);
    }
    for (const p of PLACES) { expect(placeSay(p.k).length, p.name).toBe(5); for (const t of placeSay(p.k)) expect(t.length, t).toBeLessThanOrEqual(45); }
    for (const [k, L] of [["world", COUNTRIES], ["spot", PLACES]] as const) for (const x of L) for (let i = 0; i < 20; i++) {
      const Q = cardQuiz(k, x.k); expect(Q.length, x.name).toBeGreaterThanOrEqual(2); for (const q of Q) expect(new Set([q[1], ...q[2].split("|")]).size, q[0]).toBe(3);
    }
  });
  test("모든 카드에 진짜 사진이 있고, 출처와 허가가 적혀 있어요", () => {
    const doc = existsSync("docs/photos.md") ? readFileSync("docs/photos.md", "utf8") : "";
    for (const u of [...PEOPLE.flatMap((p) => [personPic(p.k), personPhoto(p.k)]), ...FLOWERS.map((f) => flowerPic(f.k)), ...ANIMALS.map((a) => animalPic(a.k)), ...PLANTS.map((a) => plantPic(a.k)), ...PETS_ON.map((a) => petPic(a.k)), ...PLACES.map((p) => placePic(p.k)), ...COUNTRIES.flatMap((c) => ["", "-eat", "-see"].map((x) => landPic(c.k + x)))]) { expect(existsSync("public/" + u), u).toBe(true); expect(doc, u).toContain("`" + u + "`"); }
    for (const [R, L] of [[PET_READY, PETS_ON], [DINO_READY, DINOS_ON]] as const) expect(L.length).toBe(R.length);
    for (const k of DINO_READY) expect(existsSync("public/" + dinoPic(k)), k).toBe(true);
    for (const m of MONEY) for (const b of ["", "b"]) expect(existsSync(`public/art/money/${m.v}${b}.webp`), String(m.v)).toBe(true); // 출처: docs/money.md
  });
  test("🌏 나라 문제: 보기에 답이 둘 있지 않아요(같은 인사말 · 같은 돈 · 닮은 국기)", () => {
    const by = (n: string) => COUNTRIES.find((c) => c.name === n)!;
    for (const c of COUNTRIES) { expect(existsSync("public/" + flagPic(c.k)), c.k).toBe(true); for (const t of [c.feat, c.flag]) expect(t).not.toContain(c.name); }
    for (let i = 0; i < 6000; i++) {
      const q = themeQ("world", 1 + (i % 5)), rest = q.opts.filter((o) => o !== q.ans);
      if (q.t === "t:whwho") for (const o of rest) expect(by(o).hello).not.toBe(by(q.ans).hello);
      if (q.t === "t:wmwho") for (const o of rest) expect(by(o).money).not.toBe(by(q.ans).money);
      if (q.t === "t:wflag") for (const o of rest) expect(FLAG_NEAR.some((g) => g.includes(by(o).k) && g.includes(by(q.ans).k)), q.ans + o).toBe(false);
    }
  });
  test("💰 돈 문제: 거스름돈 · 합계가 맞고, 돈과 상관없는 문제는 없어요", () => {
    for (let i = 0; i < 500; i++) { const s = slip(2 + (i % 2)); expect(s.items.reduce((a, [g, n]) => a + g[2] * n, 0)).toBe(s.total); expect(s.paid).toBeGreaterThan(s.total); }
    for (const n of [500, 1500, 12600, 67810]) expect(change(n).reduce((a, b) => a + b, 0)).toBe(n);
    for (let i = 0; i < 3000; i++) { const q = themeQ("shop", 1 + (i % 5)); expect(q.sub + (q.big ?? ""), q.t).toMatch(/돈|원|얼마|물건|영수증|동전|지폐|합계|값/); expect(q.t).toMatch(/^t:[mr]/); }
  });
  test("읽어 주는 글은 모두 녹음이 있어요", () => {
    const M = corpus();
    if (process.env.TOPIC_OUT) { writeFileSync(process.env.TOPIC_OUT, JSON.stringify(M)); return; }
    // 주제 카드는 학습방에서만 읽어요: 학습방 목소리(voice/st)에 모두 있어야 해요
    const st = new Set<string>(JSON.parse(readFileSync("public/voice/st/index.json", "utf8")));
    for (const h in M) { expect(st.has(h), M[h]).toBe(true); expect(existsSync(`public/voice/st/${h}.mp3`), M[h]).toBe(true); }
  });
});
