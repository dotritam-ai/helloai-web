"""Xuất logo THU GỌN "BS." cùng kiểu gấp giấy san hô với logo chốt "BS. CEO HỌC AI".

Dùng cho: biểu tượng tab trình duyệt (favicon), thanh trái của web, ảnh đại diện.
Cách chạy:  python tao-logo-gon.py <Montserrat-800.ttf> <thư mục ra>
Cần fontTools. Cùng cỡ chữ, mép tấm, hướng gấp và màu với tao-logo-final.py.

Xuất ra:
  bs-gon[-nen-toi].svg        chỉ "BS." + khối gấp, nền trong suốt
  bs-gon-vuong[-nen-toi].svg  đặt giữa khung vuông (favicon, thanh trái)
  bs-gon-avatar.svg           khung vuông nền trắng phủ kín (ảnh đại diện mạng xã hội)
"""
import sys, os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

MONT, OUT = sys.argv[1:3]
CAPPX = 18.2
PAD = dict(l=5, r=5, t=5, b=6)
DX, DY = -8, 9
SIDE, BOTTOM = '#b8233f', '#f0426a'
INK = {'': '#1d1d1f', '-nen-toi': '#f5f5f7'}

f = TTFont(MONT)
gs, cmap, upm = f.getGlyphSet(), f.getBestCmap(), f['head'].unitsPerEm
size = CAPPX / (f['OS/2'].sCapHeight / upm)
s = size / upm
ds, x = [], 0.0
for ch in 'BS.':
    g = cmap[ord(ch)]
    pen = SVGPathPen(gs)
    gs[g].draw(TransformPen(pen, (s, 0, 0, -s, x, 0)))
    ds.append(pen.getCommands())
    x += gs[g].width * s
# bỏ khoảng trắng bên phải dấu chấm để tấm ôm sát chữ
dot = gs[cmap[ord('.')]]
from fontTools.pens.boundsPen import BoundsPen
bp = BoundsPen(gs); dot.draw(bp)
w = x - (dot.width - bp.bounds[2]) * s

x0, y0, x1, y1 = -PAD['l'], -CAPPX - PAD['t'], w + PAD['r'], PAD['b']
side = [(x0, y0), (x0, y1), (x0 + DX, y1 + DY), (x0 + DX, y0 + DY)]
bottom = [(x0, y1), (x1, y1), (x1 + DX, y1 + DY), (x0 + DX, y1 + DY)]
bx, by, bw, bh = x0 + DX, y0, x1 - (x0 + DX), y1 + DY - y0      # khung bao toàn bộ
P = lambda pts: ' '.join(f'{a:.3f},{b:.3f}' for a, b in pts)
body = lambda ink: (f'<polygon fill="{SIDE}" points="{P(side)}"/>'
                    f'<polygon fill="{BOTTOM}" points="{P(bottom)}"/>'
                    f'<path fill="{ink}" d="{"".join(ds)}"/>')

os.makedirs(OUT, exist_ok=True)
def save(name, vb, px, inner):
    open(os.path.join(OUT, name), 'w', encoding='utf-8').write(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" width="{px[0]}" height="{px[1]}"><title>BS.</title>{inner}</svg>\n')

side_len = max(bw, bh) * 1.02                                   # khung vuông có lề
cx, cy = bx + bw / 2, by + bh / 2
sq = f'{cx - side_len/2:.3f} {cy - side_len/2:.3f} {side_len:.3f} {side_len:.3f}'
for suf, ink in INK.items():
    save(f'bs-gon{suf}.svg', f'{bx:.3f} {by:.3f} {bw:.3f} {bh:.3f}', (round(bw*20), round(bh*20)), body(ink))
    save(f'bs-gon-vuong{suf}.svg', sq, (512, 512), body(ink))
av = max(bw, bh) * 1.38
save('bs-gon-avatar.svg', f'{cx - av/2:.3f} {cy - av/2:.3f} {av:.3f} {av:.3f}', (1024, 1024),
     f'<rect x="{cx - av/2:.3f}" y="{cy - av/2:.3f}" width="{av:.3f}" height="{av:.3f}" fill="#ffffff"/>' + body(INK['']))
print(f'xong · "BS." {bw:.1f} x {bh:.1f}')
