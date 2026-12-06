"""Translate the eight supplied two-page designs without rasterizing their artwork.

Run with Python dependencies: reportlab, pypdf, pdfplumber, fonttools.
Source artwork: games-instructıon/game1.pdf ... game8.pdf.
Copy is maintained in game-instructions-tr.json; fonts retain their OFL licenses.
The existing response sheets and English source documents are not modified.
"""
from io import BytesIO
from pathlib import Path
import json
import shutil
import zipfile
from xml.sax.saxutils import escape

import pdfplumber
from pypdf import PdfReader, PdfWriter
from pypdf.generic import ContentStream, NameObject, TextStringObject
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont as RLFont
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle
from fontTools.ttLib import TTFont, newTable
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parents[1]
TMP = ROOT / 'tmp/pdfs'
FONT = ROOT / 'scripts/pdf-fonts'
OUT = ROOT / 'output/pdf'
TMP.mkdir(parents=True, exist_ok=True)
OUT.mkdir(parents=True, exist_ok=True)
DATA = json.loads((ROOT / 'scripts/game-instructions-tr.json').read_text())
W, H = 841.8898, 595.2756


def prepare_fonts():
    cache = TMP / 'fonts'
    cache.mkdir(exist_ok=True)
    for src, weight, name in [('Inter.ttf', 600, 'Body'), ('Inter.ttf', 700, 'Bold'),
                              ('Inter.ttf', 800, 'Extra'), ('Inter-Italic.ttf', 600, 'Italic')]:
        target = cache / (name + '.ttf')
        if not target.exists():
            f = instantiateVariableFont(TTFont(FONT / src), {'opsz': 18, 'wght': weight}, inplace=True)
            f.save(target)
        # Static instances need distinct PostScript names: ReportLab deduplicates
        # embedded faces by that name, even when registered under different aliases.
        f = TTFont(target)
        face = {'Body': 'SemiBold', 'Bold': 'Bold', 'Extra': 'ExtraBold', 'Italic': 'SemiBoldItalic'}[name]
        for record in f['name'].names:
            if record.nameID in (1, 2, 4, 6):
                value = {1: 'Inter 18pt ' + face, 2: 'Regular',
                         4: 'Inter 18pt ' + face, 6: 'Inter18pt-' + face}[record.nameID]
                record.string = value.encode(record.getEncoding())
        f.save(target)
    target = cache / 'Hand.ttf'
    if not target.exists():
        f = TTFont(FONT / 'Bristol.otf')
        glyphset = f.getGlyphSet()
        glyphs = {}
        for name in f.getGlyphOrder():
            pen = TTGlyphPen(None)
            glyphset[name].draw(Cu2QuPen(pen, max_err=0.5, reverse_direction=True))
            glyphs[name] = pen.glyph()
        del f['CFF ']
        f.sfntVersion = '\x00\x01\x00\x00'
        f['glyf'] = newTable('glyf')
        f['glyf'].glyphs = glyphs
        f['glyf'].glyphOrder = f.getGlyphOrder()
        f['loca'] = newTable('loca')
        f['maxp'] = newTable('maxp')
        f['maxp'].tableVersion = 0x10000
        for k, v in dict(maxZones=1, maxTwilightPoints=0, maxStorage=0, maxFunctionDefs=0,
                         maxInstructionDefs=0, maxStackElements=0, maxSizeOfInstructions=0,
                         maxComponentElements=0, maxComponentDepth=0).items():
            setattr(f['maxp'], k, v)
        f['post'].formatType = 2
        f['post'].extraNames = []
        f['post'].mapping = {}
        f.save(target)
    for name in ['Body', 'Bold', 'Extra', 'Italic', 'Hand']:
        path = cache / (name + '.ttf')
        cmap = TTFont(path).getBestCmap()
        assert all(ord(c) in cmap for c in 'ıİşŞğĞçÇöÖüÜâÂ'), name
        pdfmetrics.registerFont(RLFont(name, str(path)))


def strip_stream(stream, pdf, remove_bullets=False):
    cs = ContentStream(stream, pdf)
    clean = []
    in_text = False
    fills = 0
    for args, op in cs.operations:
        if op == b'BT':
            in_text = True
        elif op == b'ET':
            in_text = False
        elif not in_text and op not in (b'BMC', b'BDC', b'EMC'):
            # The first filled path is the white paper; subsequent filled paths
            # on these eight source pages are the old question-list bullets.
            if op in (b'f', b'f*'):
                fills += 1
                if remove_bullets and fills > 1:
                    op = b'n'
            clean.append((args, op))
    cs.operations = clean
    return cs


def artwork_only(page):
    page[NameObject('/Contents')] = strip_stream(page.get_contents(), page.pdf, True)
    def clean_resources(resources):
        for ref in resources.get('/XObject', {}).values():
            obj = ref.get_object()
            if obj.get('/Subtype') == '/Form':
                obj.set_data(strip_stream(obj, page.pdf).get_data())
                if '/Resources' in obj:
                    clean_resources(obj['/Resources'])
        resources.pop('/Font', None)
    clean_resources(page['/Resources'])
    page.pop('/StructParents', None)
    return page


def paragraph(value, font, size, width, leading=None, align=0):
    p = Paragraph(escape(value), ParagraphStyle('p', fontName=font, fontSize=size,
                  leading=leading or size * 1.12, alignment=align, textColor='#000000'))
    _, height = p.wrap(width, 1000)
    return p, height


def fitted_text(c, text, x, top, width, height, font, size, min_size=11, align=0, centered=False):
    while True:
        p, actual = paragraph(text, font, size, width, align=align)
        if actual <= height:
            break
        size -= .25
        assert size >= min_size, (text, size, height)
    offset = (height - actual) / 2 if centered else 0
    p.drawOn(c, x, H - top - offset - actual)
    return size


