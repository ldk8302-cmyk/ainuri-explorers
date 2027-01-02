/**
 * 🔆 앱을 보고 있는 동안은 만지지 않아도 기기 화면이 저절로 꺼지지 않게 해요(사용자 요청 · 되는 기기만).
 * 다른 앱으로 가거나 화면을 끄면 기기가 스스로 풀고, 돌아오면 다시 걸어요.
 */
type Lock = { released?: boolean; addEventListener?: (t: "release", f: () => void) => void };
let lock: Lock | null = null, asking = false;
export async function stayOn() {
  const w = (navigator as unknown as { wakeLock?: { request: (t: "screen") => Promise<Lock> } }).wakeLock;
  if (!w || document.hidden || asking || (lock && !lock.released)) return;
  asking = true;
  try { const l = await w.request("screen"); lock = l; l.addEventListener?.("release", () => { if (lock === l) lock = null; }); } catch { lock = null; /* 배터리 절약 모드 등에서는 기기가 거절해요 → 다음에 만질 때 다시 */ }
  asking = false;
}
export function startAwake() {
  stayOn();
  document.addEventListener("visibilitychange", stayOn); addEventListener("pageshow", stayOn);
  document.addEventListener("pointerup", stayOn, { passive: true, capture: true }); // 아이폰 · 아이패드는 한 번 만진 뒤에 허락해요
}
