import { hs } from "../core/util";
import { device } from "./device";

/**
 * 선생님 화면 잠금
 * - 구글 시트 모드: 비밀번호는 Apps Script 스크립트 속성 TEACHER_PIN 에만 있어요(앱 코드에는 없어요).
 * - 이 기기에만 저장 모드: 이 기기에서 처음 열 때 비밀번호를 정해요.
 * 한 번 열면 브라우저(탭)를 닫거나 🔒 잠그기를 누를 때까지 열려 있어요.
 * 📱 "내 기기"로 정한 기기(device.ts)는 늘 열려 있어요. 그 반 비밀번호가 다르면("0") 그 반에서만 다시 물어요.
 */
const SK = "kk-tch", PK = "kk-tpin";
const ss = () => { try { return window.sessionStorage; } catch { return null; } };
export const teacherOpen = () => { const v = ss()?.getItem(SK); return v === "1" || (v !== "0" && !!device()); };
export function openTeacher(pin = "") { try { ss()?.setItem(SK, "1"); if (pin) ss()?.setItem("kk-tpw", pin); } catch { /* */ } }
export function lockTeacher() { try { if (device()) ss()?.setItem(SK, "0"); else ss()?.removeItem(SK); ss()?.removeItem("kk-tpw"); } catch { /* */ } }
/** 관리 기능에 쓰는 비밀번호(이 탭을 닫으면 사라져요 · 내 기기는 기억한 것을 써요) */
export const teacherPin = () => { try { return ss()?.getItem("kk-tpw") || (ss()?.getItem(SK) === "0" ? "" : device()?.pin) || ""; } catch { return ""; } };

const h = (pin: string) => hs("ainuri-pin:" + pin.trim());
export const hasLocalPin = () => { try { return !!localStorage.getItem(PK); } catch { return false; } };
export function setLocalPin(pin: string) { try { localStorage.setItem(PK, h(pin)); } catch { /* */ } }
export const localPinOk = (pin: string) => { try { return localStorage.getItem(PK) === h(pin); } catch { return false; } };
/** 비밀번호 규칙: 4~12자 */
export const pinValid = (pin: string) => pin.trim().length >= 4 && pin.trim().length <= 12;

/** 제목을 3초 안에 5번 누르면 비밀번호 화면 */
let taps: number[] = [];
export function titleTap(now = Date.now()) {
  taps = taps.filter((t) => now - t < 3000);
  taps.push(now);
  if (taps.length >= 5) { taps = []; return true; }
  return false;
}
