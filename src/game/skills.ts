/**
 * 🧠 기술별 숙달(이야기 모험 · 학습방에서 푼 문제 모두)
 * - 문제 유형(q.t)을 "받침", "더하기", "파닉스" 같은 기술로 묶어 처음 시도 정답을 모아요
 * - 이 기기에만 저장해요(kk-sk-<아이 id>) — 💾 백업에는 함께 들어가요
 * - 약한 기술은 문제 고를 때 조금 더 자주 나와요(자동 복습)
 */
import { LS } from "../store";
import type { Subj } from "../quiz/types";

export interface Skill { k: string; s: Subj; icon: string; name: string; re: RegExp; tip: string; x?: RegExp }

export const SKILLS: Skill[] = [
  // 한글
  { k: "hsnd", s: "h", icon: "🔤", name: "자음·모음 소리", re: /hhjoin3|hhvow2|hhstroke|hhsplit|hhjamo|hhjaord|hhswap|hhcho$|hhvowq|hsnd|hlisten|hfirst|hfsame|hsd\b|trace:(hear|first|vow)$|hjoin|hname|hvow|hox1|hfmatch|hsort|hfind|hlook|hpart|hganada/, x: /^(first|init|same)$/, tip: "간판·과자 봉지에서 ‘ㄱ으로 시작하는 글자 찾기’ 놀이를 해 보세요." },
  { k: "hjong", s: "h", icon: "🧱", name: "받침·쌍자음", re: /hhjs|hhtense|hhfindj|hhdbat|hhspell|hhdict2|trace:(hhone|hhdictj)|hbat|hjong|hssang|trace:bat$|hspell|hdict$/, x: /^jong$/, tip: "‘곰–고’, ‘밤–바’처럼 받침이 있고 없는 낱말을 소리 내어 비교해 보세요." },
  { k: "hword", s: "h", icon: "📗", name: "낱말 읽기·뜻", re: /hhgroup|hhwear|hhint3|hhcomp|hhana|hhsyn|hhhomo|hhchain|hhidiom|trace:hhdict$|hpw|hwp|hwm|hlw|hdl|hodd|hopp|hscene|hmiss|hsw|hsl|hchain|hkind|hmean|hunit|hsyl|hbuild|hdtile|trace:(word|dict|miss)$/, x: /^(pic|who|fill|scr|odd|ant|sil|diff|sound)$/, tip: "집 안 물건에 이름표를 붙이고 함께 읽어 보세요." },
  { k: "hsent", s: "h", icon: "📖", name: "문장·이야기 이해", re: /hhw5|hhwhen|hhcause|hhdetail|hhord5|hhconn|hhjosa|hhhon|hhodd|hhmerge|hhfact|hhnote|hhear2|hhstory|hhox4|hhseq4|hhtitle|hhdsent|hsent|hsp\b|hps|hblank|hwho|hjosa|hmim|hhalf|hpun|hgreet|hox[34]|hstory|hnote|hsscene|hriddle|hseq|hdsent|hnot|trace:sent$/, x: /^(sen|ord)$/, tip: "그림책을 읽고 ‘누가? 무엇을? 왜?’를 물어봐 주세요." },
  { k: "hspeak", s: "h", icon: "🗣️", name: "소리 내어 읽기", re: /hsay|hpr|hssw/, tip: "그림책을 한 줄씩 번갈아 소리 내어 읽어 보세요." },
  { k: "hwrite", s: "h", icon: "✍️", name: "글자 쓰기", re: /^trace$|trace:word5/, tip: "모래·밀가루 위에 손가락으로 글자를 크게 써 보세요." },
  { k: "hman", s: "h", icon: "🤝", name: "인사·바른 말", re: /^$/, tip: "‘고마워’, ‘미안해’, ‘안녕하세요’를 상황극으로 함께 말해 보세요." },
  // 수학
  { k: "mcnt", s: "m", icon: "🔢", name: "수 세기·읽기", re: /mcnt|mdots|mread|mscn|msay$|mhear|mframe|mpick|mzero$|msame|mteen|mox1|^trace$|trace:(count|mhear2?)$/, x: /^(dots|cnt|cntshape|numword|pic10)$/, tip: "계단·과일·장난감을 하나씩 짚으며 소리 내어 세어 보세요." },
  { k: "mord", s: "m", icon: "📶", name: "수의 순서", re: /mhdot2|mhdesc|mhback|mhskip|mhbetn|mhpair|mhrange|mhline|mhox1|mord|mup|mdn|mgap|mback|mtable|mdotg|trace:m(next|prev)/, x: /^(nxt|prv|sortn|weekday)$/, tip: "엘리베이터·달력에서 ‘바로 앞 수, 바로 뒤 수’를 찾아보세요." },
  { k: "mten", s: "m", icon: "🔟", name: "10 묶음·자릿값", re: /mhtens|mhten|mhwho|mhover|mhcard|mhclue|mhsay3|mhhun|m10|mten|mtno|mhun|mtho|mplace|mrd|mbet|mriddle|mtab\b|mgrp|trace:(tens|mhear3)/, x: /^tens$/, tip: "빨대·블록을 10개씩 고무줄로 묶어 세어 보세요." },
  { k: "mcmp", s: "m", icon: "⚖️", name: "크기·길이 비교", re: /mcmp|mbsort|mmore|mbig3|mlong|mcup|msz/, x: /^(more|cmp|cmpw|big3|bars)$/, tip: "‘누가 더 많을까?’ 간식 나누기, 신발 길이 재기를 해 보세요." },
  { k: "madd", s: "m", icon: "➕", name: "더하기", re: /mhadd|mhsum3|mhbig|mhmix|mhfind|mhmore|mhboth|mhsign|mhfruit|mhfr3|mhcar$|mhmul|mhbag|mhlegs|mhgap|mhwear|mhbal2|madd|msum|mjoin$|mjoin2|mstrip|mexpr|mstory|mcalc|msayc|mthree|mstep2|mzero2|msign|mox[35]|m2ten|mcol|trace:msum/, x: /^(add10|add20|dbl|two)$/, tip: "사탕 3개에 2개를 더 주며 ‘모두 몇 개?’를 물어봐 주세요." },
  { k: "msub", s: "m", icon: "➖", name: "빼기", re: /mhsub|mhstart|mhbor|mhdiff|msub\b|msub2|msubp|mmiss/, tip: "과자 5개 중 2개를 먹고 ‘몇 개 남았지?’를 해 보세요." },
  { k: "msplit", s: "m", icon: "🧮", name: "가르기·모으기", re: /mhshare|mhpyr|mhsame|msplit|mpair|mcomb|mhide|trace:mjoin/, x: /^(half|fr10)$/, tip: "바둑돌 5개를 두 손에 나누어 쥐는 놀이를 해 보세요." },
  { k: "mshape", s: "m", icon: "🔺", name: "도형·위치", re: /mhstack|mhmove|mhsol|mhcut|mhsym|mhcorn|mhflip|mhroad|mhturn|mhfold|mhcube|mhrects|mhrank|mhtall|mshape|msolid|mflat|mpos|mlr|modd$|mobj|mhole|mfsh|mfield|mcorner|mround|mshelf|mhalf|mjoinp|mturn|mdotl|mcube|mline3|mroll|mstamp|mbuildc|mtop|mox2|trace:mshape/, x: /^(shape|corner)$/, tip: "집 안에서 동그라미·네모 모양 물건 찾기를 해 보세요." },
  { k: "mclk", s: "m", icon: "⏰", name: "시계·돈", re: /mhhour|mhhalf|mhshop|mclk$|mcoin|mshop|mmoney/, x: /^(clock|money|money2)$/, tip: "장난감 가게 놀이로 동전 세기, 밥 먹는 시각 읽기를 해 보세요." },
  { k: "mpat", s: "m", icon: "🔁", name: "규칙 찾기", re: /mhpat4|mhana|mhtwo|mhbox|mhcor$|mhday|mhnth|mhbad|mhtri|mhgrow|mhhow|mh3way|mhtwin|mhsudo|mpat|mgrow|mclkp|mday|mskip|mcls|mkind|modkind|mhow|mgcount|mbug|mox4|mseq|mdot10|mmat|mcpat|msudo|mbal|trace:mskip/, x: /^(pat|pat4)$/, tip: "구슬 꿰기·박수 규칙(짝-짝-쿵) 이어 가기를 해 보세요." },
  // 영어
  { k: "eabc", s: "e", icon: "🔠", name: "알파벳", re: /^ea(?!hear|hlow|say|first|start|abc|for)|^trace:(ea(?!first|hear)|ehnext|ehlow|pair)|^eh(before|betw|back|gap2|count|case|both|abc|dots)$|^trace$/, x: /^(e:abc|e:case)$/, tip: "알파벳 노래를 부르며 대문자·소문자 카드 짝 맞추기를 해 보세요." },
  { k: "ephon", s: "e", icon: "🗣️", name: "파닉스(글자 소리)", re: /^ea(first|start|abc|for)|^ew(miss|spell)|^eh(oddf|sort|match|last|code|rhy|rodd|chg|mix|spell|miss2)$|^trace:(eafirst|ehfirst)/, x: /^(estart|efirst|e:miss|e:spell)$/, tip: "‘a-apple, b-ball’처럼 글자 소리와 낱말을 같이 말해 보세요." },
  { k: "eword", s: "e", icon: "🍎", name: "영어 낱말", re: /^ew(?!hear|hw|say|numh|body|miss|spell)|^eh(rid|ant|comp|colw|sum|plu|day|find|size)$|^trace:(eword|ehdict)/, x: /^(eword|epic|ecat|ekor|ecol|enum|e:pw|e:toy)$/, tip: "집 안 물건을 영어로 말하는 ‘What's this?’ 놀이를 해 보세요." },
  { k: "esent", s: "e", icon: "💬", name: "영어 문장·표현", re: /^es(?!hear|pos|say)|^et(?!cmd$|ans|hear|says)|^eh(long|pron|be|right|conn|thing|pos|inf|ox|ord|tile2|true|sit|wh|not|next|dlg|whm|dord|mkq)$|^trace:(eskey|ehbe|ehyn|etw)/, x: /^(c:\w+|egreet|e:dlg|e:qa)$/, tip: "‘I like ~’, ‘How are you?’를 하루에 한 번씩 주고받아 보세요." },
  { k: "elisten", s: "e", icon: "🎧", name: "영어 듣고 말하기", re: /^(eahear|eahlow|easay|ewhear|ewhw|ewsay|ewnumh|ewbody|eshear|espos|essay|etcmd$|etans|ethear|etsays)|^trace:eahear|^eh(ridh|mem|say|sayn|ing|dict|say3|where|dlgh|ans|ask)$/, x: /^(e:hear|e:listen)$/, tip: "짧은 영어 동요를 듣고 따라 불러 보세요." },
  // 과학
  { k: "slife", s: "s", icon: "🌱", name: "생물·자람", re: /^[nu]\da/, x: /^(shome|sfood|slegs|slegn|sgrow)$/, tip: "콩나물·씨앗을 키우며 날마다 달라지는 모습을 관찰해 보세요." },
  { k: "smat", s: "s", icon: "🧲", name: "실험·힘·기계", re: /^[nu]\d[fr]|^[nu]\dox$/, tip: "목욕할 때 뜨는 것·가라앉는 것 실험을 해 보세요." },
  { k: "swx", s: "s", icon: "🌦️", name: "날씨·우주", re: /^[nu]\dw/, x: /^swx$/, tip: "날마다 하늘을 보고 날씨 그림일기를 그려 보세요." },
  { k: "sbody", s: "s", icon: "👂", name: "몸·감각", re: /^[nu]\db/, tip: "눈 감고 소리·냄새·촉감으로 물건 맞히기를 해 보세요." },
  { k: "ssafe", s: "s", icon: "🚦", name: "안전·건강 습관", re: /^$/, tip: "길을 건널 때와 손을 씻을 때 순서를 아이가 직접 말해 보게 해 주세요." },
  // 예체능
  { k: "acul", s: "a", icon: "🏘️", name: "우리 동네·문화", re: /^$/, tip: "산책하며 우체국·병원 같은 곳이 무슨 일을 하는지 이야기해 보세요." },
  { k: "acol", s: "a", icon: "🎨", name: "색·색 섞기", re: /^[bg]\dc/, x: /^(acol\w*|amix\w*|apat)$/, tip: "물감 두 가지를 섞어 새 색을 만들어 보세요." },
  { k: "amus", s: "a", icon: "🎵", name: "소리·리듬·음", re: /^[bg]\dm/, x: /^(ains\w*|anpos|anote\w*|aclap\w*|aplay|arhy\w*)$/, tip: "냄비·통을 두드리며 박자 따라 치기를 해 보세요." },
  { k: "aart", s: "a", icon: "✂️", name: "미술 도구·모양", re: /^[bg]\dt/, x: /^(atool\w*|ashape\w*)$/, tip: "안전 가위로 종이 오리기, 모양 붙이기를 해 보세요." },
  { k: "agym", s: "a", icon: "⚽", name: "운동·안전", re: /^[bg]\dg/, x: /^(asp\w*|asafe|amove\w*|abody)$/, tip: "동물 흉내 걷기, 신호등 놀이로 몸과 안전 규칙을 익혀요." },
  // 코딩
  { k: "cdir", s: "c", icon: "➡️", name: "방향·화살표", re: /^[cx]\dd|cdir/, tip: "‘오른쪽 두 칸!’ 명령으로 집 안 보물찾기를 해 보세요." },
  { k: "cseq", s: "c", icon: "🤖", name: "순서대로 명령", re: /^[cx]\ds|corder/, tip: "양치·옷 입기 순서를 카드로 놓아 보세요." },
  { k: "cloop", s: "c", icon: "🔁", name: "반복", re: /^[cx]\dl|cloop/, tip: "‘손뼉 3번 반복!’처럼 반복 놀이를 해 보세요." },
  { k: "cif", s: "c", icon: "🚦", name: "조건(만약 ~면)", re: /^[cx]\di|cif/, tip: "‘만약 빨간 카드면 앉고, 파란 카드면 서기’ 놀이를 해 보세요." },
  { k: "cfix", s: "c", icon: "🐞", name: "고치기·문제 해결", re: /^[cx]\df|cdebug/, tip: "일부러 틀린 순서를 보여 주고 고쳐 보게 해 주세요." }
];
export const SKILL_BY: Record<string, Skill> = Object.fromEntries(SKILLS.map((x) => [x.k, x]));

