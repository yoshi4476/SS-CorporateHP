"""システム開発の2つの書式（要件の整理シート・見積もりの確認表）の PDF を、サイトのページから作る。
ページ（src/lib/sysdevDocs.ts）が正本。中身を直したら、組み立てて配ったうえでこれを回し直す。

使い方: python scripts/make-sysdev-docs.py http://127.0.0.1:8861
  （out/ を配っている URL。public/docs/ に書き出す）
"""
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

BASE = sys.argv[1].rstrip("/")
DOCS = Path(__file__).resolve().parent.parent / "public" / "docs"
PAGES = {
    "/tools/sysdev-sheet/": "sysdev-youken-sheet.pdf",
    "/tools/sysdev-estimate/": "sysdev-mitsumori-kakunin.pdf",
}
# 書式の枠だけを残し、角丸・影を外して紙に合わせる（会社ごとの欄はページの print: の指定で出る）
PRINT_CSS = """
html, body { background: #fff !important; height: auto !important; min-height: 0 !important; padding: 0 !important; margin: 0 !important; }
[data-print-area] { border: 0 !important; box-shadow: none !important; border-radius: 0 !important; padding: 0 !important; margin: 0 !important; }
.break-inside-avoid { break-inside: avoid; }
"""

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 900, "height": 1200})
    for path, name in PAGES.items():
        pg.goto(BASE + path, wait_until="networkidle")
        pg.evaluate("""() => {
          const a = document.querySelector('[data-print-area]');
          document.body.replaceChildren(a);
        }""")
        pg.add_style_tag(content=PRINT_CSS)
        out = DOCS / name
        pg.pdf(path=str(out), format="A4", print_background=True, margin={"top": "16mm", "bottom": "16mm", "left": "15mm", "right": "15mm"})
        print(name, out.stat().st_size, "bytes")
    b.close()
