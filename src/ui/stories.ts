/**
 * 📚 그림책 읽기: 책장 → 장면 그림 + 한 쪽씩 읽어 주기(읽는 낱말이 빛나요) → 질문 3개 → 보상
 * 처음 불러올 때 따로 받아요(첫 화면을 가볍게)
 */
import { STORIES, type Story } from "../data/stories";
import { bookArt } from "../art/storybook";
import { toyArt, TOYS } from "../art/toy";
import { say, hush, getSpeed, SPEEDS } from "../core/speech";
import { sfx } from "../core/sound";
import { emojify } from "./emoji";
import { LS } from "../store";
import { confetti } from "./fx";
import { sh } from "../core/util";

export interface StoryCtx { id: string; name: string; reward: (pt: number) => void; onClose: () => void }

let C: StoryCtx | null = null;
let B: Story | null = null;
let page = 0, qi = 0, okN = 0, tried = false, hlT: ReturnType<typeof setInterval> | undefined;
let opts: string[] = [];
/** 읽기 말: 한국어+영어(기본) · 한국어만 · 영어만 */
type Lang = "both" | "ko" | "en";
const langOf = (): Lang => { const v = LS.get("kk-slang"); return v === "ko" || v === "en" ? v : "both"; };

const key = () => "kk-bk-" + (C?.id || "");
/** 다 읽은 책: 키 → 별(맞힌 질문 수 0~3) */
export function readBooks(id: string): Record<string, number> {
  try { const o = JSON.parse(LS.get("kk-bk-" + id) || "{}"); return o && typeof o === "object" ? o : {}; } catch { return {}; }
}
const el = () => document.getElementById("storym");

function mount(html: string) {
  let m = el();
  if (!m) {
    m = document.createElement("div");
    m.id = "storym"; m.className = "storym"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", "그림책 읽기");
    m.addEventListener("click", onClick);
    document.body.appendChild(m);
  }
  m.innerHTML = emojify(html);
  m.scrollTop = 0;
}

export function openShelf(ctx: StoryCtx) {
  C = ctx; B = null; stopHl();
  const done = readBooks(ctx.id);
  mount(`<div class="sbox shelf">
    <div class="shead"><h2>📚 그림책 읽기</h2><button class="sx" data-s="x" aria-label="닫기">✕</button></div>
    <p class="tiny">그림책을 골라요. 한국어와 영어로 읽어 주면 낱말이 반짝여요. 다 읽고 질문에 답하면 포인트를 받아요!</p>
    <div class="shelfg">${STORIES.map((s) => `<button class="sbook ${done[s.k] !== undefined ? "done" : ""}" data-s="o:${s.k}">${bookArt(s.k, 120, "book")}<b>${s.title}</b><i class="sbe">${s.en}</i><small>${done[s.k] !== undefined ? "⭐".repeat(done[s.k]) + "☆".repeat(3 - done[s.k]) : "새 책"}</small></button>`).join("")}</div>
  </div>`);
}

function words(t: string) { return t.split(/(\s+)/).map((w) => (/\s+/.test(w) ? w : `<span class="rw">${w}</span>`)).join(""); }

function showPage() {
  if (!B) return;
  stopHl();
  const [txt, k, en] = B.pages[page];
  const last = page === B.pages.length - 1, L = langOf();
  const chip = (v: Lang, t: string) => `<button class="slc ${L === v ? "on" : ""}" data-s="lang:${v}" aria-pressed="${L === v}">${t}</button>`;
  mount(`<div class="sbox reader">
    <div class="shead"><h2>${B.title}<small class="sen">${B.en}</small></h2><button class="sx" data-s="x" aria-label="닫기">✕</button></div>
    <div class="sart">${bookArt(B.k, 300, "book big")}<span class="spop">${TOYS[k] ? toyArt(k, 96) : ""}</span></div>
    <div class="slang" role="group" aria-label="읽기 말">${chip("both", "한국어+English")}${chip("ko", "한국어")}${chip("en", "English")}</div>
    ${L !== "en" ? `<p class="stext" id="stext">${words(txt)}</p>` : ""}
    ${L !== "ko" ? `<p class="stext en" id="stextEn" lang="en">${words(en)}</p>` : ""}
    <div class="sdots">${B.pages.map((_, i) => `<i class="${i === page ? "on" : i < page ? "d" : ""}"></i>`).join("")}</div>
    <div class="snav">
      <button class="sprev" data-s="prev" ${page ? "" : "disabled"} aria-label="앞 쪽">◀</button>
      ${L !== "en" ? `<button class="sread" data-s="read:ko" aria-label="한국어로 읽어 주기">🔊 한국어</button>` : ""}
      ${L !== "ko" ? `<button class="sread en" data-s="read:en" aria-label="영어로 읽어 주기">🔊 English</button>` : ""}
      <button class="pri" data-s="next">${last ? "질문 ▶" : "다음 ▶"}</button>
    </div>
  </div>`);
  read(L);
}

