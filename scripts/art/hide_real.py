"""진짜 숨은그림 부탁글 11~61번(장면 · 숨길 것은 hide_real.txt) → docs/art/prompts/hidden-real-2.md · -3.md.  python3 scripts/art/hide_real.py <나갈 폴더>
줄: @제목|장면[|나오는 친구] · 자리 이름|영어|무엇으로 만들어지는지|빛깔"""
import os, sys
H = os.path.dirname(os.path.abspath(__file__))
POS = dict(ul="in the upper left", uc="in the upper center", ur="in the upper right", ml="in the middle left", mc="near the center", mr="in the middle right", ll="in the lower left", lc="in the lower center", lr="in the lower right", m2="in a free spot behind the characters", c2="in any free spot far from the other nine")
CH = dict(big=("a six-year-old big sister (dark brown hair in two pigtails with light blue ribbon bows, yellow T-shirt with a small round badge, beige shorts, white socks, yellow sneakers)", "언니 `ch-chaebin.webp`"),
          little=("a two-year-old baby sister (short dark brown hair with one little sprout ponytail on top, pale yellow two-piece outfit with tiny dots)", "동생 `ch-chaeeun.webp`"),
          pu=("a small cloth bear doll (soft yellow fur, pink hair band, pink dress with a green leaf collar)", "푸언니 `ch-pu-basic.webp`"),
          apple=("a small cloth bear doll in a round red apple costume (red hood with a brown stem and one green leaf, yellow face, yellow paws)", "사과푸 `ch-p-apple.webp`"))
REF = {"버섯 마을": "hb-mushroom", "시장 골목": "hb-market", "놀이터": "hb-playground", "도서관": "hb-library", "꽃 정원": "hb-garden", "우주 정거장": "hb-space", "농장 아침": "hb-farmyard", "숲속 캠핑": "hb-camp", "동물원 나들이": "hb-zoo", "토끼 빵집": "pz-bakery", "동물 기차": "pz-train", "고래와 바닷길": "pz-whale", "펭귄 눈썰매": "pz-penguin", "숲속 음악회": "pz-concert", "열기구 여행": "pz-balloon", "강아지 해적선": "pz-pirate", "꿀벌 꽃밭": "pz-bee", "개구리 연못": "pz-frog"}
TOP = "Square 1:1 illustration, 2048x2048. A classic children's HIDDEN PICTURES puzzle, warm hand-drawn colored-pencil and watercolor storybook style with visible pencil strokes and soft brown outlines, rich and full of small detail from edge to edge (no empty sky or plain floor larger than a fist). Match the drawing style of the attached reference picture."
HOW = """HOW TO HIDE (most important): each hidden object is NOT a separate item lying in the scene. It is built out of the scenery itself. Its outline is made by the same lines that draw the bark, leaves, folds, stones or clouds, and it is filled with exactly the same color, texture, light and shadow as the thing it is hidden in. Never give a hidden object its own natural color, its own thick outline, a glow, a drop shadow or a blurry or see-through look. A viewer should first see only the scenery, and then suddenly notice the shape. Every shape must still be complete, correct and easy to name once it is found: nothing cropped, nothing covered by something else. Every shape must keep the features that name it: a cup has one clear open handle, a fish has an eye, fins and a forked tail, a banana is short with two pointed ends, an umbrella has a curved handle, a key has a ring and teeth. Keep each hidden shape as one single closed outline that is not split or crossed by leaves, grass or branches, so that it can be traced exactly. Each object is about 7 to 10 percent of the picture width. Spread them out evenly, at least 15 percent of the picture width apart, and keep them away from the outer 5 percent of the picture. Hide each object exactly ONCE, and do not draw a normal, unhidden version of it anywhere. Never hide anything on a face, a hand or the clothes someone is wearing."""
LAST = "VISIBLE CHARACTERS: only the ones named in SCENE, full body, nothing cut off, each with the correct number of arms and legs, all attached and resting on the ground or seat; friendly round eyes that look exactly where SCENE says, never glaring.\n\nNo letters, no numbers, no words, no answer key, no circles or marks, no border."
AGAIN = """## 다시 부탁하기 (물건이 잘 보일 때)

```text
The hidden objects are too easy to see. Keep the same scene and the same objects, but redraw each hidden object using only the lines, colors, texture and shading of the thing it is hidden in. Remove every separate outline, every natural object color, every glow and every drop shadow.
```
"""
def load():
    R = []
    for l in open(H+"/hide_real.txt", encoding="utf8"):
        l = l.rstrip("\n")
        if l[:1] == "@": t = l[1:].split("|"); R.append((t[0], t[1], t[2].split(",") if len(t) > 2 else [], []))
        elif l: p, rest = l.split(" ", 1); k, e, h, c = rest.split("|"); R[-1][3].append((p, k, e, h, c))
    return R
def an(w): return ("an " if w[0].lower() in "aeiou" else "a ")+w
if __name__ == "__main__":
    R = load(); out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    for t, _, _, o in R: assert len(o) == 10 and len({x[1] for x in o}) == 10 and len({x[0] for x in o}) == 10, t
    for part, a, b in ((2, 11, 36), (3, 37, 61)):
        rows = R[a-11:b-10]; m = f"# 🔍 진짜 숨은그림찾기 {part} ({a}~{b}번)\n\n**한국어 요약** — 1~10번([hidden-real.md](hidden-real.md))과 같은 방법이에요. 한 장에 물건 10개가 배경의 선과 색으로 숨어 있어요.\n\n- **함께 올릴 그림**: 번호마다 적어 두었어요. 장면 그림은 `public/art/scenes/`, 친구 그림은 `public/art/chars/` 안에 있어요. 장면 그림은 **그림체만** 따라 하고, 친구 그림은 얼굴 · 머리 · 옷을 그대로 따라 해요.\n- **크기**: 정사각형 1:1, 될 수 있으면 2048×2048.\n- **올리는 곳**: main 가지의 `art-src/hide/hide-{a:02}.png` … `hide-{b:02}.png`. 몇 장씩 나눠 올려도 돼요.\n- 물건 한두 개가 빠져도 괜찮아요. 제가 그림에서 실제 자리를 찾아 넣어요.\n\n{AGAIN}"
        for i, (t, sc, ch, o) in enumerate(rows, a):
            used = sc.format(**{c: CH[c][0] for c in ch}) if ch else sc; used = used[0].upper()+used[1:]
            ref = [f"그림체 `sc-{REF.get(t, 'hb-mushroom')}.webp`"]+[CH[c][1] for c in ch]
            m += f"\n## {i}. {t} → `hide-{i:02}.png`\n\n- 함께 올릴 그림: {' · '.join(ref)}\n- 숨은 것: {' · '.join(x[1] for x in o)}\n\n```text\n{TOP}\n\nSCENE: {used}{' The children and bear dolls keep exactly the same face, hair, clothes and colors as the attached character pictures. The bear dolls are about three quarters as tall as the big sister; the baby sister is about two thirds as tall.' if ch else ''}\n\n{HOW}\n\nHIDDEN OBJECTS (exactly these 10):\n"
            m += "\n".join(f"{n}. {an(e)} formed by {h}, {POS[p]}, in {c}." for n, (p, _, e, h, c) in enumerate(o, 1))+f"\n\n{LAST}\n```\n"
        open(f"{out}/hidden-real-{part}.md", "w", encoding="utf8").write(m)
    print(len(R), sorted({x[1] for r in R for x in r[3]}))
