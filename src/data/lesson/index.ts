/** 📚 단계별 수업 30개와 과목마다 가르쳐 주는 친구(그림은 이야기 모험의 친구들) */
import type { LvSubj } from "../../quiz/levels";
import type { Lesson } from "./kit";
import { H } from "./h";
import { MA } from "./m";
import { E } from "./e";
import { S } from "./s";
import { AR } from "./a";
import { C } from "./c";
import { skit } from "./skit";
import { review } from "./recap";

const ALL = { ...H, ...MA, ...E, ...S, ...AR, ...C } as Record<string, Lesson>;
/** 상황극 → (2단계부터) 지난 단계 복습 한 문제 → 배우기 → 연습 */
export const LESSONS: Record<string, Lesson> = Object.fromEntries(Object.entries(ALL).map(([id, L]) => { const prev = ALL[id[0] + (Number(id[1]) - 1)], r = prev && review(prev.pages); return [id, { ...L, pages: [skit(id), ...(r ? [r] : []), ...L.pages] }]; }));
const Q = (d: string, bg: string, hi: string, talk: string, look: string, joy: string) => ({ bg: `art/quest/${bg}.webp`, face: { hi: d + hi + ".webp", talk: d + talk + ".webp", look: d + look + ".webp", joy: d + joy + ".webp" } as Record<string, string> });
export const PAL: Record<LvSubj, { name: string; bg: string; face: Record<string, string> }> = {
  h: { name: "책방 생쥐", ...Q("art/quest/library/", "library/lb-hall", "mouse", "mouse-books", "mouse-listen", "mouse") },
  m: { name: "가게 너구리", ...Q("art/quest/market/", "market/mk-shop", "rac", "rac-give", "rac-think", "rac") },
  e: { name: "말하기 대장 앵무새", ...Q("art/quest/talk/", "talk/en-plaza", "parr-hi", "parr-talk", "parr-listen", "parr") },
  s: { name: "개구리 박사", ...Q("art/quest/lab/", "lab/la-room", "frog", "frog-bottle", "frog-look", "frog") },
  a: { name: "화가 고양이", ...Q("art/quest/rainbow/", "rainbow/rainhill", "cat", "cat-paint", "cat-look", "cat") },
  c: { name: "코딩 로봇", ...Q("art/code/", "robot/rb-hall", "cr-wave", "cr-wave", "cr-wow", "cr-cheer") }
};
/** Pu언니(함께 연습하는 선생님 — 과목마다 다른 옷)와 코로(같이 배우는 친구) — 앱의 그림 그대로예요 */
const PF = (k: string) => `art/chars/ch-pu-${k}.webp`, KF = (n: number) => `art/koro/k${n}.webp`;
export const PU: Record<LvSubj | "wave" | "heart" | "laugh" | "oh", string> = { h: PF("flower"), m: PF("cook"), e: PF("basic"), s: PF("rain"), a: PF("dancer"), c: PF("basic"), wave: PF("wave"), heart: PF("heart"), laugh: PF("laugh"), oh: PF("surprise") };
/** 상황극에서 두 친구가 서 있는 곳(말하는 이야기와 어울리게) */
export const SET: Record<string, string> = Object.fromEntries(Object.entries({ h: "library/lb-attic", m: "market/mk-street", e: "talk/en-cafe", s: "season/fr-spring", a: "heart/ht-bloom", c: "honor/ho-yard", s3: "rainbow/rainhill", s4: "lab/la-room", s5: "star/sk-hill", h4: "honor/ho-room", m5: "market/mk-shop", c5: "farm/party" }).map(([k, v]) => [k, `art/quest/${v}.webp`]));
export const KORO = { sit: KF(1), hi: KF(2), joy: KF(3), heart: KF(4), hm: KF(6) };
/** 연습을 시작할 때 Pu언니가 하는 말 */
export const INTRO = ["Pu언니랑 같이 해 볼까요?", "이번에는 직접 해 봐요! 언니가 도와줄게요.", "코로도 옆에서 응원하고 있어요. 시작!"];
