import { afterEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
const cls = vi.hoisted(() => ({ blue: false }));
vi.mock("../../src/store", async (o) => ({ ...(await o<typeof import("../../src/store")>()), isBlueClass: () => cls.blue }));
import { STORIES, storyFor } from "../../src/data/stories";
import { TALE_SCENES, taleArt } from "../../src/art/tales";
import { CLASSIC_ALT, CLASSIC_ALT_CLS } from "../../src/data/classics";
import { voiceHash } from "../../src/core/speech";

/** 🔒 세계 명작 칸은 누구나 볼 수 있어요 → 반 친구 이름은 파랑새반에서만 보여요 */
const NAMES = /채빈|채은|지아|로운|시우|주환|하율|소민|하린|윤식|Chaebin|Chae-?eun|\bJia\b|Roun\b|Siwoo|Juhwan|Hayul|Somin|Harin|Yunsik/;
const raw = JSON.parse(readFileSync("scripts/story/peterpan.json", "utf8"));
const L: { ko: string; en: string; cut: string; circle: string; public_ko?: string; public_en?: string }[] = raw.pages.flatMap((p: any) => p.lines);
const B = STORIES.find((s) => s.k === "peterpan")!;
afterEach(() => { cls.blue = false; });

describe("🧚 피터 팬", () => {
  it("19쪽 · 글 88화면 · 그림 52장, 글은 원고 그대로예요(공개용 · 파랑새반)", () => {
    expect(raw.pages.length).toBe(19); expect(B.pages.length).toBe(88); expect(new Set(B.pages.map((p, i) => p[3] + B.cuts!.join("")[i])).size).toBe(52);
    const pub = storyFor(B, false), blue = storyFor(B, true);
    expect(pub.pages.map((p) => [p[0], p[2]])).toEqual(L.map((l) => [l.public_ko ?? l.ko, l.public_en ?? l.en]));
    expect(blue.pages.map((p) => [p[0], p[2]])).toEqual(L.map((l) => [l.ko, l.en]));
    expect(blue.pages.map((p) => [p[1], p[3]])).toEqual(pub.pages.map((p) => [p[1], p[3]]));
    expect(pub.pages.map((p) => p[1])).toEqual(L.map((l) => l.circle.replace(/^(roun|siwoo|juhwan)2$/, "$13"))); // 선원 세 친구는 이 책에서만 새 얼굴
    expect(L.filter((l) => l.public_ko).length).toBe(9);
    expect(B.quiz.map((q) => [q.q, q.opts, q.a])).toEqual(raw.quiz.map((q: any) => [q.q, q.opts, q.a]));
  });
  it("🔒 공개 화면: 글 · 퀴즈 · 동그라미 이름표 · 그림 설명 어디에도 실제 이름이 없어요", () => {
    const v = storyFor(B, false);
    for (const t of [v.title, v.en, ...v.pages.flatMap((p) => [p[0], p[2]]), ...v.quiz.flatMap((q) => [q.q, ...q.opts]), ...Object.values(v.pub!)]) expect(t).not.toMatch(NAMES);
    for (const k of ["chaebin2", "jia2", "roun3", "siwoo3", "juhwan3", "chaeeun"]) expect(v.pub![k], k).toBeTruthy(); // 까메오 여섯 명의 이름표를 모두 바꿔요
    expect(JSON.stringify(CLASSIC_ALT.peterpan)).not.toMatch(NAMES);
    TALE_SCENES.peterpan.forEach((s, i) => ["", ...Object.keys(s.alts || {})].forEach((c) => expect(taleArt("peterpan", i, 300, "book", c)).not.toMatch(NAMES)));
  });
  it("🐦 파랑새반: 이름이 나오는 글과 그림 설명으로 바뀌어요", () => {
    cls.blue = true;
    expect(Object.keys(CLASSIC_ALT_CLS.peterpan)).toEqual(["8", "8b", "9b", "10c", "13c", "14d"]);
    expect(taleArt("peterpan", 8)).toContain("인어 채빈이가"); expect(taleArt("peterpan", 14, 300, "book", "d")).toContain("로운이가");
    expect(storyFor(B, true).pub).toBeUndefined(); expect(storyFor(B, true)).toBe(storyFor(B, true));
  });
  it("🔒 명작 · 전래동화 칸의 다른 책에도 반 친구 이름이 없어요(cls 로 나눠 두지 않은 글)", () => {
    for (const s of STORIES.filter((x) => x.cat === "world" || x.cat === "korea")) for (const p of s.pages) { expect(p[0], s.k).not.toMatch(NAMES); expect(p[2], s.k).not.toMatch(NAMES); }
  });
  it("두 가지 글 모두 한국어 · 영어 녹음과 낱말 시간표가 있어요", () => {
    const J = (f: string) => JSON.parse(readFileSync(f, "utf8")), ko = new Set<string>(J("public/voice/ko/index.json")), en = new Set<string>(J("public/voice/index.json")), tm = J("public/voice/tm.json");
    for (const blue of [false, true]) for (const p of storyFor(B, blue).pages) for (const [t, S] of [[p[0], ko], [p[2], en]] as const) { const h = voiceHash(t); expect(S.has(h), t).toBe(true); expect(tm[h]?.length, t).toBe(t.split(/\s+/).length); }
  });
});
