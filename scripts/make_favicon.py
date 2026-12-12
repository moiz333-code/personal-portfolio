from PIL import Image, ImageDraw
from pathlib import Path

root = Path(__file__).resolve().parents[1]
# Exact user-provided crop (circular avatar + green status)
src_path = Path(
    r"C:\Users\Hello\.cursor\projects\d-Cursor\assets\image-a381b288-c839-48c1-8a22-c8d285054694.png"
)
# High-res face for a sharp favicon; keep the same circular + status look
face_src = Image.open(root / "public/images/navbar-avatar.png").convert("RGBA")
ref = Image.open(src_path).convert("RGBA")

size = 256
w, h = face_src.size
side = min(w, h)
left = (w - side) // 2
top = max(0, int((h - side) * 0.12))
if top + side > h:
    top = h - side
face = face_src.crop((left, top, left + side, top + side)).resize(
    (size, size), Image.Resampling.LANCZOS
)

canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
mask = Image.new("L", (size, size), 0)
draw = ImageDraw.Draw(mask)
draw.ellipse((0, 0, size - 1, size - 1), fill=255)
canvas.paste(face, (0, 0), mask)

# Match the user reference: green online indicator top-right
dot_r = int(size * 0.125)
cx = int(size * 0.80)
cy = int(size * 0.20)
ring = ImageDraw.Draw(canvas)
ring.ellipse(
    (cx - dot_r - 5, cy - dot_r - 5, cx + dot_r + 5, cy + dot_r + 5),
    fill=(255, 255, 255, 255),
)
ring.ellipse(
    (cx - dot_r, cy - dot_r, cx + dot_r, cy + dot_r),
    fill=(34, 197, 94, 255),
)

# Also write a direct upscale of the user's exact PNG as a fallback preview
ref_sq = Image.new("RGBA", (max(ref.size), max(ref.size)), (0, 0, 0, 0))
ref_sq.paste(ref, ((ref_sq.width - ref.width) // 2, (ref_sq.height - ref.height) // 2))

out_icon = root / "app/icon.png"
out_apple = root / "app/apple-icon.png"
out_ico = root / "app/favicon.ico"
public_ico = root / "public/favicon.ico"
public_png = root / "public/favicon.png"

canvas.save(out_icon, "PNG")
canvas.save(out_apple, "PNG")
canvas.save(public_png, "PNG")

ico_sizes = [(16, 16), (32, 32), (48, 48)]
canvas.save(out_ico, format="ICO", sizes=ico_sizes)
canvas.save(public_ico, format="ICO", sizes=ico_sizes)

print("ref", ref.size, "out", canvas.size)
print("wrote", out_icon, out_ico, public_ico, public_png)
