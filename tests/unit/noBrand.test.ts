/** 🚫 만화 · 영화 캐릭터 이름은 퀴즈 · 화면 글에 쓰지 않아요(오래된 옛이야기 주인공만) */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { expect, test } from "vitest";
const files = (d: string): string[] => readdirSync(d).flatMap((f) => { const p = `${d}/${f}`; return statSync(p).isDirectory() ? files(p) : p.endsWith(".ts") ? [p] : []; });
const BRAND = /티니핑|하츄핑|바로핑|아자핑|차차핑|라라핑|엘사|올라프|겨울 ?왕국|모아나|자스민|아리엘|뽀로로|핑크퐁|포켓몬|피카츄|짱구|도라에몽|카봇|또봇|산리오|쿠로미|시나모롤|헬로키티|슈퍼마리오|스파이더맨|아이언맨/;
test("퀴즈와 화면 글에 상표 캐릭터 이름이 없어요", () => {
  const bad = files("src").filter((f) => BRAND.test(readFileSync(f, "utf8")));
  expect(bad).toEqual([]);
});
