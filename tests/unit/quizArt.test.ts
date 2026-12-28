import { expect, test } from "vitest";
import { STORIES } from "../../src/data/stories";
import { PAINTED_SCENES } from "../../src/art/painted-list";
import { QUIZ_ART, quizIcon, quizScene, twoLang } from "../../src/ui/quizArt";

test("이야기 질문: 책마다 장면 그림과 보기 그림이 짝이 맞아요", () => {
  for (const s of STORIES) {
    const a = QUIZ_ART[s.k];
    expect(a, s.k).toBeTruthy(); expect(a.length, s.k).toBe(s.quiz.length);
    s.quiz.forEach((q, i) => {
      if (s.cat) for (const w of ["ask", "yes"] as const) {
        if (s.pre && !PAINTED_SCENES[s.k]?.map(String).includes(String(a[i][w === "ask" ? 0 : 1]))) continue; // 준비 중인 책: 아직 안 온 그림만 건너뛰어요(출시할 때는 모두 확인)
        const f = quizScene(s, i, w); // 없는 중간 그림은 원래 그림으로 바뀌니 파일 이름까지 확인해요
        expect(f, `${s.k} ${i + 1} ${w}`).toContain(`${s.k}-p${a[i][w === "ask" ? 0 : 1]}.webp`);
      }
      if (q.pic) expect(a[i][2], `${s.k} ${i + 1}`).toBeUndefined();
      else if (a[i][2]) { expect(a[i][2]!.length).toBe(q.opts.length); expect(new Set(q.opts.map((o) => quizIcon(s, i, o))).size, `${s.k} ${i + 1}`).toBe(q.opts.length); }
    });
  }
});
test("영어(한국어) 보기를 두 줄로 나눠요", () => {
  expect(twoLang("Under the table (식탁 밑)")).toEqual({ en: "Under the table", ko: "식탁 밑" });
  expect(twoLang("달에서 잠들었어요")).toEqual({ en: "", ko: "달에서 잠들었어요" });
});
