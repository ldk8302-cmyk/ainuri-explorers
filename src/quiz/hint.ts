/**
 * 💡 선생님 힌트: 보기를 지우는 대신, 문제를 푸는 방법을 알려 줘요.
 * - 수학: 어떻게 세고 더하는지(이어 세기·거꾸로 세기·묶어 세기·규칙의 크기)
 * - 글자: 첫소리(초성)·글자 수·소리 내어 읽기
 * - 영어: 첫 알파벳·소리 듣기
 * - 생활 지식: 생각하는 길잡이 + 첫소리
 * 정답을 그대로 말하지는 않아요.
 */
import { cho, josa } from "../core/hangul";
import type { Q } from "./types";

const strip = (t: string) => t.replace(/<[^>]*>/g, " ").replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, "").replace(/\s+/g, " ").trim();
const numsIn = (t: string) => [...strip(t).matchAll(/\d+/g)].map((m) => Number(m[0]));
const J = (n: number, pair: string) => josa(String(n), pair);
const isNum = (t: string) => /^\d+\s*[가-힣]*$/.test(strip(t));

/** 계산식 힌트: a + b = ? · c − a = ? · a + ? = c */
function exprHint(big: string): string | null {
  const m = strip(big).match(/^(\d+|\?)\s*([+−-])\s*(\d+|\?)\s*=\s*(\d+|\?)$/);
  if (!m) return null;
  const [, A, op, B, C] = m;
  const a = Number(A), b = Number(B), c = Number(C);
  const tens = (x: number) => Math.floor(x / 10) * 10;
  if (op === "+" && C === "?") {
    if (A === B && a < 10) return `손가락 ${a}개를 두 번 세어 봐요. 같은 수를 두 번 더하는 거예요!`;
    if (a >= 10 && b >= 10 && a % 10 && b % 10) return `10개 묶음끼리 먼저 더해요: ${tens(a)} + ${tens(b)} = ${tens(a) + tens(b)}. 그다음 낱개 ${J(a % 10, "과/와")} ${J(b % 10, "을/를")} 더해요!`;
    const [x, y] = a >= b ? [a, b] : [b, a];
    if (y === 1) return `${x}에서 하나만 더 세면 돼요!`;
    return `큰 수 ${J(x, "을/를")} 머리에 넣고, 손가락 ${y}개를 하나씩 펴면서 이어 세어 봐요: ${x}, ${x + 1}, …`;
  }
  if ((op === "−" || op === "-") && C === "?") {
    if (a >= 20 && b >= 10 && a % 10 && b % 10 && a % 10 !== b % 10) return `10개 묶음끼리 먼저 빼요: ${tens(a)} − ${tens(b)} = ${tens(a) - tens(b)}. 그다음 낱개 ${a % 10}에서 ${J(b % 10, "을/를")} 빼요!`;
    if (b === 1) return `${a}에서 하나만 거꾸로 세면 돼요!`;
    return `${a}에서 ${b}만큼 거꾸로 세어 봐요: ${a}, ${a - 1}, … (손가락 ${b}개를 접으면서)`;
  }
  if (op === "+" && B === "?") return `${a}에서 시작해서 ${J(c, "이/가")} 될 때까지 몇 번 더 세는지 손가락으로 세어 봐요!`;
  if (op === "+" && A === "?") return `${b}에서 시작해서 ${J(c, "이/가")} 될 때까지 몇 번 더 세는지 손가락으로 세어 봐요!`;
  return null;
}

/** 수 규칙(뛰어 세기) 힌트 */
function seqHint(big: string): string | null {
  const n = numsIn(big);
  if (n.length < 3) return null;
  const d = n[1] - n[0];
  if (!d || n[2] - n[1] !== d) return null;
  return `수가 ${Math.abs(d)}씩 ${d > 0 ? "커지고" : "작아지고"} 있어요. 마지막 수 ${n[n.length - 1]}에서 ${Math.abs(d)}만큼 ${d > 0 ? "더" : "빼"} 봐요!`;
}

