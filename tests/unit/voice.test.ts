/** 책 화면 코드(stories.ts)는 불러올 때 화면에 듣기를 달아서 빈 화면을 둬요 */
vi.hoisted(() => { const n = () => {}; (globalThis as any).document ??= { addEventListener: n, querySelector: () => null, querySelectorAll: () => [], getElementById: () => null }; (globalThis as any).window ??= { addEventListener: n }; });
import { twoLang } from "../../src/ui/quizArt";
import { optSays } from "../../src/ui/stories";
import { test, expect, vi } from "vitest";
import { writeFileSync, readFileSync, existsSync } from "fs";
import { GEN, finish, voiceOf } from "../../src/quiz";
import { genLevel } from "../../src/quiz/levels";
import { letterSay, voiceHash, voiceParts } from "../../src/core/speech";
import { STORIES as BOOKS, storyFor } from "../../src/data/stories";
import { hasEng, puEnglish } from "../../src/ui/puExtra";
import { dinoEnglish } from "../../src/ui/dinoExtra";
/** 🔒 반 친구 이름이 나오는 책(cls)은 공개용 글과 파랑새반 글을 모두 녹음해요. 공개용은 <책>_pub */
const STORIES = BOOKS.flatMap((b) => (b.cls ? [storyFor(b, true), { ...b, k: b.k + "_pub" }] : [b]));
const plain = (t: string) => t.replace(/<[^>]*>/g, " ").replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, "").replace(/\s+/g, " ").trim();
/** 책 질문의 보기를 읽는 말(그림 보기는 이름) */
const optLines = (b: (typeof STORIES)[number], lang: string) => b.quiz.flatMap((q) => q.opts.flatMap((o) => optSays(q, o))).filter((x) => x[1] === lang).map((x) => x[0]);
/** 영어 읽기 문장 모으기 → 미리 만든 녹음(public/voice)이 거의 다 있는지 확인.
 * 녹음 새로 만들기: VOICE_OUT=corpus.json npx vitest run voice → python3 scripts/voice/synth.py corpus.json 모델.onnx public/voice */
