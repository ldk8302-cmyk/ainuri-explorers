import { describe, expect, test } from "vitest";
import { GEN, finish } from "../../src/quiz";
import type { Subj } from "../../src/quiz/types";

/** 영어 글자가 그려진 이모지(한글·수학 문제에 나오면 어색해요) */
const LATIN_EMOJI = /[🆚🆗🆕🆒🆓🆙🆘🆑🆎🅰🅱🅾🅿🔤🔠🔡🔝🔛🔜🔚🔙🏧📅📆🗓™©®ℹ]/u;
const text = (s: string) => s.replace(/<[^>]*>/g, " ");

describe("문제 그림 규칙", () => {
  for (const s of ["h", "m", "s", "a"] as Subj[]) {
    test(`${s}: 영어 글자·영어 이모지가 없어요`, () => {
      const bad = new Set<string>();
      for (let d = 1; d <= 5; d++) for (let i = 0; i < 1500; i++) {
        const q = finish(s, GEN[s](d));
        const all = [q.big, q.sub, ...q.opts, q.voice || ""].map(text).join(" ");
        if (/[A-Za-z]/.test(all) || LATIN_EMOJI.test(all)) bad.add(`${q.t}: ${all.slice(0, 80)}`);
      }
      expect([...bad].slice(0, 10)).toEqual([]);
    });
  }
  test("영어 문제도 영어 이모지 그림은 쓰지 않아요", () => {
    const bad = new Set<string>();
    for (let d = 1; d <= 5; d++) for (let i = 0; i < 1500; i++) {
      const q = finish("e", GEN.e(d));
      if (LATIN_EMOJI.test(q.big)) bad.add(q.t);
    }
    expect([...bad]).toEqual([]);
  });
});

import { W } from "../../src/quiz/hangul";
test("그림이 정답을 미리 알려 주지 않아요 (그림 이름 맞히기 유형 제외)", () => {
  const map = new Map(W.map(([e, w]) => [w, e.replace(/️/g, "")]));
  // 그림 자체를 보고 답하는 유형은 제외
  const PIC = new Set(["pic", "first", "sil", "fill", "cnts", "scr", "diff", "epic", "efirst", "sound", "sen", "cmpw", "apic", "shome"]);
  const bad = new Set<string>();
  for (const s of ["h", "m", "e", "s", "a"] as Subj[]) for (let d = 1; d <= 5; d++) for (let i = 0; i < 1500; i++) {
    const q = finish(s, GEN[s](d));
    if (PIC.has(q.t) || q.big.startsWith("<")) continue;
    const b = q.big.replace(/️/g, "");
    for (const [w, e] of map) {
      const hit = q.ans === w || q.ans.endsWith(" " + w) || q.ans.startsWith(w + " ") || q.ans.startsWith(w + "을") || q.ans.startsWith(w + "를");
      if (hit && b.includes(e)) bad.add(`${s}:${q.t} ${q.big} → ${q.ans}`);
    }
  }
  expect([...bad]).toEqual([]);
});

import { pickVoice } from "../../src/core/speech";
test("목소리 고르기: 또렷한 여성 음성을 먼저, 남성 음성은 뒤로", () => {
  const V = [{ name: "Microsoft InJoon - Korean", lang: "ko-KR" }, { name: "Microsoft SunHi Online (Natural) - Korean", lang: "ko-KR" }, { name: "Yuna", lang: "ko-KR" }, { name: "Daniel", lang: "en-GB" }, { name: "Samantha", lang: "en-US" }];
  // 자연스러운(Natural) 온라인 음성이 있으면 그것부터, 없으면 Yuna
  expect(pickVoice(V, "ko-KR")?.name).toContain("SunHi");
  expect(pickVoice(V.filter((v) => !v.name.includes("SunHi")), "ko-KR")?.name).toBe("Yuna");
  expect(pickVoice(V, "en-US")?.name).toBe("Samantha");
  expect(pickVoice([{ name: "x", lang: "fr-FR" }], "ko-KR")).toBeUndefined();
  // 안드로이드 구글 음성: 여성(ism)·온라인(network)을 먼저, 남성(jun) 뒤로
  const A = [{ name: "ko-kr-x-jun-network", lang: "ko-KR" }, { name: "ko-kr-x-ism-local", lang: "ko-KR" }, { name: "ko-kr-x-ism-network", lang: "ko-KR" }];
  expect(pickVoice(A, "ko-KR")?.name).toBe("ko-kr-x-ism-network");
  // 아이폰: 고품질(Premium/향상됨) Yuna를 기본 Yuna보다 먼저
  const I = [{ name: "Yuna", lang: "ko-KR" }, { name: "Yuna (Premium)", lang: "ko-KR" }, { name: "Yuna (향상됨)", lang: "ko-KR" }];
  expect(pickVoice(I, "ko-KR")?.name).toBe("Yuna (Premium)");
  // 장난감 같은 음성은 빼요
  expect(pickVoice([{ name: "Zarvox", lang: "en-US" }, { name: "Samantha", lang: "en-US" }], "en-US")?.name).toBe("Samantha");
});
