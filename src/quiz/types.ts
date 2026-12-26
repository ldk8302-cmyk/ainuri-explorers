export type Subj = "h" | "m" | "e" | "s" | "a" | "c";
export type Big = "pic" | "one" | "expr" | "svg" | "word" | "html" | "text";

/** 문제 형식: 고르기 · 따라 쓰기 · 줄 긋기 · 순서 · 글자 카드 · 분류 · 숫자 쓰기 · 모두 찾기 · 듣고 고르기 · 점 잇기 · 색칠하기 · 연주하기 · 몸으로 하기 · 명령 놓기 · 애니메이션 */
export type Fmt = "mc" | "trace" | "match" | "order" | "tiles" | "sort" | "keypad" | "findall" | "listen" | "speak" | "dots" | "paint" | "play" | "move" | "code" | "anim";

export interface Q {
  s: Subj;
  t: string;          // 문제 유형
  big: string;        // 그림(HTML): 이모지, SVG, 수식 …
  bk: Big;            // 그림을 보여 주는 방식
  sub: string;        // 질문(HTML 안전 문자열)
  opts: string[];     // 보기(글자 또는 SVG)
  ans: string;        // 정답(보기 중 하나)
  voice?: string;     // 읽어 줄 말(없으면 질문을 읽어요)
  vlang?: string;     // 읽어 줄 말의 언어
  en?: string;        // 정답 후 영어 발음
  sil?: boolean;      // 그림자 모드
  long?: boolean;     // 긴 보기 → 한 줄에 하나
  key: string;        // 중복 방지용 해시
  f?: Fmt;            // 형식(없으면 고르기)
  x?: any;            // 형식별 자료
  rv?: boolean;       // 복습 문제
  th?: string;        // 주제 문제면 주제 이름(달력 cal · 시계 clock …) — 주제 연습의 복습은 같은 주제만 내요
  ko?: string;        // 영어 지시문 문제의 한국어 도움말(🇰🇷 버튼으로 읽어 줘요)
}

export type QIn = Omit<Q, "s" | "t" | "key" | "bk"> & { bk?: Big };
export type Gen = Record<string, () => QIn>;
export type QOut = QIn & { t: string };
