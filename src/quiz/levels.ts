/**
 * 과목별 연습 1~5단계(기초 학습)
 * 기초가 부족한 친구도 한 단계씩 익힐 수 있게 과목마다 단계별 문제 은행을 따로 만들어요.
 * - 단계마다 서로 다른 문제가 30개 넘게 나올 수 있어요(테스트로 확인해요).
 * - 승급 기준은 없어요. 아이가 단계를 마음대로 골라요.
 */
import { R, rp, sh } from "../core/util";
import { CHO, cho, hasJong, josa, jo } from "../core/hangul";
import { CONS, VOWS, DIGS, UPS, LOWS, glyphOf } from "../data/strokes";
import { clock, countRows, shape, swatch } from "../art/quizArt";
import { sort, CNAME, NUM_KO, keypad, lab, match, slots, speak, trace } from "./interactive";
import { W, SD } from "./hangul";
import { OBJ, WB } from "./math";
import { ECOL, EW } from "./english";
import type { QOut } from "./types";

export type LvSubj = "h" | "m" | "e" | "s" | "a" | "c";
export const LV_SUBJ: LvSubj[] = ["h", "m", "e"];
/** 1~5단계가 있는 모든 과목(국어·수학·영어는 lp, 과학·예체능·코딩은 lq 에 기록해요) */
export const LV_ALL: LvSubj[] = ["h", "m", "e", "s", "a", "c"];
export const LV_MAX = 5;

/** 단계 안내(레벨 고르기 화면) */
export const LV_INFO: Record<LvSubj, { icon: string; title: string; desc: string }[]> = {
  h: [
    { icon: "✏️", title: "자음 모음", desc: "ㄱ·ㅏ 모양과 소리 · 첫 자음 찾기 · 자음과 모음이 만나 글자 되기" },
    { icon: "🦋", title: "단어", desc: "그림과 낱말 · 받침 · 바르게 쓴 낱말 · 뜻 · 반대말 · 세는 말" },
    { icon: "🐰", title: "문장", desc: "누가·무엇을·어떻게 · 빈칸 · 문장부호 · 인사말" },
    { icon: "🎧", title: "읽기, 듣기, 쓰기", desc: "짧은 이야기·안내문 읽기 · 듣고 답하기 · 수수께끼 · 받아쓰기" },
    { icon: "🎤", title: "말하기", desc: "동화책 문장을 큰소리로 따라 읽기" }
  ],
  m: [
    { icon: "🔢", title: "10까지 세기", desc: "장면 속 세기 · 숫자 읽고 쓰기 · 위·아래·안·옆 · 첫째, 둘째" },
    { icon: "🤲", title: "모으기·가르기, 모양, 비교", desc: "모으기·가르기 · 모양 · 규칙 · 길이·무게 비교(시소) · 많고 적음" },
    { icon: "➕", title: "덧셈·뺄셈", desc: "10까지 더하기·빼기 · 그림 보고 식 풀기 · 이야기 문제" },
    { icon: "🔟", title: "50까지의 수, 시계, 동전", desc: "10 만들기 · 10개씩 묶음 · 몇 시, 몇 시 30분 · 동전 세기" },
    { icon: "🧮", title: "20까지 덧셈·뺄셈", desc: "8+5, 12+5, 17−4 · 그림 이야기 문제" }
  ],
  e: [
    { icon: "🔠", title: "알파벳", desc: "대문자·소문자 읽고 따라 쓰기" },
    { icon: "🍎", title: "첫소리·주제 낱말", desc: "a-apple, b-ball · 가족·몸·옷·탈것·음식 낱말" },
    { icon: "🐱", title: "낱말 읽고 쓰기", desc: "cat, dog, sun · c_t 모음 · I, the, is, can, like, see, my" },
    { icon: "👂", title: "문장 듣기", desc: "The cat is on the box. · How many? · 11~20" },
    { icon: "💬", title: "묻고 답하기", desc: "I like apples. · It is a red ball. · How do you feel?" }
  ],
  s: [
    { icon: "👀", title: "몸과 감각", desc: "눈·귀·코·혀·손 · 동물 소리 듣기 · 사는 곳" },
    { icon: "🌦️", title: "계절과 날씨", desc: "봄·여름·가을·겨울 장면 · 날씨와 준비물" },
    { icon: "🐣", title: "동식물 한살이", desc: "알→병아리→닭 · 씨앗→싹→꽃 · 알을 낳는 동물" },
    { icon: "💧", title: "물과 뜨고 가라앉기", desc: "얼음·물·김 · 물통 속 뜨는 것·가라앉는 것" },
    { icon: "🧲", title: "자석·빛·그림자", desc: "자석에 붙는 것 · 스스로 빛나는 것 · 그림자" }
  ],
  a: [
    { icon: "🎨", title: "색과 악기", desc: "색 이름 · 악기 소리 듣고 맞히기" },
    { icon: "🥁", title: "색 섞기·리듬", desc: "빨강+노랑=주황 · 따뜻한 색·시원한 색 · 짧은 리듬 · 손뼉 세기" },
    { icon: "🎵", title: "악기·음·리듬", desc: "소리 내는 방법 · 도레미파솔라시 · 긴 리듬" },
    { icon: "🔺", title: "모양과 만들기", desc: "세모·네모·동그라미로 만든 그림 · 만드는 순서 · 미술 도구" },
    { icon: "🤸", title: "운동과 몸 표현", desc: "운동과 준비물 · 동물 흉내 · 안전하게 놀기" }
  ],
  c: [
    { icon: "⬆️", title: "화살표와 순서", desc: "화살표 방향 · 한 칸 움직이기 · 순서대로 명령" },
    { icon: "🤖", title: "명령대로 길 찾기", desc: "로봇 길 찾기 · 명령을 따라가면 어디에?" },
    { icon: "🔁", title: "반복 블록", desc: "➡️➡️➡️ = 🔁 ➡️ 3번 · 규칙 반복" },
    { icon: "❓", title: "만약 ~이면", desc: "조건에 맞게 행동하기 · 조건으로 나누기" },
    { icon: "🛠️", title: "틀린 곳 고치기", desc: "디버깅 · 긴 길 찾기 · 종합" }
  ]
};

