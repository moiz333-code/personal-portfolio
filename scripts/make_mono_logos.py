from pathlib import Path
from PIL import Image

src_dir = Path(__file__).resolve().parents[1] / "public" / "images" / "clients"
out_dir = src_dir / "mono"
out_dir.mkdir(exist_ok=True)

black_bg = [
    "funded-trader-markets.png",
    "global4ex.png",
    "funded-roll.png",
    "fundedsquad.png",
]
light_bg = [
    "umt.png",
    "partner-ar.png",
]

TARGET = (140, 140, 140)


def to_grey_on_transparent(img: Image.Image, mode: str) -> Image.Image:
    img = img.convert("RGBA")
    pixels = img.load()
    w, h = img.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = pixels[x, y]
            if a < 8:
                pixels[x, y] = (0, 0, 0, 0)
                continue
            lum = 0.299 * r + 0.587 * g + 0.114 * b
            if mode == "black":
                if lum < 28:
                    pixels[x, y] = (0, 0, 0, 0)
                else:
                    alpha = min(255, int((lum - 28) / (255 - 28) * 255))
                    pixels[x, y] = (*TARGET, 0 if alpha < 40 else alpha)
            else:
                if lum > 240 and a > 200:
                    pixels[x, y] = (0, 0, 0, 0)
                else:
                    strength = max(0.0, min(1.0, (240 - lum) / 240))
                    alpha = int(max(a, 180) * (0.35 + 0.65 * strength))
                    pixels[x, y] = (*TARGET, alpha)
    return img


for name in black_bg:
    out = to_grey_on_transparent(Image.open(src_dir / name), "black")
    bbox = out.getbbox()
    if bbox:
        out = out.crop(bbox)
    out.save(out_dir / name)
    print("saved", name, out.size)

for name in light_bg:
    out = to_grey_on_transparent(Image.open(src_dir / name), "light")
    bbox = out.getbbox()
    if bbox:
        out = out.crop(bbox)
    out.save(out_dir / name)
    print("saved", name, out.size)

print("done")
