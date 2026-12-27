"""🧑‍🚀 우주 헬멧 · 우주 부츠의 베이지색을 우주복처럼 하얀색(하늘빛 그늘)으로. 한 번만 돌려요(처음 그림은 git 기록에 있어요)
python3 scripts/art/astro_tone.py <처음 그림 폴더> → public/art/… (폴더에는 helmet.webp shop.webp boots.webp bootshop.webp)"""
import sys, numpy as np
from PIL import Image
O = {"helmet": "public/art/wear/t_helmet.webp", "shop": "public/art/items/it-shop-t_helmet.webp", "boots": "public/art/wear/s_astro.webp", "bootshop": "public/art/items/it-shop-s_astro.webp"}
for k, out in O.items():
    im = Image.open(f"{sys.argv[1]}/{k}.webp").convert("RGBA"); a = np.asarray(im).astype(float); c = a[..., :3]
    mx, mn = c.max(-1), c.min(-1); sat = (mx - mn) / np.maximum(mx, 1); warm = c[..., 0] > c[..., 2]
    # 바탕(연한 베이지 · 살구빛)만: 채도가 낮고 밝은 따뜻한 색. 별 · 달 · 고동색 외곽선 · 파란 장식은 그대로
    w = np.clip((0.40 - sat) / 0.14, 0, 1) * np.clip((mx - 150) / 50, 0, 1) * warm
    if k.startswith("boot"): w = w * 0.45
    L = np.clip((c @ [0.35, 0.5, 0.15]) / 243, 0, 1) 
    t = np.stack([255 * L ** 1.15, 255 * L ** 0.95, 255 * L ** 0.6], -1) * [0.99, 0.995, 1]
    n = c * (1 - w[..., None]) + t * w[..., None]
    Image.fromarray(np.dstack([n, a[..., 3]]).clip(0, 255).astype("uint8"), "RGBA").save(out, "WEBP", quality=92, method=6)