import { type LRow, pick, opt, NR, sent } from "./lvkit";
import { XM } from "./lv20";
import { KOR } from "./lvkor";
import { XE } from "./lv20e";
import { S_LV, A_LV, C_LV } from "./lv20sac";
import { enInst } from "./eninst";
import { XE2, XE3 } from "./lv23e";

// ═════════════ 수학 ═════════════
/** 빼기 그림: a개 가운데 뒤쪽 b개를 흐리게 ✕ */
const goneRows = (e: string, a: number, b: number) => { let i = 0; return countRows(e, a).replace(/<i>/g, () => (i++ >= a - b ? '<i class="gone">' : "<i>")); };
const ORD = ["첫째", "둘째", "셋째", "넷째", "다섯째"];
const LINE = ["🐶", "🐱", "🐰", "🐻", "🐼", "🐸", "🐷", "🐵", "🦊", "🐯"];
const SOLID: [string, string][] = [["📦", "상자 모양"], ["🎁", "상자 모양"], ["🎲", "상자 모양"], ["🥫", "둥근기둥 모양"], ["🧻", "둥근기둥 모양"], ["🥁", "둥근기둥 모양"], ["⚽", "공 모양"], ["🏀", "공 모양"], ["⚾", "공 모양"], ["🎾", "공 모양"]];
const FLAT: [number, string][] = [[3, "세모"], [4, "네모"], [0, "동그라미"]];
const PAT_EM = ["🍎", "🍌", "⭐", "🌙", "🐶", "🐱", "🌸", "🍀", "🚗", "🐟"];
/** 끝소리가 같은 영어 낱말 가족(라임) */
export const FAM: Record<string, string[]> = {
  at: ["cat", "hat", "bat", "mat", "rat"], en: ["hen", "pen", "ten", "men"], ig: ["pig", "dig", "wig", "big"],
  op: ["mop", "top", "hop", "pop"], ug: ["bug", "mug", "rug", "hug"], un: ["sun", "run", "bun", "fun"]
};

const NW = ["하나", "둘", "셋", "넷", "다섯", "여섯", "일곱", "여덟", "아홉", "열"];
const SINO = ["일", "이", "삼", "사", "오", "육", "칠", "팔", "구", "십"];
const numOpts = (a: number, lo: number, hi: number, n = 4) => {
  const s = new Set([a]);
  for (let t = 0; s.size < n && t < 80; t++) { const v = a + R(-3, 3); if (v >= lo && v <= hi) s.add(v); }
  for (let v = lo; s.size < n && v <= hi; v++) s.add(v);
  return sh([...s]).map(String);
};
const dotsCard = (n: number) => `<span class="dotcard">${"●".repeat(n)}</span>`;
const two = (e: string, a: number, b: number, op = "+") => `<span class="lvgrp">${countRows(e, a)}<b class="lvop">${op}</b>${countRows(e, b)}</span>`;
const splitArt = (top: string, l: string, r: string) => `<span class="lvsplit"><b>${top}</b><span class="lvlegs"><i></i><i></i></span><span class="lvbot"><b>${l}</b><b>${r}</b></span></span>`;
/** 10개씩 묶음과 낱개 */
const tensArt = (t: number, o: number) => `<span class="lvtens">${[...Array(t)].map(() => `<span class="ten">${"<i></i>".repeat(10)}</span>`).join("")}${o ? `<span class="ones">${"<i></i>".repeat(o)}</span>` : ""}</span>`;
const plusVoice = (a: number, b: number, plus: boolean) => `${a} ${plus ? "더하기" : "빼기"} ${josa(String(b), "은/는")} 얼마일까요?`;

