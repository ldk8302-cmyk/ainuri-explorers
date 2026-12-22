/* 읽기 기록(부모님이 화면을 찍어 보내 주실 수 있게): 그림책 제목을 5번 누르면 보여요 */
const VLOG: string[] = [];
export function vlog(m: string) {
  try { const d = new Date(); VLOG.push(`${String(d.getMinutes()).padStart(2, "0")}:${String(d.getSeconds()).padStart(2, "0")}.${String(Math.floor(d.getMilliseconds() / 100))} ${m}`); if (VLOG.length > 60) VLOG.shift(); } catch { /* */ }
}
export const voiceLog = () => VLOG.slice();
try { (globalThis as { __vlog?: string[] }).__vlog = VLOG; } catch { /* */ }
