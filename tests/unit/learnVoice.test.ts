import { expect, test } from "vitest";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { genLevel, LV_ALL } from "../../src/quiz/levels";
import { finish, GEN, voiceOf } from "../../src/quiz";
import { themeQ, THEMES } from "../../src/quiz/themes";
import { koRead, optLang, voiceHash } from "../../src/core/speech";
import { autoRead, optText, plain, starSay } from "../../src/ui/play";
import { smartHint, wayOf } from "../../src/quiz/hint";
import { short } from "../../src/quiz/nurihint";
import { CHEER } from "../../src/data/cheer";
import { SUBJ_INFO } from "../../src/data/regions";

/** 🔊 학습방 문제가 읽어 주는 글(질문 · 보기)을 자주 나오는 차례로 모아요. 녹음이 없으면 기기 목소리로 읽어서 목소리가 바뀌어요.
 *  LEARN_OUT=learn.json npx vitest run learnVoice → [[글, 나온 비율, 녹음 있음]] → scripts/voice/google_tts.py
 *  실제 친구 이름은 문제에 나오지 않아요(FRIENDS 는 모두 지어낸 이름) */
test("학습방 글 모으기", () => {
  const I = new Set<string>(JSON.parse(readFileSync("public/voice/st/index.json", "utf8"))), W = new Map<string, number>(), N = process.env.LEARN_OUT ? 4000 : 60;
  const add = (t: string, w: number) => { t = t.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim(); if (/[가-힣\d]/.test(t)) W.set(t, (W.get(t) || 0) + w); };
  const run = (f: () => any, s0: any) => {
    for (let i = 0; i < N; i++) {
      let q: any; try { const r = f(); q = finish(r.s || s0, r); } catch { continue; }
      const v = voiceOf(q); if (v.lang.startsWith("ko")) add(v.text, 1 / N);
      if (autoRead(q)) for (const o of q.opts) { const t = optText(o); if (optLang(t, q.s) === "ko-KR") add(koRead(t), 1 / N); }
      if (q.ko) add(q.ko, .2 / N);
      if (String(q.x?.lang || "").startsWith("ko") && typeof q.x?.say === "string") add(q.x.say, 1 / N);
      for (const x of Array.isArray(q.x?.steps) ? q.x.steps : []) if (typeof x?.[1] === "string") add(x[1], 1 / N);
      try { if (!q.f || q.f === "mc" || wayOf(q)) add(short(smartHint(q)), .1 / N); } catch { /* 힌트가 없는 문제 */ }
    }
  };
  for (const s of LV_ALL) for (const l of [1, 2, 3, 4, 5]) for (const h of [false, true]) run(() => genLevel(s, l, -1, h), s);
  for (const k of Object.keys(THEMES)) run(() => themeQ(k as any, 1 + Math.floor(Math.random() * 5)), "h");
  // 칭찬 · 점수 화면 · 단계 고르기: 학습방에서 늘 나오는 말
  for (const k of ["ok", "art", "move", "tried", "full", "win", "done", "medal", "crown", "master", "stars"] as const) for (const t of CHEER[k]) add(t, 1);
  for (const lg of [{ full: true }, { stars: 5 }, ...[1, 2, 3, 4].map((n) => ({ star: true, stars: n })), {}]) add(starSay(lg), 1);
  for (const s of LV_ALL) add(`${SUBJ_INFO[s].name} 단계를 골라요. 어느 단계든 마음대로 골라도 돼요!`, 1);
  expect(W.size).toBeGreaterThan(100); expect(Object.keys(GEN).length).toBe(6);
  // 자주 나오는 글은 거의 다 학습방 목소리로 나와야 해요(나머지는 문제를 고를 때 뒤로 미뤄요)
  if (!process.env.LEARN_OUT) { let all = 0, has = 0; for (const [t, w] of W) { all += w; if (I.has(voiceHash(t))) has += w; } expect(has / all).toBeGreaterThan(0.95); }
  if (process.env.LEARN_OUT) writeFileSync(process.env.LEARN_OUT, JSON.stringify([...W].sort((a, b) => b[1] - a[1]).map(([t, w]) => [t, +w.toFixed(5), I.has(voiceHash(t)), voiceHash(t)])));
}, 600000);

test("🔊 보기 읽기: 이야기 · 질문 속에 정답 낱말이 있어도 읽고, 들려준 낱말을 고르는 문제만 안 읽어요", () => {
  const q = (voice: string, ans: string, o: string[], x: object = {}) => ({ s: "h", t: "z", opts: o, ans, voice, x }) as any;
  expect(autoRead(q("다람쥐가 밤을 모아요. 다람쥐가 무엇을 모으나요?", "밤", ["목도리", "밤", "꿀"]))).toBe(true);
  expect(autoRead(q("Tiger. Yes or no?", "❌ No", ["⭕ Yes", "❌ No"]))).toBe(true);
  expect(autoRead(q("기린. 기린은 어떤 자음으로 시작할까요?", "ㄱ", ["ㅅ", "ㅈ", "ㄱ"]))).toBe(true);
  expect(autoRead(q("치즈", "치즈", ["피자", "치즈"]))).toBe(false);
  expect(autoRead(q("Listen and choose the letter. H", "H", ["H", "L"]))).toBe(false);
  expect(autoRead(q("꽃이 피었어요. 바르게 쓴 것을 골라요", "꽃이", ["꽃이", "꼬치"], { nr: 1 }))).toBe(false); // 맞춤법
});

test("📊 구글 목소리 사용량은 사용자가 정한 90만 글자를 넘지 않아요", () => {
  const u = JSON.parse(readFileSync("scripts/voice/google_usage.json", "utf8"));
  // 다른 작업에서 따로 적은 것(google_usage_*.json)까지 모두 더해요
  const all = readdirSync("scripts/voice").filter((f) => /^google_usage.*\.json$/.test(f)).reduce((n, f) => n + JSON.parse(readFileSync(`scripts/voice/${f}`, "utf8")).used, 0);
  expect(u.limit).toBe(900000); expect(all).toBeLessThanOrEqual(u.limit);
});