const M: LRow[][] = [
  // 1단계: 1~10
  [
    { g: () => { const n = R(1, 9); return trace(String(n + 1), `${n} 다음에 오는 수를 써요`, `${n} 다음에 오는 수를 써요`, { big: `${n} → ?`, t: "trace:mnext" }); } },
    { g: () => { const n = R(1, 9); return trace(String(n), "잘 듣고 들은 숫자를 써요", NW[n - 1], { big: "🎧", t: "trace:mhear" }); }, w: 2 },
    { g: () => { const up = Math.random() < 0.5, n = up ? R(1, 9) : R(2, 10), a = up ? n + 1 : n - 1; return { t: up ? "lv:mup1" : "lv:mdn1", big: String(n), bk: "expr", sub: up ? `${n}보다 1 큰 수는 무엇일까요?` : `${n}보다 1 작은 수는 무엇일까요?`, opts: numOpts(a, 0, 10), ans: String(a) }; } },
    { g: () => { const row = pick(LINE, 5), k = R(0, 4); return { t: "lv:mord1", big: `<span class="lvline">🚩${row.map((e) => `<i>${e}</i>`).join("")}</span>`, bk: "html", sub: `깃발 쪽(왼쪽)부터 세어요. ${ORD[k]}에 있는 동물은?`, opts: sh(pick(row.filter((_, i) => i !== k), 3).concat(row[k])), ans: row[k] }; } },
    { g: () => { const o = rp(OBJ), n = R(1, 10); return speak("lv:msay", `🎤 ${josa(o[1], "은/는")} 몇 ${o[2]}일까요? 말로 대답해요`, NW[n - 1], "ko-KR", { big: countRows(o[0], n), bk: "html", voice: `${josa(o[1], "은/는")} 몇 ${o[2]}일까요? 세어 보고 말로 대답해요`, alt: [String(n), SINO[n - 1], ...(n <= 4 ? [["한", "두", "세", "네"][n - 1] + " " + o[2]] : [])] }); } },
    { g: () => { const o = rp(OBJ), n = R(1, 10); return keypad("lv:mcnt", `${josa(o[1], "은/는")} 모두 몇 ${o[2]}일까요? 세어서 숫자를 눌러요`, n, countRows(o[0], n), undefined, "html"); }, w: 2 },
    { g: () => { const o = rp(OBJ), n = R(1, 10); return { t: "lv:mcnt2", big: countRows(o[0], n), bk: "html", sub: `${josa(o[1], "은/는")} 몇 ${o[2]}일까요?`, opts: numOpts(n, 1, 10), ans: String(n) }; }, w: 2 },
    { g: () => { const n = rp(DIGS.filter((d) => d !== "0")); return trace(n, `숫자 ${n}${jo(NUM_KO[+n], "을/를")} 따라 써 봐요`, `숫자 ${NUM_KO[+n]}${jo(NUM_KO[+n], "을/를")} 따라 써 봐요`); }, w: 2 },
    { g: () => { const o = rp(OBJ), n = R(1, 9); return trace(String(n), `${josa(o[1], "을/를")} 세어 보고 숫자를 써요`, `${josa(o[1], "을/를")} 세어 보고 숫자를 써요`, { big: countRows(o[0], n), t: "trace:count" }); } },
    { g: () => { const n = R(1, 10); return { t: "lv:mread", big: String(n), bk: "expr", sub: "이 숫자를 바르게 읽은 것은?", opts: opt(NW[n - 1], NW), ans: NW[n - 1] }; } },
    { g: () => { const n = R(1, 10); return { t: "lv:mhear", f: "listen", x: { say: NW[n - 1], lang: "ko-KR" }, big: "🎧", sub: "잘 듣고 알맞은 숫자를 골라요", voice: NW[n - 1], opts: numOpts(n, 1, 10), ans: String(n) }; } },
    { g: () => { const s = new Set<number>(); while (s.size < 3) s.add(R(1, 10)); return match("lv:mdots", "숫자와 같은 개수를 이어요", [...s].map((n) => [String(n), dotsCard(n)])); } }
  ],
  // 2단계: 모으기·가르기
  [
    { g: () => { const a = R(1, 6), b = R(1, Math.min(6, 9 - a)); return trace(String(a + b), `${josa(String(a), "과/와")} ${josa(String(b), "을/를")} 모으면 몇이 될까요? 답을 써요`, `${josa(String(a), "과/와")} ${josa(String(b), "을/를")} 모으면 몇이 될까요? 답을 써요`, { big: `${a}, ${b} → ?`, t: "trace:mjoin" }); } },
    { g: () => sort("lv:msolids", "모양이 비슷한 물건끼리 나누어 담아요", "📦 상자 모양", "⚽ 공 모양", [lab("📦", "상자"), lab("🎁", "선물"), lab("🎲", "주사위")], [lab("⚽", "축구공"), lab("⚾", "야구공"), lab("🍊", "귤"), lab("🌍", "지구")], 6) },
    {
      g: () => {
        const unit = rp([[0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 2]]), em = pick(PAT_EM, 3), len = unit.length * 2 + R(0, unit.length - 1);
        const seq = [...Array(len + 1)].map((_, i) => em[unit[i % unit.length]]);
        const used = [...new Set(unit)].map((i) => em[i]), extra = pick(PAT_EM.filter((x) => !used.includes(x)), 1);
        return { t: "lv:mpat", big: `${seq.slice(0, len).join(" ")} ❓`, sub: "규칙을 찾아서 ❓에 올 것을 골라요", opts: sh([...used, ...extra]), ans: seq[len] };
      }
    },
    { g: () => { const f = rp(FLAT); return { t: "lv:mflat", big: shape(f[0]), bk: "svg", sub: "어떤 모양일까요?", opts: FLAT.map((x) => x[1]), ans: f[1] }; } },
    { g: () => { const o = rp(SOLID); return { t: "lv:msolid", big: o[0], sub: "어떤 모양일까요?", opts: ["상자 모양", "둥근기둥 모양", "공 모양"], ans: o[1] }; } },
    { g: () => { const e = rp(OBJ)[0], a = R(1, 5), b = R(1, 5); return { t: "lv:mjoin", big: two(e, a, b), bk: "html", sub: `${josa(String(a), "과/와")} ${josa(String(b), "을/를")} 모으면 몇이 될까요?`, opts: numOpts(a + b, 2, 10), ans: String(a + b) }; }, w: 2 },
    { g: () => { const n = R(3, 10), a = R(1, n - 1); return { t: "lv:msplit", big: splitArt(String(n), String(a), "?"), bk: "html", sub: `${josa(String(n), "은/는")} ${josa(String(a), "과/와")} 몇으로 가를 수 있을까요?`, opts: numOpts(n - a, 1, 9), ans: String(n - a) }; }, w: 2 },
    { g: () => { const n = R(3, 10), a = R(1, n - 1); return keypad("lv:msplitk", `${josa(String(n), "은/는")} ${josa(String(a), "과/와")} 몇으로 가를 수 있을까요?`, n - a, splitArt(String(n), String(a), "?"), undefined, "html"); } },
    { g: () => { const a = R(1, 6), b = R(1, 4), n = a + b; return { t: "lv:mjoin2", big: splitArt("?", String(a), String(b)).replace("lvsplit", "lvsplit up"), bk: "html", sub: `${josa(String(a), "과/와")} ${josa(String(b), "을/를")} 모으면 몇이 될까요?`, opts: numOpts(n, 2, 10), ans: String(n) }; } },
    {
      g: () => {
        const n = R(4, 10), ls = sh([...Array(n - 1)].map((_, i) => i + 1)).slice(0, Math.min(3, n - 1));
        return match("lv:mpair", `모아서 ${josa(String(n), "이/가")} 되는 짝을 이어요`, ls.map((a) => [String(a), String(n - a)] as [string, string]));
      }
    }
  ],
  // 3단계: 한 자리 수 덧셈·뺄셈(10까지)
  [
    { g: () => { const o = rp(OBJ), a = R(3, 10), b = R(1, a - 1); return { t: "lv:msubp", big: goneRows(o[0], a, b), bk: "html", sub: `${josa(o[1], "이/가")} ${a}${o[2]} 있었는데 ${josa(`${b}${o[2]}`, "이/가")} 없어졌어요. 몇 ${o[2]} 남았을까요?`, opts: numOpts(a - b, 1, 10), ans: String(a - b) }; }, w: 2 },
    { g: () => { const plus = Math.random() < 0.5, a = plus ? R(1, 7) : R(3, 10), b = plus ? R(1, Math.min(8, 9 - a)) : R(1, a - 1), n = plus ? a + b : a - b; return trace(String(n), "계산하고 답을 써요", `${plusVoice(a, b, plus)} 답을 써요`, { big: `${a} ${plus ? "+" : "−"} ${b} = ?`, t: "trace:msum" }); } },
    { g: () => { const plus = Math.random() < 0.5, o = rp(OBJ), a = plus ? R(2, 6) : R(4, 10), b = plus ? R(1, 10 - a) : R(1, a - 1), n = plus ? a + b : a - b; return keypad("lv:mstory3", plus ? `${josa(o[1], "이/가")} ${a}${o[2]} 있어요. ${josa(`${b}${o[2]}`, "이/가")} 더 생겼어요. 모두 몇 ${o[2]}일까요?` : `${josa(o[1], "이/가")} ${a}${o[2]} 있어요. ${josa(`${b}${o[2]}`, "이/가")} 없어졌어요. 몇 ${o[2]} 남았을까요?`, n, o[0]); } },
    { g: () => { const a = R(1, 9), b = R(1, 10 - a), n = a + b; return speak("lv:msayc", "🎤 계산해서 답을 말해요", String(n), "ko-KR", { big: `${a} + ${b} = ?`, voice: `${plusVoice(a, b, true)} 말로 대답해요`, alt: [NW[n - 1], SINO[n - 1]] }); } },
    { g: () => { const a = R(1, 9), b = R(1, 10 - a); return { t: "lv:madd", big: `${a} + ${b} = ?`, sub: "더하면 얼마일까요?", voice: plusVoice(a, b, true), opts: numOpts(a + b, 0, 10), ans: String(a + b) }; }, w: 2 },
    { g: () => { const a = R(2, 10), b = R(1, a - 1); return { t: "lv:msub", big: `${a} − ${b} = ?`, sub: "빼면 얼마일까요?", voice: plusVoice(a, b, false), opts: numOpts(a - b, 0, 10), ans: String(a - b) }; }, w: 2 },
    { g: () => { const o = rp(OBJ), a = R(1, 5), b = R(1, 5); return { t: "lv:maddp", big: two(o[0], a, b), bk: "html", sub: `${o[1]} ${a}${o[2]}와 ${b}${o[2]}를 더하면 모두 몇 ${o[2]}일까요?`, opts: numOpts(a + b, 2, 10), ans: String(a + b) }; } },
    { g: () => { const plus = Math.random() < 0.5; let a = R(1, 9), b = R(1, 9); if (plus) b = R(1, 10 - a); else { a = R(2, 10); b = R(1, a - 1); } const n = plus ? a + b : a - b; return keypad("lv:mcalc", "계산해서 답을 숫자로 써요", n, `${a} ${plus ? "+" : "−"} ${b} = ?`, plusVoice(a, b, plus), "expr"); }, w: 2 },
    {
      g: () => {
        const s = new Map<number, string>();
        for (let t = 0; s.size < 3 && t < 60; t++) { const a = R(1, 8), b = R(1, 10 - a); if (!s.has(a + b)) s.set(a + b, `${a} + ${b}`); }
        return match("lv:msum", "식과 답을 이어요", [...s].map(([n, e]) => [e, String(n)] as [string, string]));
      }
    }
  ],
  // 4단계: 10 만들기 · 50까지의 수 · 크기 비교
  [
    { g: () => { const h = R(1, 12); return { t: "lv:mclk30", big: clock(h, 30), bk: "svg", sub: "몇 시 몇 분일까요? (긴 바늘이 6을 가리키면 30분)", opts: numOpts(h, 1, 12).map((x) => x + "시 30분"), ans: h + "시 30분" }; } },
    { g: () => { const n = R(11, 50); return trace(String(n), "잘 듣고 들은 수를 써요", `${n}`, { big: "🎧", t: "trace:mhear2" }); }, w: 2 },
    { g: () => { const up = Math.random() < 0.5, n = up ? R(11, 49) : R(12, 50), a = up ? n + 1 : n - 1; return { t: up ? "lv:mup2" : "lv:mdn2", big: String(n), bk: "expr", sub: up ? `${n}보다 1 큰 수는 무엇일까요?` : `${n}보다 1 작은 수는 무엇일까요?`, opts: numOpts(a, 10, 50), ans: String(a) }; } },
    { g: () => { const n = R(12, 50); return trace(String(n - 1), `${n}보다 1 작은 수를 써요`, `${n}보다 1 작은 수를 써요`, { big: `? ← ${n}`, t: "trace:mprev" }); } },
    { g: () => { const t = R(1, 5); return { t: "lv:mtenx", big: tensArt(t, 0), bk: "html", sub: `10개씩 묶음이 ${t}개예요. 모두 몇일까요?`, opts: sh(pick([10, 20, 30, 40, 50].filter((v) => v !== t * 10), 3).concat(t * 10)).map(String), ans: String(t * 10) }; } },
    { g: () => { const h = R(1, 12); return { t: "lv:mclk", big: clock(h, 0), bk: "svg", sub: "몇 시일까요? (짧은 바늘이 ‘시’를 가리켜요)", opts: numOpts(h, 1, 12).map((x) => x + "시"), ans: h + "시" }; } },
    { g: () => { const t = R(1, 4), o = R(1, 9), n = t * 10 + o; return trace(String(n), `10개씩 묶음 ${t}개와 낱개 ${o}개! 숫자 ${n}${jo(String(n), "을/를")} 써요`, `10개씩 묶음 ${t}개와 낱개 ${o}개는 ${n}! ${josa(String(n), "을/를")} 써요`, { big: tensArt(t, o), t: "trace:tens" }); }, w: 2 },
    { g: () => { const a = R(1, 9); return { t: "lv:m10", big: `${a} + ? = 10`, sub: "10이 되려면 얼마를 더해야 할까요?", voice: `${a}에 얼마를 더하면 10이 될까요?`, opts: numOpts(10 - a, 1, 9), ans: String(10 - a) }; }, w: 2 },
    { g: () => { const a = R(1, 9); return keypad("lv:m10k", "10이 되려면 얼마를 더해야 할까요?", 10 - a, `${a} + ? = 10`, `${a}에 얼마를 더하면 10이 될까요?`, "expr"); } },
    { g: () => { const t = R(1, 4), o = R(0, 9), n = t * 10 + o; return { t: "lv:mtens", big: tensArt(t, o), bk: "html", sub: `10개씩 묶음 ${t}개와 낱개 ${o}개는 모두 몇일까요?`, opts: numOpts(n, 10, 50), ans: String(n) }; }, w: 2 },
    { g: () => { const t = R(1, 4), o = R(0, 9), n = t * 10 + o; return keypad("lv:mtensk", "10개씩 묶음과 낱개를 세어 숫자로 써요", n, tensArt(t, o), `10개씩 묶음 ${t}개와 낱개 ${o}개는 모두 몇일까요?`, "html"); } },
    { g: () => { const set = new Set<number>(); while (set.size < 4) set.add(R(1, 50)); const ns = [...set].sort((a, b) => a - b).map(String); return slots("lv:mord", "order", "작은 수부터 차례로 놓아요", ns.map(() => null), ns, []); } }
  ],
  // 5단계: 10을 넘는 덧셈·뺄셈 · 그림 이야기 문제
  [
    { g: () => { const plus = Math.random() < 0.5; let a = R(3, 9), b = R(3, 9); if (plus) while (a + b <= 10) { a = R(3, 9); b = R(3, 9); } else { a = R(11, 18); b = R(a - 9, 9); } const n = plus ? a + b : a - b; return trace(String(n), "계산하고 답을 써요", `${plusVoice(a, b, plus)} 답을 써요`, { big: `${a} ${plus ? "+" : "−"} ${b} = ?`, t: "trace:msum5" }); } },
    { g: () => { let a = R(2, 9), b = R(2, 9); while (a + b <= 10) { a = R(2, 9); b = R(2, 9); } return { t: "lv:madd2", big: `${a} + ${b} = ?`, sub: "10을 넘는 덧셈! 얼마일까요?", voice: plusVoice(a, b, true), opts: numOpts(a + b, 10, 18), ans: String(a + b) }; }, w: 2 },
    { g: () => { const a = R(11, 18), b = R(a - 9, 9); return { t: "lv:msub2", big: `${a} − ${b} = ?`, sub: "10이 넘는 수에서 빼요! 얼마일까요?", voice: plusVoice(a, b, false), opts: numOpts(a - b, 1, 12), ans: String(a - b) }; }, w: 2 },
    {
      g: () => {
        const plus = Math.random() < 0.5;
        let a: number, b: number;
        if (plus) { a = R(2, 9); b = R(2, 9); while (a + b <= 10) { a = R(2, 9); b = R(2, 9); } } else { a = R(11, 18); b = R(a - 9, 9); }
        const n = plus ? a + b : a - b;
        return keypad("lv:mcalc2", "계산해서 답을 숫자로 써요", n, `${a} ${plus ? "+" : "−"} ${b} = ?`, plusVoice(a, b, plus), "expr");
      }, w: 2
    },
    {
      g: () => {
        const o = rp(OBJ), plus = Math.random() < 0.5, nm = o[1], u = o[2];
        if (plus) {
          const a = R(4, 9), b = R(3, 9);
          return { t: "lv:mstory+", big: two(o[0], a, b), bk: "html", sub: `${josa(nm, "이/가")} ${a}${u} 있어요. ${b}${u}를 더 받았어요. 모두 몇 ${u}일까요?`, opts: numOpts(a + b, 7, 18), ans: String(a + b) };
        }
        const a = R(11, 15), b = R(a - 9, 8);
        return { t: "lv:mstory-", big: countRows(o[0], a), bk: "html", sub: `${josa(nm, "이/가")} ${a}${u} 있어요. 친구에게 ${b}${u}를 주었어요. 남은 ${josa(nm, "은/는")} 몇 ${u}일까요?`, opts: numOpts(a - b, 1, 12), ans: String(a - b) };
      }, w: 2
    }
  ]
];

