# 📚 새로 더하는 세계 명작 · 전래동화 → src/data/classics.ts (글 · 퀴즈 · 그림 설명)
#   python3 -B scripts/story/classics.py   (책을 더하면 BOOKS 에 한 줄, 그림은 public/art/tales/<책>/)
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); sys.path.insert(0, os.path.join(HERE, "..", "voice"))
import rapunzel, rapunzel_art, snowqueen, snowqueen_art, patjuk, patjuk_art, magpie, magpie_art, toots, toots_art, gyeonu, gyeonu_art, peterpan
from blue_cast import CASTS
J = lambda x: json.dumps(x, ensure_ascii=False)
# 책 → (칸, 나온 날, 글, 그림 목록, 말하는 사람 → 동그라미 그림, 낱말 → 동그라미 그림, 쪽마다 처음 동그라미, 이름)
def rap(who, page): return "rapunzel2" if who == "rapunzel" and page >= 14 else who
def snow(who, page):
    if who == "gerda" and 11 <= page <= 17: return "gerda2"
    if who == "kai" and 2 <= page <= 17: return "kai2"
    if who == "kgrandma": return "gardenwoman" if page in (7, 8) else "northwoman" if page == 13 else who
    return who
BOOKS = {"rapunzel": dict(cat="world", on="2026-12-26", m=rapunzel, art=rapunzel_art.A, pic={"mom": "rmom", "dad": "rdad"}, fix=rap,
    word=[("마녀", "rwitch"), ("왕자", "rprince"), ("아빠", "rdad"), ("엄마", "rmom"), ("라푼젤", "rapunzel")], first={1: "rmom", 4: "rmom", 5: "rapunzel", 14: "rapunzel"},
    names={"rapunzel": "라푼젤", "rapunzel2": "라푼젤", "rwitch": "마녀", "rprince": "왕자", "rmom": "엄마", "rdad": "아빠"}),
  "snowqueen": dict(cat="world", on="2026-12-26", m=snowqueen, art=snowqueen_art.A, fix=snow,
    pic={"saebom": "gerda", "gyeol": "kai", "grandma": "kgrandma", "gardenw": "gardenwoman", "squeen": "snowqueen", "frog": "crow", "jia": "yprincess", "siwoo": "yprince", "somin": "robbergirl", "mongi": "bird", "tiger": "reindeer"},
    word=[("비둘기", "bird"), ("까마귀", "crow"), ("순록", "reindeer"), ("산적", "robbergirl"), ("왕자", "yprince"), ("공주", "yprincess"), ("여왕", "snowqueen"), ("할머니", "kgrandma"), ("카이", "kai"), ("게르다", "gerda")], first={1: "gerda", 2: "kgrandma", 3: "kai", 5: "kai", 6: "gerda", 7: "gerda", 9: "gerda", 12: "robbergirl", 14: "gerda", 18: "gerda"},
    names={"gerda": "게르다", "gerda2": "게르다", "kai": "카이", "kai2": "카이", "snowqueen": "눈의 여왕", "kgrandma": "할머니", "gardenwoman": "꽃밭 할머니", "northwoman": "북쪽 할머니", "robbergirl": "산적 소녀", "reindeer": "순록", "crow": "까마귀", "yprince": "어린 왕자", "yprincess": "어린 공주"}),
  "patjuk": dict(cat="korea", on="2026-12-27", m=patjuk, art=patjuk_art.A, fix=lambda who, page: who,
    pic={"grandma": "patgranny", "tiger": "pattiger", "kongi": "chestnut", "frog": "softturtle", "monkey": "poop", "baker": "millstone", "mongi": "strawmat", "roun": "jige"},
    word=[("동짓날이 되", "patgranny"), ("호랑이", "pattiger"), ("알밤", "chestnut"), ("자라는", "softturtle"), ("자라가", "softturtle"), ("개똥", "poop"), ("맷돌", "millstone"), ("멍석", "strawmat"), ("지게", "jige"), ("할머니", "patgranny")], first={1: "patgranny", 4: "patgranny", 5: "patgranny", 11: "pattiger", 18: "patgranny"},
    names={"patgranny": "할머니", "pattiger": "호랑이", "chestnut": "알밤", "softturtle": "자라", "poop": "개똥", "millstone": "맷돌", "strawmat": "멍석", "jige": "지게"}),
  "magpie": dict(cat="korea", on="2026-12-28", m=magpie, art=magpie_art.A, fix=lambda who, page: who,
    pic={"rprince": "seonbi", "rwitch": "bigsnake", "mama": "mommagpie", "dad": "dadmagpie", "kongi": "babymagpie", "siwoo": "magpies"},
    word=[("구렁이", "bigsnake"), ("새끼 까치", "babymagpie"), ("엄마 까치", "mommagpie"), ("아빠 까치", "dadmagpie"), ("까치", "magpies"), ("선비", "seonbi")], first={1: "seonbi", 2: "seonbi", 7: "seonbi", 8: "seonbi", 9: "seonbi", 14: "magpies", 15: "magpies", 18: "seonbi"},
    names={"seonbi": "선비", "bigsnake": "구렁이", "mommagpie": "엄마 까치", "dadmagpie": "아빠 까치", "babymagpie": "새끼 까치", "magpies": "까치 친구들"}),
  "toots": dict(cat="korea", on="2026-12-29", m=toots, art=toots_art.A, fix=lambda who, page: "tmaiden" if who == "tbride" and page == 1 else who,
    pic={"rapunzel": "tbride", "rprince": "tgroom", "grandpa": "tfather", "grandma": "tmother", "harin": "peargirl", "baker": "boatman", "mama": "tvillage", "siwoo": "tvillage"},
    word=[("며느리", "tbride"), ("아가씨", "tbride"), ("신랑", "tgroom"), ("시아버지", "tfather"), ("시어머니", "tmother"), ("여자아이", "peargirl"), ("뱃사공", "boatman"), ("사람들", "tvillage")], first={1: "tbride", 5: "tfather", 6: "tbride", 7: "tbride", 9: "tbride", 12: "tbride", 15: "tbride", 17: "tfather", 18: "tbride"},
    names={"tbride": "며느리", "tmaiden": "아가씨", "tgroom": "신랑", "tfather": "시아버지", "tmother": "시어머니", "peargirl": "여자아이", "boatman": "뱃사공", "tvillage": "마을 사람들"}),
  "gyeonu": dict(cat="korea", on="2026-12-30", m=gyeonu, art=gyeonu_art.A, fix=lambda who, page: who,
    pic={"rapunzel": "jiknyeo", "rprince": "gyeonu", "grandpa": "skyking", "siwoo": "rainpals", "kongi": "starmagpie", "frog": "starcrow", "harin": "starkids", "grandma": "starkids"},
    word=[("견우와 직녀", "jiknyeo"), ("견우", "gyeonu"), ("직녀", "jiknyeo"), ("누렁이", "bigcow"), ("소들", "bigcow"), ("임금님", "skyking"), ("하늘나라 사람들", "skypeople"), ("까치와 까마귀", "starbirds"), ("까치도 까마귀도", "starbirds"), ("새들", "starbirds"), ("토끼", "rainpals")],
    first={1: "jiknyeo", 4: "jiknyeo", 5: "skyking", 6: "gyeonu", 7: "bigcow", 9: "gyeonu", 11: "jiknyeo", 12: "rainpals", 13: "starbirds", 14: "starbirds", 15: "jiknyeo", 16: "gyeonu", 17: "jiknyeo", 18: "starkids"},
    names={"jiknyeo": "직녀", "gyeonu": "견우", "skyking": "임금님", "bigcow": "누렁이", "skypeople": "하늘나라 사람들", "starmagpie": "까치", "starcrow": "까마귀", "starbirds": "까치와 까마귀", "rainpals": "토끼와 다람쥐", "starkids": "별 보는 아이"}),
  # 🧚 동그라미 그림과 말하는 사람은 원고(peterpan.json)에 줄마다 적혀 있어요 · pre = 아직 배포하지 않은 책
  "peterpan": dict(cat="world", on="2026-12-31", pre=True, m=peterpan, art=peterpan.ART, circle=peterpan.CIRCLE, cls=peterpan.CLS, art_cls=peterpan.ART_CLS, pub=peterpan.PUB_N,
    names={"wendy": "웬디", "wendy2": "웬디", "nana": "나나", "pmom": "엄마", "peter": "피터 팬", "tink": "팅커벨", "lostboys": "잃어버린 아이들", "hook": "후크 선장", "pcroc": "악어"})}