const COUNT = "손가락으로 하나씩 짚으면서 ‘하나, 둘, 셋…’ 세어 봐요. 센 것은 다시 세지 않아요!";
const WORD = "문장에서 ‘더 주었어요·더 받았어요’는 더하기, ‘주었어요·먹었어요·남았어요’는 빼기예요. 그림을 세어 봐도 좋아요!";

/** 문제 유형별 푸는 방법 */
const BY_T: Record<string, (q: Q) => string | null> = {
  cnt: () => COUNT, cntshape: () => "찾는 모양에만 손가락을 대고 하나씩 세어 봐요!", aclap: () => "손뼉을 하나씩 짚으면서 같이 쳐 봐요. 짝, 짝, 짝!",
  more: () => "양쪽을 하나씩 짝지어 봐요. 짝이 없이 남는 쪽이 더 많아요!",
  "k:more": () => "양쪽을 하나씩 짝지어 봐요. 짝이 없이 남는 쪽이 더 많아요!",
  nxt: (q) => { const n = numsIn(q.big)[0]; return n === undefined ? null : `수를 차례로 세어 봐요: ${n - 1 > 0 ? n - 1 + ", " : ""}${n}, 그다음은?`; },
  prv: (q) => { const n = numsIn(q.big)[0]; return n === undefined ? null : `거꾸로 세어 봐요: ${n + 1}, ${n}, 그다음은?`; },
  mis: () => "수가 하나씩 커지고 있어요. ○ 바로 앞의 수에서 하나 더 세어 봐요!",
  add10: (q) => exprHint(q.big), add20: (q) => exprHint(q.big), fr10: (q) => exprHint(q.big), dbl: (q) => exprHint(q.big), tens: (q) => exprHint(q.big),
  "t:twodig": (q) => exprHint(q.big), "t:miss": (q) => exprHint(q.big),
  pic10: () => "왼쪽 그림을 먼저 세고, 오른쪽 그림은 이어서 세어 봐요!",
  "k:dino+": () => "왼쪽 공룡을 먼저 세고, 오른쪽 공룡은 이어서 세어 봐요!",
  pat: (q) => seqHint(q.big), pat4: (q) => seqHint(q.big), "t:skip": (q) => seqHint(q.big),
  cmp: () => "앞 숫자(10이 몇 개인지)를 먼저 비교해요. 앞 숫자가 같으면 뒤 숫자를 비교해요!",
  big3: () => "앞 숫자(10이 몇 개인지)를 먼저 비교해요. 앞 숫자가 같으면 뒤 숫자를 비교해요!",
  sortn: (q) => (q.sub.includes("작은") ? "가장 작은 수를 먼저 찾아 맨 앞에 놓고, 그다음 작은 수를 찾아요!" : "가장 큰 수를 먼저 찾아 맨 앞에 놓고, 그다음 큰 수를 찾아요!"),
  wd: () => WORD, two: () => "차례대로 해요. 먼저 준 만큼 빼고, 그다음 받은 만큼 더해요!", "k:ping−": () => WORD,
  grp: (q) => { const [k, n] = numsIn(q.sub); return k && n ? (n >= 3 ? `${k}씩 ${n}번 뛰어 세어 봐요: ${k}, ${k * 2}, …` : `${k}개가 든 봉지가 2개예요. ${J(k, "을/를")} 두 번 더해 봐요!`) : null; },
  shape: () => "뾰족한 모서리를 세어 봐요. 셋이면 ‘삼’각형, 넷이면 ‘사’각형! 모서리가 없으면?",
  corner: () => "뾰족한 꼭짓점을 손가락으로 짚으며 하나씩 세어 봐요!",
  clock: () => "짧은 빨간 바늘이 가리키는 숫자를 봐요. 그 숫자가 ‘몇 시’예요!",
  half: () => "짧은 바늘은 두 숫자 사이에 있어요. 지나온 작은 숫자가 ‘시’, 긴 바늘이 6이면 30분이에요!",
  money: () => "큰 동전부터 세요: 100원짜리를 ‘백, 이백…’ 하고 먼저 세고, 50원·10원짜리를 이어서 더해요!",
  money2: () => "큰 동전부터 세요: 500원짜리를 먼저 세고, 100원짜리를 이어서 더해요!",
  "t:coin": () => "큰 동전부터 세요: 100원짜리 → 50원짜리 → 10원짜리 순서로 이어서 더해요!",
  "t:change": (q) => { const [p, pay] = numsIn(q.sub); return p && pay ? `${p}원에서 ${pay}원이 될 때까지 10원씩 이어 세어 봐요: ${p}, ${p + 10}, …` : null; },
  "t:tens": () => "10개 묶음 하나는 ‘열’이에요. 묶음 수만큼 ‘십, 이십, 삼십…’ 하고 세고, 낱개를 하나씩 이어 세어요!",
  bars: (q) => (q.sub.includes("긴") ? "막대 끝을 손가락으로 따라가 봐요. 가장 높이 올라간 막대를 찾아요!" : "막대 끝을 손가락으로 따라가 봐요. 가장 낮은 막대를 찾아요!"),
  dots: () => "같은 색이 되풀이되는 묶음을 찾아요. 묶음을 소리 내어 이어 말해 봐요!",
  "t:pat": () => "같은 그림이 되풀이되는 묶음을 찾아요. ‘사과, 바나나, 사과, 바나나…’처럼 소리 내어 이어 말해 봐요!",
  numword: () => "손가락을 차례로 펴면서 우리말로 수를 세어 봐요. 숫자 모양과 손가락 수를 맞춰 봐요!",
  weekday: () => "요일 노래를 불러 봐요: 월, 화, 수, 목, 금, 토, 일!",
  "t:day": () => "요일 노래를 불러 봐요: 월, 화, 수, 목, 금, 토, 일!", "t:dayb": () => "요일 노래를 거꾸로 불러 봐요: 일, 토, 금, 목, 수, 화, 월!",
  "t:season": () => "계절은 봄 → 여름 → 가을 → 겨울 순서로 돌아요. 그다음은 다시 봄!",
  cmpw: () => "두 그림을 실제로 옆에 나란히 세워 본다고 생각해 봐요!",
  "t:robot": () => "🤖에서 ⭐까지 손가락으로 한 칸씩 따라가 봐요. 옆으로 몇 칸, 위아래로 몇 칸인지 세어요!",
  "t:pos": () => "📦 상자를 가운데에 두고, 그림이 상자의 위·아래·왼쪽·오른쪽 중 어디 붙어 있는지 봐요. 내 손을 들어 왼쪽 오른쪽을 확인해요!",
  "t:lchain": () => "‘A는 B보다 ○○요’에서는 앞에 나온 A가 더 ○○해요. 세 동물을 순서대로 줄 세워 봐요!",
  "t:lline": () => "‘앞’이라고 쓰인 쪽부터 손가락으로 첫째, 둘째, 셋째… 짚어 봐요!",
  "t:lnext": () => "‘앞’이라고 쓰인 쪽에서 ‘뒤’ 쪽으로 가면서, 그 동물 바로 다음 칸을 봐요!",
  "t:lscale": (q) => { const [, n, m] = numsIn(q.sub); return n && m ? `1개가 ${n}개와 같으면, ${m}개는 ${n}씩 ${m}번이에요. ${n}씩 뛰어 세어 봐요!` : null; },
  "t:lwho": () => "먼저 답을 아는 친구의 과일을 빼요. 남은 과일 중에서 ‘아니에요’라고 한 과일도 빼면 하나가 남아요!",
  "t:lbag": () => "빨간 공과 파란 공을 하나씩 세어 봐요. 더 많은 색이 더 잘 나와요!",
  first: () => "그림 이름을 천천히 소리 내어 말해 봐요. 맨 처음 나는 소리가 첫 글자예요!",
  init: (q) => { const c = (q.sub.match(/‘(.)’/) || [])[1]; return c ? `보기를 하나씩 소리 내어 읽어 봐요. 첫소리가 ‘${c}’(${c}+ㅏ)인 낱말이 정답이에요!` : null; },
  jong: () => "글자 아래쪽을 봐요. 아래에 글자 조각이 하나 더 붙어 있으면 받침이 있는 글자예요!",
  scr: () => "글자를 하나씩 소리 내어 읽어 보고, 그림 이름과 똑같이 들리는 것을 골라요!",
  ord: () => "‘누가 → 무엇을 → 어떻게 했어요’ 순서로 말이 되는지 소리 내어 읽어 봐요!",
  cnts: () => "손뼉을 치면서 한 글자씩 말해 봐요. 손뼉 친 수가 글자 수예요!",
  same: () => "글자 모양을 하나씩 겹쳐 보듯 비교해 봐요. 작은 선 하나까지 똑같아야 해요!",
  diff: () => "그림을 하나씩 짚으면서 ‘같다, 같다…’ 말해 봐요. 다른 것이 나오면 멈춰요!",
  ant: () => "반대말은 뜻이 서로 거꾸로인 말이에요. 몸으로 흉내 내 보면 쉽게 떠올라요!",
  "t:opp": () => "반대말은 뜻이 서로 거꾸로인 말이에요. 몸으로 흉내 내 보면 쉽게 떠올라요!",
  sound: () => "그 동물을 떠올리고 소리를 직접 흉내 내 봐요!", who: () => "그 소리를 직접 흉내 내 보고, 그 소리를 내는 동물을 떠올려 봐요!",
  "t:sound": () => "그 동물을 떠올리고 소리를 직접 흉내 내 봐요!",
  sen: () => "그림 속 친구가 무엇을 하고 있는지 먼저 말로 해 보고, 같은 문장을 찾아요!",
  "t:chain": (q) => { const w = (q.sub.match(/‘([^’]+)’/) || [])[1]; return w ? `끝말잇기는 앞 낱말의 마지막 글자 ‘${w[w.length - 1]}’로 시작해요!` : null; },
  eabc: () => "알파벳 노래를 불러 봐요: A, B, C, D, E, F, G…",
  enum: () => "손가락을 차례로 펴면서 영어로 숫자를 세어 봐요. 🔊로 보기를 들어 봐도 좋아요!"
};

