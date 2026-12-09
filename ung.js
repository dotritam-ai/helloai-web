/* Hello AI · motion cho chuyên mục AI ỨNG DỤNG (09/12/2026)
   Trong file bài (ung-dung/*.md) viết một khối, ví dụ:
     ```ui ung-ghi-am
     title: Họp giao ban thứ Hai
     noi: Chị Lan: Tuần này chốt báo giá | Anh Minh: Thứ Tư tôi gửi
     tom: Chốt báo giá khách ABC | Xe giao hàng đổi lịch
     viec: Anh Minh: gửi báo giá, Thứ Tư | Chị Lan: gọi nhà xe, Thứ Năm
     caption: Ghi âm cuộc họp, AI chép lời rồi tự soạn biên bản
     ```
   Danh sách ngăn bằng dấu "|", các ô trong một dòng ngăn bằng ";". Kiểu có sẵn: xem object K bên dưới.
   Cách chạy: mỗi phần tử có data-s="k" sẽ hiện ở bước k (class "on"). Cứ ~0,85 giây sang bước sau, hết thì giữ khung cuối 3 giây rồi chạy lại.
   Chỉ chạy khi khung đang nằm trong màn hình. Người bật "giảm chuyển động" thấy ngay khung cuối. CSS ở ung.css. */
