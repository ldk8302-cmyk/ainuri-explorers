/**
 * 20단계: 학습지 수준으로 넓힌 단계 문제(한글·수학·영어 보강)
 * - 형식: 그림 보고 고르기 · 듣고 고르기 · 줄 긋기 · 순서 · 빈칸 · 분류 · 다른 것 찾기 · 규칙 · 장면 속 세기/찾기 · ⭕❌
 * - 장면 그림(art/scene.ts)으로 세기·위치·비교를 한 장면 안에서 풀어요.
 * - 정답이 보기 안에 딱 하나만 있도록 헷갈리는 보기는 처음부터 빼요(자동 점검 테스트로 확인).
 */
import { R, rp, sh } from "../core/util";
import { cho, hasJong, josa, jo } from "../core/hangul";
import { clock, coins } from "../art/quizArt";
import { crowd, posScene, scene, pencils, seesaw, SHAPE_PICS, lineScene, INK, type Bg, type Pos } from "../art/scene";
import { CNAME, NUM_KO, keypad, lab, match, slots, sort } from "./interactive";
import { W } from "./hangul";
import { nums } from "./common";
import { type LRow, pick, opt, NR, sent, ox } from "./lvkit";
import type { QOut } from "./types";

const st = `stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;
const svgBk = (big: string): QOut["bk"] => (big.startsWith("<svg") ? "svg" : "html");
/** 받침 없는 두 글자 낱말 */
const TWO = W.filter((x) => x[1].length === 2 && !hasJong(x[1]));
const uniqE = <T extends [string, string]>(a: T[]) => a.filter((x, i) => a.findIndex((y) => y[0] === x[0] || y[1] === x[1]) === i);
const WORDS = uniqE(W.map((x) => [x[0], x[1]] as [string, string]));
const FIRSTS = [...new Set(WORDS.map((x) => cho(x[1][0])))].filter((c) => c !== "ㅇ" && CNAME[c] && WORDS.filter((x) => cho(x[1][0]) === c).length >= 3);
const FW = WORDS.filter((x) => FIRSTS.includes(cho(x[1][0])));
const byCho = (c: string) => WORDS.filter((x) => cho(x[1][0]) === c);

// ═════════════ 수학 ═════════════
/** 장면 세기 재료: [그림, 이름, 세는 말, 배경, 같은 장면에 섞을 것] */
const SC: [string, string, string, Bg, string][] = [
  ["🐶", "강아지", "마리", "yard", "🐱"], ["🐱", "고양이", "마리", "yard", "🐶"], ["🐥", "병아리", "마리", "yard", "🐔"], ["🦆", "오리", "마리", "pond", "🐸"], ["🐸", "개구리", "마리", "pond", "🦆"],
  ["🐟", "물고기", "마리", "sea", "🦀"], ["🦀", "게", "마리", "sea", "🐟"], ["🍎", "사과", "개", "table", "🍊"], ["🍊", "귤", "개", "table", "🍎"], ["🍪", "쿠키", "개", "table", "🍩"],
  ["🦋", "나비", "마리", "sky", "🐝"], ["🎈", "풍선", "개", "sky", "⭐"], ["⚽", "공", "개", "room", "🧸"], ["🧸", "곰 인형", "개", "room", "⚽"], ["🌷", "튤립", "송이", "yard", "🦋"]
];
const PLACE: Record<Bg, string> = { yard: "마당에", pond: "연못가에", sea: "바다에", table: "식탁 위에", sky: "하늘에", room: "방에", plain: "그림에" };
function countScene(lo: number, hi: number, extra = true) {
  const o = rp(SC), n = R(lo, hi), k = extra ? R(1, Math.min(4, Math.max(1, 22 - n))) : 0;
  const big = crowd(o[3], k ? [[o[0], n], [o[4], k]] : [[o[0], n]], `${o[1]} ${n}${o[2]}`);
  return { o, n, big };
}
const ANI_POS: [string, string][] = [["🐱", "고양이"], ["🐶", "강아지"], ["🐰", "토끼"], ["🦆", "오리"]]; // 56단계: 그린 그림이 있는 네 동물
const POS_OF: Record<"탁자" | "상자", Pos[]> = { 탁자: ["위", "아래", "옆"], 상자: ["안", "위", "옆"] };
/** 색이 다른 작은 모양(다른 것 찾기) */
const PAL = ["#ff8fab", "#8fd3ff", "#ffd166", "#95d5b2", "#c9a0ff"];
function shp(n: number, c: string) {
  const b = n === 0 ? `<circle cx="40" cy="40" r="28" fill="${c}" ${st}/>` : n === 3 ? `<path d="M40 10l30 54h-60z" fill="${c}" ${st}/>` : `<rect x="13" y="13" width="54" height="54" rx="6" fill="${c}" ${st}/>`;
  return `<svg viewBox="0 0 80 80" width="64" height="64" role="img" aria-label="${["동그라미", "", "", "세모", "네모"][n]}">${b}</svg>`;
}
const HEAVY: [string, string, string, string][] = [["🍉", "수박", "🍓", "딸기"], ["📚", "책 꾸러미", "🎈", "풍선"], ["🐘", "코끼리", "🐭", "생쥐"], ["🎃", "호박", "🍒", "체리"], ["🧱", "벽돌", "🍃", "나뭇잎"], ["🐻", "곰", "🐰", "토끼"]];
const LR: [string, string][] = [["🐶", "강아지"], ["🐱", "고양이"], ["🐰", "토끼"], ["🐻", "곰"], ["🐷", "돼지"], ["🐸", "개구리"], ["🦊", "여우"], ["🐼", "판다"]];
const won = (n: number) => `${n}원`;
const wonOpts = (a: number, step: number) => { const s = new Set([a]); for (const d of sh([-2, -1, 1, 2])) { if (s.size >= 4) break; if (a + d * step > 0) s.add(a + d * step); } return sh([...s]).map(won); };

export const XM: LRow[][] = [
  // 1단계: 장면 속 세기(10까지) · 위치 · 다른 모양
  [
    {
      g: () => {
        const es = pick(LR, 5), i = R(0, 3), right = Math.random() < 0.5, j = right ? i + 1 : i;
        const me = right ? es[i] : es[i + 1];
        return { t: "lv:mlr", big: lineScene(es.map((x) => x[0])), bk: "svg", sub: `${me[1]}의 바로 ${right ? "<b>오른쪽</b>" : "<b>왼쪽</b>"}에 있는 동물은?`, voice: `${me[1]}의 바로 ${right ? "오른쪽" : "왼쪽"}에 있는 동물은?`, opts: sh(pick(es.filter((x) => x !== me && x !== es[j]), 3).concat([es[j]])).map((x) => lab(x[0], x[1])), ans: lab(es[j][0], es[j][1]) };
      }
    },
    { g: () => { const { o, n, big } = countScene(2, 8); return { t: "lv:mscn", big, bk: "svg", sub: `${PLACE[o[3]]} ${josa(o[1], "은/는")} 모두 몇 ${o[2]}일까요?`, opts: nums(n, 1, 12), ans: String(n) }; }, w: 2 },
    { g: () => { const { o, n, big } = countScene(2, 8, false), yes = Math.random() < 0.5, m = yes ? n : n + rp([-1, 1]); return ox("lv:mox1", `${josa(o[1], "이/가")} ${m}${o[2]} 있어요.`, yes, big); } },
    { g: () => { const a = rp(ANI_POS), ref = rp(["탁자", "상자"] as const), p = rp(POS_OF[ref]); return { t: "lv:mpos", big: posScene(a[0], p, ref), bk: "svg", sub: `${josa(a[1], "은/는")} ${ref}의 어디에 있나요?`, opts: ["위", "아래", "안", "옆"], ans: p }; } },
    { g: () => { const [a, b] = pick([0, 3, 4], 2), cs = sh(PAL); const same = [0, 1, 2].map((i) => shp(a, cs[i])), odd = shp(b, cs[3]); return { t: "lv:modd", big: "🔍", sub: "모양이 다른 하나를 골라요", opts: sh([...same, odd]), ans: odd }; } }
  ],
  // 2단계: 많고 적음 · 길이 · 무게 · 모양으로 만든 그림
  [
    {
      g: () => {
        const pool = sh(SC.filter((x) => x[3] === "yard" || x[3] === "table")).slice(0, 3), ns = sh([R(2, 3), R(4, 5), R(6, 8)]);
        const big = crowd("yard", pool.map((x, i) => [x[0], ns[i]] as [string, number]), "여러 가지");
        const i = ns.indexOf(Math.max(...ns));
        return { t: "lv:mmore", big, bk: "svg", sub: "가장 <b>많은</b> 것은 무엇일까요?", voice: "가장 많은 것은 무엇일까요?", opts: sh(pool.map((x) => lab(x[0], x[1]))), ans: lab(pool[i][0], pool[i][1]) };
      }
    },
    {
      g: () => {
        const ls = sh([R(2, 3), R(5, 6), R(8, 9)]), nm = ["가", "나", "다"], long = Math.random() < 0.5;
        const i = ls.indexOf(long ? Math.max(...ls) : Math.min(...ls));
        return { t: "lv:mlen", big: pencils(ls, nm), bk: "svg", sub: `가장 ${long ? "<b>긴</b>" : "<b>짧은</b>"} 색연필은 어느 것일까요?`, voice: `가장 ${long ? "긴" : "짧은"} 색연필은 어느 것일까요?`, opts: nm, ans: nm[i] };
      }
    },
    { g: () => { const h = rp(HEAVY), left = Math.random() < 0.5; const big = left ? seesaw(h[0], h[2], true) : seesaw(h[2], h[0], false); return { t: "lv:mweight", big, bk: "svg", sub: "시소를 보고 <b>더 무거운</b> 것을 골라요", voice: "시소를 보고 더 무거운 것을 골라요", opts: [lab(h[0], h[1]), lab(h[2], h[3])], ans: lab(h[0], h[1]) }; } },
    {
      g: () => {
        const p = rp(SHAPE_PICS), ks = (Object.keys(p.parts) as (keyof typeof p.parts)[]).filter((k) => p.parts[k] > 0), k = rp(ks), n = p.parts[k];
        return { t: "lv:mshape", big: p.svg, bk: "svg", sub: `모양으로 만든 ${p.name} 그림이에요. ${josa(k, "은/는")} 몇 개일까요?`, opts: ["1", "2", "3", "4"], ans: String(n) };
      }
    },
    { g: () => { const n = rp([0, 3, 4]), nm: Record<number, string> = { 0: "동그라미", 3: "세모", 4: "네모" }, yes = Math.random() < 0.5, said = yes ? nm[n] : nm[rp([0, 3, 4].filter((x) => x !== n))]; return ox("lv:mox2", `이 모양은 ${said}예요.`, yes, shp(n, rp(PAL)).replace('width="64" height="64"', 'width="130" height="130"')); } }
  ],
  // 3단계: 15까지 세기 · 왼쪽/오른쪽 · 계산 ⭕❌ · 10원 동전
  [
    { g: () => { const add = Math.random() < 0.5, a = R(2, 9), b = add ? R(1, 10 - a) : R(1, a - 1), r = add ? a + b : a - b, yes = Math.random() < 0.5, s = yes ? r : r + rp([-1, 1]); return ox("lv:mox3", `${a} ${add ? "+" : "−"} ${b} = ${s}`, yes, `<span class="lvsent">${a} ${add ? "+" : "−"} ${b} = ${s}</span>`, { sub: `계산이 맞을까요?<small class="oxq">맞으면 ⭕, 틀리면 ❌</small>`, voice: `${a} ${add ? "더하기" : "빼기"} ${josa(String(b), "은/는")} ${s}. 맞으면 동그라미, 틀리면 엑스를 골라요` }); } }
  ],
  // 4단계: 20까지 세기 · 여러 동전 · 시계 ⭕❌
  [
    { g: () => { const p = 10, n = R(2, 5), item = rp([["🍬", "사탕"], ["🍪", "쿠키"], ["🖍️", "크레파스"]]); return { t: "lv:mshop", big: `<span class="spic">${item[0]}</span>${sent(`한 개 ${p}원`)}`, bk: "html", sub: `${item[1]} ${n}개를 사려면 모두 얼마가 필요할까요?`, opts: wonOpts(p * n, p), ans: won(p * n) }; } },
    { g: () => { const ns = pick(Array.from({ length: 10 }, (_, i) => String(i + 11)), 4).sort((a, b) => +a - +b); return slots("lv:mord20", "order", "작은 수부터 차례로 놓아요", ns.map(() => null), ns, []); } },
    { g: () => { const n = R(2, 9); return { t: "lv:mcoin1", big: coins(Array(n).fill(10)), bk: "svg", sub: "10원짜리 동전이에요. 모두 얼마일까요?", opts: wonOpts(n * 10, 10), ans: won(n * 10) }; } },
    { g: () => { const { o, n, big } = countScene(9, 15); return keypad("lv:mscnk", `${PLACE[o[3]]} ${josa(o[1], "은/는")} 모두 몇 ${o[2]}일까요? 세어서 숫자를 눌러요`, n, big, undefined, "svg"); } },
    { g: () => { const { o, n, big } = countScene(14, 20, false); return keypad("lv:mscn20", `${josa(o[1], "을/를")} 10개씩 묶어 세어 보세요. 모두 몇 ${o[2]}일까요?`, n, big, undefined, "svg"); } },
    { g: () => { const l = [...Array(R(1, 2)).fill(50), ...Array(R(1, 4)).fill(10)], s = l.reduce((a, b) => a + b, 0); return { t: "lv:mcoin2", big: coins(l), bk: "svg", sub: "동전은 모두 얼마일까요?", opts: wonOpts(s, 10), ans: won(s) }; } },
    { g: () => { const ls = pick([[10, 10], [50], [50, 10], [10, 10, 10], [50, 50]], 3); return match("lv:mcoinm", "동전과 알맞은 돈을 이어요", ls.map((l) => [coins(l).replace(/width="\d+" height="\d+"/, 'width="120" height="40"'), won(l.reduce((a, b) => a + b, 0))] as [string, string])); } },
    { g: () => { const pool = pick(SC.filter((x) => x[3] === "yard"), 2), ns = sh([R(11, 13), R(15, 18)]); const big = crowd("yard", pool.map((x, i) => [x[0], ns[i]] as [string, number]), "두 가지"); const i = ns[0] > ns[1] ? 0 : 1; return { t: "lv:mmore20", big, bk: "svg", sub: `${josa(pool[0][1], "과/와")} ${pool[1][1]} 중 어느 것이 더 많을까요?`, opts: pool.map((x) => lab(x[0], x[1])), ans: lab(pool[i][0], pool[i][1]) }; } },
    { g: () => { const h = R(1, 12), half = Math.random() < 0.4, yes = Math.random() < 0.5, sh2 = yes ? h : (h % 12) + 1; return ox("lv:mclkox", `시계는 ${sh2}시${half ? " 30분을" : "를"} 가리켜요.`, yes, clock(h, half ? 30 : 0)); } }
  ],
  // 5단계: 20까지 덧셈·뺄셈 · 그림 이야기 · 물건 사기
  [
    { g: () => { const a = R(11, 15), b = R(1, 19 - a > 5 ? 5 : 19 - a), r = a + b; return { t: "lv:madd20", big: `${a} + ${b} = ?`, bk: "expr", sub: "더하면 얼마일까요?", opts: nums(r, 10, 20), ans: String(r) }; } },
    { g: () => { const a = R(13, 19), b = R(1, a % 10), r = a - b; return { t: "lv:msub20", big: `${a} − ${b} = ?`, bk: "expr", sub: "빼면 얼마일까요?", opts: nums(r, 9, 19), ans: String(r) }; } },
    {
      g: () => {
        const o = rp(SC.filter((x) => x[2] === "마리")), n = R(5, 9), m = R(2, 6), add = Math.random() < 0.5;
        const big = crowd(o[3], [[o[0], n]], `${o[1]} ${n}${o[2]}`);
        return add
          ? { t: "lv:mstoryS+", big, bk: "svg", sub: `${PLACE[o[3]]} ${o[1]} ${n}${o[2]}가 있어요. ${m}${o[2]}가 더 왔어요. 모두 몇 ${o[2]}일까요?`, opts: nums(n + m, 5, 16), ans: String(n + m) }
          : { t: "lv:mstoryS-", big, bk: "svg", sub: `${PLACE[o[3]]} ${o[1]} ${n}${o[2]}가 있어요. ${Math.min(m, n - 1)}${o[2]}가 떠났어요. 남은 것은 몇 ${o[2]}일까요?`, opts: nums(n - Math.min(m, n - 1), 1, 10), ans: String(n - Math.min(m, n - 1)) };
      }
    },
    { g: () => { const a = R(11, 15), b = R(1, 4), add = Math.random() < 0.5, r = add ? a + b : a - b, yes = Math.random() < 0.5, s = yes ? r : r + rp([-1, 1]); return ox("lv:mox5", `${a} ${add ? "+" : "−"} ${b} = ${s}`, yes, `<span class="lvsent">${a} ${add ? "+" : "−"} ${b} = ${s}</span>`, { sub: `계산이 맞을까요?<small class="oxq">맞으면 ⭕, 틀리면 ❌</small>`, voice: `${a} ${add ? "더하기" : "빼기"} ${josa(String(b), "은/는")} ${s}. 맞으면 동그라미, 틀리면 엑스를 골라요` }); } },
    { g: () => { const used = new Set<number>(), pairs: [string, string][] = []; while (pairs.length < 3) { const a = R(11, 16), b = R(1, 3), r = a + b; if (used.has(r)) continue; used.add(r); pairs.push([`${a} + ${b}`, String(r)]); } return match("lv:msum20", "식과 답을 이어요", pairs); } }
  ]
];
