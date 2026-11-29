"""Builds the PowerPoint from the recorded clips.

    python tools/make_pptx.py <clips folder> <deck.pptx>

One slide per lesson screen. The slide shows the question; every click plays the next step as a video clip
that covers the slide and rests on its last frame (the technique of the PEEG 741 deck). tools/animate.ps1
then adds the click animations, the fades between slides and the sections.
"""
import glob
import io
import json
import os
import sys

from PIL import Image
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.util import Inches, Pt

clips, out = os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2])
W, H = 13.333, 7.5
INK, BLUE, GREEN, BG, PANEL, LINE = '101D3D', '1450C4', '08744F', 'F2F5FB', 'FFFFFF', 'CDD6EA'

man = []
for f in sorted(glob.glob(os.path.join(clips, 'manifest_*.json'))):
    man += json.load(io.open(f, encoding='utf-8'))
man.sort(key=lambda r: (r['s'], r['k']))

# the poster of a clip is see-through, so until the clip starts the step before it stays visible
poster = os.path.join(clips, '_clear.png')
Image.new('RGBA', (32, 18), (0, 0, 0, 0)).save(poster)

prs = Presentation()
prs.slide_width, prs.slide_height = Inches(W), Inches(H)
blank = prs.slide_layouts[6]


def bg(slide, colour=BG):
    f = slide.background.fill
    f.solid()
    f.fore_color.rgb = RGBColor.from_string(colour)


def text(slide, x, y, w, h, s, size, bold=False, colour=INK, font='Segoe UI'):
    tb = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
    r = tf.paragraphs[0].add_run()
    r.text = s
    r.font.size, r.font.bold, r.font.name = Pt(size), bold, font
    r.font.color.rgb = RGBColor.from_string(colour)
    return tb


# ---- slide 1: title
s = prs.slides.add_slide(blank)
bg(s)
nq = sum(1 for r in man if r['h'].startswith('Q'))
text(s, 0.9, 1.15, 11.5, 0.5, 'GRADE 11 MATHS  ·  FINAL EXAM REVISION', 20, True, BLUE)
text(s, 0.9, 1.8, 11.5, 2.2, 'Every revision question, solved one step at a time', 54, True)
text(s, 0.9, 4.35, 11.2, 1.0, 'All three revision sheets are here: %d questions. Each slide is one question, or one short idea that opens a topic.' % nq, 24)
card = s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.9), Inches(5.35), Inches(11.5), Inches(1.35))
card.adjustments[0] = 0.18
card.fill.solid()
card.fill.fore_color.rgb = RGBColor.from_string(PANEL)
card.line.color.rgb = RGBColor.from_string(LINE)
text(s, 1.2, 5.52, 11.0, 0.45, 'How to use it', 20, True, GREEN)
text(s, 1.2, 5.98, 11.0, 0.6, 'Start the slide show (press F5). Read the question and try it on paper. Then click: each click shows the next step.', 20)

# ---- slide 2: contents (filled in once the slide numbers are known)
toc = prs.slides.add_slide(blank)
bg(toc)
text(toc, 0.6, 0.55, 11.5, 0.8, 'Topics', 40, True)
text(toc, 0.6, 1.3, 11.5, 0.4, 'In the slide show, click a topic to jump to it.', 18)

sections, first_of = [], {}
for r in man:
    s = prs.slides.add_slide(blank)
    bg(s)
    idx = len(prs.slides)
    if r['sec'] not in first_of:
        first_of[r['sec']] = (idx, s)
        sections.append({'first': idx, 'name': r['sec']})
    pic = s.shapes.add_picture(os.path.join(clips, r['id'] + '_s00.png'), 0, 0, Inches(W), Inches(H))
    pic.name = 'base'
    for k, c in enumerate(r['clips'], 1):
        mv = s.shapes.add_movie(os.path.join(clips, c), 0, 0, Inches(W), Inches(H), poster_frame_image=poster, mime_type='video/mp4')
        mv.name = 'vd%02d_%03d' % (k, k)
    s.notes_slide.notes_text_frame.text = r['head'] + '\n' + r['note']

# contents entries: one linked row per topic; Sheets 1 and 2 on the left, Sheet 3 on the right
names = list(first_of)
left = [n for n in names if not n.startswith('Sheet 3')]
right = [n for n in names if n.startswith('Sheet 3')]
for col, group in enumerate((left, right)):
    for i, name in enumerate(group):
        idx, target = first_of[name]
        count = sum(1 for r in man if r['sec'] == name and r['h'].startswith('Q'))
        tb = text(toc, 0.6 + col * 7.0, 1.95 + i * 0.35, 6.0, 0.33, name, 14, True, BLUE)
        tb.text_frame.word_wrap = False
        tb.click_action.target_slide = target
        r2 = tb.text_frame.paragraphs[0].add_run()
        r2.text = '   %d questions' % count
        r2.font.size, r2.font.name = Pt(12), 'Segoe UI'
        r2.font.color.rgb = RGBColor.from_string(INK)

prs.save(out)
json.dump(sections, io.open(os.path.splitext(out)[0] + '.sections.json', 'w', encoding='utf-8'))
print('slides', len(prs.slides), ' clips', sum(len(r['clips']) for r in man), ' size %.1f MB' % (os.path.getsize(out) / 1e6))
