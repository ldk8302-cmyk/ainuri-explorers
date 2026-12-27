"""🧸🐾 인형 · 동물 친구 그림에서 진짜 그림이 있는 자리[왼쪽, 위, 너비, 높이](0~1) → src/art/pals.ts
캐릭터 양옆에 같은 크기 · 같은 바닥으로 세울 때 써요. 새 인형 · 동물 그림을 더하면 다시 돌려요: python3 scripts/art/pals.py"""
import json, os, subprocess
from PIL import Image
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
o = {}
for k, u in json.loads(subprocess.check_output(["npx", "vite-node", "scripts/art/pals-urls.ts"], cwd=R)):
    assert u, k
    im = Image.open(R + "/public/" + u).convert("RGBA"); W, H = im.size
    x0, y0, x1, y1 = im.getchannel("A").point(lambda a: 255 if a > 40 else 0).getbbox()
    o[k] = [round(x0 / W, 3), round(y0 / H, 3), round((x1 - x0) / W, 3), round((y1 - y0) / H, 3)]
open(R + "/src/art/pals.ts", "w").write("// scripts/art/pals.py 가 만들어요. 손으로 고치지 마세요\nexport const PAL_BOX: Record<string, [number, number, number, number]> = {\n" + "".join(f"  {k}: {v},\n" for k, v in o.items()) + "};\n")
print(len(o)); [print(k, v) for k, v in o.items()]
