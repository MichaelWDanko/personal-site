"""Build Danko Digital and its standalone desktop and web download.

Run with `uv run --with fonttools==4.63.0 --with brotli brand/source/build_type.py`.
The bundled source is the WOFF2 conversion of google/fonts ofl/manrope/Manrope[wght].ttf.
Font and derivative are distributed under the SIL OFL in fonts/OFL.txt.
"""
from copy import deepcopy
from io import BytesIO
from pathlib import Path
from unicodedata import normalize
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

from fontTools.designspaceLib import DesignSpaceDocument
from fontTools.otlLib.builder import buildStatTable
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.svgLib.path import parse_path
from fontTools.ttLib import TTFont
from fontTools.varLib import build
from fontTools.varLib.instancer import instantiateVariableFont

FONTS = Path(__file__).resolve().parents[2] / "fonts"
WEIGHTS = {
    'ExtraLight': 200, 'Light': 300, 'Normal': 400, 'Medium': 500,
    'SemiBold': 600, 'Bold': 700, 'Heavy': 800,
}
# Draw four masters, then interpolate the intermediate weights. Normal uses
# Manrope's 500 stems to keep the original heading design at CSS weight 400.
MASTERS = {'ExtraLight': 200, 'Light': 300, 'Normal': 500, 'Heavy': 800}
SITE_STYLES = ('Light', 'Normal', 'Heavy')


def initials(letter, style):
    """Draw in the original SVG's 100-unit cap height."""
    if letter == 'M':
        s, a, b, c, d = {
            'ExtraLight': (5.9, 12, 81, 12, 2.1),
            'Light': (8, 15, 78, 16, 2.8), 'Normal': (12.4, 21, 71, 24, 4), 'Heavy': (19, 27, 59, 37, 6)
        }[style]
        return f"""M0 100V0 Q{a*.72} 0 {a} 14 L53 {b} L{106-a} 14 Q{106-a*.72} 0 106 0
                   V100 H{106-s} V{c} L{53+d} 88 H{53-d} L{s} {c} V100Z"""
    if letter in 'Ww':
        s, y, r, j, k = {
            'ExtraLight': (6, 91, 3, 17, 25.5),
            'Light': (8.3, 87, 4, 21, 24), 'Normal': (13, 81, 6, 29, 22), 'Heavy': (19.5, 71, 9, 40, 19)
        }[style]
        if letter == 'w':
            s, y, r, j, k = {
                'ExtraLight': (7.8, 88, 3.8, 19.5, 23.5),
                'Light': (10.7, 84, 5, 24, 22), 'Normal': (15.6, 77, 7, 33, 21), 'Heavy': (23, 65, 10, 46, 17)
            }[style]
        return f"""M0 0 H{s} L38 {y} L{67-r} 7 H{67+r} L96 {y} L{134-s} 0 H134
                   L{134-k-3} 81 Q{134-k-6} 92 {134-k-10} 96 Q{134-k-14} 100 87 100
                   L67 {j} L47 100 Q{k+14} 100 {k+10} 96 Q{k+6} 92 {k+3} 81Z"""
    # Outer and inner curves meet the flat stem at right angles.
    s, t, x = {
        'ExtraLight': (5.9, 5.4, 84.7),
        'Light': (8, 7.4, 82.6), 'Normal': (12.4, 11.2, 78.2), 'Heavy': (19, 17, 71.5)
    }[style]
    return f"""M0 0H37 Q62 0 76.5 13.5 Q91 27 91 50 Q91 73 76.5 86.5 Q62 100 37 100 H0Z
               M{s} {t} V{100-t} H37 Q{x} {100-t} {x} 50 Q{x} {t} 37 {t}Z"""


def replace_corner(shape, index, points):
    """Replace one on-curve vertex with a quadratic corner."""
    shape.coordinates = type(shape.coordinates)(shape.coordinates[:index] + points + shape.coordinates[index+1:])
    shape.flags[index:index+1] = bytearray([1, 0, 1])
    shape.endPtsOfContours = [end + (2 if end >= index else 0) for end in shape.endPtsOfContours]


