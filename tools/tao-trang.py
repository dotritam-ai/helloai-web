#!/usr/bin/env python3
"""Sinh file HTML thật cho từng trang con của Hello AI Vietnam (đường dẫn thật, từ 05/12/2026).

Web vẫn là một trang (app.js vẽ mọi thứ), nhưng mỗi đường dẫn như /tin/, /kho/, /doc/<id>/ có sẵn một
file <đường dẫn>/index.html: chép từ index.html, đổi tiêu đề, mô tả, canonical, og:url, và kèm phần chữ
của trang (class "ssr") để Google, Bing, Zalo, Facebook đọc được mà không cần chạy JavaScript.

Chạy lại sau khi sửa index.html, thêm/sửa bài trong docs/ hoặc kho/, đổi hoc-ai.json, tin-hot.md...
(GitHub Action "Sinh trang tĩnh" tự chạy khi đẩy code lên main.)

    python3 tools/tao-trang.py

Cũng ghi lại sitemap.xml. File sinh ra có dòng ghi chú "TỰ SINH", đừng sửa tay.
"""
import html, json, re, shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://helloaivn.com"
BRAND = "Hello AI Vietnam"
MARK = "<!-- TỰ SINH bởi tools/tao-trang.py từ index.html. Đừng sửa tay: sửa index.html hoặc nội dung .md rồi chạy lại công cụ. -->"
E = lambda s: html.escape(str(s or ""), quote=True)


# ---------- markdown đơn giản → HTML (đủ cho phần chữ máy tìm kiếm đọc) ----------
def inline(t):
    t = E(t)
    t = re.sub(r"`([^`]+)`", r"<code>\1</code>", t)
    t = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", t)
    t = re.sub(r"(?<!\*)\*([^*\s][^*]*)\*(?!\*)", r"<i>\1</i>", t)
    def link(m):
        txt, url = m.group(1), m.group(2)
        if url.startswith("#/"):
            url = path_of(url)
        return f'<a href="{url}">{txt}</a>'
    return re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", link, t)


