"""Genera los iconos PWA (monograma dorado en cursiva sobre #0E1311).
Uso: python3 scripts/make-icons.py
"""
import glob
import os
from PIL import Image, ImageDraw, ImageFont

BG = (14, 19, 17)
GOLD = (216, 188, 132)
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'icons')


def find_font():
    pats = ['/usr/share/fonts/**/*Cormorant*Italic*.*tf', '/usr/share/fonts/**/DejaVuSerif-Italic.ttf',
            '/usr/share/fonts/**/*Serif*Italic*.ttf', '/usr/share/fonts/**/*Italic*.ttf']
    for p in pats:
        hits = sorted(glob.glob(p, recursive=True))
        if hits:
            return hits[0]
    raise SystemExit('No se encontró una fuente cursiva')


def make(size, safe=0.62, ring=True):
    s = size * 2  # supersample
    img = Image.new('RGB', (s, s), BG)
    d = ImageDraw.Draw(img)
    if ring:
        m = int(s * 0.1)
        d.ellipse([m, m, s - m, s - m], outline=GOLD, width=max(2, s // 100))
        m2 = int(s * 0.125)
        d.ellipse([m2, m2, s - m2, s - m2], outline=(181, 154, 102), width=max(1, s // 256))
    font = ImageFont.truetype(find_font(), int(s * safe))
    bbox = d.textbbox((0, 0), 'M', font=font)
    w, h = bbox[2] - bbox[0], bbox[3] - bbox[1]
    d.text(((s - w) / 2 - bbox[0], (s - h) / 2 - bbox[1]), 'M', font=font, fill=GOLD)
    return img.resize((size, size), Image.LANCZOS)


os.makedirs(OUT, exist_ok=True)
make(192).save(os.path.join(OUT, 'icon-192.png'))
make(512).save(os.path.join(OUT, 'icon-512.png'))
make(512, safe=0.46, ring=False).save(os.path.join(OUT, 'icon-maskable-512.png'))  # zona segura 80%
make(180, ring=False, safe=0.6).save(os.path.join(OUT, 'apple-touch-icon.png'))
print('Iconos generados en', os.path.abspath(OUT))
