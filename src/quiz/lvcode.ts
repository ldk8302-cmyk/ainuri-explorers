/**
 * 71단계: 코딩 다섯 단계(기본) — 1 코딩 첫걸음 · 2 순서 놀이 · 3 규칙과 반복 · 4 문제 해결 · 5 꼬마 코딩 박사
 * - 선생님이 정한 단계별 주제(CODE_TOPICS)를 하나도 빠짐없이 다뤄요.
 * - 길 문제는 모두 실행기(codeKit.run)로 답을 계산해요. 직접 움직여 보는 문제(명령 놓기)는 어떤 길로 가도 도착하면 맞아요.
 * - 문제 이름: c = 기본, x = 도전 · 숫자 = 단계 · 다음 글자 = 약한 곳 분류(d 방향 s 순서 l 반복 i 조건 f 고치기·문제 해결)
 */
import { josa } from "../core/hangul";
import { R, rp, sh } from "../core/util";
import * as A from "../art/artArt";
import { one, type Sh } from "../art/mathArt";
import { part } from "../art/scene";
import { lg, sm } from "../art/sciArt";
import * as K from "./codeKit";
import { anim, code, findall, keypad, lab, match, move, play, slots, sort } from "./interactive";
import { type LRow, opt, pick } from "./lvkit";
import { type Ask, askQ, L, maker, oxQ, type P, sayQ, type SRow } from "./lvsci";
import { bandPaint, BPAD, order } from "./lvart";
import type { QOut } from "./types";

/** 단계마다 다루는 주제(선생님이 정한 그대로) */
export const CODE_TOPICS: string[][] = [
  ["코딩이 무엇인지 알아보기", "방향 알아보기", "순서대로 행동하기", "간단한 명령 따라 하기", "그림 순서 맞추기"],
  ["여러 가지 명령어 알아보기", "순서대로 길 찾기", "캐릭터 움직이기", "간단한 방향 명령하기", "그림과 행동 연결하기"],
  ["같은 명령 반복하기", "색깔과 모양 규칙 찾기", "반복되는 움직임 만들기", "간단한 패턴 만들기", "반복 명령으로 목적지 도착하기"],
  ["미로 탈출하기", "잘못된 순서 찾기", "명령어 수정하기", "장애물 피하기", "여러 가지 방법으로 문제 해결하기"],
  ["나만의 캐릭터 움직이기", "여러 가지 명령 조합하기", "반복 명령과 조건 명령 배우기", "간단한 게임 만들기", "나만의 이야기와 애니메이션 만들기"]
];
export const CODE_WAY: Record<string, string> = {};
const r = maker(CODE_WAY);
const { DIRS, DKO, TOKO, OPP, NKO, HERO, HEROES, ACTS, ACT, SCN } = K;

// ═════════════ 함께 쓰는 도구 ═════════════
/** 이야기 순서 [이름, 네 장면(그림, 글)] — 그림이 오면 public/art/code/cs-<키>-<1~4>.webp */
export const STORY: Record<string, [string, P[]]> = {
  snow: ["눈사람 만들기", [["⚪", "큰 눈덩이를 굴려요"], ["🧤", "작은 눈덩이를 올려요"], ["🥕", "당근으로 코를 붙여요"], ["⛄", "모자를 씌워 완성해요"]]],
  seed: ["해바라기 키우기", [["🟤", "흙에 씨앗을 심어요"], ["💧", "씨앗 위에 물을 줘요"], ["🌱", "작은 싹이 나와요"], ["🌻", "꽃이 활짝 피어요"]]],
  sand: ["샌드위치 만들기", [["🍞", "빵 한 장을 놓아요"], ["🥬", "빵 위에 채소를 올려요"], ["🍅", "채소 위에 토마토를 올려요"], ["🥪", "빵을 덮어 완성해요"]]],
  wash: ["손 씻기", [["👐", "손이 더러워졌어요"], ["🧼", "비누로 거품을 내요"], ["🚰", "물로 거품을 헹궈요"], ["✨", "수건으로 닦아요"]]],
  puppy: ["강아지 목욕", [["🐾", "강아지가 흙투성이예요"], ["🛁", "비누 거품을 묻혀요"], ["🚿", "물로 거품을 씻어 내요"], ["🐶", "털을 말려 뽀송해요"]]],
  mail: ["편지 보내기", [["✏️", "종이에 편지를 써요"], ["✉️", "편지를 봉투에 넣어요"], ["📮", "봉투를 우체통에 넣어요"], ["👵", "할머니가 편지를 읽어요"]]],
  egg: ["병아리가 나와요", [["🥚", "매끈한 알이 있어요"], ["⚡", "알에 금이 가요"], ["🐣", "머리가 쏙 나와요"], ["🐥", "병아리가 걸어 다녀요"]]],
  paint: ["그림 그리기", [["⬜", "하얀 종이를 준비해요"], ["✏️", "연필로 집을 그려요"], ["🖍️", "그린 집을 색칠해요"], ["🖼️", "다 칠한 그림을 걸어요"]]],
  cake: ["케이크 만들기", [["🥣", "반죽을 섞어요"], ["🔥", "반죽을 오븐에 구워요"], ["🍦", "구운 빵에 크림을 발라요"], ["🎂", "크림 위에 초를 꽂아요"]]],
  rain: ["비 오는 날", [["🧦", "양말을 신어요"], ["👢", "양말 위에 장화를 신어요"], ["☂️", "문을 열고 우산을 펴요"], ["💦", "물웅덩이에서 첨벙 뛰어요"]]]
};
export const SK = Object.keys(STORY);
/** 그림 파일이 들어온 이야기(넣으면 여기에 적어요) */
export const STORY_PIC: string[] = ["snow", "seed", "sand", "wash", "puppy", "mail", "egg", "paint", "cake", "rain"];
export const card = (k: string, i: number) => { const [e, w] = STORY[k][1][i]; return STORY_PIC.includes(k) ? lab(`<svg class="scene csp" viewBox="0 0 120 120" width="120" height="120" role="img" aria-label="${w}"><image href="art/code/cs-${k}-${i + 1}.webp" width="120" height="120"/></svg>`, "") : lab(e, w); };
export const Hn = (b: K.Board, p: string) => josa(HERO[b.hero].n, p);
export const CLEAR = (b: K.Board) => `<b>${Hn(b, "이/가")}</b> ${HERO[b.hero].gn}까지 가게 명령을 놓아요`;
/** 명령 놓기 */
export const go = (m: K.Made, extra = 1, o: { sub?: string; cards?: string[]; max?: number; way?: string } = {}): QOut => code(o.sub || CLEAR(m.b), { b: m.b, cards: o.cards || DIRS, max: o.max ?? Math.min(12, m.sol.length + extra), sol: m.sol });
/** 과일이 가득한 판 */
export const FR = ["🍎", "🍌", "🍇", "🍓", "🍊", "🍉", "🍒", "🍑", "🍋", "🍍", "🥦", "🥕", "🌽", "🍄", "🍅", "🥑", "🍪", "🍩", "🍭", "🎈", "🧁", "🥨", "🍦", "🍯", "⚽"];
export function field(n: number, hero = rp(HEROES), h = n): K.Board { const c = [...Array(n * h)].map((_, i) => [i % n, Math.floor(i / n)] as K.V), me = rp(c), f = sh(FR); return { w: n, h, hero, me, goal: null, wall: [], get: [], things: c.filter((p) => !K.same(p, me)).map(([x, y], i) => [x, y, f[i]] as [number, number, string]) }; }
export const at = (b: K.Board, p: K.V) => b.things!.find((t) => t[0] === p[0] && t[1] === p[1])?.[2] || "";
/** 판 안에서 걸을 수 있는 아무 명령(되돌아가지 않아요) */
export function walk(b: K.Board, len: number, cmds: string[] = DIRS): string[] {
  for (let t = 0; t < 500; t++) {
    const p: string[] = [];
    for (let i = 0; i < len; i++) { const l = p[p.length - 1], ok = cmds.filter((c) => (!l || c[c[0] === "J" ? 1 : 0] !== OPP[l[l[0] === "J" ? 1 : 0]]) && !K.run(b, [...p, c]).bump); if (!ok.length) break; p.push(rp(ok)); }
    if (p.length === len && !K.same(K.run(b, p).at, b.me)) return p;
  }
  return walk({ ...b, me: [Math.floor(b.w / 2), Math.floor(b.h / 2)] }, len, cmds);
}
/** 도착한 칸과 헷갈리기 쉬운 칸들 */
export function nearEnds(b: K.Board, p: string[], rep = 1): string[] {
  const e = K.run(b, p, rep).at, o: K.V[] = [];
  for (const q of [p.slice(0, -1), p.slice(1), p.map((c, i) => (i ? c : OPP[c] || c)), p.map((c, i) => (i === p.length - 1 ? OPP[c] || c : c))]) { const z = K.run(b, q, rep); if (!z.bump) o.push(z.at); }
  for (const d of DIRS) o.push([e[0] + K.DIR[d][0], e[1] + K.DIR[d][1]]);
  return [...new Set(o.filter((q) => !K.same(q, e)).map((q) => at(b, q)).filter(Boolean))];
}
export function endQ(b: K.Board, p: string[], sub = "", rep = 1): QOut {
  const e = at(b, K.run(b, p, rep).at), w = nearEnds(b, p, rep), more = b.things!.map((t) => t[2]).filter((x) => x !== e && !w.includes(x));
  return { t: "", big: K.boardProg(b, p, { rep: rep > 1 ? rep : 0 }), bk: "svg", sub: sub || `명령대로 움직이면 <b>${Hn(b, "은/는")}</b> 어디에 도착할까요?`, opts: sh([e, ...[...w, ...sh(more)].slice(0, 3)]), ans: e };
}
/** 알맞은 명령 줄 고르기 */
export const whichProg = (m: K.Made, sub = "", n = 4): QOut => { const f = (p: string[]) => K.progPic(p); return { t: "", big: K.boardPic(m.b), bk: "svg", sub: sub || `${Hn(m.b, "이/가")} ${HERO[m.b.hero].gn}까지 가는 명령은 어느 것일까요?`, opts: sh([f(m.sol), ...K.wrongs(m.b, m.sol, n - 1).map(f)]), ans: f(m.sol) }; };
/** 한 줄로 늘어놓은 그림(null은 물음표) */
export const rowPic = (a: (string | null)[], label = "규칙") => { const w = Math.min(52, 304 / a.length), H = 84; return lg(a.map((s, i) => { const x = 160 - (w * a.length) / 2 + w * (i + 0.5); return s ? `<g transform="translate(${x.toFixed(1)} ${H / 2}) scale(${(w / 52).toFixed(3)})">${s}</g>` : `<rect x="${(x - w * 0.42).toFixed(1)}" y="${(H / 2 - w * 0.42).toFixed(1)}" width="${(w * 0.84).toFixed(1)}" height="${(w * 0.84).toFixed(1)}" rx="9" fill="#fff" stroke="#d6246e" stroke-width="3" stroke-dasharray="6 5"/><text x="${x.toFixed(1)}" y="${(H / 2 + w * 0.2).toFixed(1)}" font-size="${(w * 0.56).toFixed(1)}" text-anchor="middle" fill="#d6246e" font-family="Jua,sans-serif">?</text>`; }).join(""), label, "#fffaf0", H); };
export type Tk = [Sh, string];
export const tk = (t: Tk, k = 0.62) => `<g transform="scale(${k})">${one(t[0], A.HEX[t[1]], 4)}</g>`;
export const tkOpt = (t: Tk[]) => sm(t.map((x, i) => `<g transform="translate(${80 - (t.length - 1) * 22 + i * 44} 60)">${tk(x, t.length > 1 ? 0.6 : 1.1)}</g>`).join(""), "모양");
export const SHS: Sh[] = ["원", "세모", "네모", "별", "하트"];
export const CS = ["빨강", "노랑", "파랑", "초록", "보라"];
export const emT = (e: string) => part({ e, x: 0, y: 0, s: 40 });
/** 몸동작을 말로 하는 명령(서로 헷갈리지 않는 동작만) */
export const POSE_SAY: Record<string, string> = { "만세": "두 팔을 위로 번쩍 들어요", "두 팔 벌리기": "두 팔을 옆으로 쭉 펴요", "허리에 손": "두 손을 허리에 올려요", "손뼉 치기": "가슴 앞에서 두 손바닥을 마주쳐요", "쪼그려 앉기": "무릎을 굽혀 낮게 앉아요", "차렷": "두 팔을 내리고 똑바로 서요" };
export const PSK = Object.keys(POSE_SAY);
export const pz = (n: string, c = 0) => A.posePic(n, c);

