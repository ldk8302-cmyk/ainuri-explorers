/** 💻 코딩 1~5단계 수업(코딩 로봇) */
import * as K from "../../quiz/codeKit";
import { cards, drill, go, now, pic, picks, practice, tag, tiles, type LS, type Lesson, type Say } from "./kit";

const cr = (p: K.Pose) => `art/code/cr-${p}.webp`;
type B = Partial<K.Board> & Pick<K.Board, "w" | "h" | "me">;
const B = (b: B): K.Board => ({ hero: "robot", goal: null, wall: [], get: [], ...b });
/** 명령을 n개까지 따라간 판. 마지막 명령의 쪽을 보고 서요 */
const at = (b: K.Board, p: string[], n: number, cls = "") => {
  const r = K.run(b, p.slice(0, n)), l = r.steps[r.steps.length - 1], win = n >= p.length && !!b.goal && K.same(r.at, b.goal);
  return `<div class="lzbig svg brd ${cls}">${K.boardPic(b, { me: r.at, got: r.got, pose: win ? "cheer" : !l ? "D" : l.ev === "bump" ? "dizzy" : (l.d as K.Pose) })}</div>`;
};
const prog = (p: string[], on: number, bad = -1) => `<div class="lzprog">${p.map((c, i) => `<span class="${i === on ? "on" : i < on ? "ok" : ""}${i === bad ? " bad" : ""}">${K.cmdPic(c, 44)}</span>`).join("")}</div>`;
/** 한 칸씩 말하면서 움직이는 시범 */
const walk = (p: string[], end: string): Say[] => [{ t: "시작!", set: { n: 0 } }, ...p.map((c, i) => ({ t: `${K.cmdKo(c)}!`, set: { n: i + 1 } })), { t: end, set: { n: p.length } }];

const RB: [K.Pose, string, string][] = [["wave", "손 흔들어", "네! 반가워요, 하고 손을 흔들어요."], ["dance", "춤춰", "네! 흔들흔들 춤을 춰요."], ["jump", "뛰어", "네! 폴짝 뛰어요."], ["sleep", "잠자", "네! 쿨쿨 잠을 자요."]];
const DR: [string, string][] = [["U", "위로 한 칸! 머리 쪽이에요."], ["D", "아래로 한 칸! 발 쪽이에요."], ["L", "왼쪽으로 한 칸!"], ["R", "오른쪽으로 한 칸!"]];
const B1 = B({ w: 3, h: 3, me: [1, 1] }), B1b = B({ w: 3, h: 3, me: [0, 2], goal: [2, 1] }), P1 = ["R", "R", "U"];
const c1: Lesson = {
  hello: "삐빅! 나는 코딩 로봇이에요. 나에게 명령을 내려 줄래요?", done: "삐빅! 이제 나랑 말이 통해요. 퀴즈로 가요!",
  pages: [
    { k: "what", icon: "🤖", name: "코딩이 뭘까요?", lines: ["나는 혼자서는 아무것도 못 해요.", "누가 할 일을 알려 줘야 움직여요.", "할 일을 차례대로 알려 주는 것, 그게 바로 코딩이에요!"], ask: "명령을 눌러 나를 움직여 봐요!", fig: (s) => pic(cr(s.t >= 0 ? RB[s.t][0] : s.on > 1 ? "cheer" : "sit"), "xl") + picks("t", RB.map((x) => x[1]), s.t, "q4"), taps: RB.map((x) => x[2]) },
    { k: "dir", icon: "🧭", name: "네 가지 방향", lines: ["내가 아는 방향은 네 가지예요.", "위, 아래, 왼쪽, 오른쪽!"], ask: "화살표를 눌러 나를 보내 봐요!", fig: (s) => at(B1, s.t >= 0 ? [DR[s.t][0]] : [], 1) + `<div class="lzr cmds">${DR.map((d, i) => `<button data-g="t:${i}" class="${s.t === i ? "on" : ""}">${K.cmdPic(d[0], 46)}</button>`).join("")}</div>`, taps: DR.map((d) => d[1]) },
    { k: "clear", icon: "📢", name: "또박또박 말해 줘요", lines: ["나는 눈치가 없어요.", "저기쯤 가, 하면 어디인지 몰라요. 삐빅?", "앞으로 세 칸 가, 하면 바로 알아들어요!"], ask: "어떤 말을 내가 잘 알아들을까요?", fig: (s) => pic(cr((s.t >= 0 ? s.t % 2 === 1 : s.on > 1) ? "cheer" : s.t < 0 && !s.on ? "wave" : "dizzy"), "l") + `<div class="lzg n2 sm">${["예쁜 걸 주워", "노란 공을 주워", "손뼉을 많이 쳐", "손뼉을 다섯 번 쳐"].map((w, i) => `<button data-g="t:${i}" class="${s.t === i ? "on" : ""}"><b>${w}</b></button>`).join("")}</div>`, taps: ["예쁜 게 뭐지요? 삐빅! 잘 모르겠어요.", "노란 공! 바로 찾았어요. 정확해요!", "많이는 몇 번이지요? 삐빅! 헷갈려요.", "다섯 번! 짝짝짝짝짝! 정확해요!"] },
    { k: "order", icon: "🧦", name: "차례가 중요해요", lines: ["명령은 위에서부터 차례대로 해요.", "양말을 신고, 장화를 신어요. 거꾸로 하면 큰일 나요!"], ask: "차례대로 눌러 비 오는 날 나가 봐요!", fig: (s) => `<div class="lzcuts">${[1, 2, 3, 4].map((i) => `<button data-g="t:${i - 1}" class="${s.t === i - 1 ? "on" : ""}">${pic(`art/code/cs-rain-${i}.webp`)}<i>${i}</i></button>`).join("")}</div>`, taps: ["첫째, 양말을 신어요.", "둘째, 양말 위에 장화를 신어요.", "셋째, 문을 열고 우산을 펴요.", "넷째, 물웅덩이에서 첨벙 뛰어요!"] },
    { k: "demo", icon: "🚩", name: "깃발까지 출발!", lines: ["명령 카드를 줄지어 놓으면 차례대로 움직여요.", ...walk(P1, "깃발에 도착했어요!")], ask: "단추를 눌러 한 번 더 볼까요?", fig: (s) => at(B1b, P1, s.n) + prog(P1, s.n - 1) + go("▶ 출발!"), tap: () => walk(P1, "깃발에 도착했어요!") },
    drill("go", "🥕", "내가 명령해 보기", practice("c", 1, "c1dgo")),
    drill("st", "🎞️", "일의 차례 맞추기", practice("c", 1, "c1story"))
  ]
};

