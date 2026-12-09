#!/usr/bin/env python3
"""Mục lục bài CHUYÊN GIA (09/12/2026): đọc bai-chuyen-gia/*.md, ghi bai-chuyen-gia/index.json cho web.

Mỗi bài một file .md, đầu file khai:
  title, mo-ta, nguoi, vai-tro, loai (Bài viết · Video · Podcast · Diễn đàn), nguon, link, ngay (ngày của bài gốc),
  dang (ngày Hello AI đăng, dạng 2026-12-09, dùng để xếp bài mới lên đầu), anh, ghi-cong (ghi công ảnh).
Thân bài theo thứ tự Tâm chốt 09/12/2026:  ## Chi tiết  →  ## Gom gọn ý  (phần Nguồn web tự thêm từ phần khai).
Thiếu link hoặc ngày thì công cụ báo lỗi: mục này khách quan, không có nguồn thì chưa đăng.

Chạy:  python3 tools/cap-nhat-chuyen-gia.py     (lịch "Sinh trang tĩnh" trên GitHub cũng tự chạy)
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIR = ROOT / "bai-chuyen-gia"
CAN = ["title", "nguoi", "link", "ngay", "dang"]


def read(p):
    t = p.read_text(encoding="utf-8").replace("\r", "")
    m = re.match(r"^---\s*\n(.*?)\n---\s*\n", t, re.S)
    meta = {}
    for line in (m.group(1).splitlines() if m else []):
        if ":" in line:
            k, v = line.split(":", 1)
            meta[k.strip()] = v.strip().strip('"')
    body = t[m.end():] if m else t
    meta.update(id=p.stem, file=p.relative_to(ROOT).as_posix(), minutes=max(1, round(len(re.findall(r"\w+", body)) / 200)))
    return meta


items = [read(p) for p in sorted(DIR.glob("*.md"))]
bad = {d["id"]: [k for k in CAN if not d.get(k)] for d in items}
bad = {k: v for k, v in bad.items() if v}
if bad:
    sys.exit(f"Bài chuyên gia thiếu phần khai bắt buộc: {bad}")
def src_date(s):   # "02/04/2025" hoặc "01/2026" → "2025-04-02" / "2026-01-00", để xếp các bài đăng cùng ngày
    p = [x for x in re.split(r"\D+", s or "") if x]
    return f"{p[-1]}-{p[-2].zfill(2)}-{p[0].zfill(2) if len(p) > 2 else '00'}" if len(p) >= 2 else ""


items.sort(key=lambda d: (d["dang"], src_date(d.get("ngay")), d["id"]), reverse=True)   # bài đăng mới nhất lên đầu; cùng ngày đăng thì bài gốc mới hơn lên trước
(DIR / "index.json").write_text(json.dumps(items, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"Chuyên gia: {len(items)} bài → bai-chuyen-gia/index.json")