def layout_body(rows, size, gap):
    result = []
    total = 0
    for kind, text in rows:
        font = {'p': 'Body', 'b': 'Extra', 'li': 'Italic'}[kind]
        indent = 17 if kind == 'li' else 0
        p, height = paragraph(text, font, size, 366 - indent, size * 1.09)
        after = 1.8 if kind == 'li' else gap
        result.append((p, height, indent, after))
        total += height + after
    return result, total


def create_game(i, item):
    source = ROOT / f'games-instructıon/game{i}.pdf'
    with pdfplumber.open(source) as doc:
        box = next(c for c in doc.pages[1].curves if c['width'] > 250)
    original = PdfReader(source)
    writer = PdfWriter()
    sizes = {}
    for pi in range(2):
        page = artwork_only(original.pages[pi])
        stream = BytesIO()
        c = canvas.Canvas(stream, pagesize=(W, H))
        if pi == 0:
            sizes['cover'] = fitted_text(c, item['question'], 475, 262, 342, 58, 'Extra', 13,
                                         min_size=12, centered=True)
        else:
            c.setFont('Hand', 30)
            c.drawCentredString(215, H - 102, f'{i:02}')
            size = 22.2
            while any(pdfmetrics.stringWidth(line, 'Bold', size) + 1.5 * (len(line)-1) > 352
                      for line in item['titleLines']):
                size -= .25
            c.saveState()
            for li, line in enumerate(item['titleLines']):
                text = c.beginText()
                width = pdfmetrics.stringWidth(line, 'Bold', size) + 1.5 * (len(line)-1)
                text.setTextOrigin(215 - width/2, H - 145 - li*25)
                text.setFont('Bold', size)
                text.setCharSpace(1.5)
                text.textOut(line)
                c.drawText(text)
            c.restoreState()
            title_bottom = 149 + (len(item['titleLines'])-1)*25
            qtop = max(title_bottom + 30, 210)
            sizes['question'] = fitted_text(c, item['question'], 51, qtop, 338,
                box['top'] - 24 - qtop, 'Hand', 30, min_size=22, centered=True)
            x = box['x0'] + 13
            width = box['width'] - 26
            size = 14
            while True:
                pars = [paragraph(t, 'Body', size, width) for t in item['intro']]
                used = sum(h for p, h in pars) + (len(pars)-1)*9
                if used <= box['height'] - 22:
                    break
                size -= .25
                assert size >= 11.5, (i, 'intro', used)
            y = H - box['top'] - 10
            for p, height in pars:
                y -= height
                p.drawOn(c, x, y)
                y -= 9
            sizes['intro'] = size
            fitted_text(c, item['tag'], 43, 560, 350, 24, 'Hand', 10.2, min_size=8.5, align=1)
            heading_top = 67 if i == 1 else 22
            fitted_text(c, 'nasıl oynanır?', 455, heading_top, 366, 30, 'Extra', 21)
            body_top = 114 if i == 1 else 62
            size, gap = 13, 9
            layout, used = layout_body(item['body'], size, gap)
            while used > 576 - body_top:
                if gap > 5:
                    gap -= .5
                else:
                    size -= .25
                layout, used = layout_body(item['body'], size, gap)
                assert size >= 11.5, (i, 'body', used)
            sizes['body'] = size
            y = H - body_top
            for p, height, indent, after in layout:
                if indent:
                    c.circle(462, y - size*.56, 1.6, stroke=0, fill=1)
                y -= height
                p.drawOn(c, 455 + indent, y)
                y -= after
            assert y >= H - 576
        c.showPage()
        c.save()
        page.merge_page(PdfReader(stream).pages[0])
        writer.add_page(page)
    writer.add_metadata({'/Title': item['title'] + ' - Oyun yönergeleri',
                         '/Author': 'Cripping Space', '/Subject': 'Türkçe oyun yönergeleri'})
    writer.root_object[NameObject('/Lang')] = TextStringObject('tr-TR')
    target = OUT / f'game-{i:02}-instructions-TR.pdf'
    writer.write(target)
    check = PdfReader(target)
    assert len(check.pages) == 2
    full_text = '\n'.join(p.extract_text() for p in check.pages)
    assert 'nasıl oynanır?' in full_text
    assert 'how to play' not in full_text
    assert '\ufffd' not in full_text
    # Existing site links already point here.
    site_target = ROOT / f'downloads/turkish/game-{i:02}-instructions.pdf'
    backup = TMP / 'previous-turkish-instructions'
    backup.mkdir(exist_ok=True)
    if site_target.exists() and not (backup / site_target.name).exists():
        shutil.copy2(site_target, backup / site_target.name)
    shutil.copy2(target, site_target)
    print(f'Game {i:02}: {sizes}')
    return target


if __name__ == '__main__':
    prepare_fonts()
    files = [create_game(i, item) for i, item in enumerate(DATA, 1)]
    with zipfile.ZipFile(OUT / 'turkce-oyun-yonergeleri.zip', 'w', zipfile.ZIP_DEFLATED) as bundle:
        for f in files:
            bundle.write(f, f.name)
    combined = PdfWriter()
    for f in files:
        combined.append(f)
    combined.add_metadata({'/Title': 'Cripping Space - Türkçe Oyun Yönergeleri', '/Author': 'Cripping Space'})
    combined.root_object[NameObject('/Lang')] = TextStringObject('tr-TR')
    combined.write(OUT / 'turkce-oyun-yonergeleri-tumu.pdf')
