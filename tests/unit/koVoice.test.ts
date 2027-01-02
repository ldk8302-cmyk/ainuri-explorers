/** 책 화면 코드(stories.ts)는 불러올 때 화면에 듣기를 달아서 빈 화면을 둬요 */
vi.hoisted(() => { const n = () => {}; (globalThis as any).document ??= { addEventListener: n, querySelector: () => null, querySelectorAll: () => [], getElementById: () => null }; (globalThis as any).window ??= { addEventListener: n }; });
import { expect, test, vi } from "vitest";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { voiceHash } from "../../src/core/speech";
import { CHEER, CHEER_ALL } from "../../src/data/cheer";
import { WAY_LINES } from "../../src/data/placeWay";
import { lvSay, MODE_SAY } from "../../src/data/regions";
import { SETS } from "../../src/data/items";
import { STORIES as BOOKS, storyFor } from "../../src/data/stories";
import { wish, fresh, ILL_TXT, illSay, SHOT_SAY } from "../../src/game/care";
import { MISSIONS, missionSay } from "../../src/game/missions";
import { boxSay, CH_STORY, EGG, GREW, growSay, NURI_STEPS, NURI_TREATS } from "../../src/game/nuri";
import { blank } from "../../src/game/player";
import { BADGE } from "../../src/game/rewards";
import { warnTalk } from "../../src/game/teacher";
import { LV_ALL } from "../../src/quiz/levels";
import { INTRO, paintSay, sketches } from "../../src/ui/games";
import { idleSay, lines, PET_NAME, PET_SAY } from "../../src/ui/idle";
import { MAZES } from "../../src/ui/maze";
import { twoLang } from "../../src/ui/quizArt";
import { optSays } from "../../src/ui/stories";
import { ASK } from "../../src/ui/readAloud";
import { stkHow } from "../../src/ui/views";

const J = (f: string) => JSON.parse(readFileSync(f, "utf8")), st = new Set<string>(J("public/voice/st/index.json")), ko = new Set<string>(J("public/voice/ko/index.json"));
const srcs = ["src/main.ts", ...readdirSync("src/ui").filter((f) => f.endsWith(".ts")).map((f) => "src/ui/" + f)];
/** 책 안(그림책 · 소리 내어 읽기)에서만 하는 말 */
const BOOK_UI = ["이전에 읽던 곳부터 읽을까요?", "어디부터 읽을까요?", "다시 생각해 봐요", ASK, ...CHEER.ok, ...CHEER.book, ...CHEER.read];