// ═════════════ 1단계 코딩 첫걸음 ═════════════
export const WHAT: Ask[] = [
  ["컴퓨터나 로봇에게 할 일을 차례대로 알려 주는 것을 무엇이라고 할까요?", "코딩", "낮잠|숨바꼭질", "💻"],
  ["로봇은 누가 시킨 대로 움직일까요?", "사람이 만든 명령", "지나가는 구름|로봇의 기분", "🤖"],
  ["로봇에게 명령할 때 가장 중요한 것은?", "빠짐없이 차례대로 말하기", "아주 빨리 말하기|비밀로 하기", "🤖"],
  ["로봇이 엉뚱하게 움직였어요. 코딩하는 사람은 무엇을 할까요?", "명령을 다시 살펴보고 고쳐요", "로봇을 혼내요|그냥 포기해요", "🔧"],
  ["요리책에 적힌 만드는 차례는 무엇과 닮았을까요?", "로봇에게 주는 명령", "자장가|구름 모양", "📖"],
  ["코딩으로 만들 수 있는 것은 어느 것일까요?", "컴퓨터 게임", "바닷속 조개|산에 핀 꽃", "🎮"]
];
export const CLEARQ: Ask[] = [
  ["로봇이 알아듣기 가장 좋은 말은?", "앞으로 세 칸 가", "저기쯤 가|멋지게 가 봐", "🤖"], ["로봇이 알아듣기 가장 좋은 말은?", "컵을 상자에 두 개 넣어", "컵을 적당히 넣어|그거 좀 해 줘", "📦"],
  ["로봇이 알아듣기 가장 좋은 말은?", "손뼉을 다섯 번 쳐", "손뼉을 많이 쳐|신나게 해 봐", "👏"], ["로봇이 알아듣기 가장 좋은 말은?", "노란 공을 주워", "예쁜 걸 주워|아무거나 해", "🟡"], ["로봇이 알아듣기 가장 좋은 말은?", "일곱 시에 불을 켜", "이따가 불을 켜|때가 되면 켜", "💡"]
];
export const FIRST: Ask[] = [
  ["장화를 신기 전에 먼저 할 일은?", "양말을 신어요", "우산을 접어요|신발장을 닫아요", "👢"], ["우유를 컵에 따르기 전에 먼저 할 일은?", "뚜껑을 열어요", "우유를 마셔요|컵을 씻어 넣어요", "🥛"],
  ["그림을 색칠하기 전에 먼저 할 일은?", "밑그림을 그려요", "액자에 걸어요|크레파스를 치워요", "🖍️"], ["씨앗에 물을 주기 전에 먼저 할 일은?", "씨앗을 심어요", "꽃을 꺾어요|열매를 따요", "🌱"],
  ["책을 읽고 난 다음에 할 일은?", "책꽂이에 꽂아요", "책을 골라요|책을 펼쳐요", "📚"], ["손에 비누칠을 한 다음에 할 일은?", "물로 헹궈요", "흙을 만져요|바로 밥을 먹어요", "🧼"], ["횡단보도를 건너기 전에 먼저 할 일은?", "좌우를 살펴요", "눈을 감아요|뛰어가요", "🚸"]
];
const ROBO: P[] = [["🚦", "신호등"], ["🎮", "게임기"], ["🤖", "로봇"], ["💻", "컴퓨터"], ["📱", "휴대폰"]];
const NOROBO: P[] = [["✏️", "연필"], ["🥄", "숟가락"], ["🍂", "나뭇잎"], ["🧦", "양말"], ["🧸", "곰 인형"], ["📕", "종이책"]];
const L1: SRow[] = [
  r("c1swhat", 0, 1, "로봇은 스스로 생각하지 못해요. 누군가 할 일을 알려 주어야 움직여요.", askQ(WHAT)),
  r("c1sfindr", 0, 2, "전기로 움직이고, 정해 준 차례대로 일하는 물건을 골라 봐요.", () => findall("", "<b>명령(코딩)</b>으로 움직이는 것을 모두 찾아요", ROBO.map(L), NOROBO.map(L), 6, 3)),
  r("c1sclear", 0, 2, "무엇을, 몇 번, 어디로? 숫자나 색깔처럼 분명한 말이 들어 있는지 봐요.", askQ(CLEARQ)),
  r("c1sox", 0, 1, "", oxQ([["로봇은 명령한 차례대로 움직여요.", true, "🤖"], ["명령의 차례가 바뀌어도 결과는 늘 똑같아요.", false, "🔀"], ["틀린 명령은 고쳐서 다시 해 볼 수 있어요.", true, "🔧"], ["신호등은 코딩으로 정해 준 차례대로 불이 바뀌어요.", true, "🚦"], ["로봇은 말하지 않아도 내 마음을 다 알아요.", false, "🤖"]])),
  r("c1dwhere", 1, 1, "주인공에 손가락을 대고, 말한 쪽으로 한 칸 밀어 봐요.", () => { const b = { ...field(3), me: [1, 1] as K.V }; const c = [...Array(9)].map((_, i) => [i % 3, Math.floor(i / 3)] as K.V).filter((p) => !K.same(p, b.me)), f = sh(FR); b.things = c.map(([x, y], i) => [x, y, f[i]]); const d = rp(DIRS); return { t: "", big: K.boardPic(b), bk: "svg", sub: `${HERO[b.hero].n}의 바로 <b>${DKO[d]}</b>에 있는 것은?`, opts: sh(DIRS.map((x) => at(b, [1 + K.DIR[x][0], 1 + K.DIR[x][1]]))), ans: at(b, [1 + K.DIR[d][0], 1 + K.DIR[d][1]]) }; }, 2),
  r("c1dlisten", 1, 2, "🔊를 다시 듣고, 손가락으로 허공에 그어 봐요.", () => { const [a, b] = [rp(["R", "L"]), rp(["U", "D"])], p = sh([a, b]), f = (q: string[]) => K.progPic(q); return sayQ(`${TOKO[p[0]]} 한 칸, ${TOKO[p[1]]} 한 칸`, "잘 듣고 똑같은 명령을 골라요", f(p), sh([f(p), f([p[1], p[0]]), f([OPP[p[0]], p[1]]), f([p[0], OPP[p[1]]])])); }),
  r("c1dback", 1, 3, "방금 한 칸 온 길을 그대로 되짚어 가려면 어느 쪽으로 돌아서야 할까요?", () => { const d = rp(DIRS); return { t: "", big: K.progBig([d]), bk: "svg", sub: "이 명령으로 한 칸 갔어요. <b>제자리로 돌아오는</b> 명령은?", opts: sh(DIRS.map((x) => K.cmdPic(x, 74))), ans: K.cmdPic(OPP[d], 74) }; }),
  r("c1dsort", 1, 2, "손가락으로 화살표를 따라 움직여 봐요. 손이 옆으로 가나요, 위아래로 가나요?", () => sort("", "움직이는 쪽에 따라 나누어 담아요", "↔️ 옆으로 가요", "↕️ 위아래로 가요", ["R", "L", "R2", "L2"].map((c) => K.cmdPic(c, 52)), ["U", "D", "U2", "D2"].map((c) => K.cmdPic(c, 52)), 6)),
  r("c1dgo", 1, 2, "주인공이 있는 칸에 손가락을 대고, 가야 할 쪽으로 한 칸씩 밀어 봐요.", () => go(K.mk(3, { lo: 1, hi: 2 })), 2),
  r("c1sfirst", 2, 2, "머릿속으로 그 일을 처음부터 해 봐요. 무엇이 빠지면 안 될까요?", askQ(FIRST)),
  r("c1snext", 2, 3, "이야기를 소리 내어 말해 봐요. ‘처음에…, 그다음에…, 마지막에…’", () => { const k = rp(SK), i = R(1, 2), s = STORY[k][1]; return { t: "", big: `<div class="stq">${s.slice(i - 1, i + 2).map((x, j) => (j === 1 ? '<b class="q">?</b>' : `<span>${card(k, i - 1 + j)}</span>`)).join("")}</div>`, bk: "html", sub: "가운데에 들어갈 장면은?", opts: sh([card(k, i), ...[0, 1, 2, 3].filter((j) => j < i - 1 || j > i + 1).map((j) => card(k, j)), card(rp(SK.filter((z) => z !== k)), i)]), ans: card(k, i) }; }),
  r("c1smove", 3, 1, "그림을 하나씩 보고 똑같이 움직여요.", () => { const p = pick(PSK, 4); return move("<b>명령대로</b> 몸을 움직여요. 명령이 바뀌면 바로 바꿔요!", p.map((n, i) => [pz(n, i), POSE_SAY[n]]), 3, { ans: p.join(" "), beat: "hits:.5:kung,jjak,kung,jjak" }); }),
  r("c1spose", 3, 2, "🔊를 다시 듣고 직접 해 봐요. 내 팔과 손은 지금 어디에 있나요?", () => { const p = pick(PSK, 4); return sayQ(POSE_SAY[p[0]], "잘 듣고 명령대로 한 친구를 골라요", pz(p[0], 0), sh(p.map((n, i) => pz(n, i)))); }),
  r("c1stap", 3, 3, "명령에 들어 있는 말 두 가지를 모두 지켜야 해요. 하나씩 맞춰 봐요.", () => { const T: [string, P[], P[]][] = [["노란색이고 먹을 수 있는 것", [["🍌", "바나나"], ["🍋", "레몬"], ["🧀", "치즈"]], [["🐤", "병아리"], ["🚕", "택시"], ["🍓", "딸기"], ["🐸", "개구리"], ["🍇", "포도"]]], ["빨간색이고 먹을 수 있는 것", [["🍎", "사과"], ["🍓", "딸기"], ["🍅", "토마토"]], [["🚒", "소방차"], ["🌹", "장미"], ["🍌", "바나나"], ["🥦", "브로콜리"], ["🐤", "병아리"]]], ["하늘을 날고 살아 있는 것", [["🦋", "나비"], ["🐝", "벌"], ["🦅", "독수리"]], [["✈️", "비행기"], ["🚁", "헬리콥터"], ["🐢", "거북이"], ["🐟", "물고기"], ["🐘", "코끼리"]]]]; const x = rp(T); return findall("", `<b>${x[0]}</b>만 모두 눌러요`, x[1].map(L), x[2].map(L), 6, 3); }),
  r("c1story", 4, 2, "가장 먼저 일어난 일을 찾아요. 아무것도 하지 않은 처음 모습은 어느 것일까요?", () => { const k = rp(SK); return order(`<b>${STORY[k][0]}</b>: 일어난 차례대로 놓아요`, [0, 1, 2, 3].map((i) => card(k, i)), { first: true, wide: true }); }, 2),
  r("c1slast", 4, 2, "그림을 보며 이야기를 처음부터 끝까지 말해 봐요. 처음인지 마지막인지 문제를 다시 들어요.", () => { const k = rp(SK), last = Math.random() < 0.5; return { t: "", big: "📖", sub: `<b>${STORY[k][0]}</b> 이야기에서 맨 ${last ? "마지막" : "처음"} 장면은?`, opts: sh([0, 1, 2, 3].map((i) => card(k, i))), ans: card(k, last ? 3 : 0) }; })
];

