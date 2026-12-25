/** 선생님 미션: 날마다 바뀌는 “성과” 미션 + 성과에 따라 달라지는 보상 */
import { addTicket, addHints } from "./extras";
import type { StageSub } from "../data/regions";
import type { Player } from "./player";
import { today } from "../core/util";
import { MISSION_PT } from "./rewards";

/** 미션 판정에 필요한 단계 결과 */
export interface MissionCtx { sub: StageSub; grp?: string; map: boolean; mapPass: boolean | null; sc: number; hu: number; first: number; /** 그림책 한 권을 다 읽었어요 */ book?: boolean }
export interface Mission {
  id: string;
  text: string;           // 미션 내용(소리로 읽어 줘요)
  kid: string;            // 홈에 보이는 짧은 그림 글(6~7세 눈높이)
  why: string;            // 왜 하면 좋은지(선생님 말)
  go: { sub: StageSub; grp?: string; map?: boolean; book?: boolean }; // “바로 하기” 버튼이 여는 단계
  ok: (c: MissionCtx) => boolean;
}
const pure = (c: MissionCtx, s: StageSub) => c.sub === s && !c.grp && !c.map;
export const MISSIONS: Mission[][] = [
  // 소미 선생님(국어·영어·마음)
  [
    { id: "h80", kid: "🔤 국어 80점", text: "국어 연습 80점 넘기", why: "글자를 또박또박 읽으면 책 읽는 힘이 쑥쑥 자라요", go: { sub: "h" }, ok: (c) => pure(c, "h") && c.sc >= 80 },
    { id: "hnh", kid: "🔤 국어 · 힌트 🚫", text: "힌트 없이 국어 연습 70점", why: "혼자 끝까지 생각하는 힘을 길러요", go: { sub: "h" }, ok: (c) => pure(c, "h") && c.hu === 0 && c.sc >= 70 },
    { id: "e70", kid: "🔠 영어 70점", text: "영어 연습 70점 넘기", why: "영어 소리에 귀가 열리는 시간이에요", go: { sub: "e" }, ok: (c) => pure(c, "e") && c.sc >= 70 },
    { id: "f7", kid: "🎯 한 번에 7개!", text: "아무 단계에서나 한 번에 7문제 맞히기", why: "천천히 읽고 골라야 한 번에 맞힐 수 있어요", go: { sub: "h" }, ok: (c) => c.first >= 7 },
    { id: "gw", kid: "🌍 세계 나라 70점", text: "‘세계 나라’ 주제 연습 70점", why: "여러 나라를 알면 세상이 넓어져요", go: { sub: "x", grp: "world" }, ok: (c) => c.grp === "world" && c.sc >= 70 },
    { id: "gp", kid: "👑 위인 70점", text: "‘위인’ 주제 연습 70점", why: "꿈을 이룬 사람들의 이야기를 만나 봐요", go: { sub: "x", grp: "great" }, ok: (c) => c.grp === "great" && c.sc >= 70 },
    { id: "bk", kid: "📖 책 한 권 읽기", text: "그림책 한 권 끝까지 읽기", why: "이야기를 끝까지 들으면 마음과 생각이 함께 자라요", go: { sub: "x", book: true }, ok: (c) => !!c.book },
    { id: "gk", kid: "🏘️ 우리나라 70점", text: "‘우리나라’ 주제 연습 70점", why: "우리 동네와 우리나라를 알면 더 사랑하게 돼요", go: { sub: "x", grp: "korea" }, ok: (c) => c.grp === "korea" && c.sc >= 70 },
    { id: "gs", kid: "🏛️ 유명한 곳 70점", text: "‘유명한 곳’ 주제 연습 70점", why: "멋진 곳을 많이 알면 여행이 더 신나요", go: { sub: "x", grp: "spot" }, ok: (c) => c.grp === "spot" && c.sc >= 70 }
  ],
  // 향경 선생님(수학·과학·생각)
  [
    { id: "m80", kid: "🔢 수학 80점", text: "수학 연습 80점 넘기", why: "수 세기와 더하기가 탄탄해지면 1학년 수학이 쉬워요", go: { sub: "m" }, ok: (c) => pure(c, "m") && c.sc >= 80 },
    { id: "mnh", kid: "🔢 수학 · 힌트 🚫", text: "힌트 없이 수학 연습 70점", why: "손가락으로 세어 보며 스스로 풀어 봐요", go: { sub: "m" }, ok: (c) => pure(c, "m") && c.hu === 0 && c.sc >= 70 },
    { id: "map", kid: "🗺️ 모험 1번 통과!", text: "탐험 지도 1단계 통과하기", why: "다섯 과목을 골고루 하면 두루두루 똑똑해져요", go: { sub: "x", map: true }, ok: (c) => c.map && !!c.mapPass },
    { id: "s70", kid: "🔬 과학 70점", text: "과학 연습 70점 넘기", why: "‘왜 그럴까?’ 궁금해하는 마음이 과학자의 시작이에요", go: { sub: "s" }, ok: (c) => pure(c, "s") && c.sc >= 70 },
    { id: "gc", kid: "⏰ 시계 읽기 70점", text: "‘시계 읽기’ 주제 연습 70점", why: "시계를 볼 줄 알면 하루를 스스로 챙길 수 있어요", go: { sub: "x", grp: "clock" }, ok: (c) => c.grp === "clock" && c.sc >= 70 },
    { id: "gf", kid: "🌸 꽃 이름 70점", text: "‘꽃 이름’ 주제 연습 70점", why: "꽃 이름을 알면 산책길이 더 재미있어요", go: { sub: "x", grp: "flower" }, ok: (c) => c.grp === "flower" && c.sc >= 70 },
    { id: "gm", kid: "🛒 돈 세기 70점", text: "‘돈 세기’ 주제 연습 70점", why: "돈을 셀 줄 알면 가게에서 물건을 살 수 있어요", go: { sub: "x", grp: "shop" }, ok: (c) => c.grp === "shop" && c.sc >= 70 },
    { id: "gd", kid: "📅 달력 70점", text: "‘달력·날짜’ 주제 연습 70점", why: "달력을 보면 기다리는 날이 며칠 남았는지 알 수 있어요", go: { sub: "x", grp: "cal" }, ok: (c) => c.grp === "cal" && c.sc >= 70 },
    { id: "gr", kid: "🤖 코딩 70점", text: "‘코딩’ 주제 연습 70점", why: "차례대로 생각하면 어려운 일도 척척 풀려요", go: { sub: "x", grp: "code" }, ok: (c) => c.grp === "code" && c.sc >= 70 }
  ]
];
const hash = (s: string) => { let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
/** 오늘의 미션(날짜로 정해져서 모든 기기에서 같아요) */
export const todayMission = (t: number, day = today()): Mission => { const L = MISSIONS[t]; return L[hash(day + ":" + t) % L.length]; };

/** 성과에 따른 보상 안내 */
export const REWARD_GUIDE = `100점 🎟️티켓+${MISSION_PT}P · 90점↑ 🎟️티켓 · 성공 💡힌트 2개`;

/** 미션 보상: 점수가 높을수록 좋은 선물 → 안내 문구 */
export function missionReward(p: Player, sc: number, noTk = false): string {
  if (noTk) { addHints(p, 1); return "💡 힌트 +1 (찍어서 푼 단계라 티켓 대신)"; }
  if (sc >= 100) { addTicket(p); p.pt += MISSION_PT; return `🎟️ 티켓 +1 · 💰 +${MISSION_PT}P`; }
  if (sc >= 90) { addTicket(p); return "🎟️ 티켓 +1"; }
  addHints(p, 2); return "💡 힌트 +2";
}

