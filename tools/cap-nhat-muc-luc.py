#!/usr/bin/env python3
"""Cập nhật mục lục thư viện Hello AI Vietnam.

Đọc mọi file .md trong:
  - kho/   : Prompt, Skill & .md, Repo (ghi loại ở dòng "type:")
  - docs/  : bài Hướng dẫn
rồi ghi ra:
  - docs/index.json : mục lục web dùng để hiển thị và tìm kiếm
  - llms.txt        : danh sách để AI đọc cả thư viện

Chạy:  python3 tools/cap-nhat-muc-luc.py
Khi đã đưa web lên mạng, thêm địa chỉ web:
       python3 tools/cap-nhat-muc-luc.py https://ten-mien-cua-ban
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = (sys.argv[1].rstrip("/") if len(sys.argv) > 1 else "https://helloaivn.com")  # link tuyệt đối trong llms.txt
ORDER = ["Prompt", "Skill & .md", "Repo", "Hướng dẫn"]
LABEL = {"Hướng dẫn": "Học AI"}


def read_item(path, default_type):
    text = path.read_text(encoding="utf-8")
    meta, body = {}, text
    m = re.match(r"^---\s*\n(.*?)\n---\s*\n", text, re.S)
    if m:
        for line in m.group(1).splitlines():
            if ":" in line:
                k, v = line.split(":", 1)
                v = v.strip()
                if len(v) >= 2 and v[0] == v[-1] == '"':
                    v = v[1:-1]
                meta[k.strip()] = v
        body = text[m.end():]
    if "title" not in meta:
        h = re.search(r"^#\s+(.+)$", body, re.M)
        meta["title"] = h.group(1).strip() if h else path.stem
    item = {"id": path.stem, "file": path.relative_to(ROOT).as_posix(), "type": meta.pop("type", default_type)}
    item.update(meta)
    item["minutes"] = max(1, round(len(re.findall(r"\w+", body)) / 200))
    item["chars"] = len(body)
    for k in ("top", "bai"):
        if k in item:
            item[k] = int(item[k])
    return item


items = [read_item(p, "Hướng dẫn") for p in sorted((ROOT / "docs").rglob("*.md"))]  # gồm cả docs/<academy>/<khoá>/*.md
ids = [d["id"] for d in items]
dup = sorted({i for i in ids if ids.count(i) > 1})
if dup:
    sys.exit(f"Trùng tên file bài học (tên file phải khác nhau): {dup}")
items += [read_item(p, "Khác") for p in sorted((ROOT / "kho").glob("*.md"))]
items.sort(key=lambda d: (ORDER.index(d["type"]) if d["type"] in ORDER else 99, d.get("top", 99), d.get("academy", ""), d.get("khoa", ""), d.get("bai", 0), d["id"]))
(ROOT / "docs" / "index.json").write_text(json.dumps(items, ensure_ascii=False, indent=2), encoding="utf-8")

lines = ["# Hello AI Vietnam", "",
         "> Hãy học AI như một chủ doanh nghiệp. Hello AI Vietnam (helloaivn.com), bộ đồ nghề AI của Billion Studio: prompt, skill, file .md, repo và hướng dẫn tự học AI.", ""]
for t in ORDER + sorted({d["type"] for d in items} - set(ORDER)):
    group = [d for d in items if d["type"] == t]
    if not group:
        continue
    lines += [f"## {LABEL.get(t, t)}", ""]
    for d in group:
        url = f"{SITE}/{d['file']}" if SITE else d["file"]
        lines.append(f"- [{(d['ten'] + '. ') if d.get('ten') else ''}{d['title']}]({url}): {d.get('desc', '')}")
    lines.append("")
lines += ["## Trang trên web", "",
          f"- [Trang chủ]({SITE}/): giới thiệu, bảng xếp hạng AI thu gọn, cổng Kho AI, tin tức, lộ trình học",
          f"- [Tin tức AI]({SITE}/tin/)", f"- [Kho AI]({SITE}/kho/)", f"- [Học AI]({SITE}/lop-5/)",
          f"- [Xếp hạng AI]({SITE}/model/): điểm Artificial Analysis và Arena, cập nhật mỗi ngày",
          f"- [Dịch vụ tích hợp AI]({SITE}/ho-tro/)",
          "- Mỗi bài hoặc món trong kho có trang riêng: " + f"{SITE}/doc/<tên-file-không-đuôi>/", ""]
lines += ["## Khác", "", f"- [Bộ nâng cấp AI]({SITE + '/' if SITE else ''}bo-nang-cap.md): danh sách công cụ và lệnh cài đặt", ""]
(ROOT / "llms.txt").write_text("\n".join(lines), encoding="utf-8")

counts = {t: sum(d["type"] == t for d in items) for t in ORDER}
print(f"Đã cập nhật {len(items)} mục → docs/index.json và llms.txt  {counts}")
