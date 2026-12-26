# Gemini로 만든 원본 그림(PNG/JPG)을 앱에 넣을 크기로 다듬어요.
#   python3 scripts/art/process.py <원본 폴더>
# - 장면(<책>-pNN.png): 둘레의 크림색 여백·액자선을 잘라 내고 768px webp → public/art/tales/<책>/
# - 중간 그림(<책>-pNNb.png, c, d…): 장면과 똑같이 다듬어요(src/data/stories.ts 의 cuts)
#   여백 없이 꽉 찬 정사각형 그림이면 앞에 FULL=1 을 붙여요(밝은 하늘을 여백으로 잘못 보고 자르지 않게)
# - 캐릭터(ch-*.png)·물건(it-*.png): 초록 배경을 지우고(rembg) 대상만 남겨 384px 투명 webp → public/art/chars/, public/art/items/
# - 퀴즈 그림(em-<이모지 코드>.png): 같은 방법으로 256px 투명 webp → public/art/emoji/<코드>.webp
# - 이미 만든 webp가 원본보다 새것이면 건너뛰어요(새로 그린 것만 다시 다듬어요)
# - 어떤 그림이 있는지 src/art/painted-list.ts 에 적어요(앱은 이 목록에 있는 그림만 써요)
# 준비: pip install "rembg[cpu]" pillow numpy
import os, re, sys, json
import numpy as np
from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
PUB = os.path.join(ROOT, "public", "art")

def is_margin(px):
    """크림·흰색 여백(그림 밖 종이)인가요? 하늘색처럼 파란 기운이 있는 색은 그림으로 봐요"""
    r, g, b = px[..., 0].astype(int), px[..., 1].astype(int), px[..., 2].astype(int)
    return (r > 222) & (g > 210) & (b > 185) & (r >= b) & ((r - b) < 60)

