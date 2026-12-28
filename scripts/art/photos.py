# 📷 주제(위인 · 꽃과 식물 · 동물·공룡 · 유명한 곳) 사진 다듬기: 원본을 받아 정사각형 480px webp 로 저장하고 docs/photos.md 를 만들어요
#   python3 scripts/art/photos.py   (목록: scripts/art/photos.json — 받은 곳 · 만든 이 · 허가 · 자르는 자리)
# crop: [가운데 x, 가운데 y, 크기] — 그림의 짧은 변을 1로 본 비율(없으면 한가운데 정사각형)
import json, os, re, subprocess, sys, tempfile
from PIL import Image, ImageOps
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
M = json.load(open(os.path.join(ROOT, "scripts/art/photos.json"), encoding="utf-8"))
only = set(sys.argv[1:])
for p, m in M.items():
    dst = os.path.join(ROOT, "public", p)
    if (only and p not in only) or (not only and os.path.exists(dst)): continue
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    with tempfile.NamedTemporaryFile() as f:
        have = os.path.join(os.environ.get("PHOTO_DIR", ""), os.path.basename(os.path.dirname(p)) + "-" + os.path.basename(p)[:-5])  # 미리 받아 둔 원본
        if os.environ.get("PHOTO_DIR") and os.path.exists(have): f.write(open(have, "rb").read()); f.flush()
        else: subprocess.run(["curl", "-sfL", "-m", "60", "-A", "kids-learning-app-asset-fetch/1.0", "-o", f.name, m["url"]], check=True)
        im = ImageOps.exif_transpose(Image.open(f.name)).convert("RGB")
    if m.get("big"):  # 눌러서 크게 보는 사진: 자르지 않고 긴 변 1100px까지
        os.makedirs(os.path.join(os.path.dirname(dst), "big"), exist_ok=True); b = im.copy(); b.thumbnail((1100, 1100), Image.LANCZOS); b.save(os.path.join(os.path.dirname(dst), "big", os.path.basename(dst)), "WEBP", quality=84, method=6)
    w, h = im.size; s = min(w, h); cx, cy, k = m.get("crop") or [w / s / 2, h / s / 2, 1]
    if m.get("fit"):  # 잘리면 안 되는 그림: 크림색 바탕에 통째로
        c = Image.new("RGB", (480, 480), (251, 246, 234)); im.thumbnail((480, 480), Image.LANCZOS); c.paste(im, ((480 - im.width) // 2, (480 - im.height) // 2)); im = c
    else:
        r = s * k / 2; x = min(max(cx * s, r), w - r); y = min(max(cy * s, r), h - r)
        im = im.crop((round(x - r), round(y - r), round(x + r), round(y + r))).resize((480, 480), Image.LANCZOS)
    im.save(dst, "WEBP", quality=82, method=6); print(p)
clean = lambda t: re.sub(r"\s+", " ", re.sub(r"<[^>]*>", "", t or "")).replace("|", "/").strip()
rows = [f"| `{p}` | {m['name']} | {clean(m['by'])} | {m['lic']} | [{m['src']}]({m['page']}) |" for p, m in M.items()]
open(os.path.join(ROOT, "docs/photos.md"), "w", encoding="utf-8").write("""# 📷 주제 사진 출처

학습방 주제 「위인」 · 「꽃과 식물」 · 「동물·공룡」 · 「유명한 곳」 · 「세계 여행」의 사진은 모두 진짜 사진이고, 누구나 쓸 수 있게 허가된 것(퍼블릭 도메인 · CC0 · CC BY · CC BY-SA · 공공누리 1유형)만 써요.
이 표는 `scripts/art/photos.py`가 `scripts/art/photos.json`으로 만들어요.

- 고친 점: 정사각형으로 자르기 · 480px로 줄이기 · webp로 바꾸기(`art/people/big/`은 눌러서 크게 보는 자르지 않은 같은 사진이에요). CC BY-SA 사진은 고친 것도 같은 허가로 나누어요.
- 얼굴 사진이 없는 옛 위인 열일곱 분(세종대왕 · 이순신 · 장영실 · 신사임당 · 김유신 · 관창 · 계백 · 을지문덕 · 광개토대왕 · 선덕여왕 · 장보고 · 강감찬 · 허준 · 김홍도 · 김만덕 · 정약용 · 김정호)은 이 앱을 위해 새로 그린 상상 그림(Muse 제작)을 얼굴로 쓰고, 그분이 남긴 물건이나 그림의 진짜 사진을 카드에 함께 보여 줘요: `art/great/great-sejong.webp` · `art/great/great-yi.webp` · `art/great/great-jang.webp` · `art/great/great-shin.webp` · `art/great/great-kimys.webp` · `art/great/great-gwan.webp` · `art/great/great-gyebaek.webp` · `art/great/great-eulji.webp` · `art/great/great-gwanggae.webp` · `art/great/great-seondeok.webp` · `art/great/great-jangbo.webp` · `art/great/great-gang.webp` · `art/great/great-heojun.webp` · `art/great/great-kimhd.webp` · `art/great/great-mandeok.webp` · `art/great/great-jeong.webp` · `art/great/great-kimjh.webp` (허준 · 을지문덕은 배경의 작은 군더더기를 지웠어요)
- 옛 위인 이야기는 한국어 위키백과 문서를 읽고 새로 썼어요.
- 공룡과 공룡 시대의 이웃(`art/dinos/`)은 사진을 찍을 수 없어서, 화석 연구를 바탕으로 이 앱을 위해 새로 만든 사진 같은 그림(Muse 제작)이에요. 카드에도 그림이라고 적어 두었어요.

| 파일 | 이름 | 만든 이 | 허가 | 받은 곳 |
|---|---|---|---|---|
""" + "\n".join(rows) + "\n")