// ═════════════ 2단계 순서 놀이 ═════════════
export const JCARD = [...DIRS, "JR", "JL", "JU", "JD"];
/** 뛰어넘기 판: 폴짝이 있어야 더 빨리 가요 */
export const jumpGo = (n: number, o: Partial<K.MkOpt> = {}): QOut => { for (;;) { const m = K.mk(n, { lo: 2, hi: 4, walls: 2, jump: true, ...o }), use = [...new Set(m.sol)], base = [...new Set(m.sol.map((c) => c.slice(-1)))], cards = [...new Set([...use, ...base, ...DIRS])].sort((a, b) => JCARD.indexOf(a) - JCARD.indexOf(b)); if (cards.length <= 6) return go(m, 0, { cards, max: m.sol.length, sub: `${HERO[m.b.hero].wn}는 못 지나가요. <b>폴짝</b> 카드로 뛰어넘어 ${HERO[m.b.hero].gn}까지 가요` }); } };
/** 지나가며 줍는 것 */
export function pickup(n: number, len: number): { b: K.Board; p: string[]; got: string[] } { const b = field(n), p = walk(b, len); const s = K.run(b, p).steps.map((x) => at(b, [x.x, x.y])).filter(Boolean); return { b, p, got: [...new Set(s)] }; }
const showQ = (hero: K.HeroK, need: string[], extra: number, sub = ""): QOut => anim(sub || `${josa(HERO[hero].n, "이/가")} 한 <b>차례대로</b> 카드를 눌러요`, { hero, scn: rp(Object.keys(SCN)), need, acts: sh(pick(ACTS, new Set(need).size + extra, [...new Set(need)])) });
const L2: SRow[] = [
  r("c2dmean", 0, 1, "화살표의 뾰족한 끝을 봐요. 동그라미 안의 숫자는 몇 칸인지 알려 줘요.", () => { const d = rp(["R", "L"]), e = rp(["U", "D"]); return match("", "명령 카드와 뜻을 이어요", pick([d, d + "2", e, "J" + rp(["R", "L"]), OPP[e] + "3"], 4).map((c) => [K.cmdPic(c, 58), K.cmdKo(c)])); }),
  r("c2dbadge", 0, 2, "카드에 붙은 숫자만큼 같은 쪽으로 계속 가요. 손가락으로 세어 봐요.", () => { const d = rp(DIRS), n = R(2, 4), f = (p: string[]) => K.progPic(p); return { t: "", big: K.progBig([d + n]), bk: "svg", sub: "숫자가 붙은 카드예요. 같은 명령은 어느 것일까요?", opts: sh([f(Array(n).fill(d)), f(Array(n - 1).fill(d)), f(Array(n + 1).fill(d)), f(Array(n).fill(OPP[d]))]), ans: f(Array(n).fill(d)) }; }),
  r("c2sjump", 0, 3, "폴짝 카드는 한 번에 두 칸을 가요. 바로 앞에 막힌 것이 있을 때 써 봐요.", () => jumpGo(3)),
  r("c2scount", 1, 2, "주인공부터 한 칸씩 가면서 손가락을 하나씩 접어요.", () => { const m = K.mk(3, { lo: 2, hi: 4, turns: 1 }); return keypad("", `한 칸 명령만 써서 <b>가장 빨리</b> ${HERO[m.b.hero].gn}까지 가려면 명령이 몇 장 필요할까요?`, m.sol.length, K.boardPic(m.b), undefined, "svg"); }),
  r("c2sfollow", 1, 2, "주인공 칸에 손가락을 대고, 명령을 하나씩 읽으며 움직여 봐요.", () => { const b = field(3); return endQ(b, walk(b, 3)); }, 2),
  r("c2swhich", 1, 3, "보기의 명령을 하나씩 손가락으로 따라가 봐요. 도착하는 것은 하나뿐이에요.", () => whichProg(K.mk(3, { lo: 3, hi: 4, turns: 1 }))),
  r("c2sgo", 1, 2, "한 번에 다 놓지 않아도 돼요. 한 칸씩 가야 할 쪽을 정해요.", () => go(K.mk(3, { lo: 3, hi: 4, turns: 1 }), 1), 2),
  r("c2sanim", 2, 2, "움직임을 다시 보면서 ‘폴짝, 빙글…’ 하고 말해 봐요.", () => showQ(rp(HEROES), pick(ACTS, 3), 3), 2),
  r("c2sstar", 2, 3, "별이 있는 칸부터 먼저 들르고, 그다음 도착할 곳으로 가요.", () => { const m = K.mk(3, { lo: 3, hi: 5, gets: 1, turns: 1 }); return go(m, 2, { sub: `${Hn(m.b, "이/가")} <b>별을 줍고</b> ${HERO[m.b.hero].gn}까지 가게 해요` }); }, 2),
  r("c2dlisten", 3, 2, "🔊를 다시 듣고, 들은 만큼 손가락을 움직여 봐요.", () => { const a = rp(["R", "L"]), b = rp(["U", "D"]), [x, y] = sh([[a, 2], [b, 1]] as [string, number][]), f = (q: [string, number][]) => K.progPic(q.flatMap(([d, n]) => Array(n).fill(d))); return sayQ([x, y].map(([d, n]) => `${TOKO[d]} ${NKO[n]} 칸`).join(", "), "잘 듣고 똑같은 명령을 골라요", f([x, y]), sh([f([x, y]), f([y, x]), f([[x[0], y[1]], [y[0], x[1]]]), f([[OPP[x[0]], x[1]], y])])); }),
  r("c2dwrite", 3, 3, "말에 나온 차례 그대로, 칸 수만큼 화살표를 놓아요.", () => { const a = rp(["R", "L"]), b = rp(["U", "D"]), n = R(1, 2), p = sh([[a, n], [b, 3 - n]] as [string, number][]), need = p.flatMap(([d, k]) => Array(k).fill(d) as string[]); return slots("", "order", `“<b>${p.map(([d, k]) => `${TOKO[d]} ${NKO[k]} 칸`).join(", ")}</b> 가!” 말한 대로 카드를 놓아요`, need.map(() => null), need.map((c) => K.cmdPic(c, 50)), [OPP[a], OPP[b]].map((c) => K.cmdPic(c, 50))); }),
  r("c2dfirst", 3, 2, "주인공과 도착할 곳이 같은 줄에 있어요. 어느 쪽으로 가야 가까워질까요?", () => { const b0 = field(4), d = rp(DIRS.filter((x) => K.free(b0, K.run(b0, [x]).at) && !K.run(b0, [x]).bump)), p = !K.run(b0, [d, d]).bump ? [d, d] : [d]; return one4({ ...b0, things: [], goal: K.run(b0, p).at }, d); }),
  r("c2spose", 4, 2, "그림을 보고 똑같이 해 봐요. 내가 한 동작을 말로 하면 무엇일까요?", () => match("", "그림과 행동 명령을 이어요", pick(PSK, 3).map((n, i) => [pz(n, i), POSE_SAY[n]]))),
  r("c2sposeo", 4, 3, "명령을 하나 읽고, 그 동작을 찾고, 또 하나 읽어요.", () => { const p = pick(PSK, 3); return order(`명령한 차례대로 그림을 놓아요<small class="cmdlist">${p.map((n, i) => `${i + 1}. ${POSE_SAY[n]}`).join("<br>")}</small>`, p.map((n, i) => lab(pz(n, i), ""))); }),
  r("c2sact", 4, 2, "그 카드를 놓으면 주인공이 어떻게 움직일지 몸으로 해 봐요.", () => { const a = rp(ACTS.filter((x) => x !== "go")); const WHY: Record<string, string> = { jump: "웅덩이를 만나 두 발로 뛰어넘어요", spin: "제자리에서 한 바퀴 돌아요", big: "풍선처럼 부풀었다가 줄어들어요", hi: "친구를 만나 손을 흔들어요", nap: "밤이 되어 눈을 감고 누워요", shake: "신나는 음악에 몸을 움직여요", hide: "마술처럼 안 보였다가 다시 보여요", wow: "선물을 받고 기뻐해요" }; return { t: "", big: "🎬", sub: `“<b>${WHY[a]}</b>” 어떤 카드가 어울릴까요?`, opts: opt(lab(ACT[a][0], ACT[a][1]), ACTS.filter((x) => x !== a && !(a === "wow" && ["shake", "jump", "hi"].includes(x)) && !(a === "shake" && ["spin", "jump", "wow"].includes(x))).map((x) => lab(ACT[x][0], ACT[x][1]))), ans: lab(ACT[a][0], ACT[a][1]) }; }),
  r("c2dox", 1, 1, "", () => { const b = field(3), p = walk(b, 2), e = at(b, K.run(b, p).at), y = Math.random() < 0.5, s = y ? e : nearEnds(b, p)[0]; const q = oxQ([[`명령대로 가면 ${s}에 도착해요.`, y, K.boardProg(b, p)]])(); return q; }),
  r("c2sdance", 4, 1, "명령 그림을 보고 차례대로 따라 해요.", () => { const p = pick(PSK, 3); return move("명령 카드 <b>차례대로</b> 춤을 춰요. 두 바퀴 돌아요!", [...p, ...p].map((n, i) => [pz(n, i % 3), POSE_SAY[n]]), 2.4, { ans: "춤 " + p.join(" "), beat: "hits:.4:kung,jjak,kung,jjak" }); })
];
function one4(b: K.Board, d: string): QOut { return { t: "", big: K.boardPic(b), bk: "svg", sub: `${Hn(b, "이/가")} ${HERO[b.hero].gn}에 가려면 어느 쪽으로 가야 할까요?`, opts: sh(DIRS.map((x) => K.cmdPic(x, 74))), ans: K.cmdPic(d, 74) }; }