test("영어 읽기 문장은 대부분 미리 만든 녹음이 있어요", () => {
  const S = new Set<string>();
  const have = new Set<string>(JSON.parse(readFileSync("public/voice/index.json", "utf8")));
  const add = (t: any) => { if (typeof t !== "string") return; const p = plain(t); if (p && !/[가-힣]/.test(p) && /[a-zA-Z]/.test(p)) { if (have.has(voiceHash(p))) S.add(p); else for (const x of voiceParts(p)) S.add(x); } }; // 통째 녹음이 없으면 문장마다
  for (let d = 1; d <= 5; d++) for (let i = 0; i < (process.env.VOICE_OUT ? 8000 : 1500); i++) {
    for (const raw of [(() => { try { return genLevel("e", d); } catch { return null; } })(), (() => { try { return genLevel("e", d, -1, true); } catch { return null; } })(), (() => { try { return GEN.e(d); } catch { return null; } })()]) {
      if (!raw) continue; let q; try { q = finish("e", raw); } catch { continue; }
      const v = voiceOf(q); if (v.lang.startsWith("en")) add(v.text);
      add(q.en); if (String(q.x?.lang || "").startsWith("en")) add(q.x.say);
      for (const o of q.opts || []) { const p = plain(o); if (p && !/[가-힣]/.test(p) && !/^[\d\s]+$/.test(p)) add(letterSay(p)); }
    }
  }
  for (const c of "abcdefghijklmnopqrstuvwxyz") add(letterSay(c));
  for (const b of STORIES) for (const pg of b.pages) add(pg[2]);
  const M: Record<string, string> = {};
  for (const t of [...S].sort()) { const h = voiceHash(t); if (M[h] && M[h].toLowerCase() !== t.toLowerCase()) throw new Error("collide " + t); M[h] = t; }
  if (process.env.VOICE_OUT) writeFileSync(process.env.VOICE_OUT, JSON.stringify(M));
  if (process.env.STORY_OUT) { const SM: Record<string, string> = {}; for (const b of STORIES) for (const x of [b.en, ...b.pages.map((pg) => pg[2]), ...b.quiz.map((q) => twoLang(q.q).en).filter(Boolean), ...optLines(b, "en-US")]) { const p = plain(x); SM[voiceHash(p)] = p; } writeFileSync(process.env.STORY_OUT, JSON.stringify(SM)); }
  // 그림책 한국어 낭독(모든 그림책 · 28단계부터 처음 그림책도): STORY_OUT_KO=ko.json → scripts/voice/story_ko.py
  if (process.env.STORY_OUT_KO) { const SK: Record<string, string> = {}; for (const x of ["이전에 읽던 곳부터 읽을까요?", "어디부터 읽을까요?", "딩동댕! 맞았어요", "다시 생각해 봐요", ...STORIES.flatMap((b) => [b.title, ...b.pages.map((pg) => pg[0]), ...b.quiz.map((q) => twoLang(q.q).ko), ...optLines(b, "ko-KR")])]) SK[voiceHash(x)] = x; writeFileSync(process.env.STORY_OUT_KO, JSON.stringify(SK)); }
  // 🔊 책 한 권이 내는 소리 모두(글 · 퀴즈 · 보기 · 오늘의 영어): BOOK_OUT=책이름.json BOOK=ocean → scripts/voice/level.py 로 소리 크기를 맞춰요
  if (process.env.BOOK_OUT) {
    const b = STORIES.find((x) => x.k === process.env.BOOK)! /* 이름이 나오는 책은 BOOK=<책> 과 BOOK=<책>_pub 두 번 */, den = hasEng(b.k) ? puEnglish(b.k) : b.k === "dino" ? dinoEnglish() : "";
    const en = [b.en, ...b.pages.map((pg) => pg[2]), ...b.quiz.map((q) => twoLang(q.q).en), ...optLines(b, "en-US"), ...[...den.matchAll(/data-s="den:([^"]*)"/g)].map((m) => m[1])].map(plain).filter(Boolean);
    const ko = ["딩동댕! 맞았어요", "다시 생각해 봐요", "이전에 읽던 곳부터 읽을까요?", "어디부터 읽을까요?", b.title, ...b.pages.map((pg) => pg[0]), ...b.quiz.map((q) => twoLang(q.q).ko), ...optLines(b, "ko-KR")];
    writeFileSync(process.env.BOOK_OUT, JSON.stringify({ ko: [...new Set(ko.filter(Boolean).map(voiceHash))], en: [...new Set(en.flatMap((t) => have.has(voiceHash(t)) ? [t] : voiceParts(t)).map(voiceHash))] }));
  }
  // 🎙️ 모든 책의 설명과 퀴즈 질문(Leda · 보기는 학습방 · 카드와 녹음을 같이 써서 빼요): BOOKS_OUT=books.json → scripts/voice/chirp_ko.py
  if (process.env.BOOKS_OUT) {
    writeFileSync(process.env.BOOKS_OUT, JSON.stringify(Object.fromEntries(STORIES.map((b) => [b.k, {
      lines: [[b.title, b.en], ...b.pages.map((pg) => [pg[0], plain(pg[2])])].map(([ko, en]) => [ko, voiceHash(ko), en]),
      ask: ["이전에 읽던 곳부터 읽을까요?", "어디부터 읽을까요?", ...b.quiz.map((q) => twoLang(q.q).ko)].map((t) => [t, voiceHash(t)]) }]))));
  }
  const keys = Object.keys(M), hit = keys.filter((h) => have.has(h)).length;
  expect(keys.length).toBeGreaterThan(1000);
  expect(hit / keys.length).toBeGreaterThan(0.9);
});

test("녹음 열쇠: 대소문자·그림 글자·따옴표는 같은 문장으로 봐요", () => {
  expect(voiceHash("Find the <b>Cat</b> 🐱")).toBe(voiceHash("find the cat"));
  expect(voiceHash("What is “fish”?")).toBe(voiceHash('what is "fish"?'));
  expect(voiceHash("cat")).not.toBe(voiceHash("cats"));
  expect(voiceHash("x")).toMatch(/^[0-9a-f]{8}$/);
});

test("그림책 영어는 모두 녹음과 낱말 시간표가 있어요(소리와 반짝이는 낱말이 맞게)", () => {
  const have = new Set<string>(JSON.parse(readFileSync("public/voice/index.json", "utf8")));
  const tm: Record<string, number[]> = JSON.parse(readFileSync("public/voice/tm.json", "utf8"));
  for (const b of STORIES) for (const pg of b.pages) {
    const h = voiceHash(plain(pg[2]));
    expect(have.has(h), pg[2]).toBe(true);
    expect(tm[h]?.length, pg[2]).toBe(plain(pg[2]).split(/\s+/).length);
    expect([...tm[h]].sort((a, b) => a - b)).toEqual(tm[h]);
  }
});

test("28단계: 모든 그림책(처음 그림책 포함) 한국어도 낭독 녹음과 어절 시간표가 있어요", () => {
  const have = new Set<string>(JSON.parse(readFileSync("public/voice/ko/index.json", "utf8")));
  const tm: Record<string, number[]> = JSON.parse(readFileSync("public/voice/tm.json", "utf8"));
  for (const b of STORIES) for (const pg of b.pages) {
    const h = voiceHash(pg[0]);
    expect(have.has(h), pg[0]).toBe(true);
    expect(existsSync(`public/voice/ko/${h}.mp3`), pg[0]).toBe(true);
    expect(tm[h]?.length, pg[0]).toBe(pg[0].split(/\s+/).length);
    for (let i = 1; i < tm[h].length; i++) expect(tm[h][i], pg[0]).toBeGreaterThan(tm[h][i - 1]);
  }
});

test("29단계: 그림책 영어는 아이가 따라 말할 수 있게 천천히 읽어요(첫 낱말~끝 낱말 기준 1분에 135낱말 아래 · 예전 녹음은 170 넘음)", () => {
  const tm: Record<string, number[]> = JSON.parse(readFileSync("public/voice/tm.json", "utf8"));
  let words = 0, ms = 0;
  for (const b of STORIES) for (const pg of b.pages) {
    const t = tm[voiceHash(plain(pg[2]))]; if (!t || t.length < 3) continue;
    words += t.length - 1; ms += t[t.length - 1] - t[0];
  }
  // 말 빠르기는 그대로예요. 녹음 앞의 빈 소리(평균 0.4초)를 잘라서 첫 낱말까지의 시간만 줄었어요(400 → 390)
  expect(ms / words).toBeGreaterThan(390);
  // 33단계: 한 화면에 한두 문장으로 나눠서 문장 사이 쉼이 덜 들어가요(같은 녹음, 말 빠르기는 그대로) → 150 아래
  expect((words / ms) * 60000).toBeLessThan(153); // 앞의 빈 소리를 뺀 만큼(예전 150)
});

test("85단계: 책 질문은 영어는 영어 녹음, 한국어는 한국어 녹음이 모두 있어요(기기 목소리로 읽지 않아요)", () => {
  const J = (f: string) => new Set<string>(JSON.parse(readFileSync(f, "utf8"))), en = J("public/voice/index.json"), ko = J("public/voice/ko/index.json");
  const no: string[] = ["딩동댕! 맞았어요", "다시 생각해 봐요"].filter((x) => !ko.has(voiceHash(x)));
  for (const b of STORIES) for (const q of b.quiz) { const T = twoLang(q.q); if (T.en && !en.has(voiceHash(T.en))) no.push(T.en); if (!ko.has(voiceHash(T.ko))) no.push(T.ko); }
  expect(no).toEqual([]);
});

test("86단계: 책 질문의 보기도 모두 녹음이 있어요 · 그림 보기는 한국어 이름으로 읽어요", () => {
  const J = (f: string) => new Set<string>(JSON.parse(readFileSync(f, "utf8"))), en = J("public/voice/index.json"), ko = J("public/voice/ko/index.json");
  const K = [...new Set(STORIES.flatMap((b) => optLines(b, "ko-KR")))], E = [...new Set(STORIES.flatMap((b) => optLines(b, "en-US")))];
  expect(K.filter((x) => !/[가-힣]/.test(x) || /[A-Za-z]/.test(x))).toEqual([]);
  expect([...K.filter((x) => !ko.has(voiceHash(x))), ...E.filter((x) => !en.has(voiceHash(x)))]).toEqual([]);
});
