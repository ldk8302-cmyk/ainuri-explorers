import { fault } from "./util";

/** 음성으로 읽어 주기. 지원하지 않는 브라우저(일부 인앱 브라우저)에서는 조용히 넘어가요. */
export function say(text: string, lang = "ko-KR") {
  try {
    fault("say");
    const ss = (window as any).speechSynthesis as SpeechSynthesis | undefined;
    if (!ss || typeof SpeechSynthesisUtterance === "undefined" || !text) return;
    ss.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = lang.startsWith("en") ? 0.8 : 0.9;
    u.pitch = 1.1;
    const v = ss.getVoices?.().find((x) => x.lang?.replace("_", "-").toLowerCase().startsWith(lang.toLowerCase().slice(0, 2)));
    if (v) u.voice = v;
    ss.speak(u);
  } catch { /* 음성은 없어도 게임은 계속돼요 */ }
}
export function hush() { try { (window as any).speechSynthesis?.cancel(); } catch { /* */ } }