def md(text):
    text = re.sub(r"^---\s*\n.*?\n---\s*\n", "", text.replace("\r", ""), flags=re.S)
    text = re.sub(r"<!--.*?-->", "", text, flags=re.S)
    out, para, lst, code, table = [], [], None, None, []
    ui_block = False

    def flush():
        nonlocal para, lst, table
        if para:
            out.append("<p>" + inline(" ".join(para)) + "</p>"); para = []
        if lst:
            tag = lst[0]; out.append(f"<{tag}>" + "".join(f"<li>{inline(x)}</li>" for x in lst[1]) + f"</{tag}>"); lst = None
        if table:
            rows = [r for r in table if not re.match(r"^\|?\s*:?-{2,}", r)]
            cells = lambda r: [c.strip() for c in r.strip().strip("|").split("|")]
            out.append("<table>" + "".join("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in cells(r)) + "</tr>" for r in rows) + "</table>"); table = []

    for line in text.split("\n"):
        if code is not None:
            if line.startswith("```"):
                if not ui_block: out.append("<pre><code>" + E("\n".join(code)) + "</code></pre>")
                code = None
            else:
                code.append(line)
            continue
        if line.startswith("```"):
            flush(); code = []; ui_block = line[3:].strip().lower().startswith("ui "); continue
        if not line.strip():
            flush(); continue
        m = re.match(r"^(#{1,4})\s+(.+)", line)
        if m:
            flush(); n = len(m.group(1))
            out.append(f'<h2 class="t">{inline(m.group(2))}</h2>' if n == 1 else f"<h{n}>{inline(m.group(2))}</h{n}>"); continue
        if line.lstrip().startswith("|"):
            if para or lst: flush()
            table.append(line); continue
        m = re.match(r"^\s*(?:[-*]|(\d+)\.)\s+(.+)", line)
        if m:
            if para or table: flush()
            tag = "ol" if m.group(1) else "ul"
            if not lst or lst[0] != tag:
                flush(); lst = (tag, [])
            lst[1].append(m.group(2)); continue
        if line.startswith(">"):
            flush(); out.append("<blockquote>" + inline(line.lstrip("> ")) + "</blockquote>"); continue
        if lst or table: flush()
        para.append(line.strip())
    flush()
    return "\n".join(out)


def path_of(h):
    p = h.lstrip("#").rstrip("/")
    return p + "/" if p else "/"


def strip_meta(t):
    return re.sub(r"^---\s*\n.*?\n---\s*\n", "", t.replace("\r", ""), flags=re.S)


# ---------- dữ liệu ----------
TEMPLATE = (ROOT / "index.html").read_text(encoding="utf-8")
assert '<div id="app"></div>' in TEMPLATE, 'index.html phải có <div id="app"></div>'
ITEMS = json.loads((ROOT / "docs" / "index.json").read_text(encoding="utf-8"))
ACS = json.loads((ROOT / "hoc-ai.json").read_text(encoding="utf-8"))
TOOLS = [d for d in ITEMS if d["type"] != "Hướng dẫn"]
LESSONS = [d for d in ITEMS if d["type"] == "Hướng dẫn"]
KHO_KEYS = {"prompt": "Prompt", "skill": "Skill & .md", "repo": "Repo"}
ac_of = lambda d: d.get("academy") or "buoc-0"
name_of = lambda d: (d["ten"] + ". " if d.get("ten") else "") + d["title"]


def links(items):
    return "<ul>" + "".join(f'<li><a href="/doc/{E(d["id"])}/">{E(name_of(d))}</a>{(": " + E(d["desc"])) if d.get("desc") else ""}</li>' for d in items) + "</ul>"


PAGES = []  # (đường dẫn, tiêu đề tab, mô tả, html phần chữ, loại og)


def add(path, title, desc, body, kind="website"):
    PAGES.append((path, title, re.sub(r"\s+", " ", desc).strip(), body, kind))


# Chuyên gia (thay mục Tin tức từ 06/12/2026; đường dẫn vẫn là /tin/)
experts = []
for line in re.sub(r"<!--.*?-->", "", strip_meta((ROOT / "chuyen-gia.md").read_text(encoding="utf-8")), flags=re.S).split("\n"):
    if line.startswith("- ") and "|" in line:
        c = [x.strip() for x in line[2:].split("|")]
        if len(c) >= 4:
            experts.append(c + [""] * 7)
# Bài chuyên gia (09/12/2026): bai-chuyen-gia/*.md, mục lục bai-chuyen-gia/index.json (tools/cap-nhat-chuyen-gia.py). Mỗi bài một trang /tin/<id>/.
_cg_idx = ROOT / "bai-chuyen-gia" / "index.json"
CG = json.loads(_cg_idx.read_text(encoding="utf-8")) if _cg_idx.exists() else []
add("/tin/", f"Góc nhìn chuyên gia · {BRAND}", "Bài viết, video và chia sẻ của chuyên gia AI về cách dùng AI, mẹo dùng AI và tương lai AI. Hello AI Vietnam thuật lại dễ hiểu, kèm tên người nói, ngày và link bài gốc.",
    "<h1>Góc nhìn chuyên gia về AI</h1><ul>" + "".join(f'<li><a href="/tin/{E(d["id"])}/">{E(d["title"])}</a>: {E(d.get("mo-ta", ""))}</li>' for d in CG)
    + "".join(f"<li><b>{E(c[0])}</b> ({E(c[2])}). {E(c[3])}{(' Nguồn: ' + E(c[4])) if c[4] else ''}</li>" for c in experts) + "</ul>")
for d in CG:
    _b = md((ROOT / d["file"]).read_text(encoding="utf-8"))
    _src = f'<p>Nguồn: {E(d.get("loai", ""))} · {E(d.get("nguon", ""))} · {E(d.get("ngay", ""))} · <a href="{E(d["link"])}">bài gốc</a></p>'
    add(f"/tin/{d['id']}/", f"{d['title']} · {BRAND}", d.get("mo-ta") or d["title"],
        f"<h1>{E(d['title'])}</h1><p>{E(d.get('nguoi', ''))}, {E(d.get('vai-tro', ''))}</p>{_b}{_src}" + '<p><a href="/tin/">← Góc nhìn chuyên gia</a></p>', "article")

# AI ứng dụng (09/12/2026, trước là "Tối ưu AI" ở /toi-uu/; link cũ do 404.html + app.js chuyển sang /ung-dung/)
UNG = json.loads((ROOT / "ung-dung" / "index.json").read_text(encoding="utf-8"))
UNG_OLD = [("giu-luot", "Trò chuyện càng dài, AI càng tốn lượt"), ("hoi-ro", "Hỏi rõ ngay câu đầu, đỡ phải gõ lại"), ("email", "Viết email trong 3 phút"),
           ("tom-tat", "Tài liệu dài, nắm ý trong 5 phút"), ("bang-tinh", "Hỏi bảng tính bằng lời thường")]
_ng = []
for d in UNG:
    if d["nganh"] not in _ng: _ng.append(d["nganh"])
add("/ung-dung/", f"AI ứng dụng theo phòng ban · {BRAND}",
    "AI ứng dụng cho Hành chính, Kế toán, Nhân sự, Marketing, Sales: những việc nhỏ AI làm được ngay, có hình động giải thích, cách làm từng bước và prompt mẫu.",
    "<h1>AI ứng dụng theo phòng ban</h1>" + "".join(
        f"<h2>{E(n)}</h2><ul>" + "".join(f'<li><a href="/ung-dung/{E(d["id"])}/">{E(d["title"])}</a>: {E(d.get("gain", ""))}</li>' for d in UNG if d["nganh"] == n) + "</ul>" for n in _ng)
    + "<h2>Mẹo dùng AI chung</h2><ul>" + "".join(f'<li><a href="/ung-dung/{_id}/">{E(_t)}</a></li>' for _id, _t in UNG_OLD) + "</ul>")
for d in UNG:
    body = re.sub(r'^<h2 class="t">.*?</h2>\n?', "", md((ROOT / d["file"]).read_text(encoding="utf-8")), count=1)
    add(f"/ung-dung/{d['id']}/", f"{d['title']} · AI ứng dụng · {BRAND}", d.get("desc") or d["title"],
        f"<h1>{E(d['title'])}</h1><p>{E(d['nganh'])} · {E(d.get('gain', ''))}</p>{body}" + '<p><a href="/ung-dung/">← AI ứng dụng</a></p>', "article")
for _id, _t in UNG_OLD:
    add(f"/ung-dung/{_id}/", f"{_t} · AI ứng dụng · {BRAND}", f"{_t}. Mẹo dùng AI trong chuyên mục AI ứng dụng của Hello AI Vietnam, giải thích bằng sơ đồ bấm được.", f"<h1>{E(_t)}</h1>", "article")

# Kho AI
add("/kho/", f"Kho AI · {BRAND}", f"Kho AI của Hello AI Vietnam: {len(TOOLS)} món prompt, skill, file .md và repo AI miễn phí, giải thích dễ hiểu, sao chép là dùng.",
    "<h1>Kho AI, cài một lần, dùng mãi</h1>" + "".join(f"<h2>{E(t)}</h2>" + links([d for d in TOOLS if d['type'] == t]) for t in KHO_KEYS.values()))
for k, t in KHO_KEYS.items():
    L = [d for d in TOOLS if d["type"] == t]
    add(f"/kho/{k}/", f"{t} · Kho AI · {BRAND}", f"{len(L)} món {t} trong Kho AI của Hello AI Vietnam, giải thích dễ hiểu cho người mới.", f"<h1>{E(t)} · Kho AI</h1>" + links(L))
add("/bo-nang-cap/", f"Bộ nâng cấp AI · {BRAND}", "Bộ nâng cấp AI: chọn món, web tạo sẵn lệnh cài ChatGPT, Claude, Python, Node.js và các công cụ AI cho cả máy Mac và Windows.",
    "<h1>Bộ nâng cấp AI</h1>" + md("\n".join(
        (f"- **{l[2:].split('|')[0].strip(' *')}.** {l.split('|')[1].strip()}" if l.startswith("- ") and "|" in l else l)
        for l in (ROOT / "bo-nang-cap.md").read_text(encoding="utf-8").split("\n"))))

# Học AI
def ac_lessons(a):
    return sorted([d for d in LESSONS if ac_of(d) == a["id"]], key=lambda d: ([c["id"] for c in a.get("courses", [])].index(d.get("khoa")) if d.get("khoa") in [c["id"] for c in a.get("courses", [])] else 99, d.get("bai", 0)))


live = [a for a in ACS if not a.get("soon") and ac_lessons(a)]
add("/lop-5/", f"Học AI · {BRAND}", "Học AI từ số 0 bằng tiếng Việt: lộ trình AI từ bước 0, Claude Academy, ChatGPT Academy, Gemini, viết dễ hiểu cho chủ doanh nghiệp.",
    "<h1>Học AI, đi tới đâu sáng tới đó</h1><ul>" + "".join(f'<li><a href="/hoc/{E(a["id"])}/">{E(a["name"])}</a>: {E(a.get("desc", ""))} ({len(ac_lessons(a))} bài)</li>' for a in live) + "</ul>")
for a in live:
    L = ac_lessons(a)
    body = f"<h1>{E(a['name'])}</h1><p>{E(a.get('desc', ''))}</p>"
    if a.get("by"): body += f"<p>{E(a['by'])}</p>"
    courses = a.get("courses") or [{"id": None, "name": ""}]
    for c in courses:
        CL = [d for d in L if (c["id"] is None or d.get("khoa") == c["id"])]
        if CL:
            body += (f"<h2>{E(c['name'])}</h2>" if c.get("name") else "") + (f"<p>{E(c['desc'])}</p>" if c.get("desc") else "") + links(CL)
    if a.get("src"):
        body += f'<p>{"Tài liệu tham khảo" if a.get("own") else "Khoá gốc"}: <a href="{E(a["src"])}">{E(a.get("srcName") or a["src"])}</a></p>'
    add(f"/hoc/{a['id']}/", f"{a['name']} · {BRAND}", a.get("desc") or f"{a['name']}: học AI bằng tiếng Việt.", body)

# Xếp hạng AI, Dịch vụ
add("/model/", f"Xếp hạng AI · {BRAND}", "Xếp hạng model AI cập nhật mỗi ngày: điểm trí tuệ Artificial Analysis, điểm người dùng bình chọn Arena, giá mỗi việc của Claude, ChatGPT, Gemini...",
    "<h1>Xếp hạng AI, ai đang dẫn đầu</h1>" + md((ROOT / "model-ai.md").read_text(encoding="utf-8")))
add("/ho-tro/", f"Dịch vụ tích hợp AI · {BRAND}", "Hello AI Vietnam tích hợp AI cho doanh nghiệp, tổ chức và cá nhân: cài đặt ChatGPT, Claude, dựng quy trình video AI, tự động hoá, làm web.",
    re.sub(r'<h2 class="t">(.*?)</h2>', r"<h1>\1</h1>", md((ROOT / "ho-tro.md").read_text(encoding="utf-8")), count=1))

add("/chinh-sach-bao-mat/", f"Chính sách bảo mật · {BRAND}", "Hello AI Vietnam thu thập gì và dùng để làm gì: không có form, đếm lượt xem ẩn danh bằng Google Analytics, liên hệ Billion Studio qua Zalo.",
    re.sub(r'<h2 class="t">(.*?)</h2>', r"<h1>\1</h1>", md((ROOT / "chinh-sach-bao-mat.md").read_text(encoding="utf-8")), count=1))

# Từng bài / từng món
for d in ITEMS:
    src = ROOT / d["file"]
    body = md(src.read_text(encoding="utf-8"))
    head = f"<h1>{E(name_of(d))}</h1>" + (f"<p>{E(d['desc'])}</p>" if d.get("desc") else "")
    body = re.sub(r'^<h2 class="t">.*?</h2>\n?', "", body, count=1)  # bỏ "# Tiêu đề" trùng với h1
    if d["type"] == "Hướng dẫn":
        a = next((x for x in ACS if x["id"] == ac_of(d)), None)
        if a:
            body += f'<p><a href="/hoc/{E(a["id"])}/">← {E(a["name"])}</a></p>'
    else:
        body += '<p><a href="/kho/">← Kho AI</a></p>'
    add(f"/doc/{d['id']}/", f"{name_of(d)} · {BRAND}", d.get("desc") or name_of(d), head + body, "article")


# ---------- ghi file ----------
def page_html(path, title, desc, body, kind):
    url = SITE + path
    s = TEMPLATE
    sub = lambda pat, rep: re.sub(pat, lambda m: rep, s, count=1)
    s = sub(r"<title>.*?</title>", f"<title>{E(title)}</title>")
    s = sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{E(desc)}">')
    s = sub(r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{url}">')
    s = sub(r'<meta property="og:type" content="[^"]*">', f'<meta property="og:type" content="{kind}">')
    s = sub(r'<meta property="og:url" content="[^"]*">', f'<meta property="og:url" content="{url}">')
    s = sub(r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{E(title)}">')
    s = sub(r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{E(desc)}">')
    s = sub(r'<meta name="twitter:title" content="[^"]*">', f'<meta name="twitter:title" content="{E(title)}">')
    s = sub(r'<meta name="twitter:description" content="[^"]*">', f'<meta name="twitter:description" content="{E(desc)}">')
    s = s.replace("<head>", "<head>\n" + MARK, 1)
    s = s.replace('<div id="app"></div>', f'<div id="app"><div class="ssr">{body}</div></div>', 1)
    return s


# xoá trang sinh cũ không còn dùng (chỉ xoá index.html có dấu TỰ SINH)
keep = {p for p, *_ in PAGES}
for f in ROOT.glob("**/index.html"):
    rel = "/" + f.parent.relative_to(ROOT).as_posix() + "/"
    if rel == "/./" or rel.startswith("/_ban-sao") or rel.startswith("/.git"):
        continue
    if rel not in keep and MARK in f.read_text(encoding="utf-8", errors="ignore"):
        f.unlink()
        try:
            f.parent.rmdir()
        except OSError:
            pass

for path, title, desc, body, kind in PAGES:
    out = ROOT / path.strip("/") / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(page_html(path, title, desc, body, kind), encoding="utf-8")

order = lambda p: (0 if p == "/" else 1 if p.count("/") == 2 else 2 if not p.startswith("/doc/") else 3, p)
urls = ["/"] + sorted(keep, key=order)
pri = lambda p: "1.0" if p == "/" else "0.8" if p.count("/") == 2 else "0.6"
sm = ['<?xml version="1.0" encoding="UTF-8"?>',
      "<!-- TỰ SINH bởi tools/tao-trang.py. Mỗi trang con có đường dẫn thật (/tin/, /kho/, /doc/<id>/...). -->",
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
for p in urls:
    sm.append(f"  <url><loc>{SITE}{p}</loc><priority>{pri(p)}</priority></url>")
sm.append("</urlset>")
(ROOT / "sitemap.xml").write_text("\n".join(sm) + "\n", encoding="utf-8")
print(f"Đã sinh {len(PAGES)} trang + sitemap.xml ({len(urls)} đường dẫn)")