(function () {
  "use strict";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const parse = (body) => { const o = {}; let k = null;
    String(body || "").split("\n").forEach((ln) => { const m = ln.match(/^([a-z-]+)\s*:\s?(.*)$/i);
      if (m) { k = m[1].toLowerCase(); o[k] = m[2]; } else if (k && ln.trim()) o[k] += " | " + ln.trim(); });
    return o; };
  const list = (s) => String(s || "").split(/\s*\|\s*/).map((x) => x.trim()).filter(Boolean);
  const cells = (s) => String(s || "").split(/\s*;\s*/);
  const kv = (s) => { const i = s.indexOf("="); return i < 0 ? ["", s] : [s.slice(0, i).trim(), s.slice(i + 1).trim()]; };
  const S = (k) => ` data-s="${k}"`;
  const AI = (k) => `<span class="ug-ai"${S(k)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></svg></span>`;
  const arrow = '<span class="ug-arw" aria-hidden="true"></span>';
  const win = (title, inner, cls) => `<div class="ug-win${cls ? " " + cls : ""}"><div class="ug-bar"><i></i><i></i><i></i><b>${esc(title)}</b></div><div class="ug-body">${inner}</div></div>`;
  const ic = { ok: "✓", lech: "≠", thieu: "?", loi: "✕", canh: "!" };

  /* Mỗi kiểu trả về [html bên trong, số bước] */
  const K = {
    // Biên bản họp: lời nói → AI → tóm tắt + việc cần làm
    "ghi-am": (o) => { let s = 0; const noi = list(o.noi), tom = list(o.tom), viec = list(o.viec);
      const wave = `<div class="ug-wave">${Array.from({ length: 22 }, (_, i) => `<i style="--d:${(i * 0.173 % 1).toFixed(2)}s;--h:${25 + (i * 41) % 70}%"></i>`).join("")}</div>`;
      const left = win(o.title || "Cuộc họp", `<span class="ug-rec">● Đang ghi âm</span>${wave}<div class="ug-lines">${noi.map((l) => { const [a, ...b] = l.split(":"); return `<p${S(++s)}>${b.length ? `<b>${esc(a)}:</b>${esc(b.join(":"))}` : esc(l)}</p>`; }).join("")}</div>`, "ug-dark");
      const mid = `<div class="ug-mid">${arrow}${AI(++s)}${arrow}</div>`;
      const right = win("bien-ban-hop.docx", `<h4${S(++s)}>Tóm tắt</h4><ul class="ug-ul">${tom.map((t) => `<li${S(++s)}>${esc(t)}</li>`).join("")}</ul>
        <h4${S(++s)}>Việc cần làm</h4><ul class="ug-todo">${viec.map((t) => { const [w, ...r] = t.split(":"); return `<li${S(++s)}><i>✓</i><span>${r.length ? `<b>${esc(w)}</b>${esc(r.join(":"))}` : esc(t)}</span></li>`; }).join("")}</ul>`);
      return [`<div class="ug-3">${left}${mid}${right}</div>`, s]; },

    // Điền mẫu: vài ý chính → AI → văn bản đúng khuôn (công văn, mô tả công việc...)
    mau: (o) => { let s = 0;
      const ask = `<div class="ug-ask"${S(++s)}><small>Bạn gõ</small><p>${esc(o.hoi)}</p></div>`;
      const row = (r) => `<div class="ug-row">${r.split(/\s*&&\s*/).map((f) => { const [lb, v] = kv(f); const st = ++s;
        return `<div class="ug-f${/^\^/.test(lb) ? " c" : ""}"${S(st)}>${lb ? `<span class="ug-tag">${esc(lb.replace(/^\^/, ""))}</span>` : ""}<span class="ug-v">${esc(v)}</span></div>`; }).join("")}</div>`;
      const mid = `<div class="ug-mid">${arrow}${AI(++s)}${arrow}</div>`;
      const paper = win(o.title || "van-ban.docx", `<div class="ug-paper">${list(o.o).map(row).join("")}</div>`);
      return [`<div class="ug-3 ug-3n">${ask}${mid}${paper}</div>`, s]; },

    // Tách chữ từ ảnh/giấy tờ: khoanh từng ô trên ảnh → điền vào bảng
    tach: (o) => { const F = list(o.truong).map(kv); let s = 0;
      const lines = F.map(([n, v], i) => `<p class="ug-hl"${S(i + 1)}><span>${esc(n)}:</span> ${esc(v)}</p>${i % 2 ? "" : '<i class="ug-gr"></i>'}`).join("");
      const photo = `<div class="ug-photo"><small>${esc(o.anh || "anh-chup.jpg")}</small><div class="ug-sheet">${o.dau ? `<b class="ug-sh">${esc(o.dau)}</b>` : ""}${lines}<i class="ug-gr"></i><i class="ug-gr s"></i></div></div>`;
      s = F.length;
      const table = win(o.bang || "bang-tinh.xlsx", `<table class="ug-tb"><thead><tr><th>Thông tin</th><th>Giá trị</th></tr></thead><tbody>${F.map(([n, v], i) => `<tr${S(i + 1)}><td>${esc(n)}</td><td>${esc(v)}</td></tr>`).join("")}</tbody></table>
        <span class="ug-done"${S(++s)}>${esc(o.xong || "Xong. Kiểm lại rồi lưu.")}</span>`);
      return [`<div class="ug-3">${photo}<div class="ug-mid">${arrow}${AI(0)}${arrow}</div>${table}</div>`, s]; },

    // Đối chiếu hai danh sách: dòng khớp thì tích xanh, lệch thì báo đỏ
    "doi-chieu": (o) => { const R = list(o.dong).map(cells); let s = 0;
      const rows = R.map(([a, b, t]) => { const k = ++s, tt = (t || "ok").trim();
        return `<div class="ug-dc-r t-${tt}"${S(k)}><span>${esc(a)}</span><b>${ic[tt] || "✓"}</b><span>${b && b !== "-" ? esc(b) : "<em>không có</em>"}</span></div>`; }).join("");
      const body = `<div class="ug-dc-h"><span>${esc(o.trai || "Bên trái")}</span><b></b><span>${esc(o.phai || "Bên phải")}</span></div>${rows}<p class="ug-res"${S(++s)}>${esc(o.ket)}</p>`;
      return [win(o.title || "Đối chiếu", body, "ug-dc"), s]; },

    // Kế hoạch so với thực tế: thanh dài ra, khoản lệch nhiều nhất được khoanh và giải thích
    // ô thứ 4 "thu" = khoản thu (doanh thu): thấp hơn kế hoạch mới là xấu, nên đổi màu ngược lại
    cot: (o) => { const R = list(o.dong).map(cells).map(([n, a, b, f]) => ({ n, a: +a, b: +b, inv: /thu/i.test(f || "") })); let s = 0;
      const max = Math.max(...R.map((r) => Math.max(r.a, r.b))) || 1, big = R.reduce((m, r, i) => Math.abs(r.b - r.a) / (r.a || 1) > Math.abs(R[m].b - R[m].a) / (R[m].a || 1) ? i : m, 0);
      const pct = (r) => Math.round((r.b - r.a) / (r.a || 1) * 100);
      const rows = R.map((r, i) => `<div class="ug-cr${i === big ? " big" : ""}"${S(++s)}><span class="n">${esc(r.n)}</span>
        <span class="bars"><i class="a" style="--w:${(r.a / max * 100).toFixed(1)}%"></i><i class="b" style="--w:${(r.b / max * 100).toFixed(1)}%"></i></span>
        <em class="${(pct(r) > 0) !== r.inv ? "up" : "dn"}">${pct(r) > 0 ? "+" : ""}${pct(r)}%</em></div>`).join("");
      const lg = `<div class="ug-lg"><span><i class="a"></i>${esc(o.a || "Kế hoạch")}</span><span><i class="b"></i>${esc(o.b || "Thực tế")}</span>${o.don ? `<small>${esc(o.don)}</small>` : ""}</div>`;
      const call = `<div class="ug-call"${S(++s)}>${AI(0)}<p>${esc(o.loi)}</p></div>`;
      return [win(o.title || "Kế hoạch và thực tế", lg + `<div class="ug-cols">${rows}</div>` + call, "ug-cot-w"), s]; },

    // Chấm hồ sơ theo tiêu chí, rồi xếp lại từ cao xuống thấp
    loc: (o) => { const C = list(o["tieu-chi"]), R = list(o["ho-so"]).map(cells); let s = 0;
      const sc = R.map(([, d]) => (d || "").split("").filter((x) => x === "1").length);
      const rank = sc.map((v, i) => sc.filter((w, j) => w > v || (w === v && j < i)).length);
      const top = +(o.moi || 2);
      const cards = R.map(([n, d, note], i) => { const ds = (d || "").split("");
        return `<div class="ug-cv${rank[i] < top ? " top" : ""}" style="--i:${i};--r:${rank[i]}"><i class="av">${esc((n || "?").trim().split(/\s+/).pop()[0] || "?")}</i>
          <span class="nm"><b>${esc(n)}</b>${note ? `<small>${esc(note)}</small>` : ""}</span>
          <span class="dots">${C.map((_, k) => `<i class="${ds[k] === "1" ? "y" : "n"}"${S(++s)}>${ds[k] === "1" ? "✓" : "✕"}</i>`).join("")}</span>
          <b class="pt"${S(s)}>${sc[i]}/${C.length}</b><span class="go">Mời phỏng vấn</span></div>`; }).join("");
      const head = `<div class="ug-crit">${C.map((c, k) => `<span><b>${k + 1}</b>${esc(c)}</span>`).join("")}</div>`;
      return [win(o.title || "Sàng lọc hồ sơ", `${head}<div class="ug-cvs keep" style="--n:${R.length}"${S(++s)}>${cards}</div>`, "ug-loc-w"), s]; },

    // Hỏi đáp trên tài liệu của công ty: tìm đúng đoạn, trả lời kèm nguồn
    "hoi-dap": (o) => { const M = list(o.muc), at = Math.max(1, +(o.nguon || 1)); let s = 0;
      const doc = win(o["tai-lieu"] || "so-tay.pdf", `<div class="ug-doc">${M.map((m, i) => `<p class="${i + 1 === at ? "ug-src" : ""}"${i + 1 === at ? S(3) : ""}>${esc(m)}</p>`).join("")}<i class="ug-scan"${S(2)}></i></div>`);
      s = 3;
      const chat = `<div class="ug-qa"><p class="q"${S(1)}>${esc(o.hoi)}</p>${AI(2)}<p class="a"${S(++s)}>${esc(o.dap)}</p><span class="ug-chip"${S(++s)}>Nguồn: ${esc(o.chip || M[at - 1].split(".")[0])}</span></div>`;
      return [`<div class="ug-2">${doc}${chat}</div>`, s]; },

    // Lịch nội dung: bài đăng rơi vào từng ô ngày
    lich: (o) => { const P = list(o.bai).map(cells); const by = {}; let s = 0;
      P.forEach(([d, k, t]) => { (by[+d] = by[+d] || []).push(`<span class="ug-pc k-${esc((k || "").trim())}"${S(++s)}>${esc(t)}</span>`); });
      const days = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
      const grid = `<div class="ug-cal">${days.map((d) => `<b>${d}</b>`).join("")}${Array.from({ length: 28 }, (_, i) => `<div><small>${i + 1}</small>${(by[i + 1] || []).join("")}</div>`).join("")}</div>`;
      const KN = { fb: "Facebook", tt: "TikTok", zl: "Zalo OA", em: "Email", web: "Bài web" };
      const used = [...new Set(P.map((p) => (p[1] || "").trim()))].filter((k) => KN[k]);
      const lg = `<div class="ug-lg">${used.map((k) => `<span><i class="k-${k}"></i>${KN[k]}</span>`).join("")}</div>`;
      return [win(o.title || "Lịch nội dung", lg + grid, "ug-cal-w"), s]; },

    // Một nội dung gốc → nhiều kênh
    toa: (o) => { const C = list(o.kenh).map(cells); let s = 0;
      const src = `<div class="ug-src-card"><small>Nội dung gốc</small><b>${esc(o.goc)}</b>${o["goc-mo"] ? `<span>${esc(o["goc-mo"])}</span>` : ""}</div>`;
      const out = C.map(([k, d]) => `<div class="ug-out"${S(++s)}><b>${esc(k)}</b><span>${esc(d)}</span></div>`).join("");
      return [`<div class="ug-fan">${src}<div class="ug-mid">${arrow}${AI(0)}${arrow}</div><div class="ug-outs" style="--n:${C.length}">${out}</div></div>`, s]; },

    // Kiểm tra một trang web theo danh sách, điểm cuối cùng hiện trên vòng tròn
    kiem: (o) => { const M = list(o.muc).map(cells); let s = 0;
      const rows = M.map(([n, t, g]) => { const tt = (t || "ok").trim(); return `<li class="t-${tt}"${S(++s)}><b>${ic[tt] || "✓"}</b><span>${esc(n)}${g ? `<small>${esc(g)}</small>` : ""}</span></li>`; }).join("");
      const ring = `<div class="ug-ring keep" style="--to:${+o.diem || 0}"${S(++s)}><span><b>${+o.diem || 0}</b><small>/100</small></span></div>`;
      return [win(o.url || "trang-cua-ban.vn", `<div class="ug-kiem-g"><ul class="ug-chk">${rows}</ul>${ring}</div>`, "ug-url"), s]; },

    // Gom nhiều nguồn thành một trang tóm tắt trước cuộc gặp
    "ho-so": (o) => { const N = list(o.nguon), M = list(o.muc).map(cells); let s = 0;
      const src = `<div class="ug-srcs">${N.map((n) => `<span class="ug-sc"${S(++s)}>${esc(n)}</span>`).join("")}</div>`;
      const mid = `<div class="ug-mid">${arrow}${AI(++s)}${arrow}</div>`;
      const brief = win(o.title || "Trang chuẩn bị", M.map(([h, t]) => `<div class="ug-sec"${S(++s)}><b>${esc(h)}</b><span>${esc(t)}</span></div>`).join(""));
      return [`<div class="ug-3">${src}${mid}${brief}</div>`, s]; },

    // Tin nhắn mẫu: từng chỗ trống được thay bằng chi tiết riêng của người nhận
    "nhan-tin": (o) => { const V = list(o.dien); let s = 0, k = 0;
      const body = esc(o.mau).replace(/\{([^}]+)\}/g, (_, p) => { const v = V[k++] || p; return `<span class="ug-ph"${S(++s)}><i>${p}</i><b>${esc(v)}</b></span>`; }).replace(/\\n/g, "<br>");
      const top = `<div class="ug-to"><span>Gửi:</span> <b>${esc(o.nguoi || "Khách hàng")}</b></div>`;
      return [win(o.title || "Thư mới", `${top}<p class="ug-msg">${body}</p><span class="ug-send"${S(++s)}>${esc(o.xong || "Đã lưu nháp, bạn đọc lại rồi gửi")}</span>`, "ug-mail"), s]; },

    // Tập đóng vai: AI làm khách khó tính, bạn trả lời, AI chấm
    "dong-vai": (o) => { const A = list(o.khach), B = list(o.ban), F = list(o.cham); let s = 0;
      const msgs = A.map((a, i) => `<p class="k"${S(++s)}><small>Khách (AI đóng vai)</small>${esc(a)}</p>${B[i] ? `<p class="b"${S(++s)}><small>Bạn</small>${esc(B[i])}</p>` : ""}`).join("");
      const coach = `<div class="ug-coach"${S(++s)}><div class="ug-coach-h">${AI(0)}<b>Nhận xét</b>${o.diem ? `<em>${esc(o.diem)}</em>` : ""}</div><ul>${F.map((f) => `<li>${esc(f)}</li>`).join("")}</ul></div>`;
      return [`<div class="ug-2 ug-2w">${win(o.title || "Phòng tập", `<div class="ug-rp">${msgs}</div>`)}${coach}</div>`, s]; },

    /* Thao tác trên giao diện app (09/12/2026, người dùng: "bước nào phải mở cái gì, bấm cái gì thì làm motion, bắt đầu từ màn hình app").
       Viết:  app: meet | gem | tep | so | giong   (màn hình dựng sẵn trong BAM bên dưới, nhãn nút lấy từ trang hỗ trợ tiếng Việt của Google)
              buoc: chữ từng bước, ngăn bằng "|" (bỏ trống thì dùng chữ mặc định của màn hình)
              xong: thay chữ bước cuối · tep / hoi / ten / lenh ...: chữ riêng cho từng màn hình (xem từng màn hình)
       Con trỏ đi tới phần tử data-t="k" ở bước k rồi bấm; phần tử data-v="a-b" chỉ hiện từ bước a tới b. */
    bam: (o) => { const sc = BAM[o.app] || BAM.tep, [stage, def] = sc(o), B = list(o.buoc).length ? list(o.buoc) : def;
      if (o.xong && !list(o.buoc).length) B[B.length - 1] = o.xong;
      const steps = `<ol class="ug-st">${B.map((b, i) => `<li class="keep"${S(i + 1)}><i>${i + 1}</i><span>${esc(b)}</span></li>`).join("")}</ol>`;
      return [`<div class="ug-bm${o.app === "giong" ? " ph" : ""}">${stage}${steps}</div>`, B.length, ' data-ms="1900"']; }
  };

  /* ---------- màn hình app cho kiểu "bam" ---------- */
  const V = (a, b) => ` data-v="${a}-${b}"`, T = (k) => ` data-t="${k}"`;
  const CUR = '<span class="ug-cur" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 3l14 8.2-6.1 1.3 3.4 6.6-2.6 1.3-3.4-6.6L5 18z"/></svg></span>';
  const bars = (n, w) => Array.from({ length: n }, (_, i) => `<i class="ug-bar-g" style="width:${w ? w[i % w.length] : 70}%"></i>`).join("");
  const stg = (cls, inner) => `<div class="ug-stage ${cls}">${inner}${CUR}</div>`;
  const BAM = {
    // Google Meet · "Ghi chú cho tôi" (support.google.com/meet/answer/14754931?hl=vi)
    meet: (o) => {
      const ppl = list(o.nguoi).length ? list(o.nguoi) : ["Chị Lan", "Anh Minh", "Chị Hoa", "Bạn"];
      const tiles = ppl.slice(0, 4).map((p, i) => `<div class="mt-tile"><span style="--c:${["#8ab4f8", "#f6aea9", "#a8dab5", "#fdd663"][i]}">${esc(p.split(" ").pop()[0])}</span><small>${esc(p)}</small></div>`).join("");
      const sel = (lb, v) => `<div class="mt-row"><small>${lb}</small><span class="mt-sel"><span>${v}</span><em>▾</em></span></div>`;
      return [stg("mt", `<div class="ug-scr mt-call"${V(0, 99)}>
          <div class="mt-top"><b>${esc(o.title || "Họp giao ban")}</b><span class="mt-badge"${V(5, 6)}>● Gemini đang ghi chú</span><span class="mt-btn"${T(1)}>✎ Ghi chú cho tôi</span></div>
          <div class="mt-grid">${tiles}</div>
          <div class="mt-bot"><span class="mt-time">09:30</span><span class="mt-ctl"><i></i><i></i><i></i><i></i><i></i><i class="end"></i></span><span class="mt-r"><i></i><i></i><i></i></span></div></div>
        <div class="mt-pan"${V(2, 2)}><b>Ghi chú cho tôi</b><p>Gemini ghi chú cuộc họp và gửi tài liệu ghi chú sau khi họp.</p><span class="mt-link"${T(2)}>⚙ Cài đặt</span><span class="mt-go">Bắt đầu ghi chú</span></div>
        <div class="mt-pan"${V(3, 4)}><b>Cài đặt</b>${sel("Gửi ghi chú đến", "Khách được mời trong tổ chức của tôi")}${sel("Độ dài ghi chú", "Tiêu chuẩn")}
          <div class="mt-row"><small>Ngôn ngữ của cuộc họp</small><span class="mt-sel"${T(3)}><span class="sw"${V(3, 3)}>English</span><span class="sw"${V(4, 4)}>Tiếng Việt</span><em>▾</em></span></div>
          <span class="mt-go"${T(4)}>Bắt đầu ghi chú</span></div>
        <div class="ug-docw"${V(6, 6)}><div class="ug-bar"><i></i><i></i><i></i><b>Drive › Google Meet › ${esc(o.title || "Họp giao ban")}</b></div>
          <div class="ug-docb"><b class="dt">Ghi chú · ${esc(o.title || "Họp giao ban")}</b><small>Tóm tắt</small>${bars(2, [90, 70])}<small>Các bước tiếp theo</small>${bars(2, [80, 60])}<small>Chi tiết</small>${bars(2, [95, 75])}</div></div>`),
        ["Bấm \"Ghi chú cho tôi\" ở góc trên bên phải", "Bấm \"Cài đặt\"", "Ở \"Ngôn ngữ của cuộc họp\", chọn Tiếng Việt", "Bấm \"Bắt đầu ghi chú\"", "Gemini ghi chú suốt cuộc họp", "Họp xong: ghi chú nằm trong Drive, thư mục Google Meet, link gửi qua email"]]; },

    // Gemini · tạo Gem (support.google.com/gemini/answer/15146780?hl=vi)
    gem: (o) => { const ten = o.ten || "Soạn công văn", hd = list(o.huong).length ? list(o.huong) : ["# Soạn công văn theo Nghị định 30", "Cơ quan của tôi: …", "1. Tên cơ quan ban hành…"];
      const side = (gem) => `<div class="gm-side"><span class="gm-new">＋ Cuộc trò chuyện mới</span>${gem ? `<small>Gem</small><span class="gm-gem">◆ ${esc(ten)}</span>` : ""}<small>Gần đây</small>${bars(3, [80, 60, 70])}<span class="gm-set"${gem ? "" : T(1)}>⚙ Cài đặt</span></div>`;
      return [stg("gm", `<div class="ug-scr"${V(0, 2)}>${side(false)}<div class="gm-main"><b class="gm-hi">Xin chào</b><span class="gm-in">Hỏi Gemini</span></div>
          <div class="gm-menu"${V(2, 2)}><span${T(2)}>◆ Gem</span>${bars(3, [70, 55, 62])}</div></div>
        <div class="ug-scr"${V(3, 3)}>${side(false)}<div class="gm-main gm-mg"><div class="gm-h"><b>Gem</b><span class="gm-btn"${T(3)}>＋ Gem mới</span></div><small>Gem của tôi</small>${bars(2, [60, 45])}<small>Gem của Google</small>${bars(3, [70, 50, 64])}</div></div>
        <div class="ug-scr"${V(4, 5)}><div class="gm-ed"><div class="gm-h"><b>Gem mới</b><span class="gm-btn"${T(5)}>Lưu</span></div>
          <small>Tên</small><div class="gm-f"><span${S(4)}>${esc(ten)}</span></div>
          <small>Chỉ dẫn</small><div class="gm-f tall"${T(4)}>${hd.map((h) => `<span${S(4)}>${esc(h)}</span>`).join("")}</div>
          <small>Tri thức</small><span class="gm-add">＋ Thêm tệp</span></div><div class="gm-pv"><small>Xem trước</small>${bars(2, [60, 40])}</div></div>
        <div class="ug-scr"${V(6, 6)}>${side(true)}<div class="gm-main"><p class="gm-u">${esc(o.hoi || "Nhắc các phòng nộp báo cáo quý IV trước 20/12")}</p><div class="gm-a">${bars(4, [92, 80, 88, 50])}</div><span class="gm-in">Hỏi ${esc(ten)}</span></div></div>`),
        ["Mở gemini.google.com, bấm \"Cài đặt\" ở dưới cùng", "Chọn \"Gem\"", "Bấm \"Gem mới\"", `Đặt tên "${ten}", dán tờ hướng dẫn vào ô Chỉ dẫn`, "Bấm \"Lưu\"", "Lần sau: chọn Gem ở thanh bên trái, gõ ý chính"]]; },

    // Gemini · đính kèm tệp (support.google.com/gemini/answer/14903178?hl=vi, tối đa 10 tệp mỗi lần)
    tep: (o) => { const F = list(o.tep).length ? list(o.tep) : ["anh-01.jpg", "anh-02.jpg", "anh-03.jpg", "anh-04.jpg", "anh-05.jpg", "anh-06.jpg"];
      const img = /\.(jpe?g|png|heic)$/i.test(F[0]), ico = (f) => /\.xlsx?$/i.test(f) ? "x" : /\.pdf$/i.test(f) ? "p" : "i";
      const chips = F.slice(0, 3).map((f) => `<span class="gt-chip ${ico(f)}">${esc(f)}</span>`).join("") + (F.length > 3 ? `<span class="gt-chip more">+${F.length - 3}</span>` : "");
      return [stg("gm gt", `<div class="ug-scr"${V(0, 99)}><div class="gm-side sm">${bars(4, [70, 50, 60, 40])}</div><div class="gm-main">
          <b class="gm-hi"${V(0, 5)}>Xin chào</b>
          <div class="gt-chat"${V(6, 6)}><p class="gm-u">${chips}<br>${esc(o.lenh || "Lập bảng kê từ các ảnh này…")}</p><div class="gt-tb">${Array.from({ length: 4 }, () => `<span>${bars(3, [30, 45, 25])}</span>`).join("")}</div></div>
          <div class="gt-box"><div class="gt-chips"${V(4, 6)}>${chips}</div>
            <div class="gt-row"><span class="gt-plus"${T(1)}>＋</span><span class="gt-txt"${T(4)}><span class="sw ph"${V(0, 3)}>Hỏi Gemini</span><span class="sw"${V(4, 5)}>${esc(o.lenh || "Lập bảng kê từ các ảnh này…")}</span><span class="sw ph"${V(6, 6)}>Hỏi Gemini</span></span><span class="gt-send"${T(5)}>➤</span></div></div></div></div>
        <div class="gt-menu"${V(2, 2)}><span${T(2)}>⬆ Tải tệp lên</span><span>▲ Thêm từ Drive</span>${bars(1, [60])}</div>
        <div class="gt-pick"${V(3, 3)}><b>Chọn tệp</b><div class="gt-grid">${F.slice(0, 8).map((f) => `<span class="gt-f ${ico(f)}${img ? " img" : ""}"><i>✓</i><small>${esc(f)}</small></span>`).join("")}</div><span class="gt-open"${T(3)}>Mở</span></div>`),
        ["Mở gemini.google.com, bấm \"Thêm tệp\" (dấu ＋) ở ô nhập", "Chọn \"Tải tệp lên\"", `Chọn ${img ? "ảnh" : "tệp"} (tối đa 10 tệp một lần), bấm Mở`, "Dán câu lệnh vào ô nhập", "Bấm \"Gửi\"", "Gemini trả kết quả, chép sang Excel"]]; },

    // Gemini Notebook, trước là NotebookLM (support.google.com/notebooklm/answer/16206563?hl=vi)
    so: (o) => { const F = list(o.tep).length ? list(o.tep) : ["so-tay-nhan-vien.pdf", "noi-quy-lao-dong.pdf", "quy-che-luong.pdf"];
      return [stg("nb", `<div class="ug-scr"${V(0, 1)}><div class="nb-top"><b>Gemini Notebook</b></div><div class="nb-home"><span class="nb-new"${T(1)}>＋<small>Tạo sổ ghi chú mới</small></span><span class="nb-card">${bars(2, [70, 40])}</span><span class="nb-card">${bars(2, [60, 45])}</span></div></div>
        <div class="ug-scr"${V(2, 6)}><div class="nb-top"><b>${esc(o.ten || "Sổ tay nhân viên")}</b><span class="nb-share"${T(5)}>Chia sẻ</span></div>
          <div class="nb-cols"><div class="nb-col"><small>Nguồn</small>${F.map((f) => `<span class="nb-src"${S(3)}>▤ ${esc(f)}</span>`).join("")}</div>
          <div class="nb-col mid"><small>Cuộc trò chuyện</small><p class="nb-q"${S(3)}>${esc(o.hoi || "Làm 6 năm thì được nghỉ phép mấy ngày?")}</p><p class="nb-a"${S(3)}>${esc(o.dap || "13 ngày: 12 ngày cơ bản, cộng 1 ngày cho mỗi 5 năm làm việc.")} <b class="nb-c"${T(4)}>1</b></p>
            <p class="nb-x"${V(4, 4)}>▤ ${esc(F[0])} · ${esc(o.muc || "mục 3.2")}</p><span class="nb-in"${T(3)}>Bắt đầu nhập…</span></div>
          <div class="nb-col"><small>Studio</small>${bars(3, [80, 70, 60])}</div></div></div>
        <div class="nb-up"${V(2, 2)}><b>Thêm nguồn</b><div class="nb-drop"><span${T(2)}>⬆ Tải nguồn lên</span></div></div>
        <div class="nb-dlg"${V(6, 6)}><b>Chia sẻ "${esc(o.ten || "Sổ tay nhân viên")}"</b><span class="nb-mail">${esc(o.email || "nhanvien@congty.vn")}</span><span class="nb-role"${T(6)}>Người xem ▾</span></div>`),
        ["Vào notebook.google.com, bấm \"Tạo sổ ghi chú mới\"", "Bấm \"Tải nguồn lên\", chọn sổ tay, nội quy, quy chế", "Hỏi thử trong khung \"Cuộc trò chuyện\"", "Bấm số trích dẫn để xem đoạn gốc", "Bấm \"Chia sẻ\" ở góc trên bên phải", "Thêm email nhân viên, chọn \"Người xem\""]]; },

    // Điện thoại · trò chuyện bằng giọng nói
    giong: (o) => [stg("vp", `<div class="ug-scr"${V(0, 2)}><div class="vp-top">Trợ lý AI</div><div class="vp-msgs"><p class="vp-u"${S(2)}>${esc(o.lenh || "Bạn đóng vai khách hàng…")}</p><p class="vp-a"${S(2)}>${esc(o.khach || "Khách: Giá bên em cao hơn bên kia 20%.")}</p></div>
        <div class="vp-in"><span class="vp-t"><span class="sw"${V(0, 1)}>${esc(o.lenh || "Bạn đóng vai khách hàng…")}</span><span class="sw ph"${V(2, 2)}>Nhắn tin</span></span><span class="vp-send"${T(1)}>↑</span><span class="vp-voice"${T(2)}><i></i><i></i><i></i><i></i></span></div></div>
      <div class="ug-scr vp-live"${V(3, 4)}><div class="vp-orb"></div><p class="vp-sub"${S(3)}>${esc(o.khach || "Khách: Giá bên em cao hơn bên kia 20%.")}</p><p class="vp-sub me"${S(4)}>${esc(o.ban || "Bạn: Dạ, anh đang so với gói nào ạ?")}</p></div>`),
      ["Dán câu lệnh đóng vai, bấm gửi", "Bấm biểu tượng trò chuyện bằng giọng nói (hình sóng âm) cạnh ô nhập", "AI nói lời từ chối của khách", "Bạn trả lời bằng giọng như gọi điện thật"]]
  };

  function html(kind, body) {
    const o = parse(body), f = K[kind];
    if (!f) return "";
    const [inner, n, at] = f(o);
    return `<figure class="ui ug ug-${kind}" data-ui="ung" data-n="${n}"${at || ""} role="img" aria-label="${esc(o.caption || "")}">${inner}${o.caption ? `<figcaption>${esc(o.caption)}</figcaption>` : ""}</figure>`;
  }

  /* ---------- chạy ---------- */
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Luật chung toàn web (09/12/2026): motion chỉ chạy 1 lần khi người xem lướt tới, xong thì đứng ở khung cuối.
  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); play(e.target); } }), { threshold: 0.3 }) : null;
  // kiểu "bam": con trỏ tới nút của bước k rồi bấm (gợn tròn), bước 0 về chỗ nghỉ
  function aim(f, cur, k) {
    const st = cur.parentElement, t = k && f.querySelector(`[data-t="${k}"]`);
    if (!k) { cur.style.left = "62%"; cur.style.top = "78%"; return; }
    if (!t) return;
    const a = st.getBoundingClientRect(), b = t.getBoundingClientRect(), sx = a.width / (st.offsetWidth || 1) || 1;
    cur.style.left = `${(b.left - a.left + b.width * 0.55) / sx}px`; cur.style.top = `${(b.top - a.top + b.height * 0.55) / sx}px`;
    setTimeout(() => { t.classList.add("hit"); cur.classList.add("hit"); setTimeout(() => { t.classList.remove("hit"); cur.classList.remove("hit"); }, 500); }, 750);
  }
  // dựng sẵn khung chờ (kiểu "bam" hiện màn hình đầu); người bật "giảm chuyển động" thì hiện thẳng khung cuối
  function prep(f) {
    const n = +f.dataset.n || 1, els = [...f.querySelectorAll("[data-s]")];
    const vs = [...f.querySelectorAll("[data-v]")], cur = f.querySelector(".ug-cur");
    f._show = (k) => { els.forEach((e) => { const v = +e.dataset.s; e.classList.toggle("on", v <= k); e.classList.toggle("now", v === k); });
      vs.forEach((e) => { const [a, b] = e.dataset.v.split("-").map(Number); e.classList.toggle("vis", k >= a && k <= b); });
      if (cur && !calm()) aim(f, cur, k); };
    f._n = n;
    if (calm()) { f._show(n); f.classList.add("end"); return false; }
    if (vs.length) f._show(0);
    return true;
  }
  // chạy một lượt rồi dừng hẳn ở khung cuối
  async function play(f) {
    if (f._played) return; f._played = true;
    const n = f._n, ms = +f.dataset.ms || 850;
    f.classList.add("go"); f._show(0); await wait(700);
    for (let k = 1; k <= n && f.isConnected; k++) { f._show(k); await wait(ms); }
    f.classList.add("end");
  }
  function boot() {
    document.querySelectorAll('[data-ui="ung"]:not([data-ug-on])').forEach((f) => { f.setAttribute("data-ug-on", ""); if (!prep(f)) return; if (io) io.observe(f); else play(f); });
  }
  new MutationObserver(boot).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", boot);

  window.HelloUng = { html, kinds: Object.keys(K) };
})();
