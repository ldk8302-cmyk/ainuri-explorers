import { describe, expect, test } from "vitest";
import { existsSync, readFileSync, writeFileSync } from "fs";
import { DRAWN, PEOPLE, personPhoto, personPic } from "../../src/data/people";
import { FLOWERS, flowerPic } from "../../src/data/flowers";
import { doneSay, introSay, nameSay, NO_SAY, objSay, OK_SAY } from "../../src/ui/topicCards";
import { canSay, optText } from "../../src/ui/play";
import { PLACES, placePic } from "../../src/data/places";
import { PHOTO_KEYS, themeQ, themesOf } from "../../src/quiz/themes";
import { finish, validate, voiceOf } from "../../src/quiz";
import { smartHint } from "../../src/quiz/hint";
import { voiceHash } from "../../src/core/speech";
import { GROUPS, REG } from "../../src/data/regions";

/** 위인 · 꽃에서 읽어 주는 모든 글. 녹음 새로 만들기: TOPIC_OUT=t.json npx vitest run topicCards → scripts/voice/story_ko.py t.json … */
function corpus() {
  const S = new Set<string>(["만나고 싶은 위인을 골라요!", "꽃을 누르면 이름을 들려줘요!", "가 보고 싶은 곳을 골라요!"]);
  for (const p of PEOPLE) { for (const t of [introSay(p), ...(DRAWN.includes(p.k) ? [objSay(p)] : []), doneSay(p), ...p.did, ...p.quiz.flatMap((q) => [q[0], q[1], ...q[2].split("|")])]) S.add(t); }
  S.add(OK_SAY); S.add(NO_SAY);
  for (const f of FLOWERS) { S.add(nameSay(f.name)); S.add(f.look); }
  for (const p of PLACES) { S.add(nameSay(p.name)); S.add(p.tell); }
  for (const k of PHOTO_KEYS) for (let i = 0; i < 4000; i++) { const r = themeQ(k, 1 + (i % 5)); const q = finish(r.s, r); S.add(voiceOf(q).text); if (canSay(q)) for (const o of q.opts) S.add(optText(o)); }
  return Object.fromEntries([...S].sort().map((t) => [voiceHash(t), t]));
}
describe("👑 위인 · 🌸 꽃 이름", () => {
  test("위인마다 한 일 4줄 · 퀴즈 3문제, 꽃 이름은 겹치지 않아요", () => {
    expect(PEOPLE.length).toBe(12); expect(FLOWERS.length).toBe(24); expect(PLACES.filter((p) => p.kr).length).toBe(12); expect(PLACES.length).toBe(24);
    for (const p of PLACES) expect(p.tell).not.toContain(p.name);
    for (const p of PEOPLE) {
      expect(p.did.length, p.name).toBe(4); expect(p.quiz.length, p.name).toBe(3);
      for (const q of p.quiz) expect(new Set([q[1], ...q[2].split("|")]).size, q[0]).toBe(3);
      for (const t of p.did) expect(t.length, t).toBeLessThanOrEqual(45);
    }
    expect(new Set(FLOWERS.map((f) => f.name)).size).toBe(24);
    for (const f of FLOWERS) { expect(f.look).not.toContain(f.name); for (const n of f.near ?? []) expect(FLOWERS.some((x) => x.k === n), n).toBe(true); }
  });
  test("문제는 늘 올바르고, 힌트에 정답이 없고, 과목 연습 · 탐험 지도에는 섞이지 않아요", () => {
    for (const k of PHOTO_KEYS) {
      const keys = new Set<string>();
      for (let i = 0; i < 1500; i++) {
        const r = themeQ(k, 1 + (i % 5)), q = finish(r.s, r);
        expect(validate(q), q.t + q.sub).toBeNull(); keys.add(q.key);
        if (["t:fname", "t:gface", "t:gwho", "t:flook", "t:pname", "t:ptell", "t:pwhere"].includes(q.t)) expect(smartHint(q), q.t).not.toContain(q.ans);
      }
      expect(keys.size).toBeGreaterThan(40);
      for (const s of ["h", "m", "e", "s", "a"] as const) expect(themesOf(s)).not.toContain(k);
      expect(REG.some((r) => r.th.includes(k))).toBe(false);
      expect(GROUPS.some((g) => g.th.includes(k) && g.cards)).toBe(true);
    }
  });
  test("모든 카드에 진짜 사진이 있고, 출처와 허가가 적혀 있어요", () => {
    const doc = existsSync("docs/photos.md") ? readFileSync("docs/photos.md", "utf8") : "";
    for (const u of [...PEOPLE.flatMap((p) => [personPic(p.k), personPhoto(p.k)]), ...FLOWERS.map((f) => flowerPic(f.k)), ...PLACES.map((p) => placePic(p.k))]) { expect(existsSync("public/" + u), u).toBe(true); expect(doc, u).toContain("`" + u + "`"); }
  });
  test("읽어 주는 글은 모두 녹음이 있어요", () => {
    const M = corpus();
    if (process.env.TOPIC_OUT) { writeFileSync(process.env.TOPIC_OUT, JSON.stringify(M)); return; }
    const have = new Set<string>(JSON.parse(readFileSync("public/voice/ko/index.json", "utf8")));
    for (const h in M) { expect(have.has(h), M[h]).toBe(true); expect(existsSync(`public/voice/ko/${h}.mp3`), M[h]).toBe(true); }
  });
});