const B2 = B({ w: 4, h: 3, me: [0, 2], goal: [3, 1], hero: "puppy" }), P2: string[][] = [["R", "R", "R", "U"], ["U", "R", "R"]];
const B2j = B({ w: 4, h: 2, me: [0, 1], goal: [3, 1], wall: [[1, 1]] }), P2j = ["JR", "R"], B2s = B({ w: 3, h: 3, me: [0, 2], goal: [2, 0], get: [[2, 2]] }), P2s = ["R", "R", "U", "U"];
const c2: Lesson = {
  hello: "삐빅! 이번에는 명령을 길게 이어 볼 거예요. 준비됐나요?", done: "명령 대장이 되었어요! 퀴즈에 도전해 봐요!",
  pages: [
    { k: "card", icon: "🃏", name: "명령 카드 읽기", lines: ["화살표 카드는 한 칸 움직이라는 뜻이에요.", "숫자가 붙으면 그만큼 가요. 바위를 넘는 화살표는 폴짝 뛰어요!"], ask: "카드를 눌러 뜻을 들어 봐요!", fig: (s) => `<div class="lzr cmds">${["R", "U", "R3", "D2", "JR", "JU"].map((c, i) => `<button data-g="t:${i}" class="${s.t === i ? "on" : ""}">${K.cmdPic(c, 62)}</button>`).join("")}</div>` + (s.t >= 0 ? tag(K.cmdKo(["R", "U", "R3", "D2", "JR", "JU"][s.t])) : ""), taps: ["R", "U", "R3", "D2", "JR", "JU"].map((c) => `${K.cmdKo(c)}!`) },
    { k: "count", icon: "👣", name: "칸을 세어 이어 놓기", lines: ["먼저 손가락으로 길을 따라가며 칸을 세요.", ...walk(P2[0], "집에 도착! 딱 맞게 세었어요.")], ask: "두 가지 명령을 견주어 봐요!", fig: (s) => { const p = P2[s.t === 1 ? 1 : 0]; return at(B2, p, s.n) + prog(p, s.n - 1) + picks("t", ["네 장", "세 장"], s.t); }, taps: [walk(P2[0], "집에 도착했어요!"), walk(P2[1], "어라? 집까지 한 칸 모자라요!")] },
    { k: "jump", icon: "🦘", name: "바위를 폴짝!", lines: ["앞에 바위가 있으면 부딪혀요. 꽈당!", "폴짝 카드를 쓰면 바위를 뛰어넘어요.", ...walk(P2j, "우아, 넘었어요!")], ask: "걷기와 폴짝을 견주어 봐요!", fig: (s) => { const p = s.t === 0 ? ["R"] : P2j; return at(B2j, p, s.n) + prog(p, s.n - 1, s.t === 0 && s.n ? 0 : -1) + picks("t", ["그냥 걷기", "폴짝 뛰기"], s.t); }, taps: [[{ t: "출발!", set: { n: 0 } }, { t: "꽈당! 바위에 부딪혔어요.", set: { n: 1 } }], walk(P2j, "깃발에 도착했어요!")] },
    { k: "star", icon: "⭐", name: "별을 줍고 가기", lines: ["별이 있으면 먼저 별을 지나가게 해요.", ...walk(P2s, "별도 줍고, 깃발에도 도착!")], ask: "단추를 눌러 한 번 더 볼까요?", fig: (s) => at(B2s, P2s, s.n) + prog(P2s, s.n - 1) + go("▶ 출발!"), tap: () => walk(P2s, "별도 줍고, 깃발에도 도착!") },
    { k: "act", icon: "🎬", name: "행동도 명령이에요", lines: ["걷기만 명령이 아니에요. 인사, 춤, 잠자기도 명령이에요!"], ask: "카드를 눌러 순서대로 이야기를 만들어 봐요!", fig: (s) => pic(cr(s.t >= 0 ? K.ACT_POSE[["hi", "jump", "shake", "nap"][s.t]] : "sit"), "xl") + cards(["hi", "jump", "shake", "nap"].map((a) => [cr(K.ACT_POSE[a]), K.ACT[a][1].replace("흔들흔들 ", "")] as const), s, { n: 4, cls: "sm" }), taps: ["안녕! 하고 인사해요.", "폴짝! 하고 뛰어요.", "흔들흔들 춤을 춰요.", "쿨쿨 잠을 자요."] },
    drill("go", "🏠", "명령 이어 놓기", practice("c", 2, "c2sgo")),
    drill("jp", "🦘", "폴짝 카드 쓰기", practice("c", 2, "c2sjump")),
    drill("mn", "🔗", "카드와 뜻 잇기", practice("c", 2, "c2dmean"))
  ]
};

