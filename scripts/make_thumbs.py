"""Generate gallery thumbnails for assets/photos/ into assets/photos/thumbs/.

Runs in CI before `jekyll build`. Locally it is optional: photos.html falls
back to the full image when a thumbnail is missing.

    python scripts/make_thumbs.py
"""
from pathlib import Path

from PIL import Image, ImageOps

SRC = Path(__file__).resolve().parent.parent / "assets" / "photos"
OUT = SRC / "thumbs"
EXTS = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"}
MAX_SIDE = 640

OUT.mkdir(exist_ok=True)
for src in sorted(SRC.iterdir()):
    if not src.is_file() or src.suffix.lower() not in EXTS:
        continue
    dst = OUT / f"{src.stem}.jpg"
    if dst.exists() and dst.stat().st_mtime >= src.stat().st_mtime:
        continue
    with Image.open(src) as im:
        im = ImageOps.exif_transpose(im).convert("RGB")
        im.thumbnail((MAX_SIDE, MAX_SIDE))
        im.save(dst, "JPEG", quality=80, optimize=True, progressive=True)
    print(f"{src.name} -> thumbs/{dst.name}")
