"""Xuất logo chốt "BS. CEO HỌC AI" (kiểu gấp giấy san hô) thành SVG chữ đã chuyển nét.

Cách chạy:  python tao-logo-final.py <Montserrat-800.ttf> <Barlow-Medium.ttf> <thư mục ra>
Cần fontTools. Hình học khớp với bản xem trước 04-ghep-phong.html (ô số 05).
"""
import sys, os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

MONT, BARLOW, OUT = sys.argv[1:4]
CAPPX = 18.2                       # chiều cao chữ hoa (đơn vị SVG)
PAD = dict(l=5, r=5, t=5, b=6)     # mép tấm quanh chữ
DX, DY = -8, 9                     # hướng + độ dày khối gấp
LS = 0.03                          # giãn chữ phần "CEO HỌC AI" (em)
SIDE, BOTTOM = '#b8233f', '#f0426a'
INK = {'': '#1d1d1f', '-nen-toi': '#f5f5f7'}


class Face:
    def __init__(self, path):
        self.f = TTFont(path)
        self.gs = self.f.getGlyphSet()
        self.cmap = self.f.getBestCmap()
        self.upm = self.f['head'].unitsPerEm
        self.cap = self.f['OS/2'].sCapHeight / self.upm
        self.size = CAPPX / self.cap       # cỡ chữ để chữ hoa cao đúng CAPPX
        self.kern = self._kern()

    def _kern(self):
        # cặp kerning dạng PairPos format 1 (đủ cho vài chữ cái hoa)
        pairs = {}
        if 'GPOS' not in self.f:
            return pairs
        for lk in self.f['GPOS'].table.LookupList.Lookup:
            for st in lk.SubTable:
                st = getattr(st, 'ExtSubTable', st)
                if getattr(st, 'Format', None) == 1 and lk.LookupType in (2, 9) and hasattr(st, 'PairSet'):
                    for g1, ps in zip(st.Coverage.glyphs, st.PairSet):
                        for r in ps.PairValueRecord:
                            v = getattr(r.Value1, 'XAdvance', 0) or 0
                            pairs.setdefault((g1, r.SecondGlyph), v)
        return pairs

    def run(self, text, x, ls=0.0):
        """trả về (danh sách path d, x kết thúc)"""
        s = self.size / self.upm
        ds, prev = [], None
        for ch in text:
            g = self.cmap[ord(ch)]
            if prev:
                x += self.kern.get((prev, g), 0) * s
            pen = SVGPathPen(self.gs)
            self.gs[g].draw(TransformPen(pen, (s, 0, 0, -s, x, 0)))
            d = pen.getCommands()
            if d:
                ds.append(d)
            x += self.gs[g].width * s + ls * self.size
            prev = g
        return ds, x


mont, bar = Face(MONT), Face(BARLOW)
d1, x = mont.run('BS.', 0)
d2, x = bar.run(' CEO HỌC AI', x, LS)
w = x - LS * bar.size                                   # bỏ phần giãn sau chữ cuối

x0, y0, x1, y1 = -PAD['l'], -CAPPX - PAD['t'], w + PAD['r'], PAD['b']
side = [(x0, y0), (x0, y1), (x0 + DX, y1 + DY), (x0 + DX, y0 + DY)]
bottom = [(x0, y1), (x1, y1), (x1 + DX, y1 + DY), (x0 + DX, y1 + DY)]
vx, vy, vw, vh = x0 + DX, y0, x1 - (x0 + DX), y1 + DY - y0
P = lambda pts: ' '.join(f'{a:.3f},{b:.3f}' for a, b in pts)

os.makedirs(OUT, exist_ok=True)
for suf, ink in INK.items():
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vx:.3f} {vy:.3f} {vw:.3f} {vh:.3f}" width="{vw*10:.0f}" height="{vh*10:.0f}">
  <title>BS. CEO HỌC AI</title>
  <polygon fill="{SIDE}" points="{P(side)}"/>
  <polygon fill="{BOTTOM}" points="{P(bottom)}"/>
  <g fill="{ink}">
    <path d="{''.join(d1)}"/>
    <path d="{''.join(d2)}"/>
  </g>
</svg>
'''
    open(os.path.join(OUT, f'bs-ceo-hoc-ai{suf}.svg'), 'w', encoding='utf-8').write(svg)
print(f'xong · khung {vw:.1f} x {vh:.1f} · tỉ lệ {vw/vh:.2f}:1')