/** 생활 지식 문제: 생각 길잡이(테마별) */
const THINK: Record<string, string> = {
  color: "주변에서 그 물건을 본 적 있나 떠올려 봐요.", shape: "모서리가 몇 개인지 손가락으로 세어 봐요.",
  food: "몸이 튼튼해지는 쪽을 생각해 봐요.", foodc: "몸이 튼튼해지는 쪽을 생각해 봐요.",
  farm: "농장에서 그 동물을 만났다고 상상해 봐요.", baby: "엄마 동물과 아기 동물 이름을 떠올려 봐요.",
  sea: "바닷속을 헤엄친다고 상상해 봐요.", seac: "바닷속에 사는지, 땅에 사는지 생각해 봐요.",
  safe: "내 몸을 안전하게 지키는 행동을 골라요.", safec: "내 몸을 안전하게 지키는 쪽을 골라요.",
  heart: "내가 그 친구라면 어떤 마음일지 생각해 봐요.", feel: "그림 속 얼굴 표정을 따라 해 봐요.",
  time: "시간이 흐르는 차례를 처음부터 떠올려 봐요.", job: "그 사람이 일하는 곳을 떠올려 봐요.", jobd: "그 사람이 일하는 모습을 떠올려 봐요.", place: "우리 동네를 걸어 다닌다고 상상해 봐요.",
  forest: "숲속을 산책한다고 상상해 봐요.", korea: "명절이나 옛날이야기에서 본 것을 떠올려 봐요.", sky: "하늘을 올려다본다고 상상해 봐요.",
  eco: "지구가 아프지 않게 하는 쪽을 골라요.", recycle: "그 물건이 무엇으로 만들어졌는지 생각해 봐요.",
  cmp: "두 가지를 손으로 들어 본다고 상상해 봐요.", school: "유치원에서 하는 약속을 떠올려 봐요.", money: "물건을 살 때 무엇이 먼저인지, 돈을 아끼는 방법을 생각해 봐요.",
  digital: "나와 내 정보를 지키는 쪽을 골라요.", mybody: "내 몸은 소중해요. 나를 지키는 쪽을 골라요.", steps: "처음에 하는 일부터 차례로 떠올려 봐요.",
  hello: "그 나라 사람을 만났다고 상상해 봐요.", world: "지구본을 돌려 본다고 상상해 봐요.",
  story: "🔊로 이야기를 한 번 더 들어 봐요. ‘누가·무엇을·왜’를 생각하며 들어요.",
  honor: "어른께는 높이는 말을 써요. 할머니께 말한다고 생각하고 소리 내어 말해 봐요.",
  lab: "실제로 해 본다고 상상해 봐요. 집에서 어른과 해 보면 더 잘 알 수 있어요!", labc: "쇠로 만든 것인지 생각해 봐요.",
  esen: "문장 속에서 아는 영어 낱말을 먼저 찾아봐요.", esenr: "보기를 🔊로 들어 보고, 아는 낱말이 있는지 찾아봐요."
};