// ═════════════ 3단계 규칙과 반복 ═════════════
/** 되풀이 카드로 가는 판(꺾는 곳 하나) */
export function repGo(n: number): { m: K.Made; packed: string[]; cards: string[] } {
  const m = K.mk(n, { lo: 4, hi: 2 * n - 2, turns: 1 }), num = (d: string, k: number) => d + (k > 1 ? k : "");
  const [a, b] = sh([...new Set(m.sol)]), A_ = m.sol.filter((x) => x === a).length, B_ = m.sol.length - A_;
  const packed = [num(a, A_), num(b, B_)], off = [num(a, A_ > 1 ? A_ - 1 : 2), num(b, B_ > 1 ? B_ - 1 : 2)];
  return { m, packed, cards: sh([...new Set([...packed, ...off, num(OPP[a], A_)])]) };
}
export const PATS: number[][] = [[0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 2]];
/** 색 · 모양 규칙 줄 */
export const patRow = (u: number[], len: number, mode: "색" | "모양" | "둘" = rp(["색", "모양", "둘"])): Tk[] => { const c = pick(CS, 3), s = pick(SHS, 3); return [...Array(len)].map((_, i) => { const k = u[i % u.length]; return [mode === "색" ? s[0] : s[k], mode === "모양" ? c[0] : c[k]] as Tk; }); };
const L3: SRow[] = [
  r("c3lsame", 0, 2, "같은 화살표가 몇 개인지 하나씩 짚으며 세어요.", () => { const d = rp(DIRS), n = R(3, 5), f = (c: string) => K.cmdPic(c, 78); return { t: "", big: K.progBig(Array(n).fill(d)), bk: "svg", sub: "이 명령을 카드 <b>한 장</b>으로 줄이면?", opts: sh([f(d + n), f(d + (n - 1)), f(OPP[d] + n), f(d + (n + 1))]), ans: f(d + n) }; }),
  r("c3lpack", 0, 3, "같은 화살표끼리 묶어서 세어 봐요. 앞의 묶음부터 차례대로요.", () => { const a = rp(DIRS), b = rp(DIRS.filter((x) => x !== a && x !== OPP[a])), n = R(2, 3), m = n === 2 ? 3 : 2, f = (p: string[]) => K.progPic(p); return { t: "", big: K.progBig([...Array(n).fill(a), ...Array(m).fill(b)]), bk: "svg", sub: "길게 늘어놓은 명령을 <b>짧게</b> 줄이면?", opts: sh([f([a + n, b + m]), f([a + m, b + n]), f([b + m, a + n]), f([a + (n + 1), b + m])]), ans: f([a + n, b + m]) }; }),
  r("c3lclap", 0, 3, "한 번 할 때 몇 번 치는지 보고, 되풀이하는 수만큼 손뼉을 진짜로 쳐 봐요.", () => { const [e, n] = rp([["👏", "손뼉"], ["🦶", "발 구르기"], ["🥁", "북"]]), a = R(2, 3), t = R(2, 3); return keypad("", `이것을 <b>${t}번 되풀이</b>하면 ${josa(n, "은/는")} 모두 몇 번일까요?`, a * t, rowPic(Array(a).fill(emT(e))), undefined, "svg"); }),
  r("c3lox", 0, 1, "", () => { const d = rp(DIRS), n = R(2, 4), y = Math.random() < 0.5; return oxQ([[`‘${K.cmdKo(d + n)}’은 이 명령과 같아요.`, y, K.progBig(Array(y ? n : n + 1).fill(d))]])(); }),
  r("c3lnext", 1, 1, "처음부터 색과 모양 이름을 노래처럼 읽어 봐요.", () => { const u = rp(PATS), full = patRow(u, u.length * 3), n = u.length * 2 + R(0, u.length - 1), a = full.slice(0, n), ans = full[n]; const w = [...new Set(a.map((x) => x.join()))].map((x) => x.split(",") as Tk).filter((x) => x.join() !== ans.join()); const ex: Tk[] = [[rp(SHS.filter((s) => s !== ans[0])), ans[1]], [ans[0], rp(CS.filter((c) => c !== ans[1]))]]; const o = [...new Map([...w, ...ex].map((x) => [x.join(), x])).values()].slice(0, 3); return { t: "", big: rowPic([...a.map((x) => tk(x)), null]), bk: "svg", sub: "규칙을 찾아요. ?에 올 모양은?", opts: sh([ans, ...o].map((x) => tkOpt([x]))), ans: tkOpt([ans]) }; }, 2),
  r("c3lgap", 1, 3, "앞쪽에서 되풀이되는 묶음을 먼저 찾고, 빈칸 자리에 대어 봐요.", () => { const u = rp(PATS.slice(1)), a = patRow(u, u.length * 3 > 8 ? 8 : u.length * 3), i = R(u.length, a.length - 2), ans = a[i]; const o = [...new Map([...a, [rp(SHS), ans[1]] as Tk, [ans[0], rp(CS)] as Tk, [rp(SHS), rp(CS)] as Tk].map((x) => [x.join(), x])).values()].filter((x) => x.join() !== ans.join()).slice(0, 3); return { t: "", big: rowPic(a.map((x, k) => (k === i ? null : tk(x)))), bk: "svg", sub: "규칙에 맞게 ?를 채워요", opts: sh([ans, ...o].map((x) => tkOpt([x]))), ans: tkOpt([ans]) }; }),
  r("c3lunit", 1, 3, "맨 처음 것이 다시 나오는 곳을 찾아요. 그 바로 앞까지가 한 묶음이에요.", () => { const u = rp(PATS.slice(1)), c = pick(CS, 3), s = rp(SHS), T = (k: number[]) => tkOpt(k.map((x) => [s, c[x]] as Tk)), a = [...u, ...u, ...u].slice(0, 9).map((k) => tk([s, c[k]])); const o = PATS.filter((x) => x.join() !== u.join()); return { t: "", big: rowPic(a), bk: "svg", sub: "<b>되풀이되는 한 묶음</b>은 어느 것일까요?", opts: sh([T(u), ...o.map(T)]), ans: T(u) }; }),
  r("c3lcolor", 3, 3, "이미 칠해진 색을 소리 내어 읽으면 다음 색이 저절로 나와요.", () => { const c = pick(["빨강", "노랑", "파랑", "초록", "보라"], 3), u = rp(PATS); return bandPaint("규칙에 맞게 <b>이어서</b> 칠해요", [...Array(8)].map((_, i) => c[u[i % u.length]]), 4 + (u.length === 3 ? 1 : 0)); }, 2),
  r("c3lbead", 3, 2, "앞의 구슬을 소리 내어 읽어요. 똑같은 차례로 이어 놓으면 돼요.", () => { const u = rp(PATS), c = pick(CS, 3), n = u.length === 2 ? 2 : u.length, E = (k: number) => lab(`<svg class="sci" viewBox="0 0 60 60" width="46" height="46" role="img" aria-label="${c[k]} 구슬"><circle cx="30" cy="30" r="24" fill="${A.HEX[c[k]]}" stroke="#5b4636" stroke-width="3"/></svg>`, ""), all = [...u, ...u, ...u].slice(0, u.length * 2 + n > 7 ? 7 : u.length * 2 + n), m = all.length - n; return slots("", "order", "구슬 목걸이를 <b>규칙대로</b> 이어 꿰어요", [...all.slice(0, m).map(E), ...Array(n).fill(null)], all.slice(m).map(E), [], { voice: "구슬 목걸이를 규칙대로 이어 꿰어요" }); }),
  r("c3lmove", 2, 1, "세 동작을 외워 두고, 처음으로 돌아가 똑같이 또 해요.", () => { const p = pick(PSK, 2); return move("이 동작을 <b>세 번 되풀이</b>해요!", [...p, ...p, ...p].map((n, i) => [pz(n, i % 2), POSE_SAY[n]]), 2.2, { ans: "되풀이 " + p.join(" "), beat: "hits:.4:kung,jjak,kung,jjak" }); }),
  r("c3lanim", 2, 3, "움직임을 다시 보면서 말해 봐요. 같은 묶음이 두 번 나와요.", () => { const p = pick(ACTS, 2); return showQ(rp(HEROES), [...p, ...p], 2, "되풀이되는 움직임을 보고 <b>차례대로</b> 카드를 눌러요"); }, 2),
  r("c3lbeat", 2, 2, "앞의 소리를 입으로 따라 해 봐요. ‘쿵짝, 쿵짝…’", () => { const u = rp([[0, 1], [0, 1, 1], [0, 0, 1]]), a = [...u, ...u, ...(u.length === 2 ? u : [])]; return play("되풀이되는 장단을 <b>차례대로</b> 쳐요", BPAD.slice(0, 2), a, { ans: "장단 " + a.join("") }); }),
  r("c3lgo", 4, 3, "먼저 몇 칸 가야 하는지 세고, 그 숫자가 붙은 카드를 찾아요.", () => { const x = repGo(4); return code(`<b>숫자 카드</b>로 ${josa(HERO[x.m.b.hero].n, "을/를")} ${HERO[x.m.b.hero].gn}까지 보내요. 카드는 ${x.packed.length}장만!`, { b: x.m.b, cards: x.cards, max: x.packed.length, sol: x.packed }); }, 2),
  r("c3lwhich", 4, 3, "카드의 숫자만큼 칸을 세면서 손가락을 움직여요.", () => { const x = repGo(4), f = (p: string[]) => K.progPic(p), w: string[][] = []; for (const p of sh([[x.packed[1], x.packed[0]], ...x.cards.flatMap((a) => x.cards.map((b) => [a, b]))])) if (w.length < 3 && !K.run(x.m.b, p).ok && p.join() !== x.packed.join() && !w.some((z) => z.join() === p.join())) w.push(p); return { t: "", big: K.boardPic(x.m.b), bk: "svg", sub: `${HERO[x.m.b.hero].gn}까지 가는 명령은 어느 것일까요?`, opts: sh([f(x.packed), ...w.map(f)]), ans: f(x.packed) }; }),
  r("c3lend", 4, 2, "카드에 붙은 숫자만큼 같은 쪽으로 가요. 한 장씩 차례대로!", () => { const b = field(4), p = K.pack(walk(b, 4)); return endQ(b, p); }),
  r("c3ltrack", 4, 2, "주인공의 다음 칸부터 하나, 둘 세어요.", () => { const h = rp(HEROES), n = R(3, 5), rt = Math.random() < 0.5, b: K.Board = { w: 6, h: 1, hero: h, me: [rt ? 0 : 5, 0], goal: [rt ? n : 5 - n, 0], wall: [], get: [] }; return keypad("", `한 칸 가기를 <b>몇 번 되풀이</b>해야 ${HERO[h].gn}에 도착할까요?`, n, K.boardPic(b), undefined, "svg"); })
];