def draw(font, base, style):
    cmap, glyf = font.getBestCmap(), font['glyf']
    name = cmap[ord(base)]
    shape = deepcopy(glyf[name])
    width, left = font['hmtx'][name]
    if base in 'MWDw':
        span = {'M': 106, 'W': 134, 'w': 134, 'D': 91}[base]
        width += {'M': 100, 'W': 35, 'w': 0, 'D': 140}[base]
        right = 84 if base == 'D' else left
        pen = TTGlyphPen(None)
        parse_path(initials(base, style), pen)
        letter = pen.glyph(round=lambda x: x)
        height = 1080 if base == 'w' else 1440
        letter.coordinates.transform(((float(width-left-right)/span, 0), (0, -height/100)))
        letter.coordinates.translate((left, height))
        shape = letter
    elif base == 'a':
        # A single-storey a shares the d bowl and a short, flared right stem.
        shape = deepcopy(glyf['d'])
        shape.coordinates[-3] = (shape.coordinates[-3][0], 1080)
        shape.coordinates[-2] = (shape.coordinates[-2][0], 1080)
        width += 68
    elif base in 'Vv':
        x, _ = shape.coordinates[0]
        corner = min(116, (shape.coordinates[-1][0] - x) * .96)
        replace_corner(shape, 0, [(x+corner, 0), (x, 0), (x-57, 155)])
    elif base in 'bhklmnrt':
        # The left stem turns down at its upper right corner like the M.
        idx = {'b': 18, 'h': 26, 'k': 2, 'l': 2, 'm': 20, 'n': 26, 'r': 2, 't': 9}[base]
        x, y = shape.coordinates[idx]
        radius = (x - shape.coordinates[idx-1][0]) * .67
        replace_corner(shape, idx, [(x-radius, y), (x, y), (x, y-radius)])
    elif base == '.':
        # Keep the curved period separate from the ordinary dots in i, j,
        # questions, exclamations and other punctuation.
        x = shape.coordinates[0][0] - 87
        dx = (shape.coordinates[2][0] - shape.coordinates[0][0]) * 1.55
        dy = shape.coordinates[1][1] * 1.32
        width -= 40
        shape.coordinates[0] = (x, 0)
        shape.coordinates[2] = (x+dx, dy)
        shape.coordinates[3] = (x+dx, 0)
        replace_corner(shape, 1, [(x, dy*.12), (x+dx*.49, dy*.47), (x+dx*.64, dy)])
    return shape, width


def draw_variant(master, char, base, style):
    shape, width = draw(master, base, style)
    if base == char:
        return shape, width

    # The source uses decomposed outlines for most accented Latin letters.
    # Retain their accents while replacing the original base contours.
    cmap = master.getBestCmap()
    original = master['glyf'][cmap[ord(base)]]
    accented = master['glyf'][cmap[ord(char)]]
    size = len(original.coordinates)
    if accented.coordinates[:size] == original.coordinates[:]:
        begin, end = size, len(accented.coordinates)
    else:
        assert accented.coordinates[-size:] == original.coordinates[:], char
        begin, end = 0, len(accented.coordinates)-size
    extra = width - master['hmtx'][cmap[ord(base)]][0]
    offset = len(shape.coordinates) - begin
    for x, y in accented.coordinates[begin:end]:
        shape.coordinates.append((x + (extra if char == 'ą' else extra/2), y))
    shape.flags.extend(accented.flags[begin:end])
    shape.endPtsOfContours.extend(i+offset for i in accented.endPtsOfContours if begin <= i < end)
    shape.numberOfContours = len(shape.endPtsOfContours)
    return shape, width


def customize(font, style):
    # Some punctuation reuses the original square period as a component.
    # Resolve it before changing the standalone period.
    glyphs = font.getGlyphSet()
    outlines = font['glyf']
    for name in font.getGlyphOrder():
        glyph = outlines[name]
        if glyph.isComposite() and 'period' in glyph.getComponentNames(outlines):
            recording = DecomposingRecordingPen(glyphs)
            glyphs[name].draw(recording)
            pen = TTGlyphPen(None)
            recording.replay(pen)
            outlines[name] = pen.glyph()

    replacements = {}
    for code, name in font.getBestCmap().items():
        char = chr(code)
        base = normalize('NFD', char)[0]
        if base in 'MWDwvVabhklmnrt.' and not outlines[name].isComposite():
            replacements[name] = draw_variant(font, char, base, style)
    for name, (shape, width) in replacements.items():
        shape.coordinates.toInt()
        shape.recalcBounds(None)
        outlines[name] = shape
        font['hmtx'][name] = (width, shape.xMin)