/** 정답 글자로 만드는 단서(첫소리·첫 알파벳·글자 수·크기 비교) */
function letterClue(q: Q): string {
  const a = strip(q.ans), opts = q.opts.map(strip);
  if (!a) return "";
  if (isNum(q.ans) && opts.every((o) => isNum(o))) {
    const v = numsIn(a)[0], others = opts.filter((o) => o !== a).map((o) => numsIn(o)[0]).filter((x) => x !== undefined && x !== v);
    if (!others.length) return "";
    const w = others[Math.floor(Math.random() * others.length)];
    return `정답은 ${w}보다 ${v > w ? "커요" : "작아요"}.`;
  }
  const ko = [...a].find((c) => /[가-힣]/.test(c));
  if (ko) {
    const first = (o: string) => cho([...o].find((c) => /[가-힣]/.test(c)) || "");
    const c = first(a), same = opts.filter((o) => first(o) === c).length;
    const len = a.replace(/\s/g, "").length, lens = opts.filter((o) => o.replace(/\s/g, "").length === len).length;
    if (same < opts.length && c) return `정답은 ‘${c}’ 글자로 시작해요.`;
    if (lens < opts.length && len <= 6) return `정답은 ${len}글자예요.`;
    return "";
  }
  const en = (a.match(/[A-Za-z]/) || [])[0];
  if (en) {
    const sameL = opts.filter((o) => (o.match(/[A-Za-z]/) || [""])[0].toLowerCase() === en.toLowerCase()).length;
    if (sameL < opts.length) return `정답은 ‘${en.toUpperCase()}’ 소리로 시작해요. 🔊로 들어 봐요!`;
  }
  return "";
}

/** 문제를 푸는 데 도움이 되는 힌트 한 줄 */
export function smartHint(q: Q): string {
  if (typeof q.x?.hint === "string" && q.x.hint) return q.x.hint;
  const t = q.t || "";
  const f = BY_T[t];
  const own = f ? f(q) : null;
  if (own) return own;
  // 길잡이 말에 정답 낱말이 들어 있으면(우연히) 쓰지 않아요
  const a = strip(q.ans);
  let think = THINK[t.replace(/^t:/, "")] || "";
  if (a.length >= 2 && think.includes(a)) think = "";
  const clue = letterClue(q);
  if (think || clue) return [think, clue].filter(Boolean).join(" ");
  if (q.opts.some((o) => o.startsWith("<svg")) || !strip(q.ans)) return "그림을 하나씩 자세히 비교해 봐요. 질문을 🔊로 다시 듣고, 맞는 그림을 찾아요!";
  return "질문을 🔊로 다시 듣고, 보기를 하나씩 ‘이게 맞을까?’ 생각해 봐요.";
}