const B3 = B({ w: 5, h: 2, me: [0, 1], goal: [4, 1], hero: "tiger" });
const BD: [string, string[], string][] = [["🔴🔵", ["빨강", "파랑"], "빨강, 파랑! 빨강, 파랑! 이 묶음을 되풀이해요."], ["🔴🔵🔵", ["빨강", "파랑", "파랑"], "빨강, 파랑, 파랑! 세 알이 한 묶음이에요."], ["🔴🔵🟡", ["빨강", "파랑", "노랑"], "빨강, 파랑, 노랑! 세 알이 한 묶음이에요."]];
const c3: Lesson = {
  hello: "삐빅! 같은 말을 자꾸 하면 힘들지요? 쉬운 방법을 알려 줄게요!", done: "되풀이의 비밀을 알아냈어요! 퀴즈로 가 볼까요?",
  pages: [
    { k: "loop", icon: "🔁", name: "되풀이의 마법", lines: ["랑이가 물고기까지 가려면, 오른쪽, 오른쪽, 오른쪽, 오른쪽!", "휴, 네 번이나 말했어요.", "되풀이를 쓰면 한마디로 끝! 오른쪽으로 네 칸!"], ask: "두 가지를 견주어 봐요!", fig: (s) => { const one = s.t === 1 || (s.t < 0 && s.on > 1); return at(B3, ["R", "R", "R", "R"], s.t >= 0 ? s.n : s.on > 1 ? 4 : 0) + prog(one ? ["R4"] : ["R", "R", "R", "R"], s.t >= 0 && !one ? s.n - 1 : -1) + picks("t", ["네 장으로", "한 장으로"], s.t); }, taps: [walk(["R", "R", "R", "R"], "물고기에 도착! 카드가 네 장이나 들었어요."), [{ t: "오른쪽으로 네 칸!", set: { n: 4 } }, "물고기에 도착! 카드 한 장이면 충분해요."]] },
    { k: "num", icon: "🔢", name: "숫자 카드 고르기", lines: ["카드의 숫자는 움직이는 칸 수예요.", "몇 칸인지 세고, 그 숫자를 골라요!"], ask: "숫자를 바꿔 가며 보내 봐요!", fig: (s) => at(B3, s.t >= 0 ? [`R${s.t + 2}`] : [], 1) + `<div class="lzr cmds">${["R2", "R3", "R4"].map((c, i) => `<button data-g="t:${i}" class="${s.t === i ? "on" : ""}">${K.cmdPic(c, 54)}</button>`).join("")}</div>`, taps: ["두 칸 갔어요. 물고기는 더 가야 있어요!", "세 칸 갔어요. 한 칸이 모자라요!", "네 칸! 물고기에 딱 도착했어요!"] },
    { k: "bead", icon: "📿", name: "규칙 목걸이", lines: ["구슬 목걸이에도 되풀이가 숨어 있어요.", "한 묶음을 찾으면 끝까지 꿸 수 있어요."], ask: "목걸이를 골라 묶음을 찾아봐요!", fig: (s) => { const x = BD[now(s, [0, 0])], C: Record<string, string> = K.TILE; return `<div class="lzpat">${[0, 1, 2].map(() => `<span class="${s.t >= 0 || s.on > 0 ? "u" : ""}">${x[1].map((c) => `<i class="lzdot" style="background:${C[c]}"></i>`).join("")}</span>`).join("")}</div>` + cards(BD.map((b) => ["", b[0]] as const), s); }, taps: BD.map((b) => b[2]) },
    { k: "beat", icon: "🥁", name: "몸으로 되풀이", lines: ["되풀이는 몸으로도 할 수 있어요.", "손뼉 두 번을 세 번 되풀이하면, 모두 여섯 번!"], ask: "몇 번 되풀이할까요? 함께 쳐요!", fig: (s) => { const n = s.t >= 0 ? s.t + 1 : 3; return `<div class="lzt"><b class="pair">${pic("👏")}${pic("👏")}</b><i>×</i><b>${n}</b></div>` + `<div class="lzpat">${Array.from({ length: n }, () => `<span class="u">${pic("👏")}${pic("👏")}</span>`).join("")}</div>` + picks("t", ["한 번", "두 번", "세 번"], s.t, "q3"); }, taps: [{ t: "한 번!", s: "hits:0.32:jjak,jjak" }, { t: "두 번 되풀이!", s: "hits:0.32:jjak,jjak,-,jjak,jjak" }, { t: "세 번 되풀이!", s: "hits:0.32:jjak,jjak,-,jjak,jjak,-,jjak,jjak" }] },
    drill("go", "🔢", "숫자 카드로 보내기", practice("c", 3, "c3lgo")),
    drill("bd", "📿", "구슬 이어 꿰기", practice("c", 3, "c3lbead")),
    drill("bt", "🥁", "장단 되풀이하기", practice("c", 3, "c3lbeat"))
  ]
};

