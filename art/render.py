"""Render the artwork to images/*.jpg with headless Edge.  Usage: python render.py [name ...]"""
import importlib, os, pathlib, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
HERE = pathlib.Path(__file__).parent; OUT = HERE.parent / "images"
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
ALL = {}
for m in ("places", "scenes"):
    if (HERE / f"{m}.py").exists(): ALL.update(importlib.import_module(m).ALL)
def job(n, tmp):
    a = ALL[n](); html, png = tmp / f"{n}.html", tmp / f"{n}.png"
    html.write_text(f'<!DOCTYPE html><meta charset="utf-8"><style>*{{margin:0}}body{{background:#000;overflow:hidden}}svg{{display:block}}</style>{a.svg()}', encoding="utf-8")
    k = 2 if a.w <= 600 else 1.5 if a.w <= 900 else 1.2
    subprocess.run([EDGE, "--headless=new", "--disable-gpu", "--hide-scrollbars", f"--user-data-dir={tmp/('p'+n)}", f"--force-device-scale-factor={k}", f"--window-size={a.w},{a.h}", f"--screenshot={png}", html.as_uri()], capture_output=True, timeout=40)
    im = Image.open(png).convert("RGB")
    if a.w <= 600: im = im.resize((900, 1200), Image.LANCZOS)
    im.save(OUT / f"{n}.jpg", quality=84, optimize=True, progressive=True); return n, im.size
if __name__ == "__main__":
    names = sys.argv[1:] or list(ALL)
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as t, ThreadPoolExecutor(4) as ex:
        svgs = list(ex.map(lambda n: job(n, pathlib.Path(t)), names)); print(*svgs)