function stopHl() { if (hlT) clearInterval(hlT); hlT = undefined; }
let readSeq = 0;
/** 읽어 주면서 낱말을 하나씩 빛내요(기기마다 읽는 속도가 달라서 글자 수로 어림해요). 둘 다면 한국어 → 영어 */
function read(which: Lang) {
  if (!B) return;
  const [ko, , en] = B.pages[page];
  const seq = ++readSeq;
  stopHl();
  document.querySelectorAll<HTMLElement>(".stext .rw").forEach((w) => w.classList.remove("on", "rd"));
  const run = (lang: "ko" | "en", then?: () => void) => {
    const ws = [...document.querySelectorAll<HTMLElement>(lang === "en" ? "#stextEn .rw" : "#stext .rw")];
    let i = 0;
    const per = Math.round((lang === "en" ? 75 : 170) / (SPEEDS[getSpeed()]?.f || 1));
    const step = () => {
      if (seq !== readSeq) return;
      if (i > 0) { ws[i - 1]?.classList.remove("on"); ws[i - 1]?.classList.add("rd"); }
      if (i >= ws.length) { stopHl(); return; }
      ws[i].classList.add("on");
      const n = ws[i].textContent!.replace(/[^가-힣a-zA-Z0-9]/g, "").length || 1;
      i++;
      stopHl(); hlT = setTimeout(step, (lang === "en" ? 200 : 260) + n * per) as unknown as ReturnType<typeof setInterval>;
    };
    step();
    say(lang === "en" ? en : ko, lang === "en" ? "en-US" : "ko-KR", then ? () => { if (seq === readSeq) then(); } : undefined);
  };
  if (which === "both") {
    // 다 읽었다는 알림(onend)이 안 오는 기기도 있어서, 예상 시간이 지나면 영어로 넘어가요
    let went = false;
    const goEn = () => { if (went || seq !== readSeq) return; went = true; clearTimeout(fb); run("en"); };
    const fb = setTimeout(goEn, (1800 + ko.length * 230) / (SPEEDS[getSpeed()]?.f || 1));
    run("ko", () => setTimeout(goEn, 350));
  }
  else run(which);
}

function showQ() {
  if (!B) return;
  stopHl(); hush();
  const q = B.quiz[qi];
  tried = false;
  opts = sh([...q.opts]);
  mount(`<div class="sbox squiz">
    <div class="shead"><h2>${B.title} · 질문 ${qi + 1}/${B.quiz.length}</h2><button class="sx" data-s="x" aria-label="닫기">✕</button></div>
    <p class="sq">${q.q} <button class="sread mini" data-s="qread" aria-label="질문 듣기">🔊</button></p>
    <div class="sopts ${q.pic ? "pic" : ""}">${opts.map((o, i) => `<button class="sopt" data-s="a:${i}">${q.pic ? `${toyArt(o, 84)}<small>${TOYS[o]?.n || o}</small>` : o}</button>`).join("")}</div>
    <p class="sfb" id="sfb" role="status"></p>
  </div>`);
  say(q.q);
}

function answer(i: number) {
  if (!B) return;
  const q = B.quiz[qi], o = opts[i];
  const btn = document.querySelector<HTMLElement>(`.sopt[data-s="a:${i}"]`);
  if (!btn || btn.classList.contains("no") || document.querySelector(".sopt.yes")) return;
  if (o === q.a) {
    if (!tried) okN++;
    btn.classList.add("yes"); sfx("ok");
    const fb = document.getElementById("sfb"); if (fb) fb.textContent = "딩동댕! 맞았어요 🎉";
    say("딩동댕! 맞았어요");
    setTimeout(() => { qi++; if (qi < B!.quiz.length) showQ(); else finish(); }, 1300);
  } else {
    tried = true;
    btn.classList.add("no"); sfx("no");
    const fb = document.getElementById("sfb"); if (fb) fb.textContent = "다시 생각해 봐요. 이야기를 떠올려 봐요!";
    say("다시 생각해 봐요");
  }
}

function finish() {
  if (!B || !C) return;
  const all = readBooks(C.id), first = all[B.k] === undefined;
  all[B.k] = Math.max(all[B.k] ?? 0, okN);
  LS.set(key(), JSON.stringify(all));
  const pt = (first ? 15 : 3) + okN * (first ? 5 : 1);
  C.reward(pt);
  sfx("fanfare");
  const n = Object.keys(all).length;
  mount(`<div class="sbox sdone">${confetti(24)}
    <h2>📖 『${B.title}』 다 읽었어요!</h2>
    ${bookArt(B.k, 200, "book")}
    <p class="sstars">${"⭐".repeat(okN)}${"☆".repeat(3 - okN)}</p>
    <p>질문 ${B.quiz.length}개 중 <b>${okN}개</b>를 한 번에 맞혔어요 · <b>+${pt}P</b></p>
    <p class="tiny">읽은 책 ${n}/${STORIES.length}권${n >= STORIES.length ? " · 모든 그림책을 읽었어요! 📚👑" : ""}</p>
    <div class="snav"><button class="ghost" data-s="shelf">📚 다른 책</button><button class="pri" data-s="x">🏠 놀이터로</button></div>
  </div>`);
  say(`${B.title}를 다 읽었어요! 정말 잘했어요`);
}

function close() {
  stopHl(); hush();
  el()?.remove();
  const f = C?.onClose; C = null; B = null;
  f?.();
}

function onClick(e: Event) {
  const t = (e.target as HTMLElement).closest<HTMLElement>("[data-s]");
  if (!t) return;
  const a = t.dataset.s!;
  if (a === "x") return close();
  if (a === "shelf") return C && openShelf(C);
  if (a.startsWith("o:")) { B = STORIES.find((s) => s.k === a.slice(2)) || null; page = 0; qi = 0; okN = 0; return showPage(); }
  if (a === "prev") { if (page > 0) { page--; showPage(); } return; }
  if (a === "next") { if (!B) return; if (page < B.pages.length - 1) { page++; showPage(); } else { qi = 0; okN = 0; showQ(); } return; }
  if (a.startsWith("read:")) return read(a.slice(5) === "en" ? "en" : "ko");
  if (a.startsWith("lang:")) { const v = a.slice(5); LS.set("kk-slang", v === "ko" || v === "en" ? v : "both"); hush(); return showPage(); }
  if (a === "qread") { if (B) say(B.quiz[qi].q); return; }
  if (a.startsWith("a:")) return answer(Number(a.slice(2)));
}

/** 테스트용 */
export const storyState = () => ({ book: B?.k ?? null, page, qi, okN });