/** 📖 이야기 모험(탐험 지도) 문제 "q:…" → 기술. 새 이야기를 더하면 여기에도 더해요(tests/unit/report.test.ts 가 확인해요) */
const QUEST_SK: Partial<Record<Subj, Record<string, string>>> = {
  h: {
    hsnd: "first rhyme same chain palin",
    hword: "word name read mean mimic opp opposite position riddle season sign sound unit count-word week when use next baby family card time culture custom",
    hsent: "because best cause end feel friend guess infer isle king left letter mail sentence seq story then think together trip what who why",
    hman: "answer ask bow brave bye celebrate cheer digital emotion give greet guest heart help honest honor kind makeup manner miss msg photo play polite promise respect save say secret self sorry table tell thanks true two visit wait want wish"
  },
  m: {
    mcnt: "count give letters read day",
    mord: "big bigline between missing near order queue seq seq2 sort back",
    mten: "bag digit ten teen tens tenline tenplus tenadd",
    mcmp: "compare more size shade diff",
    madd: "add age by2 count10 double group legs plates plus row sign step steps three times wing",
    msub: "minus sub left5 need rest shard wait yut",
    msplit: "make share same",
    mshape: "corner shape halfpic mirror path shadow left position place",
    mclk: "after before bell change clock coin half price swap week when",
    mpat: "pattern stair skip skip5 fiveline clue2"
  },
  e: { eword: "en sound", esent: "hello polite", elisten: "hear" },
  s: {
    slife: "animal bug eight gill grow kind leaf milk plant print root sleep tree turtle walk winter wool",
    smat: "cold color fast float guess heavy ice magnet make mix part poles shadow ship steam tool water wheel wind",
    swx: "comet count day earth gravity jupiter meteor moon neptune night north planet rain rainbow riddle rocket saturn season sky space suit sun weather why",
    sbody: "body eye feel listen nose sense",
    ssafe: "119 belt call cross dish fire food friend germ green health helmet hurt order promise recycle red safe save secret slide smoke stairs steps stop stranger tooth trash warm wash when"
  },
  a: { amus: "high inst make scale", acul: "care drink food hanbok hello house job manner place play town use" },
  c: {
    cdir: "back dir path turn",
    cseq: "between big land mean nth order same seq solve tall third",
    cloop: "clap loop pattern short",
    cif: "attr both clue2 heavy3 if infer pair",
    cfix: "bug diff fix"
  }
};
const QUEST_BY: Record<string, string> = Object.fromEntries(Object.entries(QUEST_SK).flatMap(([s, m]) => Object.entries(m!).flatMap(([k, w]) => w.split(" ").map((t) => [`${s}:${t}`, k]))));

