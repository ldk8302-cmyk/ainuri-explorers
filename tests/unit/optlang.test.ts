import { describe, it, expect } from "vitest";
import { koRead, optLang } from "../../src/core/speech";
import { finish } from "../../src/quiz";
import { LV, LV_HARD, type LvSubj } from "../../src/quiz/levels";

describe("보기 읽어 주기: 영어 과목이 아니면 언제나 한국어", () => {
  it("식 · 숫자 줄 · 낱자 · 반복 기호를 우리말로 바꿔 읽어요", () => {
    expect(koRead("5 + 2")).toBe("5 더하기 2"); expect(koRead("11 − 2")).toBe("11 빼기 2"); expect(koRead("5 − 1 = 4")).toBe("5 빼기 1 은 4");
    expect(koRead("26 → 13 → 14")).toBe("26, 13, 14"); expect(koRead("+, −")).toBe("더하기, 빼기"); expect(koRead("ㅊ, ㅐ, ㄱ")).toBe("치읓, 애, 기역");
    expect(koRead("오른쪽 ×2 아래로 ×3")).toBe("오른쪽 두 번, 아래로 세 번"); expect(koRead("1,000")).toBe("1000"); expect(koRead("사과")).toBe("사과");
  });
  it("영어 목소리는 영어 과목의 알파벳 보기에만 써요", () => {
    expect(optLang("5 + 2", "m")).toBe("ko-KR"); expect(optLang("ㅏ", "h")).toBe("ko-KR"); expect(optLang("Apple", "e")).toBe("en-US"); expect(optLang("Apple", "h")).toBe("ko-KR"); expect(optLang("사과 apple", "e")).toBe("ko-KR"); expect(optLang("3", "e")).toBe("ko-KR");
    const plain = (t: string) => t.replace(/<[^>]*>/g, " ").replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, "").trim();
    for (const s of ["h", "m", "s", "a", "c"] as LvSubj[]) for (const B of [LV[s], LV_HARD[s] || []]) for (const rows of B) for (const r of rows) for (let i = 0; i < 10; i++) {
      const q = finish(s, r.g()) as any;
      expect(String(q.vlang || "ko"), q.t).toMatch(/^ko/);
      for (const o of q.opts) { if (o.startsWith("<svg") || /[가-힣]/.test(o)) continue; expect(koRead(plain(o)), q.t + o).not.toMatch(/[a-z+−=→×ㄱ-ㅣ]/i); }
    }
  });
});
