#!/usr/bin/env python3
"""
Tự cập nhật số liệu Xếp hạng AI trong model-ai.md (làm 05/12/2026).

Hai nguồn, cả hai đều cho phép lấy tự động và đều yêu cầu ghi nguồn (web đã ghi):
  1. Arena: bộ dữ liệu bảng xếp hạng đăng công khai trên Hugging Face
     (lmarena-ai/leaderboard-dataset, giấy phép CC BY 4.0), bản "text_style_control",
     mục "overall" (khớp số trên arena.ai/leaderboard/text). Không cần mã khoá.
  2. Artificial Analysis: API miễn phí /api/v2/language/models/free.
     Cần mã khoá: đặt biến môi trường AA_API_KEY. Không có mã khoá thì giữ nguyên phần này.

Ô nào nguồn tự động không cung cấp (giá mỗi việc của Arena; thời gian mỗi việc và ngữ cảnh
của Artificial Analysis ở gói miễn phí) thì giữ số cũ nếu model đó đã có trong file, không thì để trống.

Chạy tay:   python3 tools/cap-nhat-xep-hang.py
Có mã khoá: AA_API_KEY=xxxx python3 tools/cap-nhat-xep-hang.py
Chỉ xem, không ghi file: thêm --thu
Chỉ dùng thư viện có sẵn của Python, không cần cài thêm gì.
"""
import datetime as dt
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FILE = ROOT / "model-ai.md"
TOP = 30          # số dòng mỗi nguồn
MIN_ROWS = 10     # lấy được ít hơn số này thì coi là lỗi, không ghi đè file
UA = {"User-Agent": "hello-ai-leaderboard-updater/1.0"}

ORG_NAME = {  # tên hãng trong bộ dữ liệu Arena viết thường, đổi lại cho đẹp
    "google": "Google", "anthropic": "Anthropic", "openai": "OpenAI", "meta": "Meta", "xai": "xAI",
    "deepseek": "DeepSeek", "alibaba": "Alibaba", "moonshot": "Kimi", "moonshotai": "Kimi", "kimi": "Kimi",
    "zhipu": "Z AI", "z.ai": "Z AI", "zai": "Z AI", "minimax": "MiniMax", "xiaomi": "Xiaomi", "tencent": "Tencent",
    "baidu": "Baidu", "mistral": "Mistral", "amazon": "Amazon", "stepfun": "StepFun", "nvidia": "NVIDIA",
}


def get_json(url, headers=None):
    req = urllib.request.Request(url, headers={**UA, **(headers or {})})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read().decode("utf-8"))


def fmt_num(v, nd=2):
    if v is None or v == "":
        return ""
    s = f"{float(v):.{nd}f}"
    return s.rstrip("0").rstrip(".") if "." in s and nd > 2 else s


# ---------- đọc file hiện tại ----------
def read_file():
    src = FILE.read_text(encoding="utf-8")
    head, rest = src.split("## Arena", 1)
    arena_txt, aa_txt = rest.split("## Artificial Analysis", 1)

    def rows(txt):
        return [[c.strip() for c in m.group(1).split("|")] for m in re.finditer(r"^\s*-\s+(.+)$", txt, re.M)]

    def meta(txt, k):
        m = re.search(rf"^{k}:\s*(.+)$", txt, re.M)
        return m.group(1).strip() if m else ""

    return {
        "head": head,
        "arena": {"rows": rows(arena_txt), "nguon": meta(arena_txt, "nguon"), "ngay": meta(arena_txt, "ngay"), "tong": meta(arena_txt, "tong")},
        "aa": {"rows": rows(aa_txt), "nguon": meta(aa_txt, "nguon"), "ngay": meta(aa_txt, "ngay"), "tong": meta(aa_txt, "tong")},
    }


