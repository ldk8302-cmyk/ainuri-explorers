"""앱 아이콘: python3 -I scripts/art/app_icon.py → public/icons/*.png
첫 화면 그림(저녁 하늘의 큰 별 · 누리)으로 만들어요. 작은 크기에서도 보이게 누리를 크게 넣어요."""
from pathlib import Path
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps
ROOT = Path(__file__).resolve().parents[2]; ART = ROOT / "public/art/start"; N = 1024
def make(k: float, nx: float, ny: float, nw: float, crop: tuple):
    """k: 전체 여백 비율(maskable 은 조금 작게), nx·ny: 누리 가운데, nw: 누리 너비"""
    x, y, w = crop
    sky = ImageOps.mirror(Image.open(ART / "st-tall.webp").convert("RGB").crop((x, y, x + w, y + w))).resize((N, N), Image.LANCZOS)  # 뒤집어서 별을 왼쪽 위로
    a = np.asarray(sky).astype(float); yy, xx = np.mgrid[0:N, 0:N] / N
    # 누리 뒤에 따뜻한 빛
    g = np.exp(-(((xx - nx) ** 2 + (yy - ny) ** 2) / 0.10))[..., None] * 0.42
    a = a * (1 - g) + np.array([255, 214, 150]) * g
    im = Image.fromarray(a.clip(0, 255).astype("uint8")).convert("RGBA")
    nu = Image.open(ART / "st-nuri.webp").convert("RGBA"); t = int(N * nw * k); nu = nu.resize((t, t * nu.height // nu.width), Image.LANCZOS)
    p = (int(N * (.5 + (nx - .5) * k)) - nu.width // 2, int(N * (.5 + (ny - .5) * k)) - nu.height // 2)
    al = Image.new("L", (N, N)); al.paste(nu.getchannel("A"), p)
    halo = al.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(16)).point(lambda v: int(v * .75))
    im.paste((255, 240, 200, 255), (0, 0), halo)
    sh = Image.new("L", (N, N)); sh.paste(nu.getchannel("A"), (p[0] + 4, p[1] + 14)); sh = sh.filter(ImageFilter.GaussianBlur(12)).point(lambda v: int(v * .4))
    im.paste((40, 30, 110, 255), (0, 0), sh)
    im.paste(nu, p, nu)
    return im.convert("RGB")
NIGHT = (0x1d, 0x21, 0x60)  # manifest 의 background_color · 앱이 열릴 때 휴대폰이 보여 주는 화면의 배경
def melt(im):
    """가장자리가 밤하늘 색으로 스며들어, 앱이 열릴 때 네모 테두리 없이 누리만 떠 보여요(바탕화면에서는 거의 잘려 나가는 자리)"""
    y, x = np.mgrid[0:N, 0:N] / N * 2 - 1
    m = np.clip((0.99 - np.sqrt(x * x + y * y)) / 0.24, 0, 1); m = (m * m * (3 - 2 * m))[..., None]
    return Image.fromarray((np.asarray(im) * m + np.array(NIGHT) * (1 - m)).astype("uint8"))
def rounded(im):
    m = Image.new("L", (N, N)); ImageDraw.Draw(m).rounded_rectangle((0, 0, N - 1, N - 1), int(N * .23), fill=255); im = im.convert("RGBA"); im.putalpha(m); return im
if __name__ == "__main__":
    OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "public/icons"
    full, mask = make(1, .57, .73, 1.12, (530, 232, 460)), make(.84, .57, .73, 1.12, (570, 192, 460))  # maskable: 동그랗게 잘려도 얼굴 · 별이 남게
    for name, im, px in (("icon-192", rounded(full), 192), ("icon-512", rounded(full), 512), ("apple-touch-icon", full, 180), ("maskable-512", melt(mask), 512)):
        im.resize((px, px), Image.LANCZOS).save(OUT / f"{name}.png", optimize=True)
    full.resize((64, 64), Image.LANCZOS).save(OUT / "favicon.png", optimize=True)
