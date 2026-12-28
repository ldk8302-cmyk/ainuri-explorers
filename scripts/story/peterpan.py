# 🧚 피터 팬(Peter Pan) — 세계 명작
#   원작: J. M. 배리의 연극(1904년)과 소설 『Peter and Wendy』(1911년). 지은이가 1937년에 세상을 떠났어요. 글은 처음부터 새로 썼어요.
#   부드럽게 바꾼 것: 화살은 끝이 둥근 장난감 화살 · 결투에 칼 없음 · 후크 선장은 악어를 피해 헤엄쳐 달아남 · 악어가 후크의 손을 먹은 이야기는 뺌
#   영화에서 새로 만든 모습은 쓰지 않아요: 초록 옷과 타이츠 · 깃털 꽂은 초록 모자 · 초록 원피스에 금발 올림머리 요정 · 파란 잠옷에 파란 리본 · 빨간 코트 선장 · 하늘을 나는 황금 배 · 영화 노래
# ✅ 제작 전 점검(CLAUDE.md 점검표): ① 1904 · 1911년 원작 ② 반 친구는 까메오 여섯 명 — 누구나 보는 칸이라 파랑새반이 아니면 이름을 바꿔 보여요(public_ko · public_en)
#   ③ 칼 · 해골 없음, 모두 집으로 돌아감 ④ 나온 사람이 끝에 어떻게 됐는지 있음 ⑤ 쉬운 과거형 ⑥ 한 그림에 5화면 이하 ⑦ 그림은 docs/art/prompts/peterpan.md ⑧ 새 목소리 넷(peter · wendy · hook · tink)
#   글 원본은 peterpan.json(받은 최종본 그대로). python3 -B scripts/story/peterpan.py → 글 검사
import json, os, re
D = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "peterpan.json"), encoding="utf8"))
TITLE, TITLE_EN = D["title"], D["title_en"]
LINES = [l for p in D["pages"] for l in p["lines"]]
PAGES = [[(l.get("public_ko", l["ko"]), l.get("public_en", l["en"])) for l in p["lines"]] for p in D["pages"]]  # 기본 = 누구나 보는 글
CLS = {i: (l["ko"], l["en"]) for i, l in enumerate(LINES) if "public_ko" in l}  # 파랑새반에서만 보이는 글(화면 번호 → 글)
NEW = {"roun2": "roun3", "siwoo2": "siwoo3", "juhwan2": "juhwan3"}  # 선원 세 친구는 이 책에서만 새 얼굴(앞 책의 그림은 그대로)
CIRCLE = [NEW.get(l["circle"], l["circle"]) for l in LINES]
CAST = {i: (l["voice"], "", "") for i, l in enumerate(LINES) if l["voice"]}  # 녹음 대본(누가 말하는지)
QUIZ = [(q["q"], q["opts"], q["opts"].index(q["a"])) for q in D["quiz"]]
NAMES = "채빈|채은|지아|로운|시우|주환|하율|소민|하린|윤식|Chaebin|Chae-eun|Jia|Roun|Siwoo|Juhwan|Hayul|Somin|Harin|Yunsik"
# 이름이 든 그림 설명을 누구나 보는 화면에서는 이렇게 바꿔요
ALT_PUB = {(9, "a"): "분홍 인어가 무지갯빛 물방울을 들고 인사해요.", (9, "b"): "주황 인어가 멀리 있는 해적선을 가리켜요.", (10, "b"): "꼬마 선원 세 명이 나란히 서 있어요.",
           (11, "c"): "첫 번째 꼬마 선원이 커다란 운전대를 힘차게 돌려요.", (14, "c"): "한 아이가 침대에 앉아 짝짝 손뼉을 쳐요.", (15, "d"): "첫 번째 선원이 나무통에 숨은 후크 선장에게 피터 팬이 왔다고 알려 줘요."}
PUB_N = {"chaebin2": "분홍 인어", "jia2": "주황 인어", "roun3": "첫 번째 선원", "siwoo3": "두 번째 선원", "juhwan3": "세 번째 선원", "chaeeun": "손뼉 치는 아이"}  # 동그라미 이름표
# 쪽마다 [(그림 설명, "", 글 수)…] · ART_CLS = 파랑새반에서만 보이는 설명("쪽 번호(0부터)+그림 글자" → 설명)
ART, ART_CLS = [], {}
for p in D["pages"]:
    row = []
    for c, s in p["scene_ko"].items():
        s = re.sub(r"\s*⭐.*", "", s); pub = ALT_PUB.get((p["page"], c), s); row.append((pub, "", sum(l["cut"] == c for l in p["lines"])))
        if pub != s: ART_CLS[f"{p['page'] - 1}{'' if c == 'a' else c}"] = s
    ART.append(row)
def check():
    import snowqueen
    bad = []
    for pages in (PAGES, [[(l["ko"], l["en"]) for l in p["lines"]] for p in D["pages"]]): snowqueen.PAGES = pages; bad += snowqueen.check()
    pub = [x for p in PAGES for r in p for x in r] + [r[0] for p in ART for r in p] + list(PUB_N.values()) + [x for q, o, _ in QUIZ for x in (q, *o)]
    return bad + [("공개 글에 이름", x) for x in pub if re.search(NAMES, x)]
if __name__ == "__main__":
    print(len(PAGES), "쪽", len(LINES), "화면 · 그림", sum(map(len, ART)), "장 · 공개용", len(CLS), "줄"); [print("⚠️", *b) for b in check()]