def name_family(font, style, weight):
    names = font['name']
    del font['STAT']
    names.names = [n for n in names.names if n.nameID in (0, 13, 14)]
    postscript = 'DankoDigital-' + style
    bold = style == 'Bold'
    fields = {
        1: 'Danko Digital' if style in ('Normal', 'Bold') else 'Danko Digital ' + style,
        2: 'Bold' if bold else 'Regular',
        3: '1.000;MWD;' + postscript, 4: 'Danko Digital ' + style,
        5: 'Version 1.000', 6: postscript,
        8: 'MWD', 9: 'Based on Manrope by Mikhail Sharanda',
        10: 'A display adaptation of Manrope with lettering based on the MWD wordmark.',
        11: 'https://michaelwdanko.com/', 12: 'https://github.com/googlefonts/manrope',
        16: 'Danko Digital', 17: style,
    }
    for i, value in fields.items():
        names.setName(value, i, 3, 1, 1033)
    font['head'].fontRevision = 1.0
    font['head'].macStyle = 1 if bold else 0
    font['OS/2'].achVendID = 'MWD '
    font['OS/2'].usWeightClass = weight
    font['OS/2'].fsSelection = (1 << 7) | (1 << 5 if bold else 1 << 6)


def font_bytes(font, flavor=None):
    data = BytesIO()
    font.flavor = flavor
    font.save(data)
    return data.getvalue()


def build_family():
    source = TTFont(Path(__file__).with_name('manrope.woff2'), recalcTimestamp=False)
    design = DesignSpaceDocument()
    design.addAxisDescriptor(name='Weight', tag='wght', minimum=200, default=400, maximum=800)
    faces = {}
    for style, stem in MASTERS.items():
        weight = WEIGHTS[style]
        face = instantiateVariableFont(source, {'wght': stem})
        customize(face, style)
        name_family(face, style, weight)
        faces[style] = face
        # Interpolate the finished, integer-coordinate outlines.
        master = TTFont(BytesIO(font_bytes(face)), recalcTimestamp=False)
        design.addSourceDescriptor(name=style, font=master, location={'Weight': weight})

    for style, weight in WEIGHTS.items():
        design.addInstanceDescriptor(styleName=style, location={'Weight': weight},
                                     postScriptFontName='DankoDigital-' + style)
    variable, _, _ = build(design)
    variable['name'].setName('Normal', 2, 3, 1, 1033)
    variable['name'].setName('1.000;MWD;DankoDigital-Variable', 3, 3, 1, 1033)
    # Core Text appends the selected style to the variable font's full name.
    variable['name'].setName('Danko Digital', 4, 3, 1, 1033)
    variable['name'].setName('DankoDigital', 25, 3, 1, 1033)
    values = [dict(value=w, name=s, flags=2 if w == 400 else 0) for s, w in WEIGHTS.items()]
    buildStatTable(variable, [dict(tag='wght', name='Weight', values=values)],
                   elidedFallbackName=17, macNames=False)
    for style, weight in WEIGHTS.items():
        if style not in faces:
            face = instantiateVariableFont(variable, {'wght': weight})
            name_family(face, style, weight)
            faces[style] = face
    return faces, variable


def font_rule(stem, weight):
    return f'''@font-face {{
  font-family: "Danko Digital";
  src: url("{stem}.woff2") format("woff2");
  font-weight: {weight};
  font-display: swap;
}}
'''


def package_font(faces, variable):
    # The web stylesheets travel with the WOFF2 files and set no page styles.
    root = 'Danko-Digital'
    files = {name: (FONTS / name).read_bytes() for name in ['README.txt', 'OFL.txt']}
    rules = []
    for style, weight in WEIGHTS.items():
        stem = f'danko-digital-{style.lower()}'
        files[f'Desktop/{stem}.ttf'] = font_bytes(faces[style])
        files[f'Web/{stem}.woff2'] = font_bytes(faces[style], 'woff2')
        rules.append(font_rule(stem, weight))
        if style in SITE_STYLES:
            (FONTS / f'{stem}.ttf').write_bytes(files[f'Desktop/{stem}.ttf'])
            (FONTS / f'{stem}.woff2').write_bytes(files[f'Web/{stem}.woff2'])

    files['Web/danko-digital.css'] = '\n'.join(rules)
    files['Variable/danko-digital-variable.ttf'] = font_bytes(variable)
    files['Variable/danko-digital-variable.woff2'] = font_bytes(variable, 'woff2')
    files['Variable/danko-digital.css'] = font_rule('danko-digital-variable', '200 800')
    with ZipFile(FONTS / 'danko-digital.zip', 'w') as archive:
        for name, data in files.items():
            entry = ZipInfo(f'{root}/{name}')
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, data, compress_type=ZIP_DEFLATED)


if __name__ == '__main__':
    package_font(*build_family())
