from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parents[1] / "public" / "images"

jobs = [
    ("navbar-avatar.png", (176, 176), 82),
    ("about-stage.jpg", (900, 1125), 78),
    ("companies/xaibridge.png", (160, 160), 82),
    ("companies/first-idea.png", (160, 160), 82),
    ("clients/mono/partner-ar.png", (148, 224), 82),
    ("clients/mono/umt.png", (160, 160), 82),
    ("clients/mono/funded-trader-markets.png", (420, 120), 82),
    ("clients/mono/funded-roll.png", (440, 96), 82),
    ("clients/mono/global4ex.png", (412, 80), 82),
    ("clients/mono/fundedsquad.png", (408, 80), 82),
    ("dff-logo.png", (128, 128), 82),
    ("microsoft-logo.png", (128, 128), 82),
    ("uopeople-mark.png", (128, 128), 82),
]


def fit(im: Image.Image, size: tuple[int, int]) -> Image.Image:
    if im.mode in ("P", "LA"):
        im = im.convert("RGBA")
    im = im.copy()
    im.thumbnail(size, Image.Resampling.LANCZOS)
    return im


for rel, size, quality in jobs:
    path = root / rel
    if not path.exists():
        print("MISSING", rel)
        continue
    before = path.stat().st_size
    im = fit(Image.open(path), size)
    if path.suffix.lower() in {".jpg", ".jpeg"}:
        im.convert("RGB").save(path, "JPEG", quality=quality, optimize=True, progressive=True)
    else:
        if im.mode not in ("RGBA", "RGB"):
            im = im.convert("RGBA")
        im.save(path, "PNG", optimize=True)
    after = path.stat().st_size
    print(f"{rel}: {before // 1024}KB -> {after // 1024}KB size={im.size}")
