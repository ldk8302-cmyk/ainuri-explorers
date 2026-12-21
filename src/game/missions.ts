/** 선생님 미션: 날마다 바뀌는 “성과” 미션 + 성과에 따라 달라지는 보상 */
import { addTicket, addHints, giveRandomSticker } from "./extras";
import { STK_BY } from "../data/stickers";
import type { StageSub } from "../data/regions";
import type { Player } from "./player";
import { today } from "../core/util";

/** 미션 판정에 필요한 단계 결과 */
export interface MissionCtx { sub: StageSub; grp?: string; map: boolean; mapPass: boolean | null; sc: number; hu: number; first: number }
export interface Mission {
  id: string;
  text: string;           // 미션 내용(소리로 읽어 줘요)
  kid: string;            // 홈에 보이는 짧은 그림 글(6~7세 눈높이)
  why: string;            // 왜 하면 좋은지(선생님 말)
  go: { sub: StageSub; grp?: string; map?: boolean }; // “바로 하기” 버튼이 여는 단계
  ok: (c: MissionCtx) => boolean;
}
const pure = (c: MissionCtx, s: StageSub) => c.sub === s && !c.grp && !c.map;
export const MISSIONS: Mission[][] = [
  // 소미 선생님(한글·영어·마음)
  [
    { id: "h80", kid: "🔤 한글 80점", text: "한글 연습 80점 넘기", why: "글자를 또박또박 읽으면 책 읽는 힘이 쑥쑥 자라요", go: { sub: "h" }, ok: (c) => pure(c, "h") && c.sc >= 80 },
    { id: "hnh", kid: "🔤 한글 · 힌트 🚫", text: "힌트 없이 한글 연습 70점", why: "혼자 끝까지 생각하는 힘을 길러요", go: { sub: "h" }, ok: (c) => pure(c, "h") && c.hu === 0 && c.sc >= 70 },
    { id: "e70", kid: "🔠 영어 70점", text: "영어 연습 70점 넘기", why: "영어 소리에 귀가 열리는 시간이에요", go: { sub: "e" }, ok: (c) => pure(c, "e") && c.sc >= 70 },
    { id: "f7", kid: "🎯 한 번에 7개!", text: "아무 단계에서나 한 번에 7문제 맞히기", why: "천천히 읽고 골라야 한 번에 맞힐 수 있어요", go: { sub: "h" }, ok: (c) => c.first >= 7 },
    { id: "gw", kid: "💬 말놀이 70점", text: "‘말놀이’ 주제 연습 70점", why: "반대말·흉내말로 말 주머니를 채워요", go: { sub: "x", grp: "words" }, ok: (c) => c.grp === "words" && c.sc >= 70 },
    { id: "gh", kid: "💗 마음 70점", text: "‘마음·예절’ 주제 연습 70점", why: "내 마음과 친구 마음을 알아보는 연습이에요", go: { sub: "x", grp: "heart" }, ok: (c) => c.grp === "heart" && c.sc >= 70 }
  ],
  // 향경 선생님(수학·과학·생각)
  [
    { id: "m80", kid: "🔢 수학 80점", text: "수학 연습 80점 넘기", why: "수 세기와 더하기가 탄탄해지면 1학년 수학이 쉬워요", go: { sub: "m" }, ok: (c) => pure(c, "m") && c.sc >= 80 },
    { id: "mnh", kid: "🔢 수학 · 힌트 🚫", text: "힌트 없이 수학 연습 70점", why: "손가락으로 세어 보며 스스로 풀어 봐요", go: { sub: "m" }, ok: (c) => pure(c, "m") && c.hu === 0 && c.sc >= 70 },
    { id: "map", kid: "🗺️ 모험 1번 통과!", text: "탐험 지도 1단계 통과하기", why: "다섯 과목을 골고루 하면 두루두루 똑똑해져요", go: { sub: "x", map: true }, ok: (c) => c.map && !!c.mapPass },
    { id: "s70", kid: "🔬 과학 70점", text: "과학 연습 70점 넘기", why: "‘왜 그럴까?’ 궁금해하는 마음이 과학자의 시작이에요", go: { sub: "s" }, ok: (c) => pure(c, "s") && c.sc >= 70 },
    { id: "gt", kid: "🧩 생각 놀이 70점", text: "‘생각 놀이’ 주제 연습 70점", why: "규칙 찾기와 로봇 길 찾기로 생각 근육을 키워요", go: { sub: "x", grp: "think" }, ok: (c) => c.grp === "think" && c.sc >= 70 },
    { id: "gs", kid: "🦺 안전 70점", text: "‘안전·건강’ 주제 연습 70점", why: "나를 지키는 약속을 알면 어디서나 씩씩해요", go: { sub: "x", grp: "safe" }, ok: (c) => c.grp === "safe" && c.sc >= 70 }
  ]
];
const hash = (s: string) => { let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
/** 오늘의 미션(날짜로 정해져서 모든 기기에서 같아요) */
export const todayMission = (t: number, day = today()): Mission => { const L = MISSIONS[t]; return L[hash(day + ":" + t) % L.length]; };

/** 성과에 따른 보상 안내 */
export const REWARD_GUIDE = "100점 🎟️티켓+스티커 · 90점↑ 🎟️티켓 · 성공 💡힌트 2개";

/** 미션 보상: 점수가 높을수록 좋은 선물 → 안내 문구 */
export function missionReward(p: Player, sc: number, noTk = false): string {
  if (noTk) { addHints(p, 1); return "💡 힌트 +1 (찍어서 푼 단계라 티켓 대신)"; }
  if (sc >= 100) { addTicket(p); const s = giveRandomSticker(p); return `🎟️ 티켓 +1 · ${STK_BY[s][1]} 스티커`; }
  if (sc >= 90) { addTicket(p); return "🎟️ 티켓 +1"; }
  addHints(p, 2); return "💡 힌트 +2";
}

