"""Contact sheets of the final picture of every recorded screen, to look over the slide layouts.

    python tools/sheets.py <clips folder> <out folder>
"""
import glob
import io
import json
import os
import sys

from PIL import Image

clips, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
man = []
for f in sorted(glob.glob(os.path.join(clips, 'manifest_*.json'))):
    man += json.load(io.open(f, encoding='utf-8'))
man.sort(key=lambda r: (r['s'], r['k']))
COLS, ROWS, TW = 3, 3, 640
TH = TW * 9 // 16
for n in range(0, len(man), COLS * ROWS):
    sheet = Image.new('RGB', (COLS * TW, ROWS * TH), 'white')
    for i, r in enumerate(man[n:n + COLS * ROWS]):
        im = Image.open(os.path.join(clips, r['id'] + '_final.png')).convert('RGB').resize((TW, TH), Image.LANCZOS)
        sheet.paste(im, ((i % COLS) * TW, (i // COLS) * TH))
    sheet.save(os.path.join(out, 'sheet_%02d.png' % (n // (COLS * ROWS) + 1)))
print(len(man), 'screens;', 'smallest fonts:', sorted((r['fit']['f'], r['id']) for r in man)[:12])
print('do not fit:', [r['id'] for r in man if r['fit'].get('over')])