// ═════════════ 영어 ═════════════
/** 묻는 말과 대답(답이 하나씩만 어울려요) */
const QA5: [string, string][] = [["What color is it?", "It's red."], ["How many dogs?", "Three dogs."], ["How is the weather?", "It's sunny."], ["How do you feel?", "I'm happy."], ["Can you swim?", "Yes, I can."], ["What is your name?", "My name is Amy."]];
const lowJo = (c: string) => ("LMNR".includes(c.slice(-1).toUpperCase()) ? "을" : "를");
const lowWa = (c: string) => ("LMNR".includes(c.slice(-1).toUpperCase()) ? "과" : "와");
/** 첫소리 낱말 [글자, 낱말, 그림] */
const ABC: [string, string, string][] = [
  ["a", "apple", "🍎"], ["a", "ant", "🐜"], ["b", "ball", "⚽"], ["b", "bear", "🐻"], ["b", "banana", "🍌"], ["c", "cat", "🐱"], ["c", "car", "🚗"], ["c", "cake", "🎂"],
  ["d", "dog", "🐶"], ["d", "duck", "🦆"], ["e", "egg", "🥚"], ["e", "elephant", "🐘"], ["f", "fish", "🐟"], ["f", "frog", "🐸"], ["g", "grapes", "🍇"], ["g", "gift", "🎁"],
  ["h", "hat", "🎩"], ["h", "horse", "🐴"], ["i", "ice cream", "🍦"], ["j", "juice", "🧃"], ["k", "key", "🔑"], ["k", "kite", "🪁"], ["l", "lion", "🦁"], ["l", "lemon", "🍋"],
  ["m", "moon", "🌙"], ["m", "monkey", "🐵"], ["n", "nose", "👃"], ["o", "octopus", "🐙"], ["o", "orange", "🍊"], ["p", "pig", "🐷"], ["p", "pizza", "🍕"], ["q", "queen", "👸"],
  ["r", "rabbit", "🐰"], ["r", "rainbow", "🌈"], ["s", "sun", "☀️"], ["s", "star", "⭐"], ["t", "tree", "🌳"], ["t", "tiger", "🐯"], ["u", "umbrella", "☂️"], ["v", "violin", "🎻"],
  ["w", "whale", "🐳"], ["w", "watch", "⌚"], ["y", "yo-yo", "🪀"], ["z", "zebra", "🦓"]
];
/** 세 글자 낱말 */
const CVC: [string, string][] = [
  ["🐱", "cat"], ["🐶", "dog"], ["☀️", "sun"], ["🐷", "pig"], ["🚌", "bus"], ["🎩", "hat"], ["☕", "cup"], ["🛏️", "bed"], ["📦", "box"], ["🦊", "fox"],
  ["🥚", "egg"], ["🐝", "bee"], ["🐮", "cow"], ["🐜", "ant"], ["🦇", "bat"], ["🚗", "car"], ["🔑", "key"], ["🖊️", "pen"], ["🗺️", "map"], ["🐔", "hen"]
];
const ANI = EW.filter((x) => x[3] === "a" && x[1].length <= 8);
const ENUM = ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
/** 색깔 구 [영어, 그림] */
const CPH: [string, string][] = [
  ["a red heart", "❤️"], ["a blue heart", "💙"], ["a yellow heart", "💛"], ["a green heart", "💚"], ["a purple heart", "💜"], ["a black heart", "🖤"], ["an orange heart", "🧡"],
  ["a red apple", "🍎"], ["a green apple", "🍏"], ["a red car", "🚗"], ["a blue car", "🚙"], ["a yellow star", "⭐"], ["a pink flower", "🌸"], ["a red balloon", "🎈"]
];
/** 수량 구에 쓰는 낱말 [그림, 한 개, 여러 개] */
const PL: [string, string, string][] = [["🐱", "cat", "cats"], ["🐶", "dog", "dogs"], ["🍎", "apple", "apples"], ["⭐", "star", "stars"], ["🐟", "fish", "fish"], ["🎈", "balloon", "balloons"], ["🚗", "car", "cars"], ["🐝", "bee", "bees"], ["🍌", "banana", "bananas"], ["🐸", "frog", "frogs"]];
const phraseOf = (n: number, w: [string, string, string]) => (n === 1 ? `${/^[aeiou]/.test(w[1]) ? "an" : "a"} ${w[1]}` : `${ENUM[n - 1]} ${w[2]}`);
/** 자주 쓰는 낱말 [영어, 뜻] */
const SW: [string, string][] = [["I", "나"], ["you", "너"], ["we", "우리"], ["my", "나의"], ["it", "그것"], ["he", "그 남자아이"], ["she", "그 여자아이"], ["yes", "네"], ["no", "아니요"], ["big", "큰"], ["small", "작은"], ["go", "가다"], ["stop", "멈추다"], ["see", "보다"], ["like", "좋아하다"], ["is", "~이에요"], ["and", "그리고"], ["up", "위로"], ["down", "아래로"], ["happy", "행복한"]];
/** 색깔 묻고 답하기 [그림, 색깔] */
const CQ: [string, string][] = [["🍎", "red"], ["🍌", "yellow"], ["🍇", "purple"], ["🥦", "green"], ["🍊", "orange"], ["🐸", "green"], ["🍓", "red"], ["🌽", "yellow"], ["🐷", "pink"], ["🐻", "brown"], ["⛄", "white"], ["🖤", "black"], ["💙", "blue"], ["🌸", "pink"], ["🍆", "purple"]];
const E5W = ["cat", "dog", "fish", "bird", "rabbit", "lion", "monkey", "bear", "pig", "cow", "horse", "duck", "frog", "tiger", "fox", "panda", "whale", "crab", "apple", "banana", "lemon", "orange", "peach", "car", "bus", "train", "ship", "taxi", "truck", "rocket", "star", "tree", "flower", "cloud", "house", "book", "ball", "clock", "gift", "key", "bed", "drum"];
const E5N = E5W.map((w) => EW.find((x) => x[1] === w)).filter((x): x is (typeof EW)[number] => !!x);
const an = (w: string) => (/^[aeiou]/.test(w) ? "an" : "a");

