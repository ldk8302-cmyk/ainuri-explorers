/**
 * 과목별 연습 1~5단계(기초 학습)
 * 기초가 부족한 친구도 한 단계씩 익힐 수 있게 과목마다 단계별 문제 은행을 따로 만들어요.
 * - 단계마다 서로 다른 문제가 30개 넘게 나올 수 있어요(테스트로 확인해요).
 * - 승급 기준은 없어요. 아이가 단계를 마음대로 골라요.
 */
import { KOR_H } from "./lvkorH";
import { MATH_H } from "./lvmathH";
import { rp } from "../core/util";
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
    { icon: "🎤", title: "말하기", desc: "동화책 문장을 큰소리로 읽고 확인하기" }
  ],
  m: [
    { icon: "🔢", title: "숫자 탐험", desc: "수 세기 · 숫자 읽고 쓰기 · 더 큰 수와 작은 수 · 차례대로 점 잇기" },
    { icon: "➕", title: "연산 놀이", desc: "모으기와 가르기 · 더하기 · 빼기 · 10 만들기" },
    { icon: "🔺", title: "도형 놀이", desc: "세모·네모·동그라미 · 위치 찾기 · 반쪽 맞추기 · 쌓기나무" },
    { icon: "🔁", title: "규칙 찾기", desc: "되풀이되는 규칙 · 종류별로 나누기 · 차례대로 놓기" },
    { icon: "🧠", title: "생각 쑥쑥", desc: "천까지 큰 수 · 두 자리 셈 · 입체도형 · 수 배열표 · 겹친 규칙" }
  ],
  e: [
    { icon: "🔠", title: "알파벳", desc: "대문자 · 소문자 듣고 읽고 쓰고 말하기 · 첫 글자 찾기" },
    { icon: "🍎", title: "단어", desc: "그림과 영어 낱말 잇기 · 듣기 · 철자 쓰기 · 말하기" },
    { icon: "✏️", title: "문장", desc: "한글 문장을 영어 문장으로 바꾸기 · 낱말 카드로 문장 만들기" },
    { icon: "💬", title: "회화", desc: "인사하기 · 묻고 답하기 · 대화 이어 가기" },
    { icon: "📖", title: "읽기", desc: "영어 동화책 문장을 큰소리로 읽고 확인하기" }
  ],
  s: [
    { icon: "🌿", title: "자연 탐험", desc: "동물과 식물 · 꽃과 나무 · 우리 몸 · 날씨와 계절 · 바다와 숲속 친구들" },
    { icon: "🧲", title: "신기한 과학", desc: "물과 얼음 · 빛과 그림자 · 자석 · 소리와 진동 · 낮과 밤 · 뜨고 가라앉기" },
    { icon: "🌈", title: "과학 원리", desc: "식물이 자라는 까닭 · 동물의 움직임 · 바람 · 무지개 · 힘과 움직임" },
    { icon: "🧪", title: "재미있는 실험", desc: "물에 넣기 · 색깔 섞기 · 얼음 녹이기 · 자석 낚시 · 그림자 크기 · 화산" },
    { icon: "🚀", title: "꼬마 과학자", desc: "태양과 달 · 행성 · 몸속 · 공룡과 화석 · 전기 · 로봇 · 자연 지키기 · 과학 퀴즈" }
  ],
  a: [
    { icon: "🎨", title: "색깔 놀이", desc: "여러 가지 색 · 색칠하기 · 선과 모양 그리기 · 간단한 그림 따라 그리기" },
    { icon: "🎵", title: "음악 놀이", desc: "악기 소리 · 노래 듣고 따라 부르기 · 손뼉 리듬 · 음악에 맞춰 움직이기" },
    { icon: "✂️", title: "미술 탐험", desc: "동물과 사물 그리기 · 색깔 섞기 · 종이접기 · 오리고 붙이기 · 나만의 작품" },
    { icon: "🤸", title: "몸으로 표현하기", desc: "춤추기 · 동작 따라 하기 · 균형 잡기 · 율동 · 마음을 몸으로 나타내기" },
    { icon: "🌟", title: "예술가 도전", desc: "그림 완성하기 · 명화 감상 · 악기 연주 · 리듬 만들기 · 작품 소개하기" }
  ],
  c: [
    { icon: "👣", title: "코딩 첫걸음", desc: "코딩이 뭘까? · 방향 알기 · 순서대로 하기 · 명령 따라 하기 · 그림 순서" },
    { icon: "🔢", title: "순서 놀이", desc: "여러 가지 명령 카드 · 순서대로 길 찾기 · 캐릭터 움직이기 · 그림과 행동 잇기" },
    { icon: "🔁", title: "규칙과 반복", desc: "같은 명령 되풀이 · 색깔과 모양 규칙 · 패턴 만들기 · 되풀이로 도착하기" },
    { icon: "🧩", title: "문제 해결", desc: "미로 탈출 · 잘못된 순서 찾기 · 명령 고치기 · 장애물 피하기 · 여러 방법" },
    { icon: "🎓", title: "꼬마 코딩 박사", desc: "명령 섞어 쓰기 · 되풀이와 조건 · 나만의 게임 · 나만의 만화 영화" }
  ]
};