/** 📢 학습방 문제 · 카드 · 탐험지도 말고, 홈 · 놀이방 · 상점 · 누리 · 스티커에서 들리는 한국어 모두 */
function appLines(): string[] {
  const p = Object.assign(blank("kv"), { n: "하늘", pt: 100, done: 9, stars: 30 }), S = new Set<string>(CHEER_ALL), add = (...a: string[]) => a.forEach((t) => S.add(t));
  for (const h of [8, 13, 19]) lines(p, h).forEach((t) => add(idleSay(t, p)));
  SETS.forEach((s) => add(s.line)); Object.values(PET_NAME).forEach((n) => add(`${n}도 같이 놀자!`)); add("동물 친구도 같이 놀자!", ...Object.values(PET_SAY), "야옹!", "안녕!");
  add(...Object.values(INTRO), ...sketches().map((s) => paintSay(s.n)), ...MAZES.flatMap((m) => [m.go, m.done]));
  add(...MISSIONS.flat().map(missionSay), ...Object.keys(BADGE).map((id) => stkHow(id)[0]), stkHow("-")[0], ...LV_ALL.map(lvSay), ...MODE_SAY, ...WAY_LINES, ...CH_STORY.flatMap((c) => c.lines), warnTalk());
  // 누리: 알일 때와 까닭을 알려 주는 말(태어난 뒤의 말은 누리 목소리 → nurisay.test.ts)
  add(...EGG.talk, EGG.money, EGG.snack, EGG.full, EGG.toilet, EGG.food, EGG.play, EGG.food + EGG.gift, EGG.play + EGG.gift, growSay(0), growSay(1), GREW, SHOT_SAY, ...(Object.keys(ILL_TXT) as (keyof typeof ILL_TXT)[]).map(illSay));
  for (const i of [0, 1]) add(NURI_STEPS[i].say, `${GREW} ${NURI_STEPS[i].say}`);
  for (const x of [{ f: 10 }, { f: 90, j: 10 }, { f: 90, j: 90 }]) add(wish({ ...fresh(0), ...x }, true));
  NURI_TREATS.forEach((_, k) => (["had", "wait", "got"] as const).forEach((h) => add(boxSay(k, h))));
  // 화면 코드에 바로 적은 말: say("…")
  for (const f of srcs) for (const m of readFileSync(f, "utf8").matchAll(/\bsay\((?:lang === "ko" \? )?"([^"]*[가-힣][^"]*)"/g)) add(m[1]);
  return [...S];
}
const miss = (l: string[], I: Set<string>, d: string) => Object.fromEntries(l.filter((t) => !I.has(voiceHash(t)) || !existsSync(`public/voice/${d}/${voiceHash(t)}.mp3`)).map((t) => [voiceHash(t), t]));

/** 새로 만들기: APP_OUT=a.json npx vitest run koVoice → RAW=<작업 폴더> python3 scripts/voice/google_tts.py a.json */
test("🎙️ 홈 · 놀이방 · 상점 · 누리 · 스티커 · 칭찬에서 들리는 한국어는 모두 구글 목소리(voice/st)가 있어요", () => {
  const no = miss(appLines(), st, "st");
  if (process.env.APP_OUT) return writeFileSync(process.env.APP_OUT, JSON.stringify(no, null, 1));
  expect(Object.values(no)).toEqual([]);
});

/** 새로 만들기: BOOKUI_OUT=b.json npx vitest run koVoice → scripts/voice/book_say.py */
test("📖 책 안의 질문 보기 · 칭찬 · 안내는 모두 책을 읽어 주는 구글 목소리(Leda)예요", () => {
  const B = BOOKS.flatMap((b) => (b.cls ? [storyFor(b, true), b] : [b])), L = new Set(BOOK_UI);
  for (const b of B) for (const q of b.quiz) for (const o of q.opts) for (const [t, l] of optSays(q, o)) if (l === "ko-KR") L.add(t);
  const said = new Set(B.flatMap((b) => [b.title, ...b.pages.map((p) => p[0]), ...b.quiz.map((q) => twoLang(q.q).ko)]).map(voiceHash)), own = [...L].filter((t) => !said.has(voiceHash(t))), done = J("scripts/voice/chirp_ko.json");
  if (process.env.BOOKUI_OUT) return writeFileSync(process.env.BOOKUI_OUT, JSON.stringify(Object.fromEntries(own.map((t) => [voiceHash(t), t])), null, 1));
  expect(Object.values(miss([...L], ko, "ko"))).toEqual([]);
  expect(own.filter((t) => !done[voiceHash(t)]?.includes("Leda"))).toEqual([]);
  // 책에서 쓰지 않는 예전 목소리가 남아 있으면 다른 화면에서 섞여 나올 수 있어요
  const used = new Set([...said, ...[...L].map(voiceHash)]); expect([...ko].filter((h) => !used.has(h))).toEqual([]);
});

test("🎙️ 화면 코드에서 수나 이름이 들어가는 말을 바로 읽지 않아요(녹음이 없어 기기 목소리가 돼요)", () => {
  const bad: string[] = [];
  for (const f of srcs) for (const m of readFileSync(f, "utf8").matchAll(/\bsay\(`[^`]*[가-힣][^`]*`/g)) if (!/요일은 어디|번은 어디|\$\{GREW\}/.test(m[0])) bad.push(f + ": " + m[0].slice(0, 80));
  expect(bad).toEqual([]);
});