const B4 = B({ w: 3, h: 3, me: [0, 2], goal: [2, 1], hero: "bunny" }), BAD = ["R", "D", "U"], FIX = ["R", "R", "U"];
const B4w = B({ w: 4, h: 3, me: [0, 1], goal: [3, 1], wall: [[1, 1]], hero: "puppy" }), P4 = ["U", "R", "R", "R", "D"];
const B4s = B({ w: 4, h: 3, me: [0, 2], goal: [3, 2] }), SHORT = ["R", "R", "R"], LONG = ["U", "R", "R", "R", "D"];
const c4: Lesson = {
  hello: "삐빅! 큰일 났어요. 명령 속에 벌레가 숨었어요. 함께 잡아 줄래요?", done: "벌레를 다 잡았어요! 문제 해결사, 퀴즈로 출동!",
  pages: [
    { k: "bug", icon: "🐞", name: "벌레가 뭐예요?", lines: ["잘못된 명령을 버그라고 해요. 벌레라는 뜻이에요.", { t: "오른쪽, 아래, 위. 어라? 당근에 못 갔어요!", set: { n: 3 } }, "틀려도 괜찮아요. 찾아서 고치면 돼요!"], ask: "하나씩 살펴서 벌레를 찾아봐요!", fig: (s) => at(B4, BAD, s.n) + `<div class="lzr cmds">${BAD.map((c, i) => `<button data-g="t:${i}" class="${s.t === i ? "on" : ""}">${K.cmdPic(c, 50)}</button>`).join("")}</div>`, taps: [[{ t: "첫째, 오른쪽. 잘 갔어요!", set: { n: 1 } }], [{ t: "둘째, 아래. 벽에 쿵! 찾았다, 여기가 벌레예요!", set: { n: 2 } }], [{ t: "셋째, 위. 이건 괜찮아요.", set: { n: 3 } }]] },
    { k: "fix", icon: "🔧", name: "벌레를 잡아요", lines: ["벌레가 있던 자리를 바른 명령으로 바꿔요.", ...walk(FIX, "당근에 도착! 고쳤어요!")], ask: "단추를 눌러 한 번 더 볼까요?", fig: (s) => at(B4, FIX, s.n) + prog(FIX, s.n - 1) + go("▶ 출발!"), tap: () => walk(FIX, "당근에 도착! 고쳤어요!") },
    { k: "avoid", icon: "🌳", name: "막히면 돌아가요", lines: ["앞에 나무가 있으면 돌아가는 길을 찾아요.", ...walk(P4, "집에 도착! 잘 돌아갔어요.")], ask: "두 길을 견주어 봐요!", fig: (s) => { const p = s.t === 0 ? ["R"] : P4; return at(B4w, p, s.n) + prog(p, s.n - 1, s.t === 0 && s.n ? 0 : -1) + picks("t", ["곧장 가기", "돌아가기"], s.t); }, taps: [[{ t: "출발!", set: { n: 0 } }, { t: "쿵! 나무에 막혔어요.", set: { n: 1 } }], walk(P4, "집에 도착했어요!")] },
    { k: "short", icon: "⚡", name: "가장 빠른 길", lines: ["깃발로 가는 길은 여러 가지예요.", "그 가운데 카드가 가장 적은 길이 가장 빨라요!"], ask: "두 길을 달려 봐요!", fig: (s) => { const p = s.t === 1 ? LONG : SHORT; return at(B4s, p, s.t < 0 ? 0 : s.n) + prog(p, s.n - 1) + picks("t", ["3장 길", "5장 길"], s.t); }, taps: [walk(SHORT, "카드 세 장! 가장 빨라요."), walk(LONG, "도착했지만, 카드가 다섯 장이에요.")] },
    { k: "swap", icon: "🔀", name: "차례가 뒤바뀌면?", lines: ["차례가 뒤바뀐 것도 벌레예요.", "크림을 바르고 나서 빵을 굽는다고요? 안 돼요!"], ask: "바른 차례로 눌러 봐요!", fig: (s) => `<div class="lzcuts">${[1, 2, 3, 4].map((i) => `<button data-g="t:${i - 1}" class="${s.t === i - 1 ? "on" : ""}">${pic(`art/code/cs-cake-${i}.webp`)}<i>${i}</i></button>`).join("")}</div>`, taps: ["첫째, 반죽을 섞어요.", "둘째, 반죽을 오븐에 구워요.", "셋째, 구운 빵에 크림을 발라요.", "넷째, 크림 위에 초를 꽂아요!"] },
    drill("fx", "🐞", "벌레 잡기", practice("c", 4, "c4ffix")),
    drill("av", "🌳", "장애물 피해 가기", practice("c", 4, "c4favoid"))
  ]
};

