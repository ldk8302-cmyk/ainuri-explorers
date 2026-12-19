/**
 * 🔑 그림 비밀번호: 아이마다 그림 3개를 차례대로 골라 정해요.
 * - 서버 모드: 암호는 서버(스크립트 속성)에만 있고, 친구 목록에는 "비밀번호가 있는지"만 와요.
 * - 이 기기 모드: 이 기기 저장소(kk-pw)에 보관해요.
 * - 한 번 맞힌 기기는 기억해요(kk-pwok). "내가 아니에요"를 누르면 이 기기에서 잊어요.
 */
import { LS, serverMode, st } from "../store";

/** 고를 수 있는 그림 12개(늘 같은 자리) */
export const PW_PICS = ["🐶", "🐱", "🐰", "🐻", "🐼", "🦁", "🍎", "🍌", "🍓", "⭐", "🌈", "🚗"];
export const PW_LEN = 3;

/** 그림 순서 → 짧은 암호(아이 id 를 섞어서 같은 그림이라도 친구마다 달라요) */
export function pwHash(id: string, picks: number[]): string {
  const s = `${id}:${picks.join("-")}:ainuri`;
  let a = 0x811c9dc5, b = 0x01000193;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    a = Math.imul(a ^ c, 0x01000193) >>> 0;
    b = Math.imul(b ^ (c + i), 0x5bd1e995) >>> 0;
  }
  return a.toString(16).padStart(8, "0") + b.toString(16).padStart(8, "0");
}

const jget = <T,>(k: string, d: T): T => { try { const v = JSON.parse(LS.get(k) || ""); return v ?? d; } catch { return d; } };

// 저장소를 못 쓰는 브라우저(인앱 브라우저 등)도 이번 방문 동안은 기억해요
const memPw: Record<string, string | null> = {};
const memTrust: Record<string, boolean> = {};
/** 이 기기에 저장한 그림 비밀번호(이 기기 모드) */
export const localPw = (): Record<string, string> => {
  const m = jget<Record<string, string>>("kk-pw", {}), out: Record<string, string> = m && typeof m === "object" ? { ...m } : {};
  for (const k in memPw) { if (memPw[k]) out[k] = memPw[k]!; else delete out[k]; }
  return out;
};
export function setLocalPw(id: string, h: string | null) {
  memPw[id] = h;
  const m = localPw();
  if (h) m[id] = h; else delete m[id];
  LS.set("kk-pw", JSON.stringify(m));
}

/** 그림 비밀번호를 쓸 수 있나요? (서버 모드는 새 Apps Script 가 있어야 해요) */
export const pwActive = () => (serverMode() ? st.pwv : true);
/** 이 친구는 그림 비밀번호를 정했나요? */
export const hasPw = (id: string) => (serverMode() ? st.pwk.includes(id) : !!localPw()[id]);

/** 이 기기에서 맞힌 친구들 */
const trustList = (): string[] => { const a = jget<string[]>("kk-pwok", []); return Array.isArray(a) ? a.filter((x) => typeof x === "string") : []; };
export const trusted = (id: string) => (id in memTrust ? memTrust[id] : trustList().includes(id));
export function trust(id: string) { memTrust[id] = true; const a = trustList().filter((x) => x !== id); a.push(id); LS.set("kk-pwok", JSON.stringify(a.slice(-20))); }
export function untrust(id: string) { memTrust[id] = false; LS.set("kk-pwok", JSON.stringify(trustList().filter((x) => x !== id))); }