/** 문제 유형 → 기술 (못 찾으면 null) */
export function skillOf(s: Subj, t: string | undefined): Skill | null {
  if (!t) return null;
  if (t.startsWith("q:")) return SKILL_BY[QUEST_BY[`${s}:${t.slice(2)}`]] || null;
  if (!t.startsWith("lv:") && !t.startsWith("trace")) return SKILLS.find((x) => x.s === s && x.x?.test(t)) || SKILLS.find((x) => x.s === s && x.re.test(t)) || null;
  const n = t.replace(/^lv:/, "");
  return SKILLS.find((x) => x.s === s && x.re.test(n)) || null;
}

/** [처음 시도 정답, 푼 수, 최근 10번 결과("1"=정답)] */
export type SkRec = [number, number, string];
export type SkMap = Record<string, SkRec>;
const key = (id: string) => "kk-sk-" + id;

export function loadSk(id: string): SkMap {
  try {
    const o = JSON.parse(LS.get(key(id)) || "{}") || {};
    const out: SkMap = {};
    for (const k in o) if (SKILL_BY[k] && Array.isArray(o[k])) out[k] = [Math.max(0, Number(o[k][0]) || 0), Math.max(0, Number(o[k][1]) || 0), String(o[k][2] || "").replace(/[^01]/g, "").slice(-10)];
    return out;
  } catch { return {}; }
}
export function recordSkill(id: string, s: Subj, t: string | undefined, first: boolean) {
  const sk = skillOf(s, t);
  if (!sk || !id) return;
  const m = loadSk(id), r = (m[sk.k] ||= [0, 0, ""]);
  r[1]++; if (first) r[0]++;
  r[2] = (r[2] + (first ? "1" : "0")).slice(-10);
  LS.set(key(id), JSON.stringify(m));
}
export const clearSk = (id: string) => LS.del(key(id));