const E: LRow[][] = [
  // 1단계: 알파벳
  [
    { g: () => { const c = rp(UPS); return trace(c, `대문자 ${c}${lowJo(c)} 따라 써 봐요`, `대문자 ${c}${lowJo(c)} 따라 써 봐요`); }, w: 2 },
    { g: () => { const c = rp(LOWS); return trace(c, `소문자 ${c}${lowJo(c)} 따라 써 봐요`, `소문자 ${c}${lowJo(c)} 따라 써 봐요`); }, w: 2 },
    { g: () => { const c = rp(UPS); return trace(c + c.toLowerCase(), `대문자 ${c}${lowWa(c)} 소문자 ${c.toLowerCase()}${lowJo(c)} 이어서 써요`, `대문자 ${c}${lowWa(c)} 소문자 ${c.toLowerCase()}${lowJo(c)} 이어서 써요`, { t: "trace:pair" }); } },
    { g: () => { const ls = sh(UPS).slice(0, 3); return match("lv:ecase", "대문자와 소문자를 이어요", ls.map((c) => [c, c.toLowerCase()] as [string, string])); } },
    { g: () => { const c = rp(UPS); return { t: "lv:elisten", f: "listen", x: { say: c, lang: "en-US" }, big: "🎧", sub: "잘 듣고 들은 알파벳을 골라요", voice: c, vlang: "en-US", opts: opt(c, UPS), ans: c }; } },
    { g: () => { const c = rp(UPS); return { t: "lv:eul", big: c, bk: "word", sub: `대문자 ${c}의 소문자를 골라요`, voice: `대문자 ${c}의 소문자를 골라요`, opts: opt(c.toLowerCase(), LOWS), ans: c.toLowerCase(), en: c }; } },
    { g: () => { const c = rp(LOWS); return { t: "lv:elu", big: c, bk: "word", sub: `소문자 ${c}의 대문자를 골라요`, voice: `소문자 ${c}의 대문자를 골라요`, opts: opt(c.toUpperCase(), UPS), ans: c.toUpperCase(), en: c }; } }
  ],
  // 2단계: 첫소리 · 그림 보고 낱말 읽기
  [
    { g: () => { const w = rp(ABC.filter((x) => /^[a-z]+$/.test(x[1]))); return speak("lv:esay", "🎤 잘 듣고 영어로 따라 말해요", w[1], "en-US", { big: w[2], voice: w[1], vlang: "en-US" }); } },
    { g: () => { const w = rp(ABC); return trace(w[0], `‘${w[1]}’의 첫 글자를 써요`, `${w[1]}. 첫 글자를 써요`, { big: w[2], t: "trace:efirst" }); }, w: 2 },
    { g: () => { const w = rp(ABC); return { t: "lv:efirst", big: w[2], sub: `‘${w[1]}’의 첫 글자는 무엇일까요?`, voice: `${w[1]}. 첫 글자는 무엇일까요?`, opts: opt(w[0], [...new Set(ABC.map((x) => x[0]))]), ans: w[0], en: w[1] }; }, w: 3 },
    { g: () => { const w = rp(ABC); return { t: "lv:ehear", f: "listen", x: { say: w[1], lang: "en-US" }, big: "🎧", sub: "잘 듣고 알맞은 그림을 골라요", voice: w[1], vlang: "en-US", opts: opt(w[2], ABC.filter((x) => x[0] !== w[0]).map((x) => x[2])), ans: w[2] }; }, w: 2 },
    { g: () => { const w = rp(ABC); return { t: "lv:epw", big: w[2], sub: "그림에 맞는 영어 낱말을 골라요", voice: "그림에 맞는 영어 낱말을 골라요", opts: opt(w[1], ABC.filter((x) => x[0] !== w[0]).map((x) => x[1])), ans: w[1], en: w[1] }; }, w: 2 },
    { g: () => { const ws = pick(ABC.filter((x, i, a) => a.findIndex((y) => y[0] === x[0]) === i), 3); return match("lv:eabc", "첫 글자와 그림을 이어요", ws.map((x) => [x[0], x[2]] as [string, string])); } }
  ],
  // 3단계: 세 글자 낱말 · 색깔·동물·숫자
  [
    { g: () => { const w = rp(SW.filter((x) => /^[a-z]{2,4}$/.test(x[0]))); return trace(w[0], `‘${w[1]}’라는 뜻의 영어 낱말을 써요 · ${w[0]}`, w[0], { t: "trace:esw", vlang: "en-US" }); } },
    { g: () => { const s = rp(SW); return { t: "lv:eswm", big: s[0], bk: "word", sub: `‘${s[0]}’의 뜻은 무엇일까요?`, voice: `${s[0]}. 뜻은 무엇일까요?`, opts: opt(s[1], SW.map((x) => x[1])), ans: s[1], en: s[0] }; }, w: 2 },
    { g: () => { const w = rp(CVC); return trace(w[1], "잘 듣고 들은 낱말을 써요", w[1], { big: "🎧", t: "trace:ehear", vlang: "en-US" }); }, w: 2 },
    {
      g: () => {
        const ks = Object.keys(FAM), k = rp(ks), [w, a] = pick(FAM[k], 2), others = pick(ks.filter((x) => x !== k && x[0] !== k[0] && x[1] !== k[1]), 2);
        return { t: "lv:erhyme", big: w, bk: "word", sub: "끝소리가 같은(라임) 낱말을 골라요", voice: w, vlang: "en-US", opts: sh([a, ...others.map((o) => rp(FAM[o]))]), ans: a };
      }
    },
    { g: () => { const w = rp(CVC); return speak("lv:esayp", "🎤 그림을 영어로 말해요", w[1], "en-US", { big: w[0], voice: "이 그림을 영어로 말해 봐요" }); } },
    { g: () => { const w = rp(CVC); return trace(w[1], `그림의 영어 이름을 써요 · ${w[1]}`, `${w[1]}`, { big: w[0], t: "trace:cvc", vlang: "en-US" }); }, w: 2 },
    {
      g: () => {
        const w = rp(CVC), ch = [...w[1]];
        const extra = sh([..."abcdefghijklmnoprstuwy"].filter((c) => !ch.includes(c))).slice(0, 2);
        if (Math.random() < 0.5) return slots("lv:espell", "tiles", "그림을 보고 철자를 차례대로 놓아요", ch.map(() => null), ch, extra, { big: w[0], voice: w[1], vlang: "en-US" });
        const k = R(0, 2);
        return slots("lv:emiss", "tiles", "빈칸에 알맞은 알파벳을 놓아요", ch.map((c, i) => (i === k ? null : c)), [ch[k]], extra, { big: w[0], voice: w[1], vlang: "en-US" });
      }, w: 3
    },
    { g: () => { const c = rp(ECOL); return { t: "lv:ecol", big: swatch(c[2], 110), bk: "svg", sub: "무슨 색깔일까요? 영어로 골라요", voice: "무슨 색깔일까요? 영어로 골라요", opts: opt(c[0], ECOL.map((x) => x[0])), ans: c[0], en: c[0] }; }, w: 2 },
    { g: () => { const a = rp(ANI); return { t: "lv:eani", big: a[0], sub: "이 동물은 영어로 무엇일까요?", voice: "이 동물은 영어로 무엇일까요?", opts: opt(a[1], ANI.map((x) => x[1])), ans: a[1], en: a[1] }; }, w: 2 },
    { g: () => { const n = R(1, 10), e = rp(["🍎", "⭐", "🐥", "🎈", "🐟", "🌸"]); return { t: "lv:enum", big: countRows(e, n), bk: "html", sub: "몇 개일까요? 영어로 골라요", voice: "몇 개일까요? 영어로 골라요", opts: opt(ENUM[n - 1], ENUM), ans: ENUM[n - 1], en: ENUM[n - 1] }; }, w: 2 },
    { g: () => { const cs = pick(ECOL.filter((c) => c[0] !== "white"), 3); return match("lv:ecolm", "색깔과 영어 낱말을 이어요", cs.map((c) => [swatch(c[2], 40), c[0]] as [string, string])); } }
  ],
  // 4단계: 듣고 그림 고르기 · 짧은 구 · 자주 쓰는 낱말
  [
    { g: () => { const c = rp(CPH); return speak("lv:esayph", "🎤 잘 듣고 따라 말해요", c[0], "en-US", { big: `<span class="spic">${c[1]}</span>${sent(c[0])}`, bk: "html", voice: c[0], vlang: "en-US" }); } },
    {
      g: () => {
        const w = rp(PL), n = R(1, 5), ph = phraseOf(n, w);
        const other = rp(PL.filter((x) => x !== w));
        const m = n === 1 ? R(2, 4) : n - 1;
        const opts = [w[0].repeat(n), w[0].repeat(n === 5 ? 3 : n + 1), w[0].repeat(m), other[0].repeat(n)];
        const u = [...new Set(opts)];
        while (u.length < 3) u.push(rp(PL.filter((x) => x !== w && !u.includes(x[0].repeat(n))))[0].repeat(n));
        return { t: "lv:ephr", big: sent(ph), bk: "html", sub: `‘${ph}’에 맞는 그림을 골라요`, voice: ph, vlang: "en-US", opts: sh(u.slice(0, 4)), ans: w[0].repeat(n), en: ph };
      }, w: 2
    },
    { g: () => { const c = rp(CPH); return { t: "lv:ecph", big: sent(c[0]), bk: "html", sub: `‘${c[0]}’에 맞는 그림을 골라요`, voice: c[0], vlang: "en-US", opts: opt(c[1], CPH.map((x) => x[1])), ans: c[1], en: c[0] }; }, w: 2 }
  ],
  // 5단계: 짧은 문장 · 묻고 답하기
  [
    { g: () => match("lv:eqam", "Match the question and the answer.", pick(QA5, 3) as [string, string][]) },
    { g: () => { const w = rp(E5N); const s = `I see ${an(w[1])} ${w[1]}.`; return speak("lv:esays", "🎤 문장을 영어로 읽어요", s, "en-US", { big: `<span class="spic">${w[0]}</span>${sent(s)}`, bk: "html", voice: "문장을 영어로 소리 내어 읽어 봐요" }); } },
    {
      g: () => {
        const w = rp(E5N), tpl = rp(["I see {a} {w}.", "It is {a} {w}."]);
        const mk = (x: string) => tpl.replace("{a}", an(x)).replace("{w}", x);
        const others = pick(E5N.filter((x) => x[3] !== w[3] || x[1] !== w[1]).map((x) => x[1]).filter((x) => x !== w[1]), 2);
        return { t: "lv:esp", big: w[0], sub: "그림에 맞는 문장을 골라요", voice: "그림에 맞는 문장을 골라요", opts: sh([mk(w[1]), ...others.map(mk)]), ans: mk(w[1]), long: true, en: mk(w[1]) };
      }, w: 2
    },
    { g: () => { const w = rp(E5N); const ws = ["I", "see", an(w[1]), w[1] + "."]; return slots("lv:esent", "order", "낱말 카드를 차례대로 놓아 문장을 만들어요", ws.map(() => null), ws, [], { big: w[0], wide: true, voice: `I see ${an(w[1])} ${w[1]}.`, vlang: "en-US" }); }, w: 2 },
    { g: () => { const c = rp(CQ); return { t: "lv:ecq", big: c[0], sub: "What color is it? <small>(무슨 색이에요?)</small>", voice: "What color is it?", vlang: "en-US", opts: opt(`It's ${c[1]}.`, [...new Set(CQ.map((x) => `It's ${x[1]}.`))], 3), ans: `It's ${c[1]}.`, en: `It's ${c[1]}.` }; }, w: 2 },
    { g: () => { const w = rp(PL), n = R(2, 6); const A = (k: number) => `${ENUM[k - 1][0].toUpperCase()}${ENUM[k - 1].slice(1)} ${w[2]}.`; return { t: "lv:ehow", big: countRows(w[0], n), bk: "html", sub: `How many ${w[2]}? <small>(몇 개예요?)</small>`, voice: `How many ${w[2]}?`, vlang: "en-US", opts: sh([A(n), A(n + 1), A(n > 2 ? n - 1 : n + 2)]), ans: A(n), en: A(n) }; } },
    { g: () => { const w = rp(E5N); const A = (x: string) => `It's ${an(x)} ${x}.`; return { t: "lv:ewhat", big: w[0], sub: "What is it? <small>(이것은 무엇이에요?)</small>", voice: "What is it?", vlang: "en-US", opts: sh([A(w[1]), ...pick(E5N.filter((x) => x[1] !== w[1]).map((x) => A(x[1])), 2)]), ans: A(w[1]), long: true, en: A(w[1]) }; }, w: 2 },
    { g: () => { const w = rp(E5N); const s = `I see ${an(w[1])} ${w[1]}.`; return { t: "lv:els", f: "listen", x: { say: s, lang: "en-US" }, big: "🎧", sub: "문장을 잘 듣고 알맞은 그림을 골라요", voice: s, vlang: "en-US", opts: opt(w[0], E5N.filter((x) => x[1] !== w[1]).map((x) => x[0])), ans: w[0] }; } }
  ]
];