const B5 = B({ w: 4, h: 3, me: [0, 2], goal: [2, 0], hero: "bunny", tile: [[2, 2, "빨강"]] }), P5 = ["R", "R", "U", "U"];
const B5m = B({ w: 5, h: 3, me: [0, 2], goal: [4, 1], get: [[2, 2]], wall: [[3, 2]] }), P5m = ["R2", "JR", "U"];
const GM: [string, string, string][] = [["🤖", "주인공", "먼저 주인공을 정해요. 로봇, 강아지, 토끼, 누구든 좋아요!"], ["🚩", "이기는 법", "어디까지 가면 이기는지 정해요."], ["🗺️", "장애물", "장애물을 놓으면 더 재미있어요."], ["⭐", "점수", "별을 주우면 점수가 올라가요."]];
const RAIN = ["art/chars/ch-pu-rain.webp", "art/chars/ch-pu-flower.webp"];
const ifs = (s: LS, i: number) => (s.t >= 0 ? s.t === i : s.on === i + 1);
const c5: Lesson = {
  hello: "삐빅! 드디어 진짜 개발자가 될 시간이에요. 생각하는 로봇을 만들어요!", done: "이제 꼬마 개발자예요! 나만의 게임을 만들러 가요!",
  pages: [
    { k: "if", icon: "☂️", name: "만약에 놀이", lines: ["똑똑한 로봇은 만약을 알아요. Pu언니를 볼까요?", "만약 비가 오면, 우산을 써요.", "만약 해가 나면, 모자를 써요."], ask: "날씨를 바꿔 봐요!", fig: (s) => `<div class="lzif">${pic(ifs(s, 1) ? "☀️" : "🌧️", "l")}<i>→</i>${pic(RAIN[ifs(s, 1) ? 1 : 0], "l")}</div>` + picks("t", ["비가 와요", "해가 나요"], s.t, "q2"), taps: ["만약 비가 오면? 우산을 써요!", "만약 해가 나면? 모자를 써요!"] },
    { k: "tile", icon: "🟥", name: "색 발판의 약속", lines: ["색 발판에도 만약을 쓸 수 있어요.", "만약 빨간 발판을 밟으면, 위로 돌아요!", ...walk(P5, "당근에 도착! 약속대로 움직였어요.")], ask: "약속을 바꾸면 어떻게 될까요?", fig: (s) => at(B5, s.t === 1 ? ["R", "R", "R"] : P5, s.n) + `<div class="lzr cmds">${["U", "R"].map((c, i) => `<button data-g="t:${i}" class="${(s.t < 0 ? 0 : s.t) === i ? "on" : ""}"><i class="lzdot s" style="background:${K.TILE.빨강}"></i>→${K.cmdPic(c, 40)}</button>`).join("")}</div>`, taps: [walk(P5, "당근에 도착했어요!"), walk(["R", "R", "R"], "어라? 당근이 없는 쪽으로 가 버렸어요!")] },
    { k: "mix", icon: "🧰", name: "모두 섞어 쓰기", lines: ["배운 카드를 모두 섞어 쓰면 어디든 갈 수 있어요.", ...walk(P5m, "별도 줍고, 바위도 넘고, 도착!")], ask: "단추를 눌러 한 번 더 볼까요?", fig: (s) => at(B5m, P5m, s.n) + prog(P5m, s.n - 1) + go("▶ 출발!"), tap: () => walk(P5m, "별도 줍고, 바위도 넘고, 도착!") },
    { k: "game", icon: "🎮", name: "게임은 이렇게 만들어요", lines: ["게임을 만들 때 정할 것이 네 가지 있어요.", "주인공, 이기는 법, 장애물, 그리고 점수!"], ask: "하나씩 눌러 알아봐요!", fig: (s) => cards(GM.map((g) => [g[0], g[1]] as const), s, { n: 2, hot: s.on > 0 ? [0, 1, 2, 3] : [] }), taps: GM.map((g) => g[2]) },
    { k: "test", icon: "🕹️", name: "해 보고 또 고치기", lines: ["다 만들면 직접 여러 번 해 봐요.", "너무 쉬우면 어렵게, 너무 어려우면 쉽게 바꿔요!"], ask: "게임이 이럴 땐 어떻게 할까요?", fig: (s) => pic(cr(s.t === 2 ? "cheer" : s.t >= 0 ? "wow" : "wave"), "l") + cards([[cr("sleep"), "너무 쉬워요"], [cr("dizzy"), "너무 어려워요"], ["🐞", "벌레가 나왔어요"]], s, { cls: "sm" }), taps: ["장애물을 더 놓아 봐요!", "길을 짧게 바꿔 봐요!", "어디가 틀렸는지 찾아서 고쳐요!"] },
    drill("ru", "🟥", "색 발판 약속 정하기", practice("c", 5, "c5irule")),
    drill("gm", "🎮", "나만의 게임 만들기", practice("c", 5, "c5sgame"))
  ]
};
export const C = { c1, c2, c3, c4, c5 };
