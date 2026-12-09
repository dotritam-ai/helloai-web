#!/usr/bin/env python3
"""Cắt ảnh chân dung chuyên gia thành ảnh vuông rõ mặt (09/12/2026).

Vì sao: ảnh gốc là ảnh dọc, web từng nhét vào khung ngang 16:9 nên mất đầu, mất trán.
Giờ mọi khung ảnh chuyên gia trên web đều VUÔNG, và ảnh được cắt sẵn ở đây nên trình duyệt không phải tự cắt.

Cách dùng khi thêm chuyên gia mới:
  1. Lưu ảnh gốc (giấy phép tự do, Wikimedia Commons) vào anh-chuyen-gia/goc/<ten>.jpg
  2. Thêm một dòng vào MAT bên dưới: tâm đầu (x, y) và chiều cao đầu, tính theo tỉ lệ ảnh gốc (0 đến 1).
     Đầu = từ đỉnh tóc tới cằm.
  3. Chạy:  python3 tools/cat-anh-chuyen-gia.py
     Ảnh vuông ghi ra anh-chuyen-gia/<ten>.jpg (đây là file web dùng).
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / "anh-chuyen-gia" / "goc", ROOT / "anh-chuyen-gia"
SIZE = 480          # cạnh ảnh vuông xuất ra (px)
HEAD = 0.52         # đầu chiếm khoảng 52% chiều cao khung
EYE = 0.40          # tâm đầu nằm ở 40% từ trên xuống (chừa khoảng trống phía trên đầu)

# tên file: (tâm x, tâm y, chiều cao đầu) theo tỉ lệ ảnh gốc
MAT = {
    "andrej-karpathy": (0.47, 0.175, 0.17),
    "andrew-ng": (0.47, 0.17, 0.26),
    "cassie-kozyrkov": (0.44, 0.34, 0.52),
    "demis-hassabis": (0.475, 0.175, 0.19),
    "jensen-huang": (0.45, 0.31, 0.62),
    "reid-hoffman": (0.44, 0.255, 0.35),
    "dario-amodei": (0.40, 0.26, 0.30),
    "sam-altman": (0.117, 0.385, 0.11),   # ảnh chụp chung với Thủ tướng Nhật, Altman ngồi bên trái
}

for name, (cx, cy, hh) in MAT.items():
    src = SRC / f"{name}.jpg"
    if not src.exists():
        print("thiếu ảnh gốc:", src); continue
    im = Image.open(src).convert("RGB")
    W, H = im.size
    side = min(W, H, hh * H / HEAD)
    x = min(max(cx * W - side / 2, 0), W - side)
    y = min(max(cy * H - side * EYE, 0), H - side)
    out = im.crop((round(x), round(y), round(x + side), round(y + side))).resize((SIZE, SIZE), Image.LANCZOS)
    out.save(OUT / f"{name}.jpg", quality=86, optimize=True, progressive=True)
    print(f"{name}: cắt {round(side)}px vuông từ ảnh {W}x{H}")