// ═════════════ 4단계 문제 해결 ═════════════
const swapStory = (k: string): [number[], [number, number]] => { const i = R(0, 2), o = [0, 1, 2, 3]; [o[i], o[i + 1]] = [o[i + 1], o[i]]; return [o, [i + 1, i + 2]]; };
/** 번호 붙은 이야기 네 장(그림 문제 칸에 넣어요) */
export const storyRow = (k: string, o: number[]) => `<div class="stq n">${o.map((i, j) => `<span><em>${j + 1}</em>${card(k, i)}</span>`).join("")}</div>`;
/** 명령 하나가 틀린 판 */
export function bug(n: number, lo: number, hi: number, walls = 0): { m: K.Made; bad: string[]; i: number } {
  for (;;) {
    const m = K.mk(n, { lo, hi, walls, turns: 1 }), i = R(0, m.sol.length - 1);
    for (const d of sh(DIRS.filter((x) => x !== m.sol[i]))) {
      const bad = m.sol.map((c, k) => (k === i ? d : c)); if (K.run(m.b, bad).ok) continue;
      const fixes = bad.flatMap((c, k) => DIRS.filter((x) => x !== c && K.run(m.b, bad.map((y, z) => (z === k ? x : y))).ok).map(() => k)); // 고칠 수 있는 자리가 하나뿐이어야 해요
      if (new Set(fixes).size === 1 && fixes[0] === i) return { m, bad, i };
    }
  }
}
export const WAYS: Ask[] = [
  ["높은 책꽂이의 책을 꺼내고 싶어요. 안전한 방법이 <b>아닌</b> 것은?", "흔들리는 상자를 밟고 올라가기", "어른에게 부탁하기|튼튼한 발판 쓰기", "📚"], ["블록 탑이 자꾸 무너져요. 어떻게 하면 좋을까요?", "아래에 넓은 블록을 놓아요", "더 세게 쌓아요|화를 내요", "🧱"],
  ["색종이가 한 장 모자라요. 좋은 방법은?", "친구와 반씩 나눠 써요", "친구 것을 몰래 가져가요|모두 버려요", "✂️"], ["가방에 물건이 다 안 들어가요. 어떻게 할까요?", "꼭 필요한 것부터 넣어요", "가방을 던져요|아무것도 안 가져가요", "🎒"],
  ["가던 길이 공사로 막혔어요. 어떻게 할까요?", "다른 길을 찾아봐요", "공사장을 가로질러요|길에 앉아서 울어요", "🚧"], ["퍼즐 한 조각이 안 맞아요. 어떻게 할까요?", "조각을 돌려 가며 맞춰 봐요", "꾹 눌러 찢어요|조각을 숨겨요", "🧩"]
];
export const mazeGo = (n: number, walls: number, lo: number, hi: number, sub = ""): QOut => { const m = K.mk(n, { lo, hi, walls, detour: true }); return go(m, 2, { sub: sub || `길이 막힌 곳을 피해 ${HERO[m.b.hero].gn}까지 가는 <b>미로</b>를 빠져나가요` }); };
const L4: SRow[] = [
  r("c4fmaze", 0, 3, "도착할 곳에서 거꾸로 손가락을 움직여 보면 길이 더 잘 보여요.", () => mazeGo(4, 5, 4, 7), 2),
  r("c4fmazew", 0, 3, "보기의 명령을 하나씩 따라가 봐요. 막힌 칸에 닿으면 그 보기는 아니에요.", () => whichProg(K.mk(4, { lo: 4, hi: 6, walls: 5, detour: true }), "부딪히지 않고 <b>미로를 빠져나가는</b> 명령은?")),
  r("c4fmazec", 0, 4, "지나갈 수 있는 길을 모두 그려 보고, 가장 짧은 길의 칸을 세어요.", () => { const m = K.mk(4, { lo: 4, hi: 7, walls: 5, detour: true }); return keypad("", `미로를 <b>가장 짧은 길</b>로 빠져나가면 몇 칸을 움직일까요?`, m.sol.length, K.boardPic(m.b), undefined, "svg"); }),
  r("c4fswap", 1, 2, "이야기를 1번부터 소리 내어 말해 봐요. 이상하게 들리는 곳이 어디인가요?", () => { const k = rp(SK), [o, a] = swapStory(k), f = (x: number[]) => `${x[0]}번과 ${x[1]}번`; return { t: "", big: storyRow(k, o), bk: "html", sub: "차례가 <b>서로 바뀐</b> 두 장면은?", opts: [f([1, 2]), f([2, 3]), f([3, 4])], ans: f(a) }; }, 2),
  r("c4fwrong", 1, 3, "하나씩 처음부터 해 본다고 생각해 봐요. 할 수 없는 차례가 있어요.", () => { const B: [string, string[], string][] = [["양치하기", ["칫솔에 치약을 짜요", "이를 닦아요", "물로 헹궈요"], "🦷"], ["라면 끓이기", ["물을 끓여요", "면을 넣어요", "그릇에 담아 먹어요"], "🍜"], ["외출하기", ["양말을 신어요", "신발을 신어요", "밖으로 나가요"], "👟"], ["책 읽기", ["책을 골라요", "책을 읽어요", "제자리에 꽂아요"], "📚"], ["선물 주기", ["선물을 골라요", "포장지로 싸요", "친구에게 줘요"], "🎁"]]; const [n, s, e] = rp(B), F = (o: number[]) => o.map((i) => s[i]).join(" → "), bad = rp([[1, 0, 2], [2, 0, 1], [0, 2, 1]]), good = F([0, 1, 2]), y = Math.random() < 0.5; return { t: "", big: e, sub: y ? `<b>${n}</b> 차례가 바른 것은?` : `<b>${n}</b> 차례가 <b>잘못된</b> 것은?`, opts: y ? sh([good, F([1, 0, 2]), F([2, 1, 0])]) : sh([F(bad), good]), ans: y ? good : F(bad), long: true }; }),
  r("c4fbug", 2, 3, "명령을 1번부터 하나씩 따라가 봐요. 처음으로 길에서 벗어난 곳이 어디인가요?", () => { const x = bug(3, 3, 4), N = ["1번", "2번", "3번", "4번"]; return { t: "", big: K.boardProg(x.m.b, x.bad, { num: true }), bk: "svg", sub: `${HERO[x.m.b.hero].gn}에 못 갔어요. <b>틀린 명령</b>은 몇 번일까요?`, opts: N.slice(0, x.bad.length), ans: N[x.i] }; }),
  r("c4ffix", 2, 3, "▶ 출발을 눌러 어디로 가는지 먼저 봐요. 엉뚱하게 간 명령을 눌러 바꿔요.", () => { const x = bug(4, 3, 5); return code(`명령 하나가 <b>틀렸어요</b>. 고쳐서 ${HERO[x.m.b.hero].gn}까지 가게 해요`, { b: x.m.b, cards: DIRS, max: x.bad.length, sol: x.m.sol, fix: x.bad }); }, 2),
  r("c4fmiss", 2, 3, "물음표 앞까지 가 보고, 그다음 명령의 바로 앞 칸으로 이어지게 해요.", () => { const m = K.mk(4, { lo: 3, hi: 5, turns: 1 }), i = R(1, m.sol.length - 1), p = m.sol.map((c, k) => (k === i ? "?" : c)); return { t: "", big: K.boardPic(m.b) + K.progBig(p), bk: "html", sub: `명령 하나가 <b>지워졌어요</b>. ?에 들어갈 명령은?`, opts: sh(DIRS.map((x) => K.cmdPic(x, 74))), ans: K.cmdPic(m.sol[i], 74) }; }),
  r("c4favoid", 3, 2, "막힌 칸 바로 앞에서 옆으로 돌아가 봐요.", () => { const m = K.mk(4, { lo: 4, hi: 6, walls: 3, detour: true }); return go(m, 2, { sub: `${josa(HERO[m.b.hero].wn, "을/를")} <b>피해서</b> ${HERO[m.b.hero].gn}까지 가요` }); }, 2),
  r("c4fcrash", 3, 3, "명령을 하나씩 따라가다가 막힌 칸으로 들어가는 것을 찾아요.", () => { for (;;) { const m = K.mk(3, { lo: 3, hi: 4, walls: 2, turns: 1 }), f = (p: string[]) => K.progPic(p); const ok: string[][] = [], bad: string[][] = []; for (let t = 0; t < 80; t++) { const p = [...Array(3)].map(() => rp(DIRS)); if (p.some((c, i) => i && c === OPP[p[i - 1]])) continue; const z = K.run(m.b, p); const wall = z.bump && (() => { const s = z.steps[z.steps.length - 1]; return m.b.wall.some((w) => w[0] === s.x + K.DIR[s.d][0] && w[1] === s.y + K.DIR[s.d][1]); })(); if (wall) bad.push(p); else if (!z.bump && !ok.some((q) => q.join() === p.join())) ok.push(p); } if (ok.length < 2 || !bad.length) continue; return { t: "", big: K.boardPic({ ...m.b, goal: null }), bk: "svg", sub: `${josa(HERO[m.b.hero].wn, "과/와")} <b>부딪히는</b> 명령은?`, opts: sh([bad[0], ok[0], ok[1]].map(f)), ans: f(bad[0]) }; } }),
  r("c4fjump", 3, 3, "막힌 것을 만나면 돌아갈지, 폴짝 뛰어넘을지 생각해 봐요.", () => jumpGo(4, { walls: 4 })),
  r("c4fmany", 4, 4, "하나를 찾았다고 끝이 아니에요. 카드를 하나씩 모두 따라가 봐요.", () => { for (;;) { const m = K.mk(3, { lo: 3, hi: 4, turns: 1 }), all = K.solve(m.b, DIRS, true); if (all.length < 2) continue; const w = K.wrongs(m.b, m.sol, 4), f = (p: string[]) => lab(K.progPic(p), ""); return { ...findall("", `${HERO[m.b.hero].gn}까지 갈 수 있는 명령을 <b>모두</b> 찾아요`, sh(all).slice(0, 2).map(f), w.map(f), 5, 2), big: K.boardPic(m.b), bk: "svg" }; } }),
  r("c4fstar", 4, 4, "별 두 개를 어떤 차례로 들를지 먼저 정해요. 길은 여러 가지예요!", () => { const m = K.mk(4, { lo: 4, hi: 7, gets: 2, walls: 1 }); return go(m, 3, { sub: `<b>별 두 개</b>를 모두 줍고 ${HERO[m.b.hero].gn}까지 가요. 어떤 길이든 좋아요` }); }),
  r("c4fshort", 4, 3, "카드가 몇 장인지 세어 봐요. 모두 도착하는 길이에요.", () => { const m = K.mk(3, { lo: 2, hi: 3, turns: 1 }), f = (p: string[]) => K.progPic(p), L_: string[][] = []; const go_ = (p: string[]) => { if (L_.length > 40) return; const z = K.run(m.b, p); if (z.bump) return; if (z.ok) { if (p.length > m.sol.length) L_.push(p); return; } if (p.length < m.sol.length + 4) for (const d of DIRS) if (!p.length || d !== OPP[p[p.length - 1]]) go_([...p, d]); }; go_([]); const o = pick(L_, 2); if (o.length < 2) return whichProg(m); return { t: "", big: K.boardPic(m.b), bk: "svg", sub: `세 가지 모두 ${HERO[m.b.hero].gn}에 도착해요. <b>가장 빠른</b> 길은?`, opts: sh([m.sol, ...o].map(f)), ans: f(m.sol) }; }),
  r("c4fways", 4, 1, "안전하고, 다른 사람도 기분 좋은 방법인지 생각해 봐요.", askQ(WAYS)),
  r("c4fox", 4, 1, "", oxQ([["도착하는 길은 한 가지가 아니라 여러 가지일 수 있어요.", true, "🗺️"], ["잘못된 명령을 찾아 고치는 것도 코딩이에요.", true, "🔧"], ["한 번 틀리면 다시 해 볼 수 없어요.", false, "🔁"], ["장애물을 만나면 돌아가는 길을 찾아볼 수 있어요.", true, "🚧"], ["어려운 문제는 작게 나누어 하나씩 풀면 쉬워져요.", true, "🧩"]]))
];