# ---------- Arena (Hugging Face) ----------
def fetch_arena(old_rows):
    base = "https://datasets-server.huggingface.co/rows"
    q = {"dataset": "lmarena-ai/leaderboard-dataset", "config": "text_style_control", "split": "latest"}
    overall, offset = [], 0
    while offset < 3000:  # mục "overall" nằm ở đầu; dừng khi đã sang mục khác
        d = get_json(base + "?" + urllib.parse.urlencode({**q, "offset": offset, "length": 100}))
        rows = [r["row"] for r in d.get("rows", [])]
        if not rows:
            break
        overall += [r for r in rows if r.get("category") == "overall"]
        if any(r.get("category") != "overall" for r in rows) and overall:
            break
        offset += 100
    overall.sort(key=lambda r: (r.get("rank") or 9999, -(r.get("rating") or 0)))
    old_cost = {r[1]: (r[4] if len(r) > 4 else "") for r in old_rows}
    out = []
    for r in overall[:TOP]:
        name = r["model_name"]
        org = ORG_NAME.get((r.get("organization") or "").lower(), (r.get("organization") or "").title())
        out.append([str(int(r["rank"])), name, org, str(round(r["rating"])), old_cost.get(name, "")])
    date = ""
    if overall and overall[0].get("leaderboard_publish_date"):
        y, m, dd = overall[0]["leaderboard_publish_date"][:10].split("-")
        date = f"{dd}/{m}/{y}"
    return out, date, len(overall)


# ---------- Artificial Analysis (API miễn phí) ----------
def fetch_aa(key, old_rows):
    url = "https://artificialanalysis.ai/api/v2/language/models/free"
    models, page, version = [], 1, ""
    while page <= 20:
        try:
            d = get_json(f"{url}?page={page}", {"x-api-key": key})
        except urllib.error.HTTPError as e:
            body = e.read().decode("utf-8", "replace")[:300]
            raise RuntimeError(f"máy chủ trả lỗi {e.code}: {body}")
        if isinstance(d, list):
            d = {"data": d}
        version = version or d.get("intelligence_index_version", "")
        batch = d.get("data") or []
        if page == 1 and "--thu" in sys.argv:
            print("[xem thử] khoá cấp 1 của phản hồi:", sorted(d.keys()))
            if batch:
                def shape(o, depth=0):
                    if isinstance(o, dict) and depth < 3:
                        return {k: shape(v, depth + 1) for k, v in o.items()}
                    return type(o).__name__
                print("[xem thử] cấu trúc 1 model:", json.dumps(shape(batch[0]), ensure_ascii=False)[:2500])
        models += batch
        if not (d.get("pagination") or {}).get("has_more"):
            break
        page += 1

    def idx(m):
        return ((m.get("evaluations") or {}).get("artificial_analysis_intelligence_index"))

    # API ghi mỗi mức suy nghĩ thành một dòng: "Claude Fable 5.2 (Max, Default Fallback)", "(Xhigh)"...
    # Trang web của AA chỉ hiện một dòng mỗi model, nên giữ mức điểm cao nhất và viết tên như trang web:
    # "Claude Fable 5.2 Max". Chữ "Default Fallback" bỏ đi; chữ khác mức suy nghĩ (vd "Full") giữ lại.
    EFFORT = {"max", "xhigh", "high", "medium", "low", "minimal", "none"}

    def tidy(name):
        m = re.match(r"^(.*?)\s*\(([^)]*)\)\s*$", name)
        if not m:
            return name, name
        base = m.group(1).strip()
        tags = [t.strip() for t in m.group(2).split(",") if t.strip() and not re.search(r"default|fallback", t, re.I)]
        key = " ".join([base] + [t for t in tags if t.lower() not in EFFORT])
        return " ".join([base] + tags), key

    models = [m for m in models if idx(m) is not None]
    order = ["max", "xhigh", "high", "medium", "low", "minimal", "none"]

    def effort(m):  # cùng điểm thì ưu tiên mức suy nghĩ cao hơn
        tags = (re.search(r"\(([^)]*)\)", m.get("name") or "") or [None, ""])[1].lower()
        return min([order.index(t.strip()) for t in tags.split(",") if t.strip() in order] or [9])

    models.sort(key=lambda m: (-idx(m), effort(m)))
    seen, uniq = set(), []
    for m in models:
        shown, key = tidy(m.get("name") or m.get("slug") or "")
        if key.lower() in seen:
            continue
        seen.add(key.lower())
        m["_shown"] = shown
        uniq.append(m)
    # API có cả model đời cũ (GPT-6 Astra bên cạnh GPT-6.2 Astra); trang web chỉ hiện bản đang dùng.
    # Cùng hãng, cùng dòng (tên bỏ số phiên bản) thì chỉ giữ bản ra mắt sau cùng.
    def family(m):
        return ((m.get("model_creator") or {}).get("name", ""), re.sub(r"\d+(\.\d+)*", "#", re.sub(r"\s*\(.*$", "", m.get("name") or "")).lower())
    newest = {}
    for m in uniq:
        f = family(m)
        if f not in newest or (m.get("release_date") or "") > (newest[f].get("release_date") or ""):
            newest[f] = m
    models = [m for m in uniq if newest[family(m)] is m]
    if "--thu" in sys.argv:
        for m in models[:40]:
            p = m.get("performance") or {}
            v3 = m.get("performance_v3")
            print("[xem thử]", m["_shown"], "|", m.get("release_date"), "| ttft", p.get("median_time_to_first_token_seconds"),
                  "| ttfat", p.get("median_time_to_first_answer_token_seconds"), "| e2e", p.get("median_end_to_end_response_time_seconds"),
                  "| v3", json.dumps(v3)[:200] if v3 else None)
    old = {r[0]: r for r in old_rows}
    out = []
    for m in models[:TOP]:
        name = m["_shown"]
        org = (m.get("model_creator") or {}).get("name", "")
        cost = (((m.get("artificial_analysis_intelligence_index_cost") or {}).get("cost_per_task") or {}).get("total_cost"))
        perf = m.get("performance_v3") or {}
        ttft = perf.get("mean_time_to_first_token_seconds")
        prev = old.get(name, [])
        time_ = prev[4] if len(prev) > 4 else ""   # gói miễn phí không có "thời gian mỗi việc": giữ số cũ
        ctx = prev[6] if len(prev) > 6 else ""     # gói miễn phí không có "ngữ cảnh": giữ số cũ
        out.append([name, org, str(round(idx(m))), fmt_num(cost), time_, fmt_num(ttft), ctx])
    return out, version


