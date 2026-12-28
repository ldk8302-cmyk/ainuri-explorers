/** 🌟 정리와 🔁 복습: 다 배운 뒤 별을 누르면 그 쪽의 가장 중요한 한마디를 다시 들려주고, 다음 단계는 지난 단계 문제 하나로 시작해요 */
import type { LPage } from "./kit";
/** 쪽마다 가장 중요한 말(없으면 첫 줄). 숫자는 그 쪽의 몇 번째 줄인지 */
const KEY: Record<string, number | number[] | string> = {
  "h1/king": 2, "h1/strong": 1, "h2/opp": 1, "h3/josa": [1, 2], "h3/punc": 1, "h4/story": "이야기는 처음부터 차례대로 기억해요!", "h4/who": 1, "h4/note": 1, "h4/dict": 1, "h5/pause": 1, "h5/echo": "듣고 따라 읽으면 점점 더 잘 읽게 돼요!",
  "m1/ten": 1, "m1/two": [1, 2], "m1/cmp": 1, "m1/line": 1, "m2/join": 1, "m2/split": 1, "m2/sub": 1, "m2/sign": 1, "m3/shape": 1, "m3/pos": 1, "m3/lr": 1, "m3/cube": 1, "m4/size": 1, "m4/skip": 1, "m5/place": 1, "m5/col": "더할 때는 일의 자리끼리, 십의 자리끼리!", "m5/carry": 2, "m5/solid": "상자는 쌓기 좋고, 공은 데굴데굴 굴러가요!", "m5/grp": 1,
  "e1/az": 1, "e1/mix": 1, "e1/order": 1, "e2/w0": "동물 이름을 영어로 말할 수 있어요!", "e2/w1": "먹을 것을 영어로 말할 수 있어요!", "e2/w3": "내 몸을 영어로 말할 수 있어요!", "e2/w2": "탈것과 옷을 영어로 말할 수 있어요!", "e2/w4": "우리 집 물건을 영어로 말할 수 있어요!", "e2/num": 1, "e2/plus": "반대말, 끝소리, 요일도 영어로 알아요!", "e2/col": "색깔을 영어로 말할 수 있어요!", "e3/order": 1, "e3/frame": 1, "e3/an": [0, 1], "e3/pos": 1, "e3/be": [0, 1], "e3/plus": "앤드, 벗, 오어, 소로 문장을 길게 이어요!", "e4/hi": 1, "e4/qw": 1, "e4/kind": 1, "e4/more": 1, "e4/plus": "웬은 언제, 와이는 왜라는 뜻이에요!", "e4/feel": 1, "e5/point": 1, "e5/clue": 1, "e5/echo": "듣고 따라 읽으면 점점 더 잘 읽게 돼요!",
  "s1/ani": "동물은 저마다 다른 소리를 내요!", "s1/plant": 1, "s1/sense": 1, "s2/water": 1, "s2/shadow": 1, "s2/sound": 1, "s3/grow": 4, "s3/rain": 1, "s3/push": 1, "s4/rule": "실험은 어른과 함께, 재료는 먹지 않아요!", "s4/melt": 1, "s4/light": 1, "s4/vol": "가루와 식초가 만나면 거품이 보글보글!", "s5/body": "심장은 두근두근, 뇌는 생각을 해요!", "s5/dino": "뼈 화석을 보면 옛날 공룡을 알 수 있어요!", "s5/eco": 1,
  "a1/warm": [1, 2], "a2/how": 1, "a3/mix": 1, "a3/cut": [0, 1], "a4/bal": 1, "a5/show": 1,
  "c1/what": 2, "c1/dir": 1, "c1/clear": 2, "c2/jump": 1, "c3/loop": 2, "c3/bead": 1, "c4/short": 1, "c5/if": 1, "c5/game": 1
};
export const keyLines = (id: string, p: LPage): string[] => { const k = KEY[`${id}/${p.k}`] ?? 0; return typeof k === "string" ? [k] : (Array.isArray(k) ? k : [k]).map((i) => { const x = p.lines[i]; return typeof x === "string" ? x : x.t; }); };
/** 정리할 쪽(연습 · 복습 · 상황극은 빼요) */
export const recapPages = (P: LPage[]) => P.filter((p) => !p.q && p.k !== "skit");
export const RECAP = "별을 누르면, 오늘 배운 것을 다시 들려줘요!", TEACH = "우아, 다 떠올렸어요! 이제 내가 선생님처럼 설명해 볼까요?";
export const REVIEW = "지난번에 배운 것, 기억나요? 한 문제만 풀어 봐요!";
/** 지난 단계에서 연습한 것 하나(오래 걸리는 쓰기 · 움직이기 · 나만의 게임은 빼요) */
export const review = (prev: LPage[]): LPage | null => {
  const Q = prev.filter((p) => p.q && p.k !== "rev"); if (!Q.length) return null;
  const q = () => { let x = Q[0].q!(); for (let i = 0; i < 60; i++) { x = Q[Math.floor(Math.random() * Q.length)].q!(); if (!["trace", "move", "paint"].includes(x.f ?? "") && !x.x?.make) return x; } return x; };
  return { k: "rev", icon: "🔁", name: "지난번에 배운 것", lines: [], q };
};
