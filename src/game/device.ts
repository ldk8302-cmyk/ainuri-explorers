import { LS } from "../store";

/**
 * 📱 내 기기 관리자(94단계): 비밀번호를 한 번 넣고 "내 기기예요"를 고르면 이 기기만 관리자를 기억해요
 * - 앱을 열면 바로 관리자 모드(기록 안 남음)로 시작하고, 반을 옮겨도 비밀번호를 다시 묻지 않아요
 * - 비밀번호와 반 목록은 이 기기(localStorage kk-adm)에만 있어요. 끄면 모두 지워요
 */
export interface Dev { pin: string; g: "m" | "f"; code: string; cls: [string, string][] }
const K = "kk-adm", OFF = "kk-admoff";
const pairs = (x: unknown): [string, string][] => (Array.isArray(x) ? x : []).filter((c) => Array.isArray(c) && typeof c[0] === "string" && c[0]).map((c) => [c[0].slice(0, 30), String(c[1] ?? "").slice(0, 20)]);

export function device(): Dev | null {
  try {
    const d = JSON.parse(LS.get(K) || "null");
    return d && typeof d === "object" ? { pin: String(d.pin || ""), g: d.g === "m" ? "m" : "f", code: String(d.code || ""), cls: pairs(d.cls) } : null;
  } catch { return null; }
}
const put = (d: Dev) => LS.set(K, JSON.stringify(d));
export function setDevice(pin: string, code: string) { const d = device(); put({ g: "f", cls: [], ...d, pin, code }); pause(false); }
export function dropDevice() { LS.del(K); pause(false); }
export function setDevG(g: "m" | "f") { const d = device(); if (d) put({ ...d, g }); }
/** 들어간 반 · 서버가 알려 준 반을 목록에 더해요(같은 코드는 새 이름으로) */
export function addClasses(list: unknown) {
  const d = device(); if (!d) return;
  const m = new Map(d.cls);
  for (const [c, n] of pairs(list)) m.set(c, n || m.get(c) || "");
  put({ ...d, cls: [...m].slice(0, 220) });
}
export function dropClass(code: string) { const d = device(); if (d) put({ ...d, cls: d.cls.filter((c) => c[0] !== code) }); }

/** "나가기"를 누르면 이번에 여는 동안만 쉬어요(앱을 새로 열면 다시 관리자로 시작) */
export function pause(on: boolean) { try { if (on) sessionStorage.setItem(OFF, "1"); else sessionStorage.removeItem(OFF); } catch { /* */ } }
export const paused = () => { try { return sessionStorage.getItem(OFF) === "1"; } catch { return false; } };
