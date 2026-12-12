from PIL import Image, ImageDraw
from pathlib import Path

root = Path(__file__).resolve().parents[1]
src = Image.open(root / "public/images/navbar-avatar.png").convert("RGBA")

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
out_ico = root / "app/favicon.ico"
public_ico = root / "public/favicon.ico"

canvas.save(out_icon, "PNG")
canvas.save(out_apple, "PNG")

# Multi-size ICO — browsers still request /favicon.ico first
ico_sizes = [(16, 16), (32, 32), (48, 48)]
canvas.save(
    out_ico,
    format="ICO",
    sizes=ico_sizes,
)
public_ico.parent.mkdir(parents=True, exist_ok=True)
canvas.save(
    public_ico,
    format="ICO",
    sizes=ico_sizes,
)

print("wrote", out_icon.name, out_apple.name, out_ico.name, public_ico)
print("favicon.ico bytes", out_ico.stat().st_size)
