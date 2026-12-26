import { expect, test } from "vitest";
import { readFileSync, writeFileSync } from "node:fs";
import { genLevel, LV_ALL } from "../../src/quiz/levels";
import { finish, GEN, voiceOf } from "../../src/quiz";
import { themeQ, THEMES } from "../../src/quiz/themes";
import { voiceHash } from "../../src/core/speech";
import { autoRead, optText } from "../../src/ui/play";

/** 🔊 학습방 문제가 읽어 주는 글(질문 · 보기)을 자주 나오는 차례로 모아요. 녹음이 없으면 기기 목소리로 읽어서 목소리가 바뀌어요.
 *  LEARN_OUT=learn.json npx vitest run learnVoice → [[글, 나온 비율, 녹음 있음]] → scripts/voice/topic_cast.py */
test("학습방 글 모으기", () => {
  const I = new Set<string>(JSON.parse(readFileSync("public/voice/ko/index.json", "utf8"))), W = new Map<string, number>(), N = process.env.LEARN_OUT ? 4000 : 20;
  const run = (f: () => any, s0: any) => {
    for (let i = 0; i < N; i++) {
      let q: any; try { const r = f(); q = finish(r.s || s0, r); } catch { continue; }
      const v = voiceOf(q); if (!v.lang.startsWith("ko") || !v.text) continue;
      for (const t of [v.text, ...(autoRead(q) ? q.opts.map(optText) : [])]) if (/[가-힣\d]/.test(t)) W.set(t, (W.get(t) || 0) + 1 / N);
    }
  };
  for (const s of LV_ALL) for (const l of [1, 2, 3, 4, 5]) for (const h of [false, true]) run(() => genLevel(s, l, -1, h), s);
  for (const k of Object.keys(THEMES)) run(() => themeQ(k as any, 1 + Math.floor(Math.random() * 5)), "h");
  expect(W.size).toBeGreaterThan(100); expect(Object.keys(GEN).length).toBe(6);
  if (process.env.LEARN_OUT) writeFileSync(process.env.LEARN_OUT, JSON.stringify([...W].sort((a, b) => b[1] - a[1]).map(([t, w]) => [t, +w.toFixed(5), I.has(voiceHash(t))])));
}, 600000);