const join = (a: LRow[][], b: LRow[][]) => a.map((rows, i) => [...rows, ...(b[i] || [])]);
export const LV: Record<LvSubj, LRow[][]> = { h: KOR, m: join(M, XM), e: join(join(join(E, XE), XE2), XE3), s: S_LV, a: A_LV, c: C_LV };

/**
 * 단계 문제 하나(형식이 고루 섞이게 가중치로 골라요)
 * prog(0~1): 단계 안에서 몇 번째 문제인지. 은행 앞쪽(쉬운 문제)부터 뒤쪽(어려운 문제)으로 창을 옮겨요.
 */
/** 문제 형식으로 어림한 어려움(⭕❌·고르기 → 잇기·찾기·나누기 → 쓰기·순서·말하기) */
function hardOf(r: LRow): number {
  try {
    const q = r.g();
    if (q.x?.ox) return 1;
    if (!q.f || q.f === "mc" || q.f === "listen") return q.opts.length <= 3 ? 1.5 : 2;
    if (q.f === "match" || q.f === "findall" || q.f === "sort") return 2.5;
    return 3;
  } catch { return 2; }
}
const SORTED = new Map<string, LRow[]>();
/** 쉬운 것부터 어려운 것 순서로 줄 세운 문제 은행(처음 한 번만 계산) */
export function rowsOf(s: LvSubj, lv: number): LRow[] {
  const k = s + lv;
  let r = SORTED.get(k);
  if (!r) {
    const base = LV[s][Math.max(1, Math.min(LV_MAX, lv)) - 1];
    const d = new Map(base.map((x) => [x, hardOf(x)]));
    r = [...base].sort((a, b) => d.get(a)! - d.get(b)!);
    SORTED.set(k, r);
  }
  return r;
}
export function genLevel(s: LvSubj, lv: number, prog = -1): QOut {
  let rows = prog >= 0 ? rowsOf(s, lv) : LV[s][Math.max(1, Math.min(LV_MAX, lv)) - 1];
  if (prog >= 0 && rows.length >= 6) {
    const n = rows.length, w = Math.max(4, Math.ceil(n * 0.6)), st = Math.round(Math.min(1, Math.max(0, prog)) * (n - w));
    rows = rows.slice(st, st + w);
  }
  const q = rp(rows.flatMap((r) => Array(r.w || 1).fill(r) as LRow[])).g();
  return s === "e" ? enInst(q) : q;
}
