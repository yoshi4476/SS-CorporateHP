"""写真の小さい版（AVIF・WebP）を作る。src/components/Photo.tsx が srcset で選ばせる。

next.config の images.unoptimized で Next の画像の縮小が効かず、スマホで370px幅に出す写真を1920px幅のまま送っていた
（2026-12-07 健康診断の速度で「画像の改善の余地あり」）。元の写真を差し替えたら、もう一度実行する。
使い方: python scripts/make-variants.py public/images/scene-vision.webp public/images/svc/*-1.webp
"""
import sys
from pathlib import Path

from PIL import Image

WIDTHS = (480, 680, 960, 1440)  # Photo.tsx の WIDTHS と同じ

for arg in sys.argv[1:]:
    src = Path(arg)
    im = Image.open(src).convert("RGB")
    for w in WIDTHS:
        if w > im.width:
            continue
        small = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        small.save(src.with_name(f"{src.stem}-{w}.avif"), "AVIF", quality=50, speed=4)
        small.save(src.with_name(f"{src.stem}-{w}.webp"), "WEBP", quality=75, method=6)
    print(src.name, im.size)