import { type LRow } from "./lvkit";
import { MATH } from "./lvmath";
import { KOR } from "./lvkor";
import { ENG } from "./lveng";
import { ENG_H } from "./lvengH";
import { SCI } from "./lvsci";
import { SCI_H } from "./lvsciH";
import { ART } from "./lvart";
import { ART_H } from "./lvartH";
import { COD } from "./lvcode";
import { COD_H } from "./lvcodeH";

/** 🔥 도전 문제 은행이 있는 과목(차례로 늘려요) */
export const LV_HARD: Partial<Record<LvSubj, LRow[][]>> = { h: KOR_H, m: MATH_H, e: ENG_H, s: SCI_H, a: ART_H, c: COD_H };
export const LV: Record<LvSubj, LRow[][]> = { h: KOR, m: MATH, e: ENG, s: SCI, a: ART, c: COD };

/**
 * 단계 문제 하나(형식이 고루 섞이게 가중치로 골라요)
 * prog(0~1): 단계 안에서 몇 번째 문제인지. 은행 앞쪽(쉬운 문제)부터 뒤쪽(어려운 문제)으로 창을 옮겨요.
 */
/** 문제 형식으로 어림한 어려움(⭕❌·고르기 → 잇기·찾기·나누기 → 쓰기·순서·말하기) */
function hardOf(r: LRow): number {
  if (r.d) return r.d;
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
const bankOf = (s: LvSubj, lv: number, hard = false) => ((hard && LV_HARD[s]) || LV[s])[Math.max(1, Math.min(LV_MAX, lv)) - 1];
export function rowsOf(s: LvSubj, lv: number, hard = false): LRow[] {
  const k = s + lv + (hard ? "H" : "");
  let r = SORTED.get(k);
  if (!r) {
    const base = bankOf(s, lv, hard);
    const d = new Map(base.map((x) => [x, hardOf(x)]));
    r = [...base].sort((a, b) => d.get(a)! - d.get(b)!);
    SORTED.set(k, r);
  }
  return r;
}
export function genLevel(s: LvSubj, lv: number, prog = -1, hard = false): QOut {
  let rows = prog >= 0 ? rowsOf(s, lv, hard) : bankOf(s, lv, hard);
  if (prog >= 0 && rows.length >= 6) {
    const n = rows.length, w = Math.max(4, Math.ceil(n * 0.6)), st = Math.round(Math.min(1, Math.max(0, prog)) * (n - w));
    rows = rows.slice(st, st + w);
  }
  return rp(rows.flatMap((r) => Array(r.w || 1).fill(r) as LRow[])).g();
}
