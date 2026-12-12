from PIL import Image, ImageDraw
from pathlib import Path

root = Path(__file__).resolve().parents[1]
src = Image.open(root / "public/images/navbar-avatar.png").convert("RGBA")
print("src", src.size)

size = 256
w, h = src.size
side = min(w, h)
left = (w - side) // 2
top = max(0, int((h - side) * 0.12))
if top + side > h:
    top = h - side
face = src.crop((left, top, left + side, top + side)).resize(
    (size, size), Image.Resampling.LANCZOS
)

canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
mask = Image.new("L", (size, size), 0)
draw = ImageDraw.Draw(mask)
draw.ellipse((0, 0, size - 1, size - 1), fill=255)
canvas.paste(face, (0, 0), mask)

dot_r = int(size * 0.12)
cx = int(size * 0.82)
cy = int(size * 0.18)
ring = ImageDraw.Draw(canvas)
ring.ellipse(
    (cx - dot_r - 4, cy - dot_r - 4, cx + dot_r + 4, cy + dot_r + 4),
    fill=(255, 255, 255, 255),
)
ring.ellipse(
    (cx - dot_r, cy - dot_r, cx + dot_r, cy + dot_r),
    fill=(34, 197, 94, 255),
)

out_icon = root / "app/icon.png"
out_apple = root / "app/apple-icon.png"
canvas.save(out_icon, "PNG")
canvas.save(out_apple, "PNG")
print("wrote", out_icon, out_apple, canvas.size)
