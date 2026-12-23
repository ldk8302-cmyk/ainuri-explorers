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

// ═════════════ 한글 ═════════════
/** 흉내 내는 말: [그림, 문장(___ 빈칸), 정답, 종류(m 움직임·빛 / s 소리)] */
const MIM: [string, string, string, "m" | "s"][] = [
  ["🐰", "토끼가 ___ 뛰어요.", "깡충깡충", "m"], ["⭐", "별이 ___ 빛나요.", "반짝반짝", "m"], ["👶", "아기가 ___ 걸어요.", "아장아장", "m"], ["🐢", "거북이가 ___ 기어가요.", "엉금엉금", "m"],
  ["🦆", "오리가 ___ 걸어요.", "뒤뚱뒤뚱", "m"], ["🦋", "나비가 ___ 날아요.", "팔랑팔랑", "m"],
  ["🌧️", "비가 ___ 내려요.", "주룩주룩", "s"], ["⏰", "시계가 ___ 가요.", "똑딱똑딱", "s"], ["🐶", "강아지가 ___ 짖어요.", "멍멍", "s"], ["🐷", "돼지가 ___ 울어요.", "꿀꿀", "s"],
  ["🐸", "개구리가 ___ 울어요.", "개굴개굴", "s"], ["💧", "시냇물이 ___ 흘러요.", "졸졸", "s"], ["🔔", "종이 ___ 울려요.", "땡땡", "s"]
];
/** 반대말: [그림, 낱말, 반대말] */
const OPP: [string, string, string][] = [
  ["🐘", "크다", "작다"], ["🦒", "길다", "짧다"], ["🏔️", "높다", "낮다"], ["🔥", "뜨겁다", "차갑다"], ["🐇", "빠르다", "느리다"], ["☀️", "밝다", "어둡다"],
  ["🚪", "열다", "닫다"], ["😄", "웃다", "울다"], ["🧱", "무겁다", "가볍다"], ["🛁", "깨끗하다", "더럽다"], ["🍬", "많다", "적다"], ["🛣️", "넓다", "좁다"]
];
/** 끝말잇기 세 낱말(첫 낱말을 정하면 이어지는 낱말이 하나뿐이에요) */
const CH3: string[][] = [
  ["나비", "비누", "누나"], ["사자", "자두", "두부"], ["기차", "차표", "표범"], ["바지", "지도", "도토리"], ["수박", "박수", "수건"], ["우유", "유리", "리본"],
  ["하마", "마차", "차례"], ["가방", "방울", "울타리"], ["모자", "자석", "석류"], ["시소", "소라", "라면"], ["거미", "미소", "소나무"], ["고래", "래프팅", "팅커벨"]
].slice(0, 11);
/** 짧은 이야기 + 맞는지 확인할 말 */
const STORY_OX: [string, string, boolean][] = [
  ["민지는 아침에 우유를 마셨어요. 그리고 유치원에 갔어요.", "민지는 아침에 우유를 마셨어요.", true],
  ["민지는 아침에 우유를 마셨어요. 그리고 유치원에 갔어요.", "민지는 아침에 주스를 마셨어요.", false],
  ["하준이는 공원에서 연을 날렸어요. 바람이 불어서 연이 높이 올라갔어요.", "연이 높이 올라갔어요.", true],
  ["하준이는 공원에서 연을 날렸어요. 바람이 불어서 연이 높이 올라갔어요.", "하준이는 바다에서 연을 날렸어요.", false],
  ["비가 와서 서연이는 노란 우산을 썼어요. 웅덩이에서 개구리를 보았어요.", "서연이의 우산은 노란색이에요.", true],
  ["비가 와서 서연이는 노란 우산을 썼어요. 웅덩이에서 개구리를 보았어요.", "서연이는 웅덩이에서 고양이를 보았어요.", false],
  ["도윤이는 아빠와 케이크를 만들었어요. 딸기를 올리고 촛불을 켰어요.", "케이크 위에 딸기를 올렸어요.", true],
  ["도윤이는 아빠와 케이크를 만들었어요. 딸기를 올리고 촛불을 켰어요.", "도윤이는 엄마와 케이크를 만들었어요.", false],
  ["지우는 화분에 물을 주었어요. 며칠 뒤에 빨간 꽃이 피었어요.", "화분에 빨간 꽃이 피었어요.", true],
  ["지우는 화분에 물을 주었어요. 며칠 뒤에 빨간 꽃이 피었어요.", "지우는 화분에 우유를 주었어요.", false]
];
/** 이야기 순서(그림 카드 세 장) */
const SEQ3: string[][] = [
  ["🥚 알이 있어요", "🐣 알에서 나와요", "🐔 닭이 돼요"], ["🌱 씨앗을 심어요", "🌿 싹이 터요", "🌻 꽃이 피어요"], ["❄️ 눈이 내려요", "⛄ 눈사람을 만들어요", "💧 해가 나서 녹아요"],
  ["🍞 빵을 꺼내요", "🥪 샌드위치를 만들어요", "😋 맛있게 먹어요"], ["✉️ 편지를 써요", "📮 우체통에 넣어요", "😊 친구가 받아요"], ["🛁 목욕을 해요", "👕 잠옷을 입어요", "😴 잠을 자요"]
];
/** 묻는 문장 · 알려 주는 문장 */
const ASK = ["어디에 가니?", "이름이 뭐예요?", "몇 살이에요?", "무엇을 먹을까?", "같이 놀래?", "누가 왔어요?"];
const TELL = ["나는 일곱 살이에요.", "하늘이 파래요.", "강아지가 뛰어요.", "꽃이 피었어요.", "비가 와요.", "밥을 먹었어요."];
/** 듣고 답하기: [이야기, 질문, 정답 그림, 다른 그림] */
const STORY_L: [string, string, string, string[]][] = [
  ["토끼는 당근을 좋아해요. 오늘은 당근 세 개를 먹었어요.", "토끼가 먹은 것은?", lab("🥕", "당근"), [lab("🍎", "사과"), lab("🍌", "바나나")]],
  ["비가 와서 지호는 장화를 신었어요. 그리고 노란 우산을 썼어요.", "지호가 신은 것은?", lab("👢", "장화"), [lab("👟", "운동화"), lab("🧦", "양말")]],
  ["서아는 놀이터에서 그네를 탔어요. 친구와 미끄럼틀도 탔어요.", "서아가 간 곳은?", lab("🎠", "놀이터"), [lab("🏖️", "바닷가"), lab("🏫", "학교")]],
  ["아빠가 생일 선물로 자전거를 주셨어요. 민준이는 신나게 자전거를 탔어요.", "민준이가 받은 선물은?", lab("🚲", "자전거"), [lab("🧸", "곰 인형"), lab("⚽", "축구공")]],
  ["밤이 되자 하늘에 둥근 달이 떴어요. 하윤이는 창밖을 보며 잠이 들었어요.", "하늘에 뜬 것은?", lab("🌕", "둥근 달"), [lab("☀️", "해"), lab("🌈", "무지개")]]
];
const ANI_POS: [string, string][] = [["🐱", "고양이"], ["🐶", "강아지"], ["🐰", "토끼"], ["🦆", "오리"]]; // 56단계: 그린 그림이 있는 네 동물
const POS_OF: Record<"탁자" | "상자", Pos[]> = { 탁자: ["위", "아래", "옆"], 상자: ["안", "위", "옆"] };