/** 숙달 정도: 최근 결과 위주(푼 수가 적으면 아직 몰라요) */
export type Lvl = "new" | "weak" | "grow" | "good";
export function levelOf(r: SkRec | undefined): { lv: Lvl; pct: number } {
  if (!r || r[1] < 4) return { lv: "new", pct: r && r[1] ? Math.round((r[0] / r[1]) * 100) : -1 };
  const rec = r[2], pct = rec.length >= 4 ? Math.round(([...rec].filter((c) => c === "1").length / rec.length) * 100) : Math.round((r[0] / r[1]) * 100);
  return { lv: pct >= 85 ? "good" : pct >= 60 ? "grow" : "weak", pct };
}

/** 약한 기술(자동 복습용) */
export function weakSkills(id: string): Set<string> {
  const m = loadSk(id), out = new Set<string>();
  for (const k in m) if (levelOf(m[k]).lv === "weak") out.add(k);
  return out;
}
/** 문제 고르기에 넘길 함수: 이 문제가 약한 기술이면 true */
export function weakTest(id: string): ((s: Subj, t: string) => boolean) | undefined {
  const w = weakSkills(id);
  if (!w.size) return undefined;
  return (s, t) => { const k = skillOf(s, t); return !!k && w.has(k.k); };
}

export interface SkStat { sk: Skill; lv: Lvl; pct: number; n: number }
export function skillStats(id: string): SkStat[] {
  const m = loadSk(id);
  return SKILLS.map((sk) => { const r = m[sk.k], l = levelOf(r); return { sk, lv: l.lv, pct: l.pct, n: r ? r[1] : 0 }; });
}