out = ["// scripts/story/classics.py 가 만들어요. 글은 scripts/story/<책>.py 에서 고쳐요(원작이 오래되어 누구나 쓸 수 있는 이야기만)", 'import type { Story } from "./stories";', "", "export const CLASSICS: Story[] = ["]
alts, names, alts_cls = {}, {}, {}
for k, b in BOOKS.items():
    m, cast, i = b["m"], CASTS[k], 0; names.update(b["names"])
    cuts = ["".join("abcdef"[j] * x[2] for j, x in enumerate(p)) for p in b["art"]]
    out.append(f'  {{ k: {J(k)}, cat: {J(b["cat"])}, {"pre: true, " if b.get("pre") else ""}on: {J(b["on"])}, title: {J(m.TITLE)}, en: {J(m.TITLE_EN)}, cuts: {J(cuts)}, pages: [')
    for n, p in enumerate(m.PAGES, 1):
        now = b.get("first", {}).get(n, "")
        for ko, en in p:
            who = cast.get(i, ("",))[0].split(",")[0]; i += 1
            if "circle" in b: out.append(f"    [{J(ko)}, {J(b['circle'][i - 1])}, {J(en)}, {n - 1}],"); continue
            now = b["pic"].get(who, who) or min(((ko.find(w), v) for w, v in b["word"] if w in ko), default=(0, now))[1]  # 먼저 나온 사람
            out.append(f"    [{J(ko)}, {J(b['fix'](now or b['word'][0][1], n))}, {J(en)}, {n - 1}],")
    out[-1] = out[-1][:-1]; out.append("  ], quiz: [")
    for q, o, a in m.QUIZ: out.append(f"    {{ q: {J(q)}, opts: {J(o)}, a: {J(o[a])} }},")
    out[-1] = out[-1][:-1]; out.append("  ]" + (f", cls: {J(b['cls'])}, pub: {J(b['pub'])}" if "cls" in b else "") + " },")
    if "art_cls" in b: alts_cls[k] = b["art_cls"]
    alts[k] = [{"n": re.sub(r"\s*⭐.*", "", p[0][0]), "alts": {"abcdef"[j]: x[0] for j, x in enumerate(p) if j}} for p in b["art"]]
out += ["];", "", "/** 그림마다 한글 설명(쪽 · 중간 그림) */", "export const CLASSIC_ALT: Record<string, { n: string; alts: Record<string, string> }[]> = {"]
for k, v in alts.items(): out += [f"  {k}: ["] + [f"    {J(x)}," for x in v] + ["  ],"]
out += ["};", "/** 🔒 파랑새반에서만 보이는 그림 설명(책 → 쪽 번호 0부터 + 그림 글자). 위의 설명에는 실제 이름이 없어요 */", f"export const CLASSIC_ALT_CLS: Record<string, Record<string, string>> = {J(alts_cls)};"]
out += ["/** 동그라미 그림 이름 */", f"export const CLASSIC_N: Record<string, string> = {J(names)};", ""]
open(os.path.join(HERE, "..", "..", "src", "data", "classics.ts"), "w").write("\n".join(out)); print("책", len(BOOKS), "권")
