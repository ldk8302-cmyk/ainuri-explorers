/**
 * 🎤 말하기 문제: 스마트폰 마이크로 아이가 말한 것을 듣고 맞았는지 봐요.
 * - 브라우저 음성 인식(SpeechRecognition)이 있는 기기에서만 말하기 문제가 나와요.
 * - 마이크를 허락하지 않았거나, 설정에서 끄면 말하기 문제는 나오지 않아요.
 * - 아이 발음에 너그럽게: 띄어쓰기·문장부호는 무시하고, 한글은 자음·모음 단위로 비슷하면 맞아요.
 * - 자동 테스트: window.__kkHear = "들린 말" (또는 함수) 이면 진짜 마이크 대신 그 말을 들은 것으로 해요.
 */
import { CHO } from "./hangul";

const W = () => (typeof window === "undefined" ? undefined : (window as any));
const KEY = "kk-mic";
let denied = false;

const recCtor = () => { const w = W(); return w ? w.SpeechRecognition || w.webkitSpeechRecognition : undefined; };
export const micSupported = () => !!W()?.__kkHear || !!recCtor();
/** 설정에서 말하기 문제를 켰나요(기본: 켜짐) */
export function micPref(): boolean { try { return W()?.localStorage?.getItem(KEY) !== "0"; } catch { return true; } }
export function setMicPref(on: boolean) { try { W()?.localStorage?.setItem(KEY, on ? "1" : "0"); } catch { /* */ } denied = false; }
/** 지금 말하기 문제를 낼 수 있나요 */
export const micOn = () => micSupported() && micPref() && !denied;

let cur: any = null;
export function stopListen() { try { cur?.abort?.(); } catch { /* */ } cur = null; }

/**
 * 한 번 듣기. done: 들린 말 후보들 · fail: "denied"(마이크 거절) | "none"(아무 말도 안 들림) | "error"
 */
export function listen(lang: string, done: (alts: string[]) => void, fail: (why: "denied" | "none" | "error") => void) {
  const w = W();
  const mock = w?.__kkHear;
  if (mock !== undefined && mock !== null) {
    setTimeout(() => { const t = typeof mock === "function" ? mock(lang) : mock; if (t === "") fail("none"); else done([String(t)]); }, 150);
    return;
  }
  const C = recCtor();
  if (!C) { fail("error"); return; }
  stopListen();
  let got = false;
  try {
    const r = new C();
    cur = r;
    r.lang = lang;
    r.interimResults = false;
    r.maxAlternatives = 5;
    r.continuous = false;
    r.onresult = (e: any) => {
      got = true;
      const alts: string[] = [];
      for (let i = 0; i < e.results.length; i++) for (let j = 0; j < e.results[i].length; j++) alts.push(String(e.results[i][j].transcript || ""));
      cur = null;
      done(alts.filter(Boolean));
    };
    r.onerror = (e: any) => {
      cur = null;
      const er = String(e?.error || "");
      if (er === "not-allowed" || er === "service-not-allowed") { denied = true; fail("denied"); }
      else if (er === "no-speech" || er === "aborted") { if (!got) fail("none"); }
      else fail("error");
      got = true;
    };
    r.onend = () => { if (!got) { got = true; cur = null; fail("none"); } };
    r.start();
  } catch { cur = null; fail("error"); }
}

// ── 맞았는지 보기 ──
const JUNG = "ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ";
const JONG = " ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ";
/** 글자를 자음·모음으로 풀어요(가 → ㄱㅏ) */
export function jamo(s: string) {
  let out = "";
  for (const ch of s) {
    const c = ch.charCodeAt(0) - 0xac00;
    if (c >= 0 && c < 11172) out += CHO[Math.floor(c / 588)] + JUNG[Math.floor((c % 588) / 28)] + (c % 28 ? JONG[c % 28] : "");
    else out += ch;
  }
  return out;
}
const norm = (s: string, en: boolean) => (en ? s.toLowerCase().replace(/[^a-z0-9]/g, "") : s.replace(/[^가-힣0-9a-zA-Z]/g, ""));
function lev(a: string, b: string) {
  const A = [...a], B = [...b];
  let prev = Array.from({ length: B.length + 1 }, (_, j) => j);
  for (let i = 1; i <= A.length; i++) {
    const row = [i];
    for (let j = 1; j <= B.length; j++) row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (A[i - 1] === B[j - 1] ? 0 : 1));
    prev = row;
  }
  return prev[B.length];
}
/** 비슷한 정도 0~1: 들린 말 안에서 목표와 가장 비슷한 부분을 찾아요("나비예요" 안의 "나비") */
export function similar(target: string, heard: string, en: boolean) {
  const t = en ? norm(target, true) : jamo(norm(target, false)), h = en ? norm(heard, true) : jamo(norm(heard, false));
  if (!t || !h) return 0;
  if (h.includes(t)) return 1;
  const T = [...t], H = [...h];
  let best = 1 - lev(t, h) / Math.max(T.length, H.length);
  for (let len = Math.max(1, T.length - 2); len <= T.length + 2; len++) {
    for (let i = 0; i + len <= H.length; i++) best = Math.max(best, 1 - lev(t, H.slice(i, i + len).join("")) / Math.max(T.length, len));
  }
  return best;
}
/** 들린 말 후보 중 하나라도 목표(또는 다른 정답)와 비슷하면 맞아요 */
export function heardOk(targets: string[], alts: string[], lang: string) {
  const en = lang.toLowerCase().startsWith("en");
  const need = (t: string) => { const n = [...(en ? norm(t, true) : jamo(norm(t, false)))].length; return n <= 3 ? 1 : n <= 6 ? 0.8 : 0.72; };
  return alts.some((a) => targets.some((t) => similar(t, a, en) >= need(t)));
}