def trim_scene(im):
    """그림 밖 종이(크림·흰 여백)를 테두리에서부터 이어지는 부분만 찾아 잘라 내요"""
    from scipy import ndimage
    a = np.asarray(im.convert("RGB"))
    h, w, _ = a.shape
    m = is_margin(a)
    lab, n = ndimage.label(m)
    edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    marg = np.isin(lab, list(edge))
    content = ~marg
    lim = int(min(h, w) * 0.12)
    def side(frac):
        k = 0
        while k < lim and frac[k] < 0.5: k += 1
        return k
    rows, cols = content.mean(axis=1), content.mean(axis=0)
    t, bt, l, r = side(rows), side(rows[::-1]), side(cols), side(cols[::-1])
    # 둥근 모서리·구름 모양 가장자리: 상자 네 변에 여백이 거의 안 닿을 때까지 한 줄씩 안으로
    cap = int(min(h, w) * 0.16)
    for _ in range(4 * cap):
        ed = [marg[t, l:w - r].mean(), marg[h - 1 - bt, l:w - r].mean(), marg[t:h - bt, l].mean(), marg[t:h - bt, w - 1 - r].mean()]
        i = int(np.argmax(ed))
        if ed[i] <= 0.015 or [t, bt, l, r][i] >= cap: break
        if i == 0: t += 1
        elif i == 1: bt += 1
        elif i == 2: l += 1
        else: r += 1
    pad = int(min(h, w) * 0.015)  # 액자선
    t, bt, l, r = [x + pad if x > 3 else x for x in (t, bt, l, r)]
    box = [l, t, w - r, h - bt]
    bw, bh = box[2] - box[0], box[3] - box[1]
    s = min(bw, bh)
    cx, cy = (box[0] + box[2]) // 2, (box[1] + box[3]) // 2
    box = [cx - s // 2, cy - s // 2, cx - s // 2 + s, cy - s // 2 + s]
    return im.crop(box), (t, bt, l, r)

_ses = None
def cutout(im):
    global _ses
    from rembg import remove, new_session
    if _ses is None: _ses = new_session("isnet-general-use")
    o = remove(im.convert("RGB"), session=_ses).convert("RGBA")
    a = np.asarray(o).copy()
    al = a[..., 3]
    # 가장자리의 초록 번짐 빼기
    edge = (al > 0) & (al < 250)
    r, g, b = a[..., 0].astype(int), a[..., 1].astype(int), a[..., 2].astype(int)
    lim = np.maximum(r, b) + 8
    a[..., 1] = np.where(edge & (g > lim), lim, g).astype(np.uint8)
    a[..., 3] = np.where(al < 12, 0, al)
    o = Image.fromarray(a, "RGBA")
    bb = o.getbbox()
    if bb: o = o.crop(bb)
    s = int(max(o.size) * 1.08)
    c = Image.new("RGBA", (s, s), (0, 0, 0, 0)); c.paste(o, ((s - o.width) // 2, (s - o.height) // 2), o)
    return c

def main(src, only=None):
    files = sorted(f for f in os.listdir(src) if re.match(r"^(ch-|it-|em-|[a-z]+-p\d\d)", f) and f.lower().endswith((".png", ".jpg", ".jpeg", ".webp")))
    scenes, chars, items, report = {}, [], [], []
    for f in files:
        k = os.path.splitext(f)[0]
        if only == "scenes" and k.startswith(("ch-", "it-", "em-")): continue
        if k.startswith("em-"): dst = os.path.join(PUB, "emoji", k[3:] + ".webp")
        elif k.startswith(("ch-", "it-")): dst = os.path.join(PUB, "chars" if k.startswith("ch-") else "items", k + ".webp")
        else: dst = os.path.join(PUB, "tales", k.rsplit("-p", 1)[0], k + ".webp")
        if os.path.exists(dst) and os.path.getmtime(dst) > os.path.getmtime(os.path.join(src, f)): continue
        im = Image.open(os.path.join(src, f))
        if k.startswith("em-"):
            d = os.path.join(PUB, "emoji"); os.makedirs(d, exist_ok=True)
            cutout(im).resize((256, 256), Image.LANCZOS).save(os.path.join(d, k[3:] + ".webp"), "WEBP", quality=85, method=6)
        elif k.startswith(("ch-", "it-")):
            d = os.path.join(PUB, "chars" if k.startswith("ch-") else "items"); os.makedirs(d, exist_ok=True)
            cutout(im).resize((384, 384), Image.LANCZOS).save(os.path.join(d, k + ".webp"), "WEBP", quality=85, method=6)
            (chars if k.startswith("ch-") else items).append(k[3:])
        else:
            book, p = k.rsplit("-p", 1)
            d = os.path.join(PUB, "tales", book); os.makedirs(d, exist_ok=True)
            out, cut = (im, (0, 0, 0, 0)) if os.environ.get("FULL") else trim_scene(im)
            out.convert("RGB").resize((768, 768), Image.LANCZOS).save(os.path.join(d, k + ".webp"), "WEBP", quality=80, method=6)
            scenes.setdefault(book, []).append(p)
            if any(cut): report.append(f"{k}: 여백 자름 위{cut[0]} 아래{cut[1]} 왼{cut[2]} 오른{cut[3]}")
    write_list()
    print("\n".join(report))

def write_list():
    """목록은 public/art 에 실제로 있는 파일로 만들어요(일부만 다시 다듬어도 목록이 맞게)"""
    ls = lambda d: sorted(os.path.splitext(f)[0] for f in os.listdir(os.path.join(PUB, d)) if f.endswith(".webp")) if os.path.isdir(os.path.join(PUB, d)) else []
    chars = [k[3:] for k in ls("chars")]; items = [k[3:] for k in ls("items")]; emo = ls("emoji")
    pages = {b: [k.rsplit("-p", 1)[1] for k in ls(os.path.join("tales", b)) if "-p" in k] for b in sorted(os.listdir(os.path.join(PUB, "tales")))}
    scenes = {b: [int(p) for p in v if p.isdigit()] for b, v in pages.items()}
    cuts = {b: c for b, v in pages.items() if (c := sorted(p for p in v if not p.isdigit()))}
    ts = ["// scripts/art/process.py 가 만들어요. 손으로 고치지 마세요",
          "/** 새 그림이 있는 장면(책 → 쪽 번호, 1부터) */",
          f"export const PAINTED_SCENES: Record<string, number[]> = {json.dumps({k: sorted(v) for k, v in scenes.items()})};",
          "/** 중간 그림(책 → 쪽 번호+글자, 예: 01b) */",
          f"export const PAINTED_CUTS: Record<string, string[]> = {json.dumps(cuts)};",
          "/** 새 그림이 있는 캐릭터(ch-) · 물건(it-) */",
          f"export const PAINTED_CHARS: string[] = {json.dumps(sorted(chars))};",
          f"export const PAINTED_ITEMS: string[] = {json.dumps(sorted(items))};",
          "/** 새 그림이 있는 퀴즈 이모지(코드, src/ui/emoji.ts 의 emojiKey 와 같은 모양) */",
          f"export const PAINTED_EMOJI: string[] = {json.dumps(sorted(emo))};",
          "/** 37단계: 누리(nu-) · 배경 장면(sc-) */",
          f"export const PAINTED_NURI: string[] = {json.dumps(ls('nuri'))};",
          f"export const PAINTED_SCENE_BG: string[] = {json.dumps(ls('scenes'))};", ""]
    open(os.path.join(ROOT, "src", "art", "painted-list.ts"), "w").write("\n".join(ts))
    print(f"장면 {sum(len(v) for v in scenes.values())} 캐릭터 {len(chars)} 물건 {len(items)} 퀴즈 {len(emo)} 누리 {len(ls('nuri'))} 배경 {len(ls('scenes'))}")

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