# ---------- ghi file ----------
def write_file(cur, arena, aa):
    today = dt.datetime.now(dt.timezone(dt.timedelta(hours=7))).strftime("%d/%m/%Y")
    head = re.sub(r"^updated:.*$", f"updated: {today}", cur["head"], count=1, flags=re.M)

    def block(title, s, rows):
        lines = [f"## {title}", "", f"nguon: {s['nguon']}", f"ngay: {s['ngay']}", f"tong: {s['tong']}", ""]
        lines += ["- " + " | ".join(r) for r in rows]
        return "\n".join(lines) + "\n"

    text = head + block("Arena", arena["meta"], arena["rows"]) + "\n" + block("Artificial Analysis", aa["meta"], aa["rows"])
    return text


def main():
    dry = "--thu" in sys.argv
    cur = read_file()
    report = []

    arena = {"meta": dict(cur["arena"]), "rows": cur["arena"]["rows"]}
    try:
        rows, date, n = fetch_arena(cur["arena"]["rows"])
        if len(rows) < MIN_ROWS:
            raise RuntimeError(f"chỉ lấy được {len(rows)} dòng")
        arena["rows"] = rows
        arena["meta"]["ngay"] = date or arena["meta"]["ngay"]
        arena["meta"]["tong"] = f"{n} model · dữ liệu công khai của Arena trên Hugging Face (CC BY 4.0)"
        report.append(f"Arena: {len(rows)} dòng, số liệu ngày {arena['meta']['ngay']}")
    except Exception as e:
        report.append(f"Arena: LỖI, giữ số cũ ({e})")

    aa = {"meta": dict(cur["aa"]), "rows": cur["aa"]["rows"]}
    key = os.environ.get("AA_API_KEY", "").strip()
    if not key:
        report.append("Artificial Analysis: chưa có AA_API_KEY, giữ số cũ")
    else:
        try:
            rows, version = fetch_aa(key, cur["aa"]["rows"])
            if len(rows) < MIN_ROWS:
                raise RuntimeError(f"chỉ lấy được {len(rows)} dòng")
            aa["rows"] = rows
            aa["meta"]["ngay"] = dt.datetime.now(dt.timezone(dt.timedelta(hours=7))).strftime("%d/%m/%Y")
            if version:
                aa["meta"]["tong"] = f"Intelligence Index v{version}"
            report.append(f"Artificial Analysis: {len(rows)} dòng")
        except Exception as e:
            report.append(f"Artificial Analysis: LỖI, giữ số cũ ({e})")

    new = write_file(cur, arena, aa)
    old = FILE.read_text(encoding="utf-8")
    print("\n".join(report))
    if re.sub(r"^updated:.*$", "", new, flags=re.M) == re.sub(r"^updated:.*$", "", old, flags=re.M):
        print("Không có số liệu mới, không ghi file.")
        return
    if dry:
        print("\n--- bản xem thử (không ghi file) ---\n" + new)
        return
    FILE.write_text(new, encoding="utf-8")
    print(f"Đã ghi {FILE.name}.")


if __name__ == "__main__":
    main()