// ═════════════ 5단계 꼬마 코딩 박사 ═════════════
/** 색 발판 판: 걸어가다 발판을 밟으면 정한 쪽으로 돌아요 */
export function rulePuzzle(n: number, nc: number, walls = 0): { b: K.Board; start: string; rule: string[]; sol: string[] } {
  for (;;) {
    const cs = pick(CS, nc), rl: Record<string, string> = {}, start = rp(DIRS); let d = start, p: K.V = [R(0, n - 1), R(0, n - 1)]; const me = p, tile: [number, number, string][] = [], path: K.V[] = [p]; let ok = true;
    for (const c of cs) { // 곧게 1~2칸 → 발판 → 꺾기
      for (let k = R(1, 2); k > 0; k--) { p = [p[0] + K.DIR[d][0], p[1] + K.DIR[d][1]]; if (p[0] < 0 || p[1] < 0 || p[0] >= n || p[1] >= n || path.some((q) => K.same(q, p))) ok = false; path.push(p); }
      tile.push([p[0], p[1], c]); const nd = rp(DIRS.filter((x) => x !== d && x !== OPP[d])); rl[c] = nd; d = nd;
    }
    for (let k = R(1, 2); k > 0; k--) { p = [p[0] + K.DIR[d][0], p[1] + K.DIR[d][1]]; if (p[0] < 0 || p[1] < 0 || p[0] >= n || p[1] >= n || path.some((q) => K.same(q, p))) ok = false; path.push(p); }
    if (!ok) continue;
    const rest = sh([...Array(n * n)].map((_, i) => [i % n, Math.floor(i / n)] as K.V).filter((c) => !path.some((q) => K.same(q, c)))), b: K.Board = { w: n, h: n, hero: rp(HEROES), me, goal: p, wall: rest.slice(0, walls), get: [], tile };
    if (K.runRule(b, start, rl).ok) return { b, start, rule: cs, sol: cs.map((c) => rl[c]) };
  }
}
export const ruleGo = (n: number, nc: number, walls = 0): QOut => { const x = rulePuzzle(n, nc, walls); return code(`<b>만약 색 발판을 밟으면</b> 어느 쪽으로 돌까요? ${HERO[x.b.hero].gn}까지 가게 정해요`, { b: x.b, cards: DIRS, max: nc, sol: x.sol, rule: x.rule, start: x.start }); };
export const IFQ: Ask[] = [
  ["‘만약 비가 오면 우산을 써요.’ 지금 해가 쨍쨍해요. 어떻게 할까요?", "우산을 안 써요", "우산을 써요|장화를 신어요", "☀️"], ["‘만약 빨간불이면 멈춰요.’ 지금 빨간불이에요. 어떻게 할까요?", "멈춰요", "건너요|뛰어요", "🚦"],
  ["‘만약 손이 더러우면 씻어요.’ 흙놀이를 했어요. 어떻게 할까요?", "손을 씻어요", "그냥 밥을 먹어요|잠을 자요", "🧼"], ["‘만약 바위를 만나면 폴짝 뛰어요.’ 앞에 꽃이 있어요. 로봇은 어떻게 할까요?", "뛰지 않고 그냥 가요", "폴짝 뛰어요|뒤로 돌아가요", "🌷"],
  ["‘만약 배터리가 없으면 충전해요.’ 배터리가 하나도 없어요. 로봇은 어떻게 할까요?", "충전해요", "계속 춤춰요|멀리 달려가요", "🔋"], ["‘만약 어두우면 불을 켜요.’ 지금은 환한 낮이에요. 어떻게 할까요?", "불을 안 켜요", "불을 켜요|커튼을 닫아요", "🌞"]
];
export const GAMEQ: Ask[] = [
  ["‘별을 주우면 점수가 1점 올라가요.’ 별 세 개를 주우면 몇 점일까요?", "3점", "1점|2점", "⭐"], ["잡기 게임을 만들어요. 먼저 정해야 하는 것은?", "어떻게 하면 이기는지", "오늘의 날씨|간식의 맛", "🎮"],
  ["게임이 너무 쉬워서 재미가 없어요. 어떻게 바꿀까요?", "장애물을 더 놓아요", "화면을 꺼요|주인공을 지워요", "🧱"], ["장애물에 부딪히면 어떻게 되는 것이 좋을까요?", "처음 자리로 돌아가요", "컴퓨터가 부서져요|친구가 울어요", "🎮"],
  ["다 만든 게임이 잘 되는지 알아보려면?", "직접 여러 번 해 봐요", "바로 버려요|눈으로만 봐요", "🕹️"]
];
const TALE: [string, K.HeroK, string[]][] = [
  ["아침에 일어난 강아지가 <b>인사하고, 걸어가서, 신나게 춤춰요</b>", "puppy", ["hi", "go", "shake"]], ["마술사 로봇이 <b>빙글 돌고, 사라졌다 나타나고, 인사해요</b>", "robot", ["spin", "hide", "hi"]], ["아기 공룡이 <b>걷다가, 폴짝 뛰고, 잠이 들어요</b>", "dino", ["go", "jump", "nap"]],
  ["토끼가 <b>폴짝 뛰어와서, 선물을 좋아하고, 인사해요</b>", "bunny", ["jump", "wow", "hi"]], ["코로가 <b>자다가, 커졌다 작아지고, 걸어가요</b>", "koro", ["nap", "big", "go"]]
];
/** 나만의 게임: 놓을 것을 모두 놓고, 스스로 풀어요 */
export const makeGame = (n: number, mk: ("goal" | "get" | "wall")[]): QOut => { const h = rp(HEROES); return { ...code(`<b>나만의 게임</b>을 만들고 ${josa(HERO[h].n, "을/를")} 움직여요`, { b: { w: n, h: n, hero: h, me: [0, n - 1], goal: null, wall: [], get: [] }, cards: DIRS, max: 12, sol: ["R"], make: mk, free: 1 }), ans: `나만의 게임 ${h} ${n} ${mk.length}` }; };
export const makeAnim = (sub: string, n: number, hero: K.HeroK = rp(HEROES)): QOut => anim(sub, { hero, scn: rp(Object.keys(SCN)), acts: ACTS, free: n });
/** 점수 게임: 줍는 것마다 점수가 달라요 */
export function scoreQ(n: number, len: number, minus = false): QOut {
  for (;;) {
    const b0 = field(n), p = walk(b0, len), path = K.run(b0, p).steps.map((s) => [s.x, s.y] as K.V), kinds: [string, number][] = minus ? [["🍎", 2], ["🍓", 1], ["🌵", -1]] : [["🍎", 1], ["🌵", 0]];
    const b = { ...b0, things: b0.things!.filter(() => Math.random() < 0.62).map(([x, y]) => [x, y, rp(kinds)[0]] as [number, number, string]) }; let sc = 0, hit = 0; const seen: K.V[] = [];
    for (const q of path) { if (seen.some((z) => K.same(z, q))) continue; seen.push(q); const e = at(b, q); if (e) { hit++; sc += kinds.find((k) => k[0] === e)![1]; } }
    if (hit < 2 || sc < 1 || (minus && !path.some((q) => at(b, q) === "🌵"))) continue;
    return keypad("", minus ? "🍎는 2점, 🍓는 1점, 🌵는 1점을 <b>잃어요</b>. 게임이 끝나면 몇 점일까요?" : "🍎를 주우면 <b>1점</b>이에요. 명령대로 움직이면 몇 점일까요?", sc, K.boardProg(b, p), undefined, "svg");
  }
}
const L5: SRow[] = [
  r("c5sfree", 0, 1, "정답은 없어요. 마음에 드는 카드를 놓고 ▶ 보기로 확인해요.", () => { const h = rp(HEROES); return makeAnim(`주인공을 골라 <b>내 마음대로</b> 움직이게 해요. 카드 네 장을 놓아요`, 4, h); }),
  r("c5sanim", 0, 3, "다시 보면서 움직임을 하나씩 말하고 손가락을 접어 봐요.", () => { const p = pick(ACTS, 4); return showQ(rp(HEROES), p, 2); }),
  r("c5scombo", 1, 3, "숫자 카드와 한 칸 카드를 섞어 써도 돼요. 별부터 들러요.", () => { for (;;) { const m = K.mk(4, { lo: 4, hi: 6, gets: 1, turns: 1 }), p = K.pack(m.sol); if (p.length < 2 || p.length > 4 || !p.some((c) => c.length > 1)) continue; const base = [...new Set(p.map((c) => c[0]))]; const cards = [...new Set([...p, ...base, ...DIRS])].sort((a, b) => a.length - b.length || DIRS.indexOf(a[0]) - DIRS.indexOf(b[0])).slice(0, 8); return code(`여러 가지 카드를 섞어 <b>별을 줍고</b> ${HERO[m.b.hero].gn}까지 가요. ${p.length + 1}장까지 쓸 수 있어요`, { b: m.b, cards, max: p.length + 1, sol: p }); } }, 2),
  r("c5scomboe", 1, 3, "폴짝은 두 칸, 숫자 카드는 숫자만큼! 한 장씩 천천히 따라가요.", () => { const b = field(4); for (;;) { const p = K.pack(walk(b, 4, [...DIRS, "JR", "JL", "JU", "JD"])); if (p.some((c) => c[0] === "J")) return endQ(b, p); if (Math.random() < 0.02) return endQ(b, walk(b, 4)); } }),
  r("c5sbad", 1, 3, "보기의 명령을 하나씩 해 보고, 결과가 다른 하나를 찾아요.", () => { for (;;) { const b = field(4), a = rp(["R", "L"]), v = rp(["U", "D"]), P_ = [[a + 2, v], [a, a, v], [v, a, a], [a, v, a]], ends = P_.map((p) => K.run(b, p)); if (ends.some((e) => e.bump)) continue; const W = rp([[a, v, v], [a, v], [a, a]]); const z = K.run(b, W); if (z.bump || K.same(z.at, ends[0].at)) continue; const g = pick(P_, 3), f = (p: string[]) => K.progPic(p); return { t: "", big: K.boardPic(b), bk: "svg", sub: "도착하는 곳이 <b>혼자 다른</b> 명령은?", opts: sh([W, ...g].map(f)), ans: f(W) }; } }),
  r("c5iif", 2, 1, "‘만약’ 다음에 나온 일이 지금 일어났나요? 일어났을 때만 그 행동을 해요.", askQ(IFQ)),
  r("c5isort", 2, 2, "카드를 하나씩 들고 물어봐요. ‘이 카드는 만약에 나온 것인가?’", () => { const T: [string, string, string, P[], P[]][] = [["과일이면", "✅ 과일이에요", "❌ 아니에요", [["🍎", "사과"], ["🍌", "바나나"], ["🍇", "포도"], ["🍓", "딸기"]], [["⚽", "공"], ["🧸", "곰 인형"], ["🚗", "자동차"], ["🎈", "풍선"]]], ["날개가 있으면", "✅ 날개가 있어요", "❌ 없어요", [["🦋", "나비"], ["🦅", "독수리"], ["🐝", "벌"], ["✈️", "비행기"]], [["🐶", "강아지"], ["🚗", "자동차"], ["🐟", "물고기"], ["🐢", "거북이"]]], ["바퀴가 있으면", "✅ 바퀴가 있어요", "❌ 없어요", [["🚗", "자동차"], ["🚲", "자전거"], ["🚌", "버스"], ["🚜", "트랙터"]], [["⛵", "돛단배"], ["🐴", "말"], ["🎈", "풍선"], ["⛄", "눈사람"]]]]; const x = rp(T); return sort("", `<b>만약 ${x[0]}</b> 왼쪽, <b>아니면</b> 오른쪽에 담아요`, x[1], x[2], x[3].map(L), x[4].map(L), 6); }),
  r("c5irule", 2, 3, "곧게 걷다가 색 발판에서 어느 쪽으로 꺾어야 할지 봐요.", () => ruleGo(4, 1), 2),
  r("c5irule2", 2, 4, "첫 번째 발판만 먼저 정하고 출발해 봐도 좋아요. 그다음 발판을 생각해요.", () => ruleGo(4, 2)),
  r("c5irobot", 2, 2, "규칙에 나온 것을 만났을 때만 다르게 행동해요. 나머지는 그냥 지나가요.", () => { const a = [...Array(5)].map(() => rp(["🌷", "🧱", "🌷", "🍀"])); if (!a.includes("🧱")) a[R(0, 4)] = "🧱"; return keypad("", "‘<b>만약 🧱를 만나면 폴짝!</b>’ 로봇이 끝까지 가면 몇 번 뛸까요?", a.filter((x) => x === "🧱").length, rowPic([emT("🤖"), ...a.map(emT)]), "만약 벽돌을 만나면 폴짝 뛰어요. 로봇이 끝까지 가면 몇 번 뛸까요?", "svg"); }),
  r("c5lrep", 2, 3, "계단 한 칸을 오르려면 어떤 두 명령이 필요할까요? 그것을 되풀이해요.", () => stair(4, R(2, 3)), 2),
  r("c5sgame", 3, 2, "정답은 하나가 아니에요. 출발해 보고 안 되면 명령을 고쳐요.", () => makeGame(4, ["goal", "get", "wall", "wall"]), 2),
  r("c5sscore", 3, 3, "주인공이 지나간 칸을 손가락으로 따라가며, 주운 것만 세어요.", () => scoreQ(4, 4)),
  r("c5sgameq", 3, 2, "내가 게임을 하는 사람이라면 어떤 것이 좋을지 생각해 봐요.", askQ(GAMEQ)),
  r("c5stale", 4, 3, "이야기를 읽고, 가장 먼저 한 일부터 카드를 골라요.", () => { const [s, h, n] = rp(TALE); return anim(`${s}. 이야기대로 카드를 놓아요`, { hero: h, scn: rp(Object.keys(SCN)), need: n, acts: sh(pick(ACTS, 6, n)) }); }),
  r("c5smovie", 4, 2, "누가, 어디에서, 무엇을 할까요? 이야기를 말하면서 카드를 놓아요.", () => makeAnim("<b>나만의 만화 영화</b>를 만들어요. 주인공과 무대를 고르고 카드 다섯 장을 놓아요", 5), 2),
  r("c5sstory", 4, 2, "무슨 일이 먼저 일어나야 그다음 일이 될 수 있을까요?", () => { const B: string[][] = [["강아지가 길을 잃었어요", "토끼가 길을 알려 줘요", "강아지가 집에 도착해요", "토끼에게 고맙다고 해요"], ["로봇의 배터리가 없어요", "아이가 충전기를 꽂아요", "로봇이 다시 눈을 떠요", "함께 신나게 춤춰요"], ["공룡이 이상한 알을 찾아요", "알을 따뜻하게 품어 줘요", "알에 금이 가요", "아기 공룡이 태어나요"], ["코로가 연못에서 물고기를 봐요", "앞발을 뻗다가 풍덩 빠져요", "친구들이 코로를 건져 줘요", "햇볕에 털을 말려요"]]; return order("이야기가 되게 <b>차례대로</b> 놓아요", rp(B), { wide: true, first: true }); }),
  r("c5iox", 2, 1, "", oxQ([["‘만약 배고프면 밥을 먹어요.’ 배가 고프면 밥을 먹어요.", true, "🍚"], ["되풀이 명령을 쓰면 긴 명령을 짧게 줄일 수 있어요.", true, "🔁"], ["조건 명령은 ‘만약 ~이면’이라고 말해요.", true, "❓"], ["게임은 규칙이 없어도 누구나 똑같이 할 수 있어요.", false, "🎮"], ["그림을 차례대로 움직이면 만화 영화가 돼요.", true, "🎬"]]))
];
/** 계단 오르기: 두 명령 묶음을 되풀이해요 */
export function stair(n: number, rep: number, body = 2): QOut {
  for (let t = 0; ; t++) {
    const a = rp(["R", "L"]), b = rp(["U", "D"]), sol = body === 2 ? sh([a, b]) : sh([a, a, b]), dx = sol.filter((x) => x === a).length * rep, dy = rep, h: K.HeroK = rp(HEROES);
    if (dx >= n || dy >= n) { rep = 2; if (t > 40) n = 5; continue; }
    const me: K.V = [a === "R" ? 0 : n - 1, b === "U" ? n - 1 : 0], bd: K.Board = { w: n, h: n, hero: h, me, goal: null, wall: [], get: [] }, z = K.run(bd, sol, rep), path = z.steps.map((s) => [s.x, s.y] as K.V);
    // 길이 아닌 칸을 막아서 계단으로만 갈 수 있게 해요
    const all = [...Array(n * n)].map((_, i) => [i % n, Math.floor(i / n)] as K.V).filter((c) => !K.same(c, me) && !path.some((p) => K.same(p, c)));
    const near = all.filter((c) => path.some((p) => Math.abs(p[0] - c[0]) + Math.abs(p[1] - c[1]) === 1) || Math.abs(me[0] - c[0]) + Math.abs(me[1] - c[1]) === 1);
    return code(`카드 <b>${sol.length}장</b>만 놓으면 ${rep}번 되풀이해요. ${HERO[h].gn}까지 가게 해요`, { b: { ...bd, goal: z.at, wall: near }, cards: DIRS, max: sol.length, sol, rep });
  }
}
export const COD: LRow[][] & SRow[][] = [L1, L2, L3, L4, L5];
export { showQ };
