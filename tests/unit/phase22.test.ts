import { describe, it, expect } from "vitest";
import { SKILLS, skillOf, levelOf } from "../../src/game/skills";
import { nuriStage, nuriNext, NURI_STEPS, NURI_TREATS, growGift, CH_STORY } from "../../src/game/nuri";
import { STORIES, SEA_FB, cutAt } from "../../src/data/stories";
import { TOYS } from "../../src/art/toy";
import { BOOKS } from "../../src/art/storybook";
import { PROPS, PEOPLE, TALE_SCENES } from "../../src/art/tales";
import { PAINTED_CHARS } from "../../src/art/painted-list";
import { paintedScene } from "../../src/art/painted";
import { existsSync, readFileSync } from "fs";
const STORY_N = Number(/STORY_N = (\d+)/.exec(readFileSync("src/ui/views.ts", "utf8"))![1]);
import { TOY_EMOJI } from "../../src/art/toyEmoji";
import { CHAPTERS } from "../../src/data/regions";
import { letterSay, inAppBrowser } from "../../src/core/speech";

describe("22단계", () => {
  it("기술 묶음: 이름·조언이 있고, 대표 유형이 알맞은 기술로 묶여요", () => {
    expect(SKILLS.length).toBeGreaterThanOrEqual(30);
    for (const s of SKILLS) { expect(s.name).toBeTruthy(); expect(s.tip.length).toBeGreaterThan(10); }
    expect(skillOf("m", "lv:madd")?.k).toBe("madd");
    expect(skillOf("m", "lv:msub2")?.k).toBe("msub");
    expect(skillOf("h", "lv:hjong")?.k).toBe("hjong");
    expect(skillOf("h", "jong")?.k).toBe("hjong");
    expect(skillOf("e", "lv:eafirst")?.k).toBe("ephon");
    expect(skillOf("c", "lv:cloopm")?.k).toBe("cloop");
    expect(skillOf("m", "zzz")).toBeNull();
  });
  it("숙달 정도: 적게 풀면 시작, 최근 정답률로 잘해요/연습 중", () => {
    expect(levelOf([1, 2, "10"]).lv).toBe("new");
    expect(levelOf([9, 10, "1111111111"]).lv).toBe("good");
    expect(levelOf([1, 6, "000100"]).lv).toBe("weak");
    expect(levelOf([7, 10, "1101101011"]).lv).toBe("grow");
  });
  it("누리: 먹은 횟수에 따라 단계가 오르고 다음 단계까지 남은 양을 알려요", () => {
    expect(nuriStage(0)).toBe(0);
    expect(nuriStage(4)).toBe(1);
    expect(nuriStage(20)).toBe(2);
    expect(nuriStage(99999)).toBe(NURI_STEPS.length - 1);
    expect(nuriNext(3)).toEqual([3, 4]);
    expect(nuriNext(99999)).toBeNull();
    expect(NURI_TREATS.map((g) => g.at)).toEqual([...NURI_TREATS.map((g) => g.at)].sort((a, b) => a - b));
    expect(growGift(2)).toEqual({ tk: 1, pt: 100 });
    expect(CH_STORY.length).toBe(CHAPTERS.length);
    CH_STORY.forEach((c, i) => { expect(c.lines.length).toBe(3); expect(existsSync(`public/art/islands/is-${i + 1}.webp`)).toBe(true); });
  });
  it("책 19권(세계 명작 10 · 전래동화 9): 장면 그림이 있고, 질문마다 정답이 보기에 있어요", () => {
    // 🐦 파랑새반 이야기는 파랑새반 코드로 들어왔을 때만 보여요(맨 뒤에 따로)
    const pub = STORIES.filter((s) => s.cat !== "blue" && s.cat !== "pu" && !s.pre); // 🔒 미리 보기 책(pre)은 따로
    expect(pub.length).toBe(19);
    expect(pub.length).toBe(STORY_N);
    expect(STORIES.filter((s) => s.cat === "blue").map((s) => s.k)).toEqual(["jungle", "santa", "ocean", "dino", "ballet"]);
    expect(STORIES.filter((s) => s.cat === "pu").map((s) => s.k)).toEqual(["pu", "pu2", "pu3"]); // 🧸 푸언니 이야기(파랑새반 · 토끼반에서만)
    expect(STORIES.slice(0, 7).every((s) => s.cat === "world")).toBe(true); // 새 이야기가 맨 앞
    expect(STORIES.slice(7, 12).every((s) => s.cat === "korea")).toBe(true);
    const has = (k: string) => !!(TOYS[k] || PROPS[k] || PEOPLE[k] || PAINTED_CHARS.includes(k)); // 파랑새반 친구들은 새로 그린 그림만 있어요
    for (const s of STORIES) {
      // 27단계: 명작·옛이야기는 9~12쪽으로 끝까지, 쪽마다 장면이 한 장씩
      if (s.cat) {
        expect(s.pages.length, s.k).toBeGreaterThanOrEqual(9);
        // 33단계: 그림 한 장에 화면 여러 개(한글 한 문장 + 영어 한두 문장). 그림은 0번부터 차례대로, 빠짐없이
        const scs = s.pages.map((pg) => pg[3]);
        expect(Math.max(...scs) + 1, s.k).toBe(TALE_SCENES[s.k]?.length);
        scs.forEach((v, i) => { if (i) expect(v - scs[i - 1], s.k).toBeGreaterThanOrEqual(0); if (i) expect(v - scs[i - 1], s.k).toBeLessThanOrEqual(1); });
        expect(scs[0]).toBe(0);
        for (const sc of TALE_SCENES[s.k]) for (const i of sc.it) expect(has(i.k), i.k).toBe(true);
        const n = (t: string) => t.replace(/\s*⭐/gu, "").replace(/[“"][^”"]*[”"]/g, "Q").split(/(?<=[.!?])\s+/).filter(Boolean).length;
        // 🌊 바다 이야기는 받은 원고(최종본)를 한 글자도 바꾸지 않아서, 몇 줄만 한 문장이 더 많아요
        // 🦖 공룡 이야기도 받은 원고(최종본) 그대로예요. "쿵. 쿵. 쿵!" 같은 줄이 있어 문장 수는 세지 않고 글 길이만 봐요
        // 🏮 푸언니 마을 이야기도 받은 원고(최종본) 그대로예요. 대사 앞에 말하는 사람이 나오는 긴 줄(10 · 15쪽)이 있어 80자까지 봐요
        const more = s.k === "ocean" ? 1 : s.k === "dino" ? 9 : s.k === "pu" ? 2 : s.k === "pu2" || s.k === "pu3" ? 3 : s.k === "ballet" ? 1 : 0; // 🔵 파란 단추: 14쪽 "쿵. 쿵. 쿵!" 줄이 있어요
        for (const [t, , en] of s.pages) {
          expect(t.length, t).toBeLessThanOrEqual(s.k === "pu" || s.k === "pu2" ? 80 : 60);
          expect(n(t), t).toBeLessThanOrEqual(2 + more); expect(n(en), en).toBeLessThanOrEqual(3 + more);
        }
      }
      else expect(BOOKS[s.k], s.k).toBeTruthy();
      expect(s.pages.length).toBeGreaterThanOrEqual(4);
      for (const [t, k, , sc] of s.pages) { expect(t.length).toBeGreaterThan(5); expect(has(k) || ((s.pre || s.k === "ocean" || s.k === "pu" || s.k === "pu2" || s.k === "pu3") && has(SEA_FB[k])), k).toBe(true); if (s.cat) expect(typeof sc).toBe("number"); }
      for (const pg of s.pages) { expect(pg[2].replace(/\s*⭐/gu, ""), s.k).toMatch(/^[A-Z"“][^가-힣]+[.!?"”]$/); }
      expect(s.en).toMatch(/^[A-Z]/);
      expect(s.quiz.length).toBe(s.k === "ocean" || s.k === "dino" || s.k === "pu" || s.k === "pu2" || s.k === "pu3" || s.k === "ballet" || s.k === "rapunzel" || s.k === "snowqueen" || s.k === "patjuk" || s.k === "magpie" || s.k === "toots" || s.k === "gyeonu" || s.k === "peterpan" ? 5 : 3); // 바다 · 공룡 · 푸언니 마을 이야기는 받은 퀴즈 5개
      for (const q of s.quiz) {
        expect(q.opts).toContain(q.a);
        expect(new Set(q.opts).size).toBe(q.opts.length);
        if (q.pic) for (const o of q.opts) expect(has(o), o).toBe(true);
      }
    }
  });
  it("중간 그림(cuts): 글자 수가 글 수와 같고, 한 그림에 글이 5화면을 넘지 않아요. 그림이 없으면 원래 그림", () => {
    for (const s of STORIES.filter((x) => x.cuts)) {
      expect(s.cuts!.length).toBe(TALE_SCENES[s.k].length);
      s.cuts!.forEach((c, i) => {
        expect(c.length, `${s.k} ${i + 1}쪽`).toBe(s.pages.filter((p) => p[3] === i).length);
        expect(c).toMatch(/^[a-z]+$/); expect(c).toContain("a");
        for (const r of c.match(/(.)\1*/g)!) expect(r.length, c).toBeLessThanOrEqual(5);
      });
      expect(s.pages.map((_, i) => cutAt(s, i) || "a").join("")).toBe(s.cuts!.join(""));
    }
    const j = STORIES.find((s) => s.k === "jungle")!;
    expect(cutAt(j, 0)).toBe("b"); expect(cutAt(j, 2)).toBe("");
    expect(cutAt(STORIES[0], 3)).toBe("");
    expect(paintedScene("jungle", 0, "z")).toMatch(/jungle-p01\.webp$/);
  });
  it("그림책 그림 110가지 이상 · 퀴즈 이모지 대응표의 그림이 모두 있어요", () => {
    expect(Object.keys(TOYS).length).toBeGreaterThanOrEqual(110);
    for (const [e, k] of Object.entries(TOY_EMOJI)) expect(TOYS[k], e + "→" + k).toBeTruthy();
    expect(Object.keys(TOY_EMOJI).length).toBeGreaterThanOrEqual(100);
  });
  it("파닉스: 알파벳 한 글자는 낱말과 함께 읽어요 · 앱 안 브라우저 알아보기", () => {
    expect(letterSay("b")).toBe("B. B is for ball.");
    expect(letterSay("A")).toContain("apple");
    expect(letterSay("cat")).toBe("cat");
    expect(inAppBrowser("Mozilla/5.0 ... KAKAOTALK 10.4.5")).toBe("kakao");
    expect(inAppBrowser("Mozilla/5.0 ... NAVER(inapp; search; 1000)")).toBe("other");
    expect(inAppBrowser("Mozilla/5.0 (Linux; Android 14) Chrome/126 Mobile Safari/537.36")).toBe("");
  });
});