export const XH: LRow[][] = [
  // 1단계: 자음·모음 소리 · 첫소리
  [
    { g: () => { const c = rp(FIRSTS), [a, b] = pick(byCho(c), 2), others = pick(WORDS.filter((x) => cho(x[1][0]) !== c), 3); const L = (x: [string, string]) => lab(x[0], x[1]); return { t: "lv:hfsame", big: a[0], sub: `‘${a[1]}’${jo(a[1], "과/와")} 첫소리가 같은 그림을 골라요`, voice: `${a[1]}. 첫소리가 같은 그림을 골라요`, opts: sh([L(b), ...others.map(L)]), ans: L(b) }; } },
    { g: () => { const c = rp(FIRSTS), same = pick(byCho(c), 3), odd = rp(WORDS.filter((x) => cho(x[1][0]) !== c)); const L = (x: [string, string]) => lab(x[0], x[1]); return { t: "lv:hodd", big: "🔍", sub: "첫소리가 다른 하나를 골라요", voice: "첫소리가 다른 하나를 골라요", opts: sh([...same.map(L), L(odd)]), ans: L(odd) }; } },
    { g: () => { const w = rp(FW), c0 = cho(w[1][0]), yes = Math.random() < 0.5, c = yes ? c0 : rp(FIRSTS.filter((x) => x !== c0)); return ox("lv:hox1", `‘${w[1]}’의 첫소리는 ${CNAME[c]}(${c})이에요.`, yes, w[0]); } },
    { g: () => { const [c1, c2] = pick(FIRSTS, 2); return sort("lv:hsort", "첫소리가 같은 것끼리 나누어 담아요", `${c1} 소리`, `${c2} 소리`, byCho(c1).map((x) => lab(x[0], x[1])), byCho(c2).map((x) => lab(x[0], x[1])), 6, `${CNAME[c1]} 소리와 ${CNAME[c2]} 소리로 시작하는 것을 나누어 담아요`); } },
    {
      g: () => {
        const c = rp(FIRSTS), hit = rp(byCho(c)), rest = pick(WORDS.filter((x) => cho(x[1][0]) !== c), 4);
        const all = sh([hit, ...rest]);
        const big = scene("yard", all.map((x, i) => ({ e: x[0], x: 40 + i * 60, y: i % 2 ? 160 : 128, s: 48 })), "마당 그림");
        const L = (x: [string, string]) => lab(x[0], x[1]);
        return { t: "lv:hscene", big, bk: "svg", sub: `그림 속에서 ${CNAME[c]}(${c}) 소리로 시작하는 것을 골라요`, voice: `그림 속에서 ${CNAME[c]} 소리로 시작하는 것을 골라요`, opts: sh([hit, ...rest.slice(0, 3)]).map(L), ans: L(hit) };
      }
    }
  ],
  // 2단계: 받침 없는 두 글자 낱말
  [
    {
      g: () => {
        const w = rp(TWO), i = R(0, 1), a = w[1][i];
        const pool = [...new Set(TWO.flatMap((x) => [...x[1]]))].filter((s) => s !== a && !TWO.some((x) => x[1] === (i ? w[1][0] + s : s + w[1][1])));
        const shown = i ? `${w[1][0]}□` : `□${w[1][1]}`;
        return { t: "lv:hmiss", big: `<span class="spic">${w[0]}</span>${sent(shown)}`, bk: "html", sub: "빈칸에 들어갈 글자를 골라요", voice: `${w[1]}. 빈칸에 들어갈 글자를 골라요`, opts: opt(a, pool), ans: a };
      }
    },
    { g: () => { const w = rp(TWO), yes = Math.random() < 0.5, nm = yes ? w[1] : rp(TWO.filter((x) => x[1] !== w[1] && x[0] !== w[0]))[1]; return ox("lv:hox2", `그림의 이름은 ‘${nm}’${jo(nm, "이에요/예요")}.`, yes, w[0], { voice: `그림 이름이 맞으면 동그라미, 틀리면 엑스를 골라요` }); } },
    {
      g: () => {
        const ws = pick(TWO, 4), miss = rp(TWO.filter((x) => !ws.includes(x) && !ws.some((y) => y[0] === x[0])));
        const big = scene("yard", ws.map((x, i) => ({ e: x[0], x: 46 + i * 76, y: i % 2 ? 160 : 132, s: 54 })), "그림");
        return { t: "lv:hnot", big, bk: "svg", sub: "그림에 <b>없는</b> 것의 이름을 골라요", voice: "그림에 없는 것의 이름을 골라요", opts: sh([miss, ...ws.slice(0, 3)].map((x) => x[1])), ans: miss[1], ...NR };
      }
    }
  ],
  // 3단계: 반대말 · 흉내 내는 말
  [
    { g: () => { const o = rp(OPP), flip = Math.random() < 0.5, [a, b] = flip ? [o[2], o[1]] : [o[1], o[2]]; return { t: "lv:hopp", big: `<span class="spic">${o[0]}</span>${sent(a)}`, bk: "html", sub: `‘${a}’의 반대말을 골라요`, voice: `${a}. 반대말을 골라요`, opts: opt(b, OPP.filter((x) => x !== o).flatMap((x) => [x[1], x[2]])), ans: b }; } },
    { g: () => match("lv:hoppm", "뜻이 반대인 말끼리 이어요", pick(OPP, 3).map((x) => [x[1], x[2]] as [string, string])) },
    { g: () => { const m = rp(MIM), pool = MIM.filter((x) => x[3] !== m[3]).map((x) => x[2]); return { t: "lv:hmim", big: `<span class="spic">${m[0]}</span>${sent(m[1].replace("___", "□□"))}`, bk: "html", sub: "빈칸에 알맞은 흉내 내는 말을 골라요", voice: `${m[1].replace("___", "무엇")} 빈칸에 알맞은 흉내 내는 말을 골라요`, opts: opt(m[2], pool, 3), ans: m[2] }; } },
    { g: () => { const m = rp(MIM), yes = Math.random() < 0.5, w = yes ? m[2] : rp(MIM.filter((x) => x[3] !== m[3]))[2]; return ox("lv:hox3", m[1].replace("___", w), yes, m[0]); } }
  ],
  // 4단계: 문장 읽고 그림 고르기 · 끝말잇기
  [
    { g: () => { const c = rp(CH3), others = CH3.filter((x) => x !== c).flatMap((x) => x).filter((x) => x[0] !== c[0][c[0].length - 1] && x !== c[0]); return { t: "lv:hchain", big: sent(`${c[0]} → ?`), bk: "html", sub: `끝말잇기! ‘${c[0]}’ 다음에 올 낱말을 골라요`, voice: `끝말잇기! ${c[0]}. 다음에 올 낱말을 골라요`, opts: opt(c[1], others), ans: c[1] }; } },
    { g: () => { const c = rp(CH3), ends = [c[0], c[1]].map((w) => w[w.length - 1]), ex = rp(CH3.filter((x) => x !== c).flatMap((x) => x).filter((w) => !ends.includes(w[0]))); return slots("lv:hchaino", "order", "끝말잇기가 되도록 낱말 카드를 놓아요", [c[0], null, null], [c[1], c[2]], [ex], { voice: `${c[0]}부터 끝말잇기가 되도록 낱말 카드를 놓아요` }); } },
    {
      g: () => {
        const a = rp(ANI_POS), ref = rp(["탁자", "상자"] as const), ps = POS_OF[ref], p = rp(ps);
        const s = `${josa(a[1], "이/가")} ${ref} ${p}에 있어요.`;
        const mk = (q: Pos) => posScene(a[0], q, ref).replace('width="320" height="200"', 'width="150" height="94"');
        return { t: "lv:hsscene", big: sent(s), bk: "html", sub: "문장을 읽고 알맞은 그림을 골라요", voice: "문장을 읽고 알맞은 그림을 골라요", opts: sh(ps.map(mk)), ans: mk(p), ...NR };
      }
    },
    { g: () => { const a = rp(ANI_POS), ref = rp(["탁자", "상자"] as const), ps = POS_OF[ref], p = rp(ps), yes = Math.random() < 0.5, q = yes ? p : rp(ps.filter((x) => x !== p)); return ox("lv:hox4", `${josa(a[1], "이/가")} ${ref} ${q}에 있어요.`, yes, posScene(a[0], p, ref)); } }
  ],
  // 5단계: 이야기 읽기
  [
    { g: () => { const s = rp(STORY_OX); return ox("lv:hox5", s[1], s[2], `<span class="lvstory">${s[0]}</span>`, { sub: `<b>이야기를 읽고</b> ‘${s[1]}’<small class="oxq">이야기와 맞으면 ⭕, 틀리면 ❌</small>`, voice: `${s[0]} ${s[1]} 이야기와 맞으면 동그라미, 틀리면 엑스를 골라요` }); } },
    { g: () => sort("lv:hpsort", "묻는 문장(?)과 알려 주는 문장(.)을 나누어 담아요", "❓ 묻는 문장", "💬 알려 주는 문장", pick(ASK, 3), pick(TELL, 3), 6, "묻는 문장과 알려 주는 문장을 나누어 담아요") },
    { g: () => { const s = rp(STORY_L); return { t: "lv:hstoryl", f: "listen", x: { say: s[0], lang: "ko-KR" }, big: "🎧", sub: `이야기를 잘 듣고 답해요. ${s[1]}`, voice: `${s[0]} ${s[1]}`, opts: sh([s[2], ...s[3]]), ans: s[2] }; } },
    { g: () => { const q = rp(SEQ3); return slots("lv:hseq", "order", "이야기 순서대로 그림 카드를 놓아요", [null, null, null], q.map((x) => { const [e, ...w] = x.split(" "); return lab(e, w.join(" ")); }), [], { voice: "이야기 순서대로 그림 카드를 놓아요" }); } }
  ]
];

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
    { g: () => { const { o, n, big } = countScene(9, 15); return keypad("lv:mscnk", `${PLACE[o[3]]} ${josa(o[1], "은/는")} 모두 몇 ${o[2]}일까요? 세어서 숫자를 눌러요`, n, big, undefined, "svg"); } },
    {
      g: () => {
        const es = pick(LR, 5), i = R(0, 3), right = Math.random() < 0.5, j = right ? i + 1 : i;
        const me = right ? es[i] : es[i + 1];
        return { t: "lv:mlr", big: lineScene(es.map((x) => x[0])), bk: "svg", sub: `${me[1]}의 바로 ${right ? "<b>오른쪽</b>" : "<b>왼쪽</b>"}에 있는 동물은?`, voice: `${me[1]}의 바로 ${right ? "오른쪽" : "왼쪽"}에 있는 동물은?`, opts: sh(pick(es.filter((x) => x !== me && x !== es[j]), 3).concat([es[j]])).map((x) => lab(x[0], x[1])), ans: lab(es[j][0], es[j][1]) };
      }
    },
    { g: () => { const add = Math.random() < 0.5, a = R(2, 9), b = add ? R(1, 10 - a) : R(1, a - 1), r = add ? a + b : a - b, yes = Math.random() < 0.5, s = yes ? r : r + rp([-1, 1]); return ox("lv:mox3", `${a} ${add ? "+" : "−"} ${b} = ${s}`, yes, `<span class="lvsent">${a} ${add ? "+" : "−"} ${b} = ${s}</span>`, { sub: `계산이 맞을까요?<small class="oxq">맞으면 ⭕, 틀리면 ❌</small>`, voice: `${a} ${add ? "더하기" : "빼기"} ${josa(String(b), "은/는")} ${s}. 맞으면 동그라미, 틀리면 엑스를 골라요` }); } },
    { g: () => { const n = R(2, 9); return { t: "lv:mcoin1", big: coins(Array(n).fill(10)), bk: "svg", sub: "10원짜리 동전이에요. 모두 얼마일까요?", opts: wonOpts(n * 10, 10), ans: won(n * 10) }; } }
  ],
  // 4단계: 20까지 세기 · 여러 동전 · 시계 ⭕❌
  [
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
    { g: () => { const used = new Set<number>(), pairs: [string, string][] = []; while (pairs.length < 3) { const a = R(11, 16), b = R(1, 3), r = a + b; if (used.has(r)) continue; used.add(r); pairs.push([`${a} + ${b}`, String(r)]); } return match("lv:msum20", "식과 답을 이어요", pairs); } },
    { g: () => { const ns = pick(Array.from({ length: 10 }, (_, i) => String(i + 11)), 4).sort((a, b) => +a - +b); return slots("lv:mord20", "order", "작은 수부터 차례로 놓아요", ns.map(() => null), ns, []); } },
    { g: () => { const p = rp([10, 20, 50]), n = R(2, 5), item = rp([["🍬", "사탕"], ["🍪", "쿠키"], ["🖍️", "크레파스"]]); return { t: "lv:mshop", big: `<span class="spic">${item[0]}</span>${sent(`한 개 ${p}원`)}`, bk: "html", sub: `${item[1]} ${n}개를 사려면 모두 얼마가 필요할까요?`, opts: wonOpts(p * n, p), ans: won(p * n) }; } },
    { g: () => { const l = [...Array(R(1, 2)).fill(500), ...Array(R(1, 4)).fill(100)], s = l.reduce((a, b) => a + b, 0); return { t: "lv:mcoin3", big: coins(l), bk: "svg", sub: "동전은 모두 얼마일까요?", opts: wonOpts(s, 100), ans: won(s) }; } }
  ]
];
export const _lv20 = { TWO, WORDS, FIRSTS, MIM, OPP, CH3, STORY_OX, SEQ3, SC, HEAVY, NUM_KO };
