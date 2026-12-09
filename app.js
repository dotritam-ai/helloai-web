/* Hello AI Vietnam — Bộ đồ nghề AI
   Nội dung là file .md, web chỉ đọc và hiển thị:
   - kho/*.md, docs/*.md  → mục lục docs/index.json (chạy tools/cap-nhat-muc-luc.py)
   - bo-nang-cap.md       → trang Bộ nâng cấp AI
   - ho-tro.md            → trang Dịch vụ tích hợp AI
   - tin-hot.md           → mục News
   - model-ai.md          → mục Review model AI */
(function () {
  "use strict";
  // Hai "thế giới": trang chính (#app) và Kho tool (#kho-app, nằm trong lớp #kho-world phủ lên trang)
  const mainApp = document.getElementById("app"), kapp = document.getElementById("kho-app");
  [mainApp, kapp].forEach((a) => { if (!a.hasAttribute("tabindex")) a.tabIndex = -1; });   // để đưa được tiêu điểm vào vùng nội dung, kể cả ở trang HTML sinh sẵn bản cũ
  let cur = mainApp;   // nơi trang hiện tại vẽ vào; mỗi hàm vẽ chụp lại ngay từ đầu (const app = cur)
  let ITEMS = [];
  const state = { q: "", type: "Tất cả" };
  const cache = {};
  const store = {
    get: (k, d) => { try { return JSON.parse(localStorage.getItem("bsn:" + k)) ?? d; } catch (e) { return d; } },
    set: (k, v) => { try { localStorage.setItem("bsn:" + k, JSON.stringify(v)); } catch (e) {} }
  };
  // Bảng màu: đổi DEFAULT_THEME để chọn màu chính thức ("hello-ai", "kem", "gemini", "bao-giay", "trang", "bac-ha", "xanh-duong", "hoang-hon").
  // Xem thử bằng cách thêm ?theme=ten vào địa chỉ web.
  const DEFAULT_THEME = "hello-ai";
  const theme = new URLSearchParams(location.search).get("theme") ?? DEFAULT_THEME;
  if (theme) document.documentElement.dataset.theme = theme;
  if (new URLSearchParams(location.search).has("full")) document.documentElement.classList.add("full-shot");
  let OS = store.get("os", /Windows/i.test(navigator.userAgent) ? "win" : "mac");

  /* ---------- tiện ích ---------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d");
  const slug = (s) => norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const stripMeta = (t) => t.replace(/^---\s*\n[\s\S]*?\n---\s*\n/, "");
  const text = async (url) => { const r = await fetch(url, { cache: "no-cache" }); if (!r.ok) throw new Error(url); return r.text(); };
  function toast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg; t.classList.add("show");
    // #toast có role="status": xoá chữ sau khi ẩn để lần báo sau (dù cùng câu) vẫn được máy đọc màn hình đọc lên
    clearTimeout(t._h); clearTimeout(t._c);
    t._h = setTimeout(() => { t.classList.remove("show"); t._c = setTimeout(() => { t.textContent = ""; }, 600); }, 1800);
  }
  /* ---------- đo sự kiện bằng Google Analytics 4 (05/12/2026): bam_zalo, click_kho_link, sao_chep, tai_file ---------- */
  const track = (name, params) => { try { if (typeof window.gtag === "function") window.gtag("event", name, Object.assign({ page_path: location.pathname }, params || {})); } catch (e) {} };
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    let u; try { u = new URL(a.href, location.href); } catch (err) { return; }
    if (/(^|\.)zalo\.me$/i.test(u.hostname)) track("bam_zalo", { link_url: u.href });
    else if (u.origin !== location.origin && a.closest("#kho-world")) track("click_kho_link", { link_url: u.href, link_text: (a.textContent || "").trim().slice(0, 80) });
  }, true);
  async function copy(s, msg) {
    track("sao_chep", { noi_dung: (msg || "Đã sao chép").slice(0, 80) });
    let ok = true;
    try { await navigator.clipboard.writeText(s); }
    catch (e) {
      // đường lui khi trình duyệt không cho dùng navigator.clipboard: ô chữ ẩn, không làm trang cuộn, trả tiêu điểm về chỗ cũ
      const back = document.activeElement, a = document.createElement("textarea");
      a.value = s; a.setAttribute("readonly", ""); a.setAttribute("aria-hidden", "true"); a.tabIndex = -1;
      a.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;pointer-events:none";
      document.body.appendChild(a); a.focus({ preventScroll: true }); a.select();
      try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
      a.remove();
      if (back && back.focus && document.contains(back)) back.focus({ preventScroll: true });
    }
    toast(ok ? msg || "Đã sao chép" : "Chưa sao chép được. Hãy bôi đen rồi sao chép bằng tay.");
  }
  function download(name, content) {
    track("tai_file", { file_name: name });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([content], { type: "text/markdown;charset=utf-8" }));
    a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast(`Đã tải ${name}`);
  }
  const firstBlock = (body) => ((body.match(/```[^\n]*\n([\s\S]*?)\n```/) || [])[1] || body).trim();

  /* ---------- biểu tượng & màu theo loại ---------- */
  const ICON = {
    all: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
    term: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 10 3 2-3 2M12 15h5"/>',
    file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h4"/>',
    git: '<circle cx="6" cy="6" r="2.2"/><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="9" r="2.2"/><path d="M6 8.2v7.6M18 11.2c0 3-4 3.3-10.4 5.6"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2z"/><path d="M4 20a2 2 0 0 0 2 2h13v-4"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    arrow: '<path d="M7 17 17 7M9 7h8v8"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'
  };
  const TYPE = {
    // label: tên hiện trên web · sec: tên nhóm · ex: lời giải thích đi liền sau tên nhóm
    "Prompt": { cls: "t-prompt", ic: "term", bg: "var(--sky)", label: "Prompt", sec: "Prompt mẫu", ex: "Câu nói sẵn để gửi cho AI. Sao chép, thay chữ trong [ngoặc], gửi đi.", act: "Sao chép prompt" },
    "Skill & .md": { cls: "t-skill", ic: "file", bg: "var(--lilac)", label: "Skill & .md", sec: "Skill & file .md", ex: "Tờ ghi nhớ cài vào AI, để AI luôn làm đúng ý bạn.", act: "Tải file" },
    "Repo": { cls: "t-repo", ic: "git", bg: "var(--mint)", label: "Repo", sec: "Top 10 repo cốt lõi", ex: "Repo là phần mềm miễn phí trên GitHub. Cài một lần, dùng mãi.", act: "Sao chép lệnh cài" },
    "Hướng dẫn": { cls: "t-guide", ic: "book", bg: "var(--peach)", label: "AI từ bước 0", sec: "AI từ bước 0", ex: "Bài ngắn, ai đọc cũng hiểu.", act: "Đọc" }
  };
  const typeOf = (t) => TYPE[t] || { cls: "t-other", ic: "file", bg: "var(--sand)", label: t, sec: t, ex: "", act: "Xem" };
  // Tên công cụ + lời giải thích đi liền nhau: "Whisper. Nghe giọng nói rồi chép lại thành chữ."
  const heading = (d) => d.ten ? `<span class="nm">${esc(d.ten)}.</span> <span class="ex">${esc(d.title.replace(/\.$/, ""))}.</span>` : esc(d.title);
  const badgeOf = (d, top) => d.top ? `${top}${d.top}` : d.bai ? `Bài ${d.bai}` : d.level || "";
  const svg = (n) => `<svg viewBox="0 0 24 24">${ICON[n] || ICON.file}</svg>`;

  /* ---------- markdown → HTML ---------- */
  function inline(s) {
    s = esc(s);
    const codes = [];
    s = s.replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return `\u0000${codes.length - 1}\u0000`; });
    s = s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
         .replace(/(^|[^*])\*([^*\s][^*]*?)\*/g, "$1<em>$2</em>")
         .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${/^(https?:|#|\/|\.)/.test(u) || !/:/.test(u) ? u : "#"}"${/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : ""}>${t}</a>`);
    return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[i]}</code>`);
  }
  function markdown(src, fileName) {
    const lines = src.replace(/\r/g, "").replace(/<!--[\s\S]*?-->/g, "").split("\n");
    const out = [], toc = [], blocks = [];
    let i = 0;
    while (i < lines.length) {
      const l = lines[i];
      if (/^```/.test(l)) {
        const lang = l.slice(3).trim().toLowerCase(); const buf = []; i++;
        while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
        i++;
        // Khối ```ui <loại>```: giao diện mô phỏng (ui.js), không phải prompt
        if (/^ui\s/.test(lang)) { if (window.HelloUI) out.push(window.HelloUI.html(lang.slice(3).trim(), buf.join("\n"))); continue; }
        blocks.push(buf.join("\n")); const n = blocks.length - 1;
        let label = "Prompt", btns = `<button class="btn sm" data-copy-block="${n}">Sao chép</button>
          <button class="btn sm" data-ai="chatgpt" data-block="${n}">ChatGPT</button>
          <button class="btn sm" data-ai="claude" data-block="${n}">Claude</button>`;
        if (/^(bash|sh|shell|zsh|powershell|ps1|cmd)$/.test(lang)) { label = "Lệnh"; btns = `<button class="btn sm" data-copy-block="${n}">Sao chép lệnh</button>`; }
        else if (/^(md|markdown|file)$/.test(lang)) { label = fileName || "File"; btns = `<button class="btn sm" data-copy-block="${n}">Sao chép</button><button class="btn sm" data-dl-block="${n}">Tải file</button>`; }
        out.push(`<div class="prompt"><div class="prompt-bar"><span><i class="dot"></i>${esc(label)}</span><div>${btns}</div></div><pre>${esc(buf.join("\n"))}</pre></div>`);
        continue;
      }
      let m;
      if ((m = l.match(/^(#{1,4})\s+(.+)$/))) {
        const lv = m[1].length, id = slug(m[2]);
        if (lv === 2) toc.push({ id, text: m[2] });
        out.push(`<h${lv} id="${id}">${inline(m[2])}</h${lv}>`); i++; continue;
      }
      if (/^\s*(-{3,}|\*{3,})\s*$/.test(l)) { out.push("<hr>"); i++; continue; }
      if (/^>\s?/.test(l)) {
        const buf = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ""));
        out.push(`<blockquote><p>${inline(buf.join(" "))}</p></blockquote>`); continue;
      }
      if (/^\|.*\|\s*$/.test(l) && /^\|?\s*:?-{2,}/.test(lines[i + 1] || "")) {
        const row = (r) => r.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
        const head = row(l); i += 2; const body = [];
        while (i < lines.length && /^\|.*\|\s*$/.test(lines[i])) body.push(row(lines[i++]));
        out.push(`<table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${
          body.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`);
        continue;
      }
      if (/^\s*([-*+]|\d+\.)\s+/.test(l)) {
        const ordered = /^\s*\d+\./.test(l), buf = [];
        while (i < lines.length && /^\s*([-*+]|\d+\.)\s+/.test(lines[i])) buf.push(lines[i++].replace(/^\s*([-*+]|\d+\.)\s+/, ""));
        const tag = ordered ? "ol" : "ul";
        out.push(`<${tag}>${buf.map((b) => `<li>${inline(b)}</li>`).join("")}</${tag}>`); continue;
      }
      if (!l.trim()) { i++; continue; }
      const buf = [];
      while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|```|>|\||\s*([-*+]|\d+\.)\s)/.test(lines[i])) buf.push(lines[i++]);
      out.push(`<p>${inline(buf.join(" "))}</p>`);
    }
    return { html: out.join("\n"), toc, blocks };
  }

  /* ---------- liên kết với AI ---------- */
  const isPublic = () => /^https?:$/.test(location.protocol) && !/^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(location.hostname);
  const fileUrl = (d) => new URL(d.file, document.baseURI).href;
  const LIMIT = 2200;
  const aiLink = (ai, t) => (ai === "claude" ? "https://claude.ai/new?q=" : "https://chatgpt.com/?q=") + encodeURIComponent(t);
  function docPrompt(d, body) {
    const ask = `Tôi đang học tài liệu "${d.title}" trong thư viện Hello AI Vietnam. ` +
      `Hãy giải thích thật dễ hiểu như đang nói với học sinh lớp 5, tóm tắt các ý chính, rồi hướng dẫn tôi áp dụng từng bước vào công việc của tôi. Nếu cần, hãy hỏi tôi thêm thông tin trước.`;
    if (body.length <= LIMIT) return `${ask}\n\n---\n${body}`;
    if (isPublic()) return `${ask}\n\nĐọc tài liệu tại: ${fileUrl(d)}`;
    return `${ask}\n\n---\n${body.slice(0, LIMIT)}\n…(tài liệu còn tiếp, tôi sẽ dán phần sau)`;
  }
  async function load(d) {
    if (cache[d.id] == null) cache[d.id] = stripMeta(await text(d.file));
    return cache[d.id];
  }
  async function quickAction(d) {
    if (d.type === "Repo") return copy(d[OS] || d.mac, `Đã sao chép lệnh cài ${d.title} (${OS === "win" ? "Windows" : "Mac"})`);
    const body = await load(d);
    if (d.type === "Prompt") return copy(firstBlock(body), "Đã sao chép prompt");
    if (d.type === "Skill & .md") return download(d.tenfile || `${d.id}.md`, firstBlock(body) + "\n");
    go(`#/doc/${encodeURIComponent(d.id)}`);
  }

  /* ---------- thẻ kiểu tạp chí (layout mẫu: anh-demo/layout-mau/basho-blog.webp) ---------- */
  const TCLS = { "Prompt": "t-prompt", "Skill & .md": "t-skill", "Repo": "t-repo", "Hướng dẫn": "t-guide" };
  // ảnh bìa không cần file ảnh: nền màu theo loại + chữ lớn + biểu tượng
  // ẢNH MẪU: ảnh thật lấy từ picsum.photos theo "seed" (cùng seed luôn ra cùng ảnh). Thay bằng ảnh thật của bài khi có nội dung.
  // ảnh Wikimedia: tải không kèm cookie (tránh cookie bên thứ ba), Wikimedia cho phép CORS
  const xo = (u) => /\.wikimedia\.org\//.test(u) ? ' crossorigin="anonymous"' : "";
  // ảnh Wikimedia dạng ".../thumb/.../960px-<tên>": thêm bản 330px và 500px (các bề rộng chuẩn Wikimedia phục vụ) để máy chỉ tải bản vừa khung
  const WM_RE = /^(https:\/\/upload\.wikimedia\.org\/.+\/thumb\/.+\/)960px-([^\/]+)$/;
  const wmSet = (u, sizes) => { const m = WM_RE.exec(u || ""); return m ? ` srcset="${m[1]}330px-${m[2]} 330w, ${m[1]}500px-${m[2]} 500w, ${u} 960w" sizes="${sizes}"` : ""; };
  const CARD_SIZES = "(max-width: 760px) calc(100vw - 56px), (max-width: 1100px) 40vw, 362px";   // bề rộng thẻ trong lưới 1 / 2 / 3 cột
  const firstRow = () => window.innerWidth <= 760 ? 1 : window.innerWidth <= 1100 ? 2 : 3;        // số thẻ ở hàng đầu của lưới
  const lazy = ' loading="lazy" decoding="async"';
  const AV = '<img class="mg-av" src="logo/hello-ai/bieu-tuong_den.svg" alt="" width="26" height="26" loading="lazy">';
  const photo = (seed, w = 720, h = 860) => `https://picsum.photos/seed/${slug(seed) || "ai"}/${w}/${h}`;
  // eager === true: ảnh nằm trong màn hình đầu (hàng thẻ đầu của trang Tin tức), tải ngay; còn lại tải khi cuộn tới
  const thumb = (cls, big, small, icon, img, chip, eager) => img
    ? `<div class="mg-thumb has-photo ${cls}"><img class="mg-photo" src="${img}"${wmSet(img, CARD_SIZES)} alt="" width="400" height="340"${eager === true ? ' decoding="async"' : lazy}${xo(img)}>
        ${chip ? `<span class="mg-chip">${chip}</span>` : ""}${AV}</div>`
    : `<div class="mg-thumb ${cls}">
      <span class="mg-big${String(big).length > 8 ? " long" : ""}">${big}</span>${small ? `<span class="mg-small">${small}</span>` : ""}
      <span class="mg-ic">${svg(icon)}</span>${AV}</div>`;
  const tags = (arr) => `<div class="mg-tags">${arr.filter(Boolean).map((t) => `<span>${esc(t)}</span>`).join("")}</div>`;
  /* ---------- Kho tool: logo thật của tool, không có thì tên + biểu tượng chung theo nhóm ---------- */
  // Logo lấy từ ảnh đại diện tổ chức trên GitHub (github.com/<tên>.png). Thêm tool mới có logo: thêm một dòng vào đây.
  const LOGO = { "Ollama": "ollama", "Open WebUI": "open-webui", "ComfyUI": "Comfy-Org", "Whisper": "openai", "yt-dlp": "yt-dlp", "n8n": "n8n-io",
    "MarkItDown": "microsoft", "Claude Skills": "anthropics", "Prompt Engineering Guide": "dair-ai", "CLAUDE.md": "anthropics", "SKILL.md": "anthropics", "Custom instructions": "openai" };
  // Nhóm tool → biểu tượng chung (nghiên cứu: kính lúp, tài chính: đồng tiền…)
  const CAT = {
    research: ["Nghiên cứu", '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>'],
    finance: ["Tài chính", '<circle cx="12" cy="12" r="8.5"/><path d="M14.8 9.2c-.5-1-1.6-1.6-2.8-1.6-1.6 0-2.8.9-2.8 2.1 0 2.9 5.8 1.6 5.8 4.5 0 1.2-1.2 2.2-3 2.2-1.3 0-2.5-.6-3-1.7M12 6v1.6M12 16.4V18"/>'],
    video: ["Video", '<rect x="3" y="6" width="12.5" height="12" rx="3"/><path d="M15.5 10.5 21 7.5v9l-5.5-3"/>'],
    write: ["Viết", '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>'],
    data: ["Số liệu", '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>'],
    image: ["Hình ảnh", '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>'],
    audio: ["Âm thanh", '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>'],
    auto: ["Tự động hóa", '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>'],
    download: ["Tải về", '<path d="M12 4v11M7 10.5l5 5 5-5M4 20h16"/>'],
    chat: ["Trò chuyện", '<path d="M4 5h16v11H9l-5 4z"/>'],
    learn: ["Học", '<path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2z"/><path d="M4 20a2 2 0 0 0 2 2h13v-4"/>'],
    memory: ["Ghi nhớ", '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h4"/>'],
    code: ["Lập trình", '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>']
  };
  const CAT_RULES = [[/video|kịch bản|clip/, "video"], [/giọng nói|âm thanh|chép lại/, "audio"], [/tiền|tài chính|ngân sách|đầu tư/, "finance"],
    [/số liệu|phân tích|thống kê/, "data"], [/tóm tắt|nghiên cứu|tìm hiểu|tra cứu|tài liệu/, "research"], [/vẽ|ảnh|hình/, "image"],
    [/lặp|tự động|robot/, "auto"], [/tải video|tải về/, "download"], [/trò chuyện|chat/, "chat"], [/sách|học|câu lệnh mẫu/, "learn"],
    [/nhớ|dặn|kỹ năng|skill/, "memory"], [/viết|giọng/, "write"], [/code|lập trình/, "code"]];
  const catOf = (d) => { const s = norm(`${d.title} ${d.desc}`); const r = CAT_RULES.find(([re]) => re.test(s) || re.test(`${d.title} ${d.desc}`.toLowerCase())); return r ? r[1] : "chat"; };
  function toolThumb(d, i) {
    const t = typeOf(d.type), c = CAT[catOf(d)], owner = LOGO[d.ten];
    const name = d.ten || t.label;
    return `<div class="mg-thumb tool-thumb ${t.cls}">
      <span class="tool-cat">${svg2(c[1])}${c[0]}</span>
      ${owner ? `<img class="tool-logo" src="https://github.com/${owner}.png?size=200" alt="Logo ${esc(name)}" width="96" height="96"${i >= firstRow() ? lazy : ' decoding="async"'}>` : `<span class="tool-ic">${svg2(c[1])}</span>`}
      <span class="tool-name${owner || d.ten ? "" : " sm"}">${esc(owner ? name : d.ten || d.title)}</span></div>`;
  }
  const svg2 = (p) => `<svg viewBox="0 0 24 24">${p}</svg>`;
  // i: thứ tự thẻ trong lưới (từ thẻ thứ 4 ảnh mới tải khi cuộn tới) · lv === 2: thẻ nằm ngay dưới tiêu đề trang (trong kho), báo cho máy đọc là tiêu đề cấp 2
  function card(d, i, lv) {
    const t = typeOf(d.type);
    const no = String(d.bai || d.top || (d.id.match(/-(\d+)/) || [])[1] || "").padStart(2, "0");
    const big = d.type === "Hướng dẫn" ? `Bài ${no}` : d.ten ? esc(d.ten) : no;
    const act = d.type === "Skill & .md" && d.tenfile && d.tenfile.length <= 12 ? `Tải ${d.tenfile}` : t.act;
    const who = d.type === "Hướng dẫn" ? `${d.minutes} phút đọc` : d.for || "";
    return `<article class="mg-card ${t.cls}" data-open="${esc(d.id)}" tabindex="0">
      ${d.type === "Hướng dẫn" ? thumb(t.cls, big, "", t.ic, photo(d.id, 720, 600)) : toolThumb(d, +i || 0)}
      ${tags([t.label, who])}
      <h3${lv === 2 ? ' aria-level="2"' : ""}>${heading(d)}</h3>
      <p>${esc(d.desc)}</p>
      <button class="mg-act" data-act="${esc(d.id)}">${esc(act)} →</button>
    </article>`;
  }


  /* ---------- Học AI từ số 0 (04/12/2026; bỏ tên "lớp 5" theo yêu cầu, route vẫn là #/lop-5): lấy cảm hứng Claude Academy, màu Hello AI ----------
     Trang chủ: "lộ trình" 6 thẻ xếp nghiêng như quạt bài (dải màu trên đầu + huy hiệu biểu tượng hình bát giác),
     thẻ 1 có nút "Bắt đầu". Trang #/lop-5: đầu trang kiểu khoá học (thông tin khoá) + danh sách bài dạng hàng. */
  const HOC_IC = {
    1: '<path d="M12 3.5l1.8 4.7 4.7 1.8-4.7 1.8L12 16.5l-1.8-4.7L5.5 10l4.7-1.8z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
    2: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4 3.5V16h0a2.5 2.5 0 0 1-2-2.5z"/><path d="M8 9h8M8 12h5"/>',
    3: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.2"/><circle cx="12" cy="12" r="1"/>',
    4: '<path d="M14.5 5.5l4 4L9 19H5v-4z"/><path d="M12.5 7.5l4 4"/>',
    5: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="M4 17l5-4.5 3.5 3 3-2.5 4.5 4"/>',
    6: '<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M8.5 3v4M15.5 3v4"/><path d="M8 15l2.2 2 4.3-4"/>'
  };
  const HOC_TONE = ["h-lime", "h-moss", "h-ink", "h-fog", "h-peach", "h-sky"];
  /* Học AI gồm nhiều academy (hoc-ai.json). Bài có "academy: <id>" + "khoa: <id khoá>" thuộc academy đó; bài không ghi academy thuộc "AI từ bước 0". */
  let ACADEMY = [];
  const acOf = (d) => d.academy || "buoc-0";
  const acGet = (id) => ACADEMY.find((a) => a.id === id);
  const byBai = (a, b) => (a.bai || 0) - (b.bai || 0);
  const acLessons = (id, khoa) => ITEMS.filter((d) => d.type === "Hướng dẫn" && acOf(d) === id && (!khoa || d.khoa === khoa)).sort(byBai);
  const acOrdered = (a) => (a.courses && a.courses.length ? a.courses.flatMap((c) => acLessons(a.id, c.id)) : acLessons(a.id));
  const hocList = () => acLessons("buoc-0");
  const hocNo = (d, i) => String(d.bai || i + 1).padStart(2, "0");
  const hocBadge = (d, i) => `<span class="hc-badge"><svg viewBox="0 0 24 24">${(!d.academy && HOC_IC[d.bai]) || HOC_IC[(i % 6) + 1]}</svg></span>`;
  const hocMins = (L) => L.reduce((t, d) => t + (d.minutes || 1), 0);
  function hocFan(L) {
    const cards = L.map((d, i) => `<article class="hc-card ${HOC_TONE[i % HOC_TONE.length]}" data-open="${esc(d.id)}" tabindex="0" style="--r:${[-3, 1.5, -1, 2, -2, 1][i % 6]}deg">
        <div class="hc-top">${hocBadge(d, i)}</div>
        <div class="hc-body"><span class="hc-no">Bài ${hocNo(d, i)}</span><h3>${esc(d.title)}</h3>
          ${i === 0 ? `<span class="hc-go">Bắt đầu học <i>→</i></span>` : `<span class="hc-min">${d.minutes || 1} phút đọc</span>`}</div>
      </article>`).join("");
    return `<div class="hc-fan">${cards}</div>
      <div class="hc-meta"><span><b>Khoá học miễn phí</b></span><span>${L.length} bài</span><span>khoảng ${hocMins(L)} phút</span><span>dành cho người mới, ai đọc cũng hiểu</span>
        <a class="hc-all" href="#/hoc/buoc-0">Xem cả khoá →</a><a class="hc-all" href="#/lop-5">Tất cả lộ trình học →</a></div>`;
  }
  function hocRows(L) {
    return `<ol class="hc-rows">${L.map((d, i) => `<li class="hc-row ${HOC_TONE[i % HOC_TONE.length]}" data-open="${esc(d.id)}" tabindex="0">
        ${hocBadge(d, i)}
        <div class="hc-rt"><span class="hc-no">Bài ${hocNo(d, i)} · ${d.minutes || 1} phút đọc</span><h3>${esc(d.title)}</h3><p>${esc(d.desc)}</p></div>
        <span class="hc-arrow">→</span></li>`).join("")}</ol>`;
  }

  /* ---------- dữ liệu News (tin-hot.md) và Review model (model-ai.md) ---------- */
  let NEWS = null, MODELS = null;
  const NEWS_TONE = { "prompt": "t-prompt", "skill": "t-skill", "công cụ": "t-repo", "repo": "t-repo", "mẹo": "t-guide", "hướng dẫn": "t-guide" };
  const newsTone = (t) => NEWS_TONE[t.toLowerCase()] || "t-lime";
  async function loadNews() {
    if (NEWS) return NEWS;
    try {
      const src = (await text("tin-hot.md")).replace(/<!--[\s\S]*?-->/g, "").split(/^##\s+Hashtag/m)[0];
      NEWS = [...src.matchAll(/^\s*-\s+(.+)$/gm)].map((m) => {
        const [tag, title, date, url, sum, img, credit, imgPage, hn] = m[1].split("|").map((s) => (s || "").trim());
        return { tag, title, date, url, sum, img, credit, imgPage, hn };
      }).filter((n) => n.title);
    } catch (e) { NEWS = []; }
    return NEWS;
  }
  // top === true: thẻ ở trang Tin tức (tiêu đề thẻ là cấp 2) · i: thứ tự thẻ, hàng đầu của trang Tin tức tải ảnh ngay
  const newsCard = (n, i, top) => { top = top === true;
    const [dd, mm] = (n.date || "").split("/");
    // ảnh của tin (có giấy phép, xem quy tắc trong tin-hot.md); chưa có thì dùng ảnh mẫu
    const credit = n.credit ? `<p class="mg-credit">Ảnh: ${n.imgPage && !n.url ? `<a href="${esc(n.imgPage)}" target="_blank" rel="noopener">${esc(n.credit)}</a>` : esc(n.credit)}</p>` : "";
    const inner = `${thumb(newsTone(n.tag), esc(dd || "AI"), mm ? `tháng ${esc(mm)}` : "", "arrow", n.img || photo("tin-" + n.title.slice(0, 24)), "", top && i < firstRow())}
      ${tags([n.tag, n.date])}<h3${top ? ' aria-level="2"' : ""}>${esc(n.title)}</h3>${n.sum ? `<p>${esc(n.sum)}</p>` : ""}${n.hn ? `<div class="mg-hn"><b>Hiểu nhanh:</b> ${esc(n.hn)}</div>` : ""}${credit}`;
    return n.url ? `<a class="mg-card" href="${esc(n.url)}" target="_blank" rel="noopener">${inner}</a>` : `<div class="mg-card">${inner}</div>`;
  };

  // tiêu đề mục kiểu "See what we've / written lately": dòng nhạt + dòng đậm
  // top === true: đây là tiêu đề lớn đầu trang (Tin tức, Xếp hạng AI, Kho AI): vẫn là thẻ h2 cho đúng kiểu chữ, nhưng báo cho máy đọc màn hình là tiêu đề cấp 1
  // Tiêu đề mục trang chủ (07/12/2026, người dùng chốt): một dòng "Cách sử dụng AI", chữ AI đậm xanh phát sáng
  const secHeadAI = (light, right) => `<div class="mg-sec-head sh-ai"><h2>${esc(light)} <b>AI</b></h2>${right || ""}</div>`;
  const secHead = (light, bold, right, top) => `<div class="mg-sec-head"><h2${top === true ? ' role="heading" aria-level="1"' : ""}>${esc(light)}<br><b>${esc(bold)}</b></h2>${right || ""}</div>`;
  const more = (href, n) => `<a class="mg-more" href="${href}">Xem tất cả${n ? ` ${n}` : ""} →</a>`;
  /* Trang chủ (06/12/2026): mọi nút "Xem tất cả" cùng một kiểu, nằm dưới cùng bên phải của mục */
  const secSub = (t, cls = "") => `<p class="sec-sub ${cls}">${t}</p>`;   // khuôn khối kiểu Rundown (07/12/2026): tiêu đề 2 dòng + 1 câu phụ đề + nội dung + "Xem tất cả →"
  const secFoot = (link) => `<div class="sec-foot">${link}</div>`;

  /* ---------- Review model: số liệu thật từ Arena và Artificial Analysis (model-ai.md) ---------- */
  const ORG_COLOR = { Google: "#4285f4", Anthropic: "#d97757", OpenAI: "#10a37f", Meta: "#8b5cf6", Kimi: "#c9cfc0", Alibaba: "#615ced", StepFun: "#0e9f9f", xAI: "#3a3a3a", DeepSeek: "#4d6bfe" };
  const orgColor = (o) => ORG_COLOR[o] || "#5b6157";
  // logo hãng: ảnh đại diện tổ chức trên GitHub
  const ORG_LOGO = { Google: "google", Anthropic: "anthropics", OpenAI: "openai", Meta: "facebook", Kimi: "MoonshotAI", Alibaba: "QwenLM", StepFun: "stepfun-ai", xAI: "xai-org", DeepSeek: "deepseek-ai" };
  const orgLogo = (o) => ORG_LOGO[o] ? `https://github.com/${ORG_LOGO[o]}.png?size=80` : "";
  // logo SẢN PHẨM của model (Claude, ChatGPT, Gemini…): biểu tượng chính thức lấy từ trang của chính sản phẩm.
  // Thêm model mới: thêm một dòng [mẫu tên model, tên miền sản phẩm].
  const MODEL_SITE = [[/claude/i, "claude.ai"], [/gpt|chatgpt|^o\d/i, "chatgpt.com"], [/gemini/i, "gemini.google.com"], [/muse|llama/i, "meta.ai"],
    [/kimi/i, "kimi.com"], [/qwen/i, "chat.qwen.ai"], [/^step/i, "stepfun.com"], [/grok/i, "grok.com"], [/deepseek/i, "chat.deepseek.com"], [/mistral|le chat/i, "chat.mistral.ai"],
    [/minimax/i, "minimax.io"], [/^glm/i, "z.ai"], [/tencent|^hy\d/i, "yuanbao.tencent.com"], [/ernie/i, "baidu.com"], [/mimo/i, "mi.com"], [/inkling/i, "thinkingmachines.ai"], [/^amazon|nova/i, "aws.amazon.com"]];
  const modelLogo = (name, org) => { const m = MODEL_SITE.find(([re]) => re.test(name)); return m ? `https://www.google.com/s2/favicons?domain=${m[1]}&sz=128` : orgLogo(org); };
  const modelIcon = (x, lz) => { const u = modelLogo(x.name, x.org); return u ? `<img class="org-dot" src="${u}" alt="${esc(x.name)}" title="${esc(x.name)}" width="26" height="26"${lz === true ? lazy : ""}>` : orgDot(x.org, lz); };
  const baseName = (n) => norm(n).replace(/\(.*?\)/g, " ").replace(/\b(max|high|xhigh|low|full|default fallback|default|fallback)\b/g, " ").replace(/\s+/g, " ").trim();
  async function loadModels() {
    if (MODELS) return MODELS;
    const empty = { arena: { rows: [] }, aa: { rows: [] } };
    try {
      const src = (await text("model-ai.md")).replace(/\r/g, "").replace(/<!--[\s\S]*?-->/g, "");
      const sec = (name) => {
        const body = (src.split(new RegExp(`^##\\s+${name}\\s*$`, "m"))[1] || "").split(/^##\s/m)[0];
        const meta = (k) => (body.match(new RegExp(`^${k}:\\s*(.+)$`, "m")) || [])[1] || "";
        return { url: meta("nguon"), date: meta("ngay"), total: meta("tong"), rows: [...body.matchAll(/^\s*-\s+(.+)$/gm)].map((m) => m[1].split("|").map((s) => s.trim())) };
      };
      const a = sec("Arena"), b = sec("Artificial Analysis");
      const num = (v) => (v === "" || v == null ? null : parseFloat(v));
      a.rows = a.rows.map(([rank, name, org, score, cost]) => ({ rank: +rank, name, org, score: num(score), cost: num(cost) }));
      b.rows = b.rows.map(([name, org, idx, cost, time, ttft, ctx], i) => {
        const hit = a.rows.filter((r) => baseName(r.name) === baseName(name)).sort((x, y) => y.score - x.score)[0];
        return { rank: i + 1, name, org, index: num(idx), cost: num(cost), time: num(time), ttft: num(ttft), ctx, elo: hit ? hit.score : null, eloRank: hit ? hit.rank : null };
      });
      MODELS = { arena: a, aa: b };
    } catch (e) { MODELS = empty; }
    return MODELS;
  }
  const money = (v) => v == null ? "—" : `$${v.toFixed(2)}`;
  const orgDot = (o, lz) => orgLogo(o) ? `<img class="org-dot" src="${orgLogo(o)}" alt="${esc(o)}" title="${esc(o)}" width="26" height="26"${lz === true ? lazy : ""}>` : `<i class="org-dot" style="--o:${orgColor(o)}">${esc(o[0])}</i>`;
  const srcLine = (s, label) => s.url ? `<p class="rv-src">Nguồn: <a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(label)}</a>${s.date ? ` · số liệu ngày ${esc(s.date)}` : ""}${s.total ? ` · ${esc(s.total)}` : ""}</p>` : "";
  // thẻ ở trang chủ: model mạnh nhất của mỗi hãng theo Intelligence Index
  const topByOrg = (rows) => rows.filter((r, i) => rows.findIndex((x) => x.org === r.org) === i);
  const modelCard = (x) => `<div class="mg-card t-model">
      ${thumb("t-model", "", "", "arrow", photo("model-" + x.name, 720, 600), `${x.index}<small>/100</small>`)}
      ${tags([`Hạng ${x.rank}`, x.org, x.ctx ? `Ngữ cảnh ${x.ctx}` : ""])}
      <h3><span class="nm">${esc(x.name)}.</span></h3>
      <div class="mg-bars">
        <div><span>Trí tuệ</span><i style="--v:${x.index}%"></i><b>${x.index}</b></div>
        <div><span>Arena</span><i style="--v:${x.elo ? (x.elo - 1400) / 1.5 : 0}%"></i><b>${x.elo ?? "—"}</b></div>
        <div><span>Chi phí/việc</span><i style="--v:${x.cost == null ? 0 : Math.min(100, x.cost * 4)}%"></i><b>${x.cost == null ? "—" : "$" + Math.round(x.cost)}</b></div>
      </div>
    </div>`;
  const faces = (rows) => `<div class="mg-faces">${topByOrg(rows).slice(0, 7).map((x) => `<img src="${modelLogo(x.name, x.org)}" alt="${esc(x.name)}" title="${esc(x.name)}" width="36" height="36">`).join("")}</div>`;
  const facesOrg = (rows) => `<div class="mg-faces">${[...new Set(rows.map((r) => r.org))].slice(0, 7).map((o) => orgLogo(o) ? `<img src="${orgLogo(o)}" alt="${esc(o)}" title="${esc(o)}" width="36" height="36">` : `<span style="background:${orgColor(o)};color:#fff" title="${esc(o)}">${esc(o[0])}</span>`).join("")}</div>`;
  // bảng theo dõi nhỏ ở trang chủ: 2 cột, mỗi cột 5 model
  function tracker(M) {
    const col = (title, sub, rows, val, href) => `<div class="trk-col"><div class="trk-h"><b>${title}</b><span>${sub}</span></div>
      ${rows.slice(0, 5).map((r, i) => `<a class="trk-row" href="${href}"><span class="trk-rk${i === 0 ? " one" : ""}">${i + 1}</span>${modelIcon(r)}
        <span class="trk-nm">${esc(r.name)}<small>${esc(r.org)}</small></span><span class="trk-v">${val(r)}</span></a>`).join("")}</div>`;
    const maxI = M.aa.rows[0]?.index || 100;
    return `<div class="trk">
      ${col("Arena", "người dùng bỏ phiếu", M.arena.rows, (r) => `<b>${r.score.toLocaleString("vi-VN")}</b><i style="--v:${(r.score - 1480) / 0.5}%"></i>`, "#/model")}
      ${col("Trí tuệ", "Artificial Analysis", M.aa.rows, (r) => `<b>${r.index}</b><i style="--v:${(r.index / maxI) * 100}%"></i>`, "#/model")}
      <p class="trk-src">Số liệu: <a href="${esc(M.arena.url)}" target="_blank" rel="noopener">arena.ai</a> ${esc(M.arena.date)} · <a href="${esc(M.aa.url)}" target="_blank" rel="noopener">artificialanalysis.ai</a> ${esc(M.aa.date)}</p>
    </div>`;
  }

  /* --- Kiểu 1: bảng xếp hạng Arena (người dùng bỏ phiếu) --- */
  function rvArena(M) {
    const a = M.arena, top = a.rows[0]?.score || 1, low = Math.min(...a.rows.map((r) => r.score)) - 10;
    return `<div class="rv1">
      <div class="rv1-head"><div><span class="rv-kicker">Text Arena</span><h3 aria-level="2">Người dùng thật chấm điểm</h3><p>Hai AI trả lời cùng một câu hỏi, người dùng chọn câu hay hơn. Thắng nhiều thì điểm cao.</p></div>
        <div class="rv1-stat"><b>${esc((a.total.split("·")[0] || "").trim())}</b><span>${esc((a.total.split("·")[1] || "").trim())}</span></div></div>
      <div class="rv1-tabs"><span class="on">Chữ</span><span>Lập trình web</span><span>Nhìn ảnh</span><span>Tạo ảnh</span><span>Tạo video</span></div>
      <table class="rv1-table"><thead><tr><th>Hạng</th><th>Model</th><th>Điểm</th><th class="hide-m"></th><th>Chi phí mỗi việc</th></tr></thead><tbody>
      ${a.rows.map((r) => `<tr${r.rank <= 3 ? ` class="top"` : ""}><td><span class="rk">${r.rank}</span></td><td>${modelIcon(r, r.rank > 8)}<b>${esc(r.name)}</b><small>${esc(r.org)}</small></td>
        <td class="sc">${r.score.toLocaleString("vi-VN")}</td><td class="hide-m"><i class="bar" style="--v:${((r.score - low) / (top - low)) * 100}%;--o:${orgColor(r.org)}"></i></td><td>${money(r.cost)}</td></tr>`).join("")}
      </tbody></table>${srcLine(a, "Arena (arena.ai)")}</div>`;
  }

  /* --- Kiểu 2: biểu đồ chỉ số (kiểu Artificial Analysis) --- */
  const RV2 = [
    { k: "index", t: "Trí tuệ", d: "Intelligence Index. Điểm trung bình trên bộ bài kiểm tra chuẩn.", fmt: (v) => v, better: "Cao hơn là tốt hơn" },
    { k: "cost", t: "Chi phí mỗi việc", d: "Số tiền để làm xong một bài kiểm tra.", fmt: (v) => "$" + v.toFixed(2), better: "Thấp hơn là tốt hơn", low: true },
    { k: "time", t: "Thời gian mỗi việc", d: "Số phút để làm xong một bài kiểm tra.", fmt: (v) => v.toFixed(1) + " phút", better: "Thấp hơn là tốt hơn", low: true },
    { k: "ttft", t: "Chờ chữ đầu tiên", d: "Số giây từ lúc hỏi tới lúc AI bắt đầu trả lời.", fmt: (v) => v.toFixed(0) + " giây", better: "Thấp hơn là tốt hơn", low: true }
  ];
  function rvChart(M, metric = 0) {
    const m = RV2[metric], rows = M.aa.rows.filter((r) => r[m.k] != null).sort((x, y) => m.low ? x[m.k] - y[m.k] : y[m.k] - x[m.k]);
    const max = Math.max(...rows.map((r) => r[m.k]));
    const orgs = [...new Set(M.aa.rows.map((r) => r.org))];
    return `<div class="rv2">
      <div class="rv2-tabs">${RV2.map((x, i) => `<button data-rv2="${i}" class="${i === metric ? "on" : ""}">${x.t}</button>`).join("")}</div>
      <div class="rv2-card">
        <div class="rv2-title"><div><h3 aria-level="2">${m.t}</h3><p>${m.d}</p></div><span class="rv2-better">${m.better}</span></div>
        <div class="rv2-chart">${rows.map((r) => `<div class="rv2-row"><span class="rv2-name">${esc(r.name)}</span>
          <span class="rv2-track"><i style="--v:${(r[m.k] / max) * 100}%;--o:${orgColor(r.org)}"></i></span><b>${m.fmt(r[m.k])}</b></div>`).join("")}</div>
        <div class="rv2-legend">${orgs.map((o) => `<span><i style="background:${orgColor(o)}"></i>${esc(o)}</span>`).join("")}</div>
      </div>${srcLine(M.aa, "Artificial Analysis")}</div>`;
  }

  /* --- Kiểu 3: thẻ review kiểu tạp chí (model mạnh nhất của mỗi hãng) --- */
  function rvCards(M) {
    const best = topByOrg(M.aa.rows);
    const [hero, ...rest] = best;
    const ring = (v, big) => `<span class="rv3-ring${big ? " big" : ""}" style="--v:${v}"><b>${v}</b><small>/100</small></span>`;
    const facts = (x) => `<dl class="rv3-facts"><div><dt>Hạng trí tuệ</dt><dd>#${x.rank}</dd></div><div><dt>Điểm Arena</dt><dd>${x.elo ? x.elo.toLocaleString("vi-VN") : "—"}</dd></div>
      <div><dt>Chi phí/việc</dt><dd>${money(x.cost)}</dd></div><div><dt>Chờ chữ đầu</dt><dd>${x.ttft == null ? "—" : Math.round(x.ttft) + " giây"}</dd></div></dl>`;
    return `<div class="rv3">
      <article class="rv3-hero no-photo">${ring(hero.index, true)}
        <div class="rv3-hero-body"><span class="rv-kicker">${modelIcon(hero)}Thông minh nhất hiện nay</span>
          <h3 aria-level="2">${esc(hero.name)}</h3><p>${esc(hero.org)} · ngữ cảnh ${esc(hero.ctx)}</p>${facts(hero)}</div></article>
      <div class="rv3-grid">${rest.map((x, i) => `<article class="rv3-card"><div class="rv3-top">${modelIcon(x, i >= 3)}<span>${esc(x.org)}</span>${ring(x.index)}</div>
        <h3 aria-level="2">${esc(x.name)}</h3>${facts(x)}</article>`).join("")}</div>
      ${srcLine(M.aa, "Artificial Analysis")}${srcLine(M.arena, "Arena (arena.ai)")}</div>`;
  }

  const RV_KIEU = [["1", "Bảng xếp hạng", "kiểu Arena"], ["2", "Biểu đồ chỉ số", "kiểu Artificial Analysis"], ["3", "Thẻ review", "kiểu tạp chí"]];
  async function modelPage(kieu = "3") {
    const app = cur;
    document.title = "Xếp hạng AI · Hello AI Vietnam";
    const M = await loadModels();
    app.innerHTML = `${secHead("Xếp hạng AI,", "ai đang dẫn đầu", faces(M.aa.rows), true)}
      <div class="rv-switch"${kieu === "3" ? " hidden" : ""}>${RV_KIEU.map(([k, t, s]) => `<a href="#/model/${k}" class="${k === kieu ? "on" : ""}"><b>Option ${k}.</b> ${t} <small>${s}</small></a>`).join("")}</div>
      <div id="rv-body">${kieu === "2" ? rvChart(M) : kieu === "3" ? rvCards(M) : rvArena(M)}</div>`;
    if (!modelPage.bound) {
      modelPage.bound = true;
      app.addEventListener("click", (e) => {
        const b = e.target.closest("[data-rv2]"); if (!b || !MODELS) return;
        document.getElementById("rv-body").innerHTML = rvChart(MODELS, +b.dataset.rv2);
      });
    }
    toTop(app);
  }

  /* ---------- tiêu đề đổi luân phiên (danh sách ở slogan.md) ---------- */
  let WORDS = ["**Ngôn ngữ lập trình mới** chính là tiếng mẹ đẻ của bạn."];
  // "**Phần đầu** phần sau." → phần đầu chữ đậm, phần sau chữ mảnh, cùng một dòng (kiểu "Hey, we're Basho. See our…")
  // "... | Tên · chức danh, năm" → câu nói của chuyên gia, kèm dòng ghi người nói (04/12/2026)
  const fmtLine = (line) => {
    const [s, by] = line.split(/\s+\|\s+/);
    const m = s.match(/^\*\*(.+?)\*\*\s*(.*)$/);   // giữ dấu phẩy sau phần chữ đậm
    const head = m ? m[1] : "", tail = (m ? m[2] : s).trim();
    const q = (head ? `<b>${esc(head)}</b>${!tail || /^[,.]/.test(tail) ? "" : " "}` : "") + esc(tail);
    return by ? `<span class="mg-q">“${q}”</span><span class="mg-by">${esc(by)}</span>` : q;
  };
  const ROT_MS = 8 * 60 * 60 * 1000;                       // đổi câu mỗi 8 tiếng (04/12/2026)
  const rotIndex = () => Math.floor(Date.now() / ROT_MS) % WORDS.length;
  let rotTimer = null;
  async function loadWords() {
    try {
      const raw = (await text("slogan.md")).replace(/<!--[\s\S]*?-->/g, "");
      const list = [...raw.matchAll(/^\s*-\s+(.+)$/gm)].map((m) => m[1].trim()).filter(Boolean);
      if (list.length) WORDS = list;
    } catch (e) {}
  }
  function startRotate() {
    clearInterval(rotTimer);
    const box = document.getElementById("rot");
    if (!box || WORDS.length < 2) return;
    let i = rotIndex();
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    rotTimer = setInterval(() => {                        // kiểm tra mỗi 10 giây, đổi khi tới mốc 8 tiếng
      if (!document.body.contains(box)) return clearInterval(rotTimer);
      const n = rotIndex();
      if (n === i) return;
      i = n;
      box.classList.add("fade");
      setTimeout(() => { box.innerHTML = fmtLine(WORDS[i]); box.classList.remove("fade"); }, calm ? 0 : 450);
    }, 10000);
  }

  /* ---------- trang chủ: Kho tool · News · Học AI từ số 0 (không có thanh tab; điều hướng nằm ở thanh bên trái) ---------- */
  /* Trang chủ (chốt 04/12/2026: Option B) — một trang duy nhất, thanh tab dính, cuộn xuống là xem hết.
     Đầu trang: tiêu đề + bảng điện Review AI (thay ô tìm kiếm). Mục đầu tiên là cổng Kho tool (khoHub). */
  const MI = {   // ký hiệu chỉ số: trí tuệ (đồng hồ đo, xanh chanh) · giá mỗi việc (đồng xu, xanh dương)
    iq: '<svg viewBox="0 0 24 24"><path d="M3.5 16.5a8.5 8.5 0 1 1 17 0"/><path d="m12 16.5 4.2-5"/><circle cx="12" cy="16.5" r="1.2"/></svg>',
    cost: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M14.6 9.3c-.5-.9-1.5-1.4-2.6-1.4-1.5 0-2.6.8-2.6 1.9 0 2.7 5.4 1.5 5.4 4.2 0 1.1-1.1 2-2.8 2-1.2 0-2.3-.5-2.8-1.5M12 6.2v1.6M12 16.3v1.5"/></svg>',
    info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.1"/></svg>'
  };
  const fmtCost = (c) => c == null ? "—" : `$${c.toFixed(2).replace(".", ",")}`;
  // Bảng điện (chốt 04/12/2026, kiểu Op1): dải đen 1 dòng chạy ngang, rê chuột thì dừng.
  // Mỗi model: huy hiệu hạng (top 3 có huy chương vàng · bạc · đồng, số 1 to nhất) · logo · tên ngắn + thanh điểm · điểm trí tuệ · giá Rẻ / Vừa / Đắt.
  const shortName = (n) => { let s = n.replace(/\(.*?\)/g, "").trim(), t;
    while ((t = s.replace(/\s+(max|xhigh|high|low|full)$/i, "")) !== s && t.includes(" ")) s = t; return s; };
  const costTier = (c) => c == null ? ["na", "Chưa có giá"] : c <= 2 ? ["re", "Rẻ"] : c <= 7 ? ["vua", "Vừa"] : ["dat", "Đắt"];
  const MEDAL = ["vang", "bac", "dong"];
  const medal = (r) => r > 3 ? `<em class="rk">#${r}</em>` : `<span class="md md-${MEDAL[r - 1]}" title="Hạng ${r}"><svg viewBox="0 0 24 30" aria-hidden="true">
      <path class="rb" d="M6 1h5l3 9H9zM18 1h-5l-3 9h5z"/><circle class="ci" cx="12" cy="19" r="9.5"/><circle class="ri" cx="12" cy="19" r="7"/>
      ${r === 1 ? '<path class="st" d="m12 14.2 1.5 3 3.3.5-2.4 2.3.6 3.3-3-1.6-3 1.6.6-3.3-2.4-2.3 3.3-.5z"/>' : `<text x="12" y="22.6" text-anchor="middle">${r}</text>`}</svg></span>`;
  /* Hero · bảng Top AI ĐỨNG YÊN (07/12/2026, người dùng: không chuyển động, màu tệp với nền, không dùng tông nổi).
     7 ô xếp ngang trải hết bề ngang: hạng, logo, tên, điểm, giá mỗi việc, nhãn dễ hiểu. Điện thoại: vuốt ngang, không tự chạy. */
  /* Dải con số ở hero: người dùng chốt 07/12/2026 kiểu "Viên xanh nhạt" (phương án 1, bản đã giảm độ nổi, không phát sáng).
     Ô cuối ghi "Miễn phí · lộ trình bước 0" vì Gemini, ChatGPT, Claude đã có giá 145k (không còn "miễn phí toàn bộ"). */
  const PR_IC = { book: '<path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2z"/><path d="M4 20a2 2 0 0 0 2 2h13v-4"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/>',
    gift: '<rect x="3.5" y="9" width="17" height="11.5" rx="2"/><path d="M3.5 13h17M12 9v11.5M12 9C9 9 7 7.8 7 6.2S8.6 3.6 12 9c3.4-5.4 5-4.4 5-2.8S15 9 12 9"/>' };
  const proofRow = (L) => `<div class="pr pr1">${L.map(([ic, n, t]) => `<span class="pr-i"><i class="pr-ic"><svg viewBox="0 0 24 24" aria-hidden="true">${PR_IC[ic]}</svg></i><span class="pr-t"><b>${n}</b><small>${t}</small></span></span>`).join("")}</div>`;
  const tbName = (x) => { const w = shortName(x.name).split(" ")[0]; return w.length > 8 && w.includes("-") ? w.split("-")[0] : w; };   // tên ngắn: "MiniMax-M4" → "MiniMax", "GPT-6.2" giữ nguyên
  function rdBoard(M) {
    const rows = topByOrg(M.aa.rows).slice(0, 8);   // 8 model (người dùng chốt 07/12/2026)
    if (!rows.length) return "";
    const top = rows[0], priced = rows.slice(1).filter((x) => x.cost != null);
    const cheap = priced.reduce((a, b) => (b.cost < a.cost ? b : a), priced[0]), others = priced.filter((x) => x !== cheap);
    const value = others.reduce((a, b) => (b.index / b.cost > a.index / a.cost ? b : a), others[0]);
    const timed = rows.filter((x) => x.time != null), fast = timed.reduce((a, b) => (b.time < a.time ? b : a), timed[0]);
    const tag = (x) => x === top ? "Giỏi nhất" : x === cheap ? "Rẻ nhất" : x === value ? "Đáng tiền" : x === fast ? "Nhanh nhất" : x.index >= top.index - 3 ? "Bám sát số 1" : "";
    const cost = (x) => x.cost != null ? `${fmtCost(x.cost)}/việc` : "chưa có giá";
    const mins = (x) => x.time != null ? `${Math.round(x.time)} phút` : "—";
    /* Bảng hàng ngang "Không khung, kẻ chân" (người dùng chốt 07/12/2026, 8 model): không khung, không nền, số hạng xám mờ, cả hàng trên một đường kẻ.
       Thêm thông tin: người dùng chốt 07/12/2026 kiểu 1 "thêm hãng và giá" (mỗi ô: tên · hãng · điểm · giá mỗi việc). Mã kiểu 2, 3 giữ lại để dùng sau.
       Thu gọn (người dùng yêu cầu 07/12/2026): ô kiểu 1 còn 1 dòng — hạng · logo · tên · điểm (bỏ dòng hãng · giá; vẫn xem được khi rê chuột). */
    const bv = "1";
    /* Kiểu 3 "Huy chương top 3" (người dùng chốt 07/12/2026): chấm vàng/bạc/đồng cho hạng 1–3, điểm trong nhãn tròn. Bỏ dòng tiêu đề và link "Xem bảng đầy đủ". */
    const tq = "3", pick = "", head = "";
    const body = (x) => bv === "1" ? `<b>${esc(tbName(x))}</b><small class="ti-org">${esc(x.org)}</small><strong>${x.index} điểm</strong><small class="ti-c">${cost(x)}</small>`
      : bv === "2" ? `<b>${esc(tbName(x))}</b><strong>${x.index} điểm</strong>${tag(x) ? `<small class="ti-tag">${tag(x)}</small>` : `<small class="ti-tag off">${cost(x)}</small>`}`
      : bv === "3" ? `<b>${esc(tbName(x))}</b><small class="ti-org">${esc(x.org)}</small><span class="ti-spec"><strong>${x.index} điểm</strong><span>${cost(x)}</span><span>${x.time != null ? mins(x) + "/việc" : "chưa đo tốc độ"}</span><span>Ngữ cảnh ${esc(x.ctx || "—")}</span></span>`
      : `<b>${esc(tbName(x))}</b><strong>${x.index} điểm</strong>`;
    const foot = bv === "2" ? `<p class="ti-foot">Điểm trí tuệ 0–100 do Artificial Analysis chấm${M.aa.date ? `, cập nhật ${esc(M.aa.date)}` : ""}. Giá là chi phí trung bình cho một việc. <a href="#/model">Xem bảng đầy đủ →</a></p>` : "";
    return `${head}<a class="tb tb-g tb-v1 th th3${bv === "0" ? "" : ` ti ti${bv}`} tq tq${tq}" href="#/model" title="Bảng điểm model AI: điểm trí tuệ 0–100. Bấm để xem đầy đủ.">${rows.map((x, i) => `<span class="tb-i" title="${esc(x.name)} · ${esc(x.org)} · ${x.index} điểm · ${cost(x)}${tag(x) ? " · " + tag(x) : ""}">
        ${bv === "1" ? `<span class="ti-r1"><em>${i + 1}</em>${modelIcon(x)}<b>${esc(tbName(x))}</b><strong>${x.index}</strong></span>${tq === "2" ? `<span class="tq-bar"><i style="width:${x.index}%"></i></span>` : ""}`
          : `<em>${i + 1}</em>${modelIcon(x)}<span class="tb-t">${body(x)}</span>`}</span>`).join("")}</a>${foot}${pick}`;
  }
  function reviewStrip(M) {
    const rows = topByOrg(M.aa.rows).slice(0, 7);
    if (!rows.length) return "";
    const tip = (x) => `${esc(x.name)} · hạng ${x.rank} · trí tuệ ${x.index}/100 · ${x.cost != null ? money(x.cost) : "chưa có giá"} mỗi việc`;
    const info = "Bảng điểm model AI: điểm trí tuệ (0–100, càng cao càng giỏi) và giá cho mỗi việc. Bấm để xem đầy đủ.";
    const item = (x) => { const [k, w] = costTier(x.cost);
      return `<span class="b1-i${x.rank === 1 ? " is-top" : ""}" title="${tip(x)}">${medal(x.rank)}${modelIcon(x)}
        <span class="b1-txt"><b class="b1-nm">${esc(shortName(x.name))}</b><span class="b1-bar"><i style="--v:${x.index}%"></i></span></span>
        <span class="b1-sc">${x.index}<small>điểm</small></span>
        <span class="tier t-${k}">${w}${x.cost != null ? ` <small>${fmtCost(x.cost)}</small>` : ""}</span></span>`; };
    const run = (inner) => `<span class="rvs-mq"><span class="rvs-run">${inner}<span class="rvs-dup" aria-hidden="true">${inner}</span></span></span>`;
    if (new URLSearchParams(location.search).get("bd") === "1") {   // kiểu Op1 cũ, vẫn xem được qua ?bd=1
      return `<a class="rvs rvb" href="#/model" title="${info}"><span class="rvs-info" title="${info}">${MI.info}</span>${run(rows.map(item).join(""))}</a>`;
    }
    // Mặc định (04/12/2026): model số 1 ghim cố định bên trái, các model còn lại chạy qua; mỗi model có số hạng và nhãn dễ hiểu.
    const top = rows[0], rest = rows.slice(1);
    const priced = rest.filter((x) => x.cost != null);
    const cheap = priced.reduce((a, b) => (b.cost < a.cost ? b : a), priced[0]);
    const others = priced.filter((x) => x !== cheap);
    const value = others.reduce((a, b) => (b.index / b.cost > a.index / a.cost ? b : a), others[0]);
    const tag = (x) => x === cheap ? ["re", "Rẻ nhất"] : x === value ? ["dt", "Đáng tiền"] : x.index >= top.index - 3 ? ["sat", "Bám sát số 1"] : x.cost == null ? ["na", "Chưa có giá"] : null;
    // Số hạng liền 1–7 theo thứ tự trên bảng, đính trên góc logo (thay cho nhãn "Giỏi nhất", 04/12/2026)
    const b3 = (x, i) => { const t = tag(x);
      return `<span class="b3-i" title="${tip(x)}"><span class="b3-ic">${modelIcon(x)}<em class="b3-rk"><small>#</small>${i + 2}</em></span><b class="b3-nm">${esc(shortName(x.name))}</b>
        <span class="b3-sc">${x.index}<small>điểm</small></span>${t ? `<span class="b3-tag g-${t[0]}">${t[1]}</span>` : ""}<i class="b3-mn" aria-hidden="true">${esc(shortName(x.name).split(" ")[0])}</i></span>`; };
    const pin = `<span class="b3-pin" title="${tip(top)}"><span class="b3-ic">${modelIcon(top)}<em class="b3-rk b3-rk1" title="Hạng 1"><small>#</small>1</em></span>
        <span class="b3-pt"><b>${esc(shortName(top.name))}</b><span>${top.index} điểm · ${fmtCost(top.cost)}/việc</span></span><strong class="b3-ps" aria-hidden="true">${top.index}</strong><i class="b3-mn" aria-hidden="true">${esc(shortName(top.name).split(" ")[0])}</i></span>`;
    return `<a class="rvs rvb rvb3" href="#/model" title="${info}">${pin}${run(rest.map(b3).join(""))}</a>`;
  }
  /* ---------- LÀM LẠI TRANG CHỦ CHO DÂN VĂN PHÒNG (06/12/2026, CHƯA chốt): xem qua ?lo=1 | ?lo=2 | ?lo=3 ----------
     Không có ?lo thì trang chủ vẫn là bản đang dùng. Ba phương án dùng chung các khối:
     motion() = đoạn chuyển động nhỏ chỉ chỗ bấm · ba() = thanh so sánh trước/sau · saver() = sơ đồ kéo thử về cơ chế tốn lượt
     egCard() = thẻ chia sẻ của chuyên gia (chuyen-gia.md, thay cho mục Tin tức) · aiPick() = chọn AI đang dùng. */
  const LO = [["2", "Ba việc", "chọn việc, xem cách làm"], ["3", "Bản đồ", "bạn đang ở chặng nào"], ["4", "Đề xuất", "một trang, một việc"], ["5", "Trang đích", "mỗi video một trang"], ["6", "Story", "lướt từng thẻ"]];
  const loBar = (lo) => `<nav class="lo-bar" aria-label="Phương án layout trang chủ">${LO.map(([k, n, s]) =>
    `<a href="?lo=${k}"${k === lo ? ' class="on"' : ""}><b>Option ${k}.</b><span> ${n}, ${s}</span></a>`).join("")}<a href="./">Trang chủ đã chốt</a></nav>`;
  // Ba việc văn phòng đầu tiên. Số phút là ƯỚC TÍNH, đo thật thì sửa ở đây.
  const JOBS = [
    { id: "email", name: "Viết email", ask: "Viết email xin dời họp sang thứ Sáu, giọng lịch sự.", old: 15, neu: 3, doc: "gemini-cong-viec-01-email-khach-va-nha-cung-cap", mo: "send",
      tip: "Gõ việc cần làm như nhắn tin, rồi bấm mũi tên gửi.", ic: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m4 7.5 8 6 8-6"/>' },
    { id: "tomtat", name: "Tóm tắt tài liệu", ask: "Tóm tắt tệp này thành 5 ý chính.", old: 30, neu: 5, doc: "gemini-cong-viec-03-tom-tat-va-bien-ban-hop", mo: "attach", file: "bao-cao.pdf",
      tip: "Bấm dấu + để đưa tệp vào. AI đọc thay bạn.", ic: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h4"/>' },
    { id: "bang", name: "Đọc bảng tính", ask: "Tháng nào bán chạy nhất?", old: 40, neu: 8, doc: "gemini-cong-viec-04-bang-tinh-ban-hang", mo: "attach", file: "doanh-thu.xlsx",
      tip: "Bấm dấu + để đưa bảng tính vào, rồi hỏi bằng lời thường.", ic: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 10h18M3 15h18M9 4v16"/>' }
  ];
  const jobPct = (j) => Math.round((j.old - j.neu) / j.old * 100);
  const jobIc = (j) => `<i class="jt-ic"><svg viewBox="0 0 24 24" aria-hidden="true">${j.ic}</svg></i>`;
  const jobTiles = () => `<div class="jt">${JOBS.map((j) => `<a href="#/doc/${j.doc}">${jobIc(j)}<b>${j.name}</b><span><s>${j.old} phút</s> → ${j.neu} phút</span><em>−${jobPct(j)}%</em></a>`).join("")}</div>`;
  // Đoạn chuyển động nhỏ: con trỏ đi tới đúng chỗ cần bấm trong một khung chat mẫu. kind: "send" (gõ rồi gửi) | "attach" (bấm + đưa tệp, rồi gửi)
  const motion = (kind, ask, file, tip) => `<figure class="mo mo-${kind}" role="img" aria-label="${esc(tip)}">
      <div class="mo-win"><div class="mo-bar"><i></i><i></i><i></i></div>
        <div class="mo-ans"><span></span><span></span><span></span></div>
        <div class="mo-box">${kind === "attach" ? `<span class="mo-chip">${esc(file)}</span>` : ""}<span class="mo-plus">+</span><span class="mo-txt"><span>${esc(ask)}</span></span><span class="mo-go">↑</span></div>
        ${kind === "attach" ? '<i class="mo-ring a"></i>' : ""}<i class="mo-ring b"></i><i class="mo-cur"></i></div>
      <figcaption>${esc(tip)}</figcaption></figure>`;
  const ba = (j) => `<div class="ba"><div class="ba-rows"><div class="ba-r old"><span>Tự làm</span><i style="--w:100%"></i><b>${j.old} phút</b></div>
      <div class="ba-r new"><span>Có AI</span><i style="--w:${Math.round(j.neu / j.old * 100)}%"></i><b>${j.neu} phút</b></div></div>
      <div class="ba-pct"><b>−${jobPct(j)}%</b><span class="rl-tag">Ước tính</span></div></div>`;
  const stage = (j) => `<div class="st-in">${motion(j.mo, j.ask, j.file, j.tip)}${ba(j)}<a class="rl-cta" href="#/doc/${j.doc}">Làm theo từng bước <i>→</i></a></div>`;
  // Sơ đồ kéo thử: mỗi câu hỏi, AI đọc lại cả cuộc trò chuyện. Cột thứ i cao i (cách cũ) hoặc quay về 1 sau mỗi 5 câu (cách mới).
  const svH = (i, step) => (step ? (i % step) + 1 : i + 1);
  const svCols = (n, step) => Array.from({ length: n }, (_, i) => `<i style="--h:${svH(i, step)}"></i>`).join("");
  const svSum = (n, step) => { let s = 0; for (let i = 0; i < n; i++) s += svH(i, step); return s; };
  const saver = (n = 20, h1) => { const a = svSum(n), b = svSum(n, 5), H = h1 ? "h1" : "h2";   // h1: dùng làm tiêu đề trang bài viết
    return `<div class="sv" data-sv>
      <div class="sv-l"><${H}>Trò chuyện càng dài, <b>AI càng tốn lượt</b></${H}>
        <p class="sv-why">Mỗi lần bạn hỏi, AI đọc lại cả cuộc trò chuyện từ đầu.</p>
        <label class="sv-in"><span>Kéo thử: bạn hỏi <b data-sv-n>${n}</b> câu</span><input type="range" min="5" max="30" value="${n}"></label>
        <div class="sv-big"><b data-sv-pct>${Math.round((1 - b / a) * 100)}%</b><span>ít phải đọc lại hơn, nếu cứ 5 câu bạn mở một cuộc trò chuyện mới</span></div></div>
      <div class="sv-r">
        <div class="sv-g old"><div class="sv-h"><span>Cách cũ · hỏi mãi một cuộc</span><b data-sv-a>${a} tin nhắn phải đọc</b></div><div class="sv-cols" data-sv-old>${svCols(n)}</div></div>
        <div class="sv-g new"><div class="sv-h"><span>Cách mới · 5 câu thì mở cuộc mới</span><b data-sv-b>${b} tin nhắn phải đọc</b></div><div class="sv-cols" data-sv-new>${svCols(n, 5)}</div></div>
      </div></div>`; };
  const bindSv = (root) => root.querySelectorAll("[data-sv]").forEach((el) => { const r = el.querySelector("input"), q = (s) => el.querySelector(s);
    r.addEventListener("input", () => { const n = +r.value, a = svSum(n), b = svSum(n, 5);
      q("[data-sv-n]").textContent = n; q("[data-sv-pct]").textContent = Math.round((1 - b / a) * 100) + "%";
      q("[data-sv-a]").textContent = a + " tin nhắn phải đọc"; q("[data-sv-b]").textContent = b + " tin nhắn phải đọc";
      q("[data-sv-old]").innerHTML = svCols(n); q("[data-sv-new]").innerHTML = svCols(n, 5); }); });
  // Chuyên gia (chuyen-gia.md): Tên | Vai trò | Chủ đề | Ý chính | Tên bài gốc | Link bài gốc | Ngày
  // Người dùng chốt 06/12/2026: mục này KHÁCH QUAN. Chỉ thuật lại điều chuyên gia nói, kèm nguồn và ngày; Hello AI không thêm ý kiến hay lời khuyên.
  /* 09/12/2026 (Tâm chốt): chuyên mục thành ĐIỂM TIN chuyên gia. Mỗi bài một file bai-chuyen-gia/*.md (mục lục bai-chuyen-gia/index.json,
     do tools/cap-nhat-chuyen-gia.py sinh), có trang đọc riêng /tin/<id>/. Thứ tự trong bài: Chi tiết → Gom gọn ý → Nguồn.
     Không chia chuyên đề, không tab lọc. Vẫn khách quan, nhưng được giải thích dễ hiểu như cho học sinh lớp 5.
     Các câu trích ngắn cũ trong chuyen-gia.md vẫn hiện sau các bài (bấm thì mở bài gốc). */
  let EXPERTS = null;
  async function loadExperts() {
    if (EXPERTS) return EXPERTS;
    let arts = [], quotes = [];
    try {
      arts = (await fetch("bai-chuyen-gia/index.json", { cache: "no-cache" }).then((r) => r.json())).map((d) => ({ id: d.id, file: d.file, title: d.title, idea: d["mo-ta"] || "",
        name: d.nguoi, role: d["vai-tro"] || "", loai: d.loai || "", srcName: d.nguon || "", url: d.link, date: d.ngay || "", img: d.anh || "", credit: d["ghi-cong"] || "", min: d.minutes }));
    } catch (e) {}
    try {
      const src = (await text("chuyen-gia.md")).replace(/<!--[\s\S]*?-->/g, "");
      quotes = [...src.matchAll(/^\s*-\s+(.+)$/gm)].map((m) => { const [name, role, tag, idea, srcName, url, date, img, credit] = m[1].split("|").map((x) => (x || "").trim()); return { name, role, tag, idea, srcName, url, date, img, credit, loai: "Trích" }; }).filter((e) => e.idea);
    } catch (e) {}
    EXPERTS = [...arts, ...quotes];
    return EXPERTS;
  }
  // Ảnh chuyên gia (06/12/2026): ảnh có giấy phép tự do từ Wikimedia Commons, lưu trong anh-chuyen-gia/; ghi công ở cột 9 (hiện khi rê chuột + cuối trang /tin/)
  const egAv = (e, cls = "eg-av") => { const ch = ((e.name || "?").replace(/\(.*?\)/g, "").trim().split(/\s+/).pop() || "?")[0];
    return e.img ? `<img class="${cls}" src="${esc(e.img)}?v=vuong1" alt="${esc(e.name)}" title="${esc(e.credit ? "Ảnh: " + e.credit : e.name)}" loading="lazy" decoding="async">` : `<i class="${cls}">${esc(ch)}</i>`; };
  const egWrap = (e, cls, inner) => e.url ? `<a class="${cls}" href="${esc(e.url)}" target="_blank" rel="noopener">${inner}</a>` : `<article class="${cls}">${inner}</article>`;
  const egSrc = (e) => `<p class="eg-src"><b>Nguồn</b>${esc(e.srcName || "chưa có")}${e.date ? ` · ${esc(e.date)}` : ""}${e.url ? " →" : ""}</p>`;
  /* Trang chủ · mục Chuyên gia (chốt 06/12/2026: phương án 3 "Nổi bật"): 1 thẻ lớn có ảnh bên trái + 5 dòng gọn bên phải */
  const egHome = (ex) => { const [f, ...rest] = ex; if (!f) return "";
      return `<div class="eg-l3">${egWrap(f, "eg eg-ft", `<span class="eg-ph">${egAv(f, "eg-big")}</span><span class="eg-ft-t">
          <span class="eg-who"><b>${esc(f.name)}</b><small>${esc(f.role)}</small></span>${f.tag ? `<span class="rl-tag">${esc(f.tag)}</span>` : ""}
          <p class="eg-q">${esc(f.idea)}</p>${egSrc(f)}</span>`)}
        <ul class="eg-rows">${rest.map((e) => `<li>${egWrap(e, "eg-row", `${egAv(e)}<span><b>${esc(e.name)}</b><small>${esc(e.role)}</small><em>${esc(e.idea)}</em></span><i>→</i>`)}</li>`).join("")}</ul></div>`; }
  const egCard = (e) => {
    const inner = `<header>${egAv(e)}<span><b>${esc(e.name)}</b><small>${esc(e.role)}</small></span></header>
      ${e.tag ? `<span class="rl-tag">${esc(e.tag)}</span>` : ""}<p class="eg-q">${esc(e.idea)}</p>
      ${egSrc(e)}`;
    return egWrap(e, "eg", inner); };
  const egHead = (right) => secHead("Chuyên gia nói gì,", "về cách dùng AI", right);
  /* Trang chủ · "Góc nhìn chuyên gia" (07/12/2026, thay 2 mục bản tin và tin của Rundown, thay kiểu "Nổi bật"): xếp như mục bản tin của The Rundown.
     2 thẻ lớn + 3 thẻ nhỏ, mỗi thẻ: ảnh, chủ đề, ý chính, người nói, nguồn và ngày. Vẫn khách quan: chỉ thuật lại, có link bài gốc. */
  const nlCard = (e, i) => egWrap(e, `nl nl-${i < 2 ? "big" : "sm"}`, `<span class="nl-ph">${egAv(e, "eg-big")}</span>
      <span class="nl-t">${e.tag ? `<span class="rl-tag">${esc(e.tag)}</span>` : ""}<p class="nl-q">${esc(e.idea)}</p>
        <span class="nl-by"><b>${esc(e.name)}</b><small>${esc(e.role)}</small></span>
        <span class="nl-src">${esc(e.srcName || "")}${e.date ? ` · ${esc(e.date)}` : ""}${e.url ? " →" : ""}</span></span>`);
  /* Thẻ chuyên gia (09/12/2026): ảnh VUÔNG rõ mặt bên trái (ảnh cắt sẵn bằng tools/cat-anh-chuyen-gia.py), chữ bên phải.
     Bài có trang riêng → mở /tin/<id>/; câu trích ngắn cũ → mở bài gốc ở tab mới. */
  const cgLink = (e, cls, inner) => e.file ? `<a class="${cls}" href="#/tin/${esc(e.id)}">${inner}</a>` : egWrap(e, cls, inner);
  const cgMeta = (e) => [e.loai, e.date].filter(Boolean).map(esc).join(" · ");
  const cgCard = (e, i, big) => cgLink(e, `cg${big ? " cg-ft" : ""}`, `${egAv(e, "cg-ph")}<span class="cg-t">
      <span class="cg-meta">${cgMeta(e)}</span><b class="cg-h">${esc(e.title || e.idea)}</b>${big && e.title && e.idea ? `<span class="cg-d">${esc(e.idea)}</span>` : ""}
      <span class="cg-by"><b>${esc(e.name)}</b> · ${esc(e.role)}</span></span>`);
  const nlHome = (ex) => ex.length ? `${secHeadAI("Chuyên gia về")}
      ${secSub("Bài viết, video và chia sẻ của những người đi đầu ngành AI về cách dùng AI và tương lai AI. Hello AI thuật lại dễ hiểu, kèm bài gốc để bạn tự đọc.")}
      <div class="cg-grid">${ex.slice(0, 4).map((e, i) => cgCard(e, i)).join("")}</div>${secFoot(more("#/tin"))}` : "";
  /* Trang chủ · Cộng đồng (07/12/2026, học theo khối "AI University" của Rundown nhưng không bán gì): tiêu đề, 2 nút, 4 ô */
  const CM_IC = {
    road: '<path d="M5 20c0-6 4-7 7-8s7-2 7-8"/><circle cx="5" cy="20" r="1.6"/><circle cx="19" cy="4" r="1.6"/>',
    bolt: '<path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/>',
    fb: '<path class="cm-fill" d="M13.6 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8.2v3h2.5V21z"/>',
    chat: '<path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4z"/><path d="M8 9h8M8 12.5h5"/>',
    pen: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>' };
  /* Cộng đồng (người dùng sửa 07/12/2026): "Cộng đồng chia sẻ kiến thức Hello AI", 4 kênh Zalo · Fanpage · Nhóm Facebook · Messenger, mỗi kênh logo riêng.
     09/12/2026: logo lấy đúng hình chính thức (Simple Icons: Zalo, Facebook, Messenger). Fanpage Hello AI Vietnam đã mở.
     Chưa có link: điền link vào ô thứ 4 của từng dòng, ô đó tự đổi từ "Sắp mở" thành "Tham gia →". */
  const FB_PAGE = "https://www.facebook.com/profile.php?id=61597499875546";
  const FB_F = "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z";
  const CM_LOGO = {
    zalo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" transform="translate(3.6 3.6) scale(.7)" d="M12.49 10.2722v-.4496h1.3467v6.3218h-.7704a.576.576 0 01-.5763-.5729l-.0006.0005a3.273 3.273 0 01-1.9372.6321c-1.8138 0-3.2844-1.4697-3.2844-3.2823 0-1.8125 1.4706-3.2822 3.2844-3.2822a3.273 3.273 0 011.9372.6321l.0006.0005zM6.9188 7.7896v.205c0 .3823-.051.6944-.2995 1.0605l-.03.0343c-.0542.0615-.1815.206-.2421.2843L2.024 14.8h4.8948v.7682a.5764.5764 0 01-.5767.5761H0v-.3622c0-.4436.1102-.6414.2495-.8476L4.8582 9.23H.1922V7.7896h6.7266zm8.5513 8.3548a.4805.4805 0 01-.4803-.4798v-7.875h1.4416v8.3548H15.47zM20.6934 9.6C22.52 9.6 24 11.0807 24 12.9044c0 1.8252-1.4801 3.306-3.3066 3.306-1.8264 0-3.3066-1.4808-3.3066-3.306 0-1.8237 1.4802-3.3044 3.3066-3.3044zm-10.1412 5.253c1.0675 0 1.9324-.8645 1.9324-1.9312 0-1.065-.865-1.9295-1.9324-1.9295s-1.9324.8644-1.9324 1.9295c0 1.0667.865 1.9312 1.9324 1.9312zm10.1412-.0033c1.0737 0 1.945-.8707 1.945-1.9453 0-1.073-.8713-1.9436-1.945-1.9436-1.0753 0-1.945.8706-1.945 1.9436 0 1.0746.8697 1.9453 1.945 1.9453z"/></svg>',
    fbpage: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#0866FF" d="${FB_F}"/></svg>`,
    fbgroup: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#0866FF" d="${FB_F}"/><g fill="#0866FF" stroke="#fff" stroke-width="1.3"><circle cx="19.2" cy="19.2" r="4.4"/></g><g fill="#fff"><circle cx="18.1" cy="17.9" r="1"/><circle cx="20.5" cy="18.2" r=".8"/><path d="M16.2 21.1c0-1.1.9-1.8 1.9-1.8s1.9.7 1.9 1.8zM20.3 21.1c0-.6-.2-1.1-.5-1.4.2-.1.5-.2.8-.2.9 0 1.5.5 1.5 1.6z"/></g></svg>`,
    messenger: '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><radialGradient id="cm-ms-g" cx="19%" cy="99%" r="109%"><stop offset="0" stop-color="#0099FF"/><stop offset=".61" stop-color="#A033FF"/><stop offset=".93" stop-color="#FF5280"/><stop offset="1" stop-color="#FF7061"/></radialGradient></defs><path fill="url(#cm-ms-g)" d="M.001 11.639C.001 4.949 5.241 0 12.001 0S24 4.95 24 11.639c0 6.689-5.24 11.638-12 11.638-1.21 0-2.38-.16-3.47-.46a.96.96 0 00-.64.05l-2.39 1.05a.96.96 0 01-1.35-.85l-.07-2.14a.97.97 0 00-.32-.68A11.39 11.389 0 01.002 11.64zm8.32-2.19l-3.52 5.6c-.35.53.32 1.139.82.75l3.79-2.87c.26-.2.6-.2.87 0l2.8 2.1c.84.63 2.04.4 2.6-.48l3.52-5.6c.35-.53-.32-1.13-.82-.75l-3.79 2.87c-.25.2-.6.2-.86 0l-2.8-2.1a1.8 1.8 0 00-2.61.48z"/></svg>' };
  const cmHome = () => {
    const I = [["zalo", "Nhóm Zalo Hello AI", "Hỏi nhanh khi bí, có người cùng học trả lời.", ""],
      ["fbpage", "Fanpage Hello AI Vietnam", "Bài học mới, mẹo dùng AI ngắn mỗi ngày.", FB_PAGE],
      ["fbgroup", "Nhóm Facebook Hello AI", "Chia sẻ cách dùng AI, xem người đi làm khác làm gì.", ""],
      ["messenger", "Nhóm chat Messenger", "Trò chuyện, gửi câu hỏi và nhận tin bài mới.", ""]];
    return `<div class="cm">${secHeadAI("Cộng đồng")}${secSub("Miễn phí. Chọn kênh bạn quen dùng để hỏi khi bí, chia sẻ cách dùng AI và nhận bài mới.")}
      <div class="cm-grid">${I.map(([k, t, d, h]) => { const inner = `<i class="cm-ic cm-${k}">${CM_LOGO[k]}</i><b>${t}</b><span>${d}</span>${h ? "<em>Tham gia →</em>" : '<em class="off">Sắp mở</em>'}`;
        return h ? `<a class="cm-i" href="${esc(h)}" target="_blank" rel="noopener">${inner}</a>` : `<div class="cm-i is-off">${inner}</div>`; }).join("")}</div></div>`; };
  /* Trang chủ · Podcast (07/12/2026): chưa có tập nào, chỉ báo "Sắp ra mắt". Khối xanh neon cùng tông với Kho AI. Không có link thật. */
  const podHome = () => `<div class="pc" role="group" aria-label="Podcast Hello AI, sắp ra mắt">
      <span class="pc-mic" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/></svg></span>
      <span class="pc-t"><span class="kh-k">Podcast Hello AI</span><h2><b>Sắp ra mắt.</b> Nghe về AI trên đường đi làm.</h2>
        <span class="pc-on">${["YouTube", "Spotify", "Apple Podcasts"].map((n) => `<span>${n}<small>Sắp có</small></span>`).join("")}</span></span>
      <span class="pc-wave" aria-hidden="true">${Array.from({ length: 28 }, (_, i) => `<i style="--d:${(i * 0.137 % 1).toFixed(2)}s;--h:${30 + (i * 37) % 70}%"></i>`).join("")}</span></div>`;
  // Chọn AI đang dùng: Gemini đứng đầu (phổ biến nhất với dân văn phòng)
  const aiPick = () => { const L = ["gemini", "chatgpt", "claude"].map((id) => ACADEMY.find((a) => a.id === id)).filter((a) => a && !a.soon && acOrdered(a).length);
    return `<div class="ap">${L.map((a, i) => `<a href="#/hoc/${esc(a.id)}"><span class="xp-logo">${acLogo(a)}</span><b>${esc(a.name.replace(/\s*Academy$/, ""))}</b><small>${acOrdered(a).length} bài</small>${i ? "" : "<em>Nên bắt đầu</em>"}</a>`).join("")}</div>`; };
  /* Ô mời cộng đồng cuối bài học (09/12/2026): Fanpage đã mở nên cả ô là link sang Fanpage; Zalo, Messenger vẫn sắp mở */
  const zaloEnd = () => `<a class="rl-zalo is-on" href="${FB_PAGE}" target="_blank" rel="noopener"><div><b>Học xong bài đầu tiên rồi?</b><span>Theo dõi Fanpage Hello AI Vietnam để nhận bài mới và mẹo dùng AI mỗi ngày. Nhóm Zalo và Messenger sắp mở.</span></div><em><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${FB_F}"/></svg>Theo dõi Fanpage →</em></a>`;
  const startCard = () => { const d = hocList()[0];
    return `<a class="rl-start" href="${d ? `#/doc/${esc(d.id)}` : "#/lop-5"}"><span class="rl-tag">Chưa dùng AI bao giờ?</span><h2><b>Bắt đầu ở Bài 01.</b> ${d ? esc(d.title) : "AI từ bước 0"}</h2><span class="rl-cta">Bắt đầu học <i>→</i></span></a>`; };
  // Option 3 · bốn chặng trên bản đồ
  const STOPS = [
    { name: "Chưa dùng bao giờ", h: "Bắt đầu ở đây.", p: "3 phút để biết AI là gì và mở nó ở đâu.", doc: "01-ai-la-gi", cta: "Đọc bài đầu tiên",
      vis: () => motion("send", "AI là gì? Giải thích thật dễ hiểu.", "", "Gõ câu hỏi như nhắn tin, rồi bấm mũi tên gửi.") },
    { name: "Đã hỏi vài câu", h: "Hỏi sao cho đúng ý.", p: "Nói rõ bạn là ai, cần việc gì, kết quả dài bao nhiêu.", doc: "gemini-lam-quen-03-bon-phan-cua-loi-yeu-cau", cta: "Xem cách hỏi",
      vis: () => motion("send", "Bạn là trợ lý hành chính. Viết thông báo nghỉ lễ, 5 dòng.", "", "Một câu đủ ba ý: vai trò, việc cần làm, độ dài.") },
    { name: "Muốn giao việc", h: "Ba việc nên giao trước.", p: "", jobs: true,
      vis: () => motion("attach", "Tóm tắt tệp này thành 5 ý chính.", "bao-cao.pdf", "Bấm dấu + để đưa tệp vào. AI đọc thay bạn.") },
    { name: "Hay bị hết lượt", full: () => saver() }
  ];
  const stopPanel = (i) => { const s = STOPS[i];
    return s.full ? s.full() : `<div class="mp-two"><div><h2>${s.h}</h2>${s.p ? `<p>${s.p}</p>` : ""}${s.jobs ? jobTiles() : `<a class="rl-cta" href="#/doc/${s.doc}">${s.cta} <i>→</i></a>`}</div><div>${s.vis()}</div></div>`; };
  const stopMap = (at) => `<div class="mp" role="tablist" aria-label="Bạn đang ở chặng nào">${STOPS.map((s, i) => `<button class="${i === at ? "on" : i < at ? "past" : ""}" data-stop="${i}" role="tab" aria-selected="${i === at}"><i>${i}</i><b>${s.name}</b></button>`).join("")}</div>`;
  // Option 4 · sơ đồ bấm thử: hỏi mơ hồ thì phải gõ nhiều lần, hỏi rõ thì một lần là xong (số minh hoạ)
  const CL = [
    { n: 3, say: "bạn phải gõ mới ra đúng ý", chat: [["me", "Viết email cho khách."], ["ai", "Khách nào? Về việc gì?"], ["me", "Khách bị giao hàng trễ."], ["ai", "Giọng thế nào? Dài bao nhiêu?"], ["me", "Lịch sự, ngắn thôi."], ["ai ok", "Xong. Đây là email của bạn."]] },
    { n: 1, say: "gõ là xong", chat: [["me", "Viết email xin lỗi khách vì giao hàng trễ 2 ngày. Giọng lịch sự, 5 dòng."], ["ai ok", "Xong. Đây là email của bạn."]] }
  ];
  const clBody = (k) => { const c = CL[k];
    return `<div class="cl-chat">${c.chat.map(([w, t], i) => `<p class="${w}" style="--i:${i}">${esc(t)}</p>`).join("")}</div>
      <div class="cl-res"><b>${c.n} lần</b><span>${c.say}</span>${k ? `<span class="rl-tag">−${Math.round((1 - CL[1].n / CL[0].n) * 100)}%</span>` : ""}</div>`; };
  const clarity = () => `<div class="cl" data-cl><div class="cl-sw" role="tablist"><button class="on" data-cl-b="0" role="tab" aria-selected="true">Hỏi mơ hồ</button><button data-cl-b="1" role="tab" aria-selected="false">Hỏi rõ</button></div><div class="cl-in" data-cl-body>${clBody(0)}</div></div>`;
  const stageWide = (j) => `<div class="st-wide">${motion(j.mo, j.ask, j.file, j.tip)}<div class="st-side"><p class="st-say"><small>Bạn chỉ cần gõ</small>“${esc(j.ask)}”</p>${ba(j)}<a class="rl-cta" href="#/doc/${j.doc}">Làm theo từng bước <i>→</i></a></div></div>`;
  /* ----- Option 5 và 6 (06/12/2026, chưa chốt): tối ưu cho người đến từ video mạng xã hội -----
     Mỗi video trỏ vào đúng trang của việc nó nói tới: ?lo=5&viec=email | tomtat | bang (lo=6 cũng vậy).
     Vẽ ngay, không chờ dữ liệu khác · bằng chứng (chuyển động) nằm ở màn đầu trên điện thoại · làm thử được thật (sao chép câu, mở AI)
     · lưu lại để mai mở ở công ty (nút chia sẻ của máy) · bài đầu mở thẳng, không hỏi đăng nhập (FREE_DOCS) · mọi nút đều đo (sự kiện GA4 "rl_bam"). */
  const FREE_DOCS = new Set(["01-ai-la-gi", ...JOBS.map((j) => j.doc)]);
  const JOBX = {
    email: { hook: "Viết email trong 3 phút.", steps: ["Mở một AI miễn phí", "Dán câu này vào ô chat", "Bấm mũi tên gửi"] },
    tomtat: { hook: "Tài liệu dài, nắm ý trong 5 phút.", steps: ["Mở một AI miễn phí", "Bấm dấu + rồi chọn tệp", "Dán câu này rồi bấm gửi"] },
    bang: { hook: "Hỏi bảng tính bằng lời thường.", steps: ["Mở một AI miễn phí", "Bấm dấu + rồi chọn bảng tính", "Dán câu này rồi bấm gửi"] }
  };
  const curJob = () => JOBS.find((j) => j.id === new URLSearchParams(location.search).get("viec")) || JOBS[0];
  const AIS = [["gemini", "Gemini", "gemini.google.com", () => "https://gemini.google.com/app"], ["chatgpt", "ChatGPT", "chatgpt.com", (t) => aiLink("chatgpt", t)], ["claude", "Claude", "claude.ai", (t) => aiLink("claude", t)]];
  const aiBtns = () => `<div class="ai-row">${AIS.map(([id, n, dom]) => `<button data-try="${id}" data-tk="mo_${id}"><img src="https://www.google.com/s2/favicons?domain=${dom}&sz=128" alt="" width="28" height="28">${n}</button>`).join("")}</div>`;
  const promptBox = (j) => `<div class="pb"><p>${esc(j.ask)}</p><button data-copy-ask data-tk="sao_chep_cau">Sao chép</button></div>`;
  const saveBtn = (cls, label) => `<button class="${cls}" data-save data-tk="luu_lai">${label || "Lưu để mở ở công ty"}</button>`;
  const tryBtn = (cls) => `<button class="${cls}" data-try="gemini" data-tk="lam_thu">Làm thử với Gemini <i>→</i></button>`;
  const baRows = (j) => `<div class="ba-rows"><div class="ba-r old"><span>Tự làm</span><i style="--w:100%"></i><b>${j.old} phút</b></div>
      <div class="ba-r new"><span>Có AI</span><i style="--w:${Math.round(j.neu / j.old * 100)}%"></i><b>${j.neu} phút</b></div></div>`;
  const otherJobs = (lo, j) => `<div class="jt">${JOBS.filter((x) => x !== j).map((x) => `<a href="?lo=${lo}&amp;viec=${x.id}" data-tk="viec_khac">${jobIc(x)}<b>${x.name}</b><span><s>${x.old} phút</s> → ${x.neu} phút</span><em>−${jobPct(x)}%</em></a>`).join("")}</div>`;
  const whoStrip = () => `<aside class="l5-who"><i class="eg-av">?</i><div><b>Người hướng dẫn trong video (mẫu)</b><span>Ảnh và tên thật của bạn đặt ở đây, để người xem nhận ra đúng người họ vừa thấy.</span></div></aside>`;
  function bindLand(app, lo, j) {
    const root = app.querySelector("#land"); if (!root) return;
    root.addEventListener("click", async (e) => {
      const tk = e.target.closest("[data-tk]"); if (tk) track("rl_bam", { nut: tk.dataset.tk, lo, viec: j.id });
      const t = e.target.closest("[data-try]"), s = e.target.closest("[data-save]");
      if (e.target.closest("[data-copy-ask]")) return copy(j.ask, "Đã sao chép câu lệnh");
      if (t) { const a = AIS.find((x) => x[0] === t.dataset.try);
        await copy(j.ask, `Đã sao chép câu lệnh. Dán vào ô chat của ${a[1]}.`); window.open(a[3](j.ask), "_blank", "noopener"); return; }
      if (s) { const url = location.href;
        if (navigator.share) { try { await navigator.share({ title: document.title, url }); } catch (err) {} }
        else copy(url, "Đã sao chép link. Dán vào Zalo của bạn để mai mở lại."); }
    });
    const deck = root.querySelector("[data-deck]"), dots = root.querySelectorAll("[data-dots] i");
    if (deck) { let last = 0;
      deck.addEventListener("scroll", () => { const k = Math.round(deck.scrollTop / deck.clientHeight);
        if (k !== last) { last = k; dots.forEach((d, i) => d.classList.toggle("on", i === k)); track("rl_the", { the: k + 1, lo, viec: j.id }); } }, { passive: true }); }
  }
  /* ----- Chuyên mục TỐI ƯU AI (người dùng chốt 06/12/2026): một chuyên mục có nhiều bài viết, mỗi bài một trang /toi-uu/<id>/ -----
     Thêm bài: thêm một dòng vào TU (id, tiêu đề, con số trên thẻ, hình trên thẻ, màu thẻ, nội dung) và một dòng add() trong tools/tao-trang.py. */
  const arDo = (rows) => `<ol class="ar-do">${rows.map((t, i) => `<li><b>${i + 1}</b><span>${t}</span></li>`).join("")}</ol>`;
  const arNote = `<p class="ar-note">Số trong sơ đồ là ví dụ để dễ hình dung, không phải số đo.</p>`;
  const l5Steps = (j) => { const x = JOBX[j.id];
    return `<ol class="l5-steps">
          <li><b>1</b><div><h3>${x.steps[0]}</h3>${aiBtns()}</div></li>
          <li><b>2</b><div><h3>${x.steps[1]}</h3>${j.mo === "attach" ? `<p class="l5-file">${esc(j.file)}</p>` : promptBox(j)}</div></li>
          <li><b>3</b><div><h3>${x.steps[2]}</h3>${j.mo === "attach" ? promptBox(j) : `<p class="l5-done">Xong. Đọc lại một lượt rồi gửi đi.</p>`}</div></li></ol>`; };
  const jobArticle = (j) => `<div class="land l5" id="land">
        <section class="l5-hero"><h1 class="mg-h1"><b>${JOBX[j.id].hook}</b></h1>
          <div class="l5-m">${motion(j.mo, j.ask, j.file, j.tip)}</div>
          <div class="l5-a"><div class="l5-act">${tryBtn("rl-cta big")}${saveBtn("rl-ghost")}</div>${ba(j)}</div></section>
        <section class="lb-sec">${secHead("Làm theo,", "đúng 3 bước")}${l5Steps(j)}<a class="rl-more" href="#/doc/${j.doc}" data-tk="bai_day_du">Xem bài hướng dẫn đầy đủ →</a></section>
        <div class="l5-bar">${tryBtn("rl-cta")}${saveBtn("rl-ghost", "Lưu lại")}</div></div>`;
  const TU_JOB = { email: ["email", "Viết email trong 3 phút"], tomtat: ["tom-tat", "Tài liệu dài, nắm ý trong 5 phút"], bang: ["bang-tinh", "Hỏi bảng tính bằng lời thường"] };
  // Thẻ bài: không dùng số % cỡ lớn (người dùng chốt 06/12/2026: % làm chủ đạo thì thô). Kết quả chỉ là một dòng chữ nhỏ "trước → sau".
  // Hình nhỏ trong thẻ: phác một mẩu giao diện (thư, tài liệu, bảng tính) thay cho biểu tượng
  const TU_V = { email: '<div class="tu-v mail"><i></i><i></i><i></i><i></i><u>↑</u></div>', tomtat: '<div class="tu-v doc"><i></i><i></i><i></i><i></i><i></i><i></i></div>',
    bang: `<div class="tu-v sheet">${Array.from({ length: 16 }, (_, i) => `<i${i === 9 ? ' class="on"' : ""}></i>`).join("")}</div>` };
  /* 09/12/2026: chuyên mục đổi tên "Tối ưu AI" → "AI ỨNG DỤNG" (người dùng chốt), đường dẫn /toi-uu/ → /ung-dung/ (link cũ tự chuyển).
     Bài mới viết bằng .md trong ung-dung/ (khung: Cái gì · Giúp được gì · Cách thực hiện · Tips, mỗi bài một motion ```ui ung-<kiểu>```, xem ung.js),
     mục lục ung-dung/index.json do tools/cap-nhat-muc-luc.py sinh. 5 bài cũ bên dưới (TU_OLD) giữ nguyên, đứng sau các bài theo phòng ban. */
  let UNG = null;
  const loadUng = async () => { if (UNG) return UNG;
    try { UNG = await fetch("ung-dung/index.json", { cache: "no-cache" }).then((r) => r.json()); } catch (e) { UNG = []; }
    TU = [...UNG.map((d) => ({ id: d.id, title: esc(d.title), gain: esc(d.gain || ""), tag: d.nganh, nganh: [d.nganh], md: d, thumb: () => ugThumb(d) })), ...TU_OLD];
    return UNG; };
  // Hình nhỏ trên thẻ bài, theo kiểu motion của bài
  const ugChat = (a, b) => `<div class="tu-chat"><p class="me">${esc(a)}</p><p class="ok">${esc(b)}</p></div>`;
  const UG_TH = {
    "ghi-am": () => `<div class="tu-v wave">${[40, 72, 55, 92, 35, 80, 60, 45, 76, 50, 66, 38].map((h) => `<i style="--h:${h}%"></i>`).join("")}</div>`,
    mau: () => TU_V.tomtat, "ho-so": () => TU_V.tomtat, "nhan-tin": () => TU_V.email,
    tach: () => TU_V.bang,
    "doi-chieu": () => `<div class="tu-v sheet ug-t">${Array.from({ length: 16 }, (_, i) => `<i${i % 4 === 1 || i % 4 === 2 ? (i === 9 ? ' class="r"' : ' class="l"') : ""}></i>`).join("")}</div>`,
    loc: () => `<div class="tu-v sheet ug-t">${Array.from({ length: 16 }, (_, i) => `<i${i % 4 === 0 ? ' class="k"' : [5, 6, 7, 9, 10, 14].includes(i) ? ' class="l"' : [11, 13, 15].includes(i) ? ' class="r"' : ""}></i>`).join("")}</div>`,
    cot: () => `<div class="tu-v bars2">${[70, 66, 50, 58, 30, 52, 34, 30].map((h, i) => `<i style="--h:${h}%"${i === 5 ? ' class="r"' : ""}></i>`).join("")}</div>`,
    lich: () => `<div class="tu-v cal ug-t">${Array.from({ length: 21 }, (_, i) => `<i${[0, 3, 8, 12, 15, 19].includes(i) ? ' class="l"' : [5, 10, 17].includes(i) ? ' class="k"' : ""}></i>`).join("")}</div>`,
    toa: () => `<div class="tu-v fan ug-t"><i></i><i class="l"></i><i></i><i class="l"></i><i></i></div>`,
    kiem: () => `<div class="tu-v ring"><u><span>62</span></u></div>`,
    "hoi-dap": () => ugChat("Nghỉ phép mấy ngày?", "13 ngày · mục 3.2"),
    "dong-vai": () => ugChat("Giá cao quá em ơi.", "Dạ, anh đang so với gói nào ạ?")
  };
  const ugThumb = (d) => d.the ? ugChat(...d.the.split("|").map((x) => x.trim())) : (UG_TH[d.kieu] || UG_TH.mau)();
  const TU_OLD = [
    { id: "giu-luot", title: "Trò chuyện càng dài, AI càng tốn lượt", gain: "Cứ 5 câu, mở một cuộc trò chuyện mới", thumb: () => `<div class="tu-bars">${svCols(15, 5)}</div>`,
      body: () => `${saver(20, true)}${arDo(["Xong một việc thì mở cuộc trò chuyện mới.", "Đổi sang chủ đề khác cũng mở cuộc mới.", "Cần nhắc lại ý cũ thì dán 2 dòng tóm tắt, đừng kéo cả cuộc cũ theo."])}${arNote}` },
    { id: "hoi-ro", title: "Hỏi rõ ngay câu đầu, đỡ phải gõ lại", gain: `${CL[0].n} lần hỏi → ${CL[1].n} lần`, thumb: () => `<div class="tu-chat"><p class="me">Viết email xin lỗi khách, 5 dòng.</p><p class="ok">Xong.</p></div>`,
      body: () => `<h1 class="ar-h1">Hỏi rõ ngay câu đầu, <b>đỡ phải gõ lại</b></h1><div class="tu-cl">${clarity()}</div>${arDo(["Nói bạn là ai, viết cho ai.", "Nói rõ việc cần làm.", "Nói kết quả mong muốn: dài bao nhiêu, giọng thế nào."])}${arNote}` },
    ...JOBS.map((j) => ({ id: TU_JOB[j.id][0], title: TU_JOB[j.id][1], gain: `${j.old} phút → ${j.neu} phút`, job: j, thumb: () => TU_V[j.id], body: () => jobArticle(j) }))
  ];
  let TU = TU_OLD;   // loadUng() đặt lại: bài theo phòng ban trước, 5 bài cũ sau
  const tuNo = (i) => String(i + 1).padStart(2, "0");
  // nhãn nhỏ trên thẻ/bài: bài theo phòng ban đánh số trong phòng ban ("Kế toán · Bài 02"); 5 bài cũ chỉ ghi nhãn
  const tuLbl = (a) => a.md ? `${esc(a.md.nganh)} · Bài ${tuNo((a.md.bai || 1) - 1)}` : esc(a.tag || TU_TAG[a.id] || "Mẹo chung");
  // Phong cách "Trưng bày" (người dùng chọn 06/12/2026, sau đó đổi sang BẢN SÁNG vì nền đen quá tối): thẻ đứng trắng trên khối xanh sương. Trang chủ vuốt ngang, trang chuyên mục xếp lưới.
  // Cách hiển thị "ô lớn + ô nhỏ" (người dùng chọn 06/12/2026): bài đầu là ô chủ đạo, chữ trái hình phải; các bài sau là ô nhỏ.
  const tuCard = (a, i) => { const tx = `<small>${tuLbl(a)}</small><h3>${a.title}</h3><p>${a.gain}</p>`;
    return `<a class="tu-card" href="#/ung-dung/${a.id}">${i ? tx : `<div class="tu-tx">${tx}<span class="tu-go">Đọc bài →</span></div>`}<div class="tu-th">${a.thumb()}</div></a>`; };
  // Tiêu đề chuyên mục (09/12/2026): "AI ứng dụng"; trang riêng: "AI ứng dụng / theo phòng ban"
  const tuHead = (right, top) => !top ? `<div class="mg-sec-head sh-ai tu-head"><h2><b>AI</b> ứng dụng</h2>${right || ""}</div>`
    : `<div class="mg-sec-head tu-head"><h2 role="heading" aria-level="1">AI ứng dụng<br><b>theo phòng ban</b></h2>${right || ""}</div>`;
  const TU_SUB = "Những ứng dụng AI nhỏ cho từng phòng ban, chọn từ báo chí, diễn đàn và các bộ kỹ năng AI đã công bố. Mỗi bài có hình động giải thích, cách làm từng bước và mẹo.";
  const tuGrid = (L) => `<div class="tu-grid">${(L || TU).map(tuCard).join("")}</div>`;
  /* Trang chủ · mục Tối ưu (chốt 06/12/2026): "Lọc theo việc, xếp chính phụ". Chịu được 10 đến 50 bài mà mục không dài ra.
     Hàng nhãn nhóm kèm số bài (Tất cả · Tiết kiệm lượt · Cách hỏi · …); bấm nhãn đổi bài tại chỗ.
     Mỗi nhóm: bài đầu là bài CHÍNH (ô lớn bên trái), các bài sau là bài PHỤ (ô nhỏ bên phải): từ 5 bài trở lên hiện 1 chính + 4 phụ (2×2),
     2 đến 4 bài hiện 1 chính + tối đa 2 phụ xếp dọc, 1 bài thì ô chính trải ngang. Phần còn lại nằm sau "Xem tất cả N bài".
     Xem thử lúc nhiều bài: /?n=10 hoặc /?n=50 (bài mẫu chỉ có trong chế độ xem thử). Nhóm của từng bài khai ở TU_TAG. */
  const TU_TAG = { "giu-luot": "Tiết kiệm lượt", "hoi-ro": "Cách hỏi", email: "Viết", "tom-tat": "Tài liệu", "bang-tinh": "Bảng tính" };
  const tuN = () => { const n = +new URLSearchParams(location.search).get("n"); return [10, 50].includes(n) ? n : 0; };
  const tuList = (n) => { const base = TU.map((a) => ({ ...a, tag: a.tag || TU_TAG[a.id] || "Khác" }));
    return n ? Array.from({ length: n }, (_, i) => i < base.length ? base[i] : { ...base[i % base.length], title: `${base[i % base.length].title} (mẫu ${i + 1})` }) : base; };
  const tuTx = (a, i) => `<small>${tuLbl(a)}</small><h3>${a.title}</h3><p>${a.gain}</p>`;
  const tuS = (a, i) => `<a class="tu-card tu-s" href="#/ung-dung/${a.id}"><div class="tu-tx">${tuTx(a, i)}</div><div class="tu-th">${a.thumb()}</div></a>`;
  const tuF = (a, i) => `<a class="tu-card tu-f" href="#/ung-dung/${a.id}"><div class="tu-tx">${tuTx(a, i)}<span class="tu-go">Đọc bài →</span></div><div class="tu-th">${a.thumb()}</div></a>`;
  const tuPane = (X, L) => { const show = X.length >= 5 ? 5 : Math.min(X.length, 3);
    return `${tuF(X[0], L.indexOf(X[0]))}${X.slice(1, show).map((a) => tuS(a, L.indexOf(a))).join("")}`; };
  // Lọc theo NGHỀ (07/12/2026, học mục Guides của Rundown): mỗi bài khai nghề hợp ở TU_NGHE; không khai = hợp mọi nghề. Trong một nghề, bài riêng cho nghề đó đứng trước.
  // 09/12/2026: 5 phòng ban theo chuyên mục AI ứng dụng. Bài mới khai "nganh:" trong .md; 2 bài mẹo chung (giu-luot, hoi-ro) chỉ hiện ở "Tất cả".
  const NGHE = ["Hành chính", "Kế toán", "Nhân sự", "Marketing", "Sales"];
  const TU_NGHE = { email: ["Hành chính", "Nhân sự", "Sales", "Marketing"], "tom-tat": ["Hành chính", "Nhân sự", "Marketing"], "bang-tinh": ["Kế toán", "Sales", "Marketing"], "giu-luot": [], "hoi-ro": [] };
  const ngheOf = (a) => a.nganh || TU_NGHE[a.id] || NGHE;
  const tuGroups = (L) => [["", "Tất cả", L], ...NGHE.map((t) => [t, t, L.filter((a) => ngheOf(a).includes(t)).sort((x, y) => ngheOf(x).length - ngheOf(y).length)])].filter((g) => g[2].length);
  const tuChips = (G) => `<div class="tu-chips" role="tablist" aria-label="Lọc bài theo phòng ban">${G.map(([id, name, X], k) => `<button type="button" role="tab" data-tu-go="${esc(id)}" aria-selected="${!k}">${esc(name)}<i>${X.length}</i></button>`).join("")}</div>`;
  const tuHome = () => { const n = tuN(), L = tuList(n), G = tuGroups(L);
    return `${new URLSearchParams(location.search).has("n") ? `<div class="tu-pre"><nav class="eg-bar" aria-label="Số bài xem thử">${[[0, `${TU.length} bài thật`], [10, "Giả định 10 bài"], [50, "Giả định 50 bài"]].map(([x, t]) =>
        `<a href="/?n=${x}#lb-toiuu"${x === n ? ' aria-current="true"' : ""}>${t}</a>`).join("")}</nav></div>` : ""}${tuHead()}${secSub(TU_SUB, "tu-sub")}
      <div class="tu-b3w">${tuChips(G)}
        ${G.map(([id, , X], k) => `<div class="tu-b3 tu-n${X.length >= 5 ? 5 : Math.min(X.length, 3)}" data-tu-pane="${esc(id)}"${k ? " hidden" : ""}>${tuPane(X, L)}</div>`).join("")}</div>
      ${secFoot(more("#/ung-dung", `${L.length} bài`))}`; };
  // bấm nhãn: đổi nhóm bài tại chỗ
  document.addEventListener("click", (e) => { const g = e.target.closest && e.target.closest("[data-tu-go]"); if (!g) return; const box = g.closest(".tu-b3w");
    box.querySelectorAll("[data-tu-go]").forEach((x) => x.setAttribute("aria-selected", String(x === g)));
    box.querySelectorAll("[data-tu-pane]").forEach((x) => { x.hidden = x.dataset.tuPane !== g.dataset.tuGo; }); });
  async function toiUuDoc(id) {
    const app = cur; await loadUng();
    const i = TU.findIndex((a) => a.id === id), a = TU[i];
    if (!a) return toiUuPage();
    const plain = (s) => String(s).replace(/<[^>]+>/g, "").replace(/&amp;/g, "&");
    document.title = `${plain(a.title)} · AI ứng dụng · Hello AI Vietnam`;
    // bài tiếp theo: bài sau trong cùng phòng ban, hết thì sang bài kế tiếp của cả chuyên mục
    const same = a.nganh ? TU.filter((x) => x.nganh && x.nganh[0] === a.nganh[0]) : [];
    const nx = same[same.indexOf(a) + 1] || TU[(i + 1) % TU.length];
    const next = `<a class="ar-next" href="#/ung-dung/${nx.id}"><small>Bài tiếp theo${nx.tag && nx.tag !== a.tag ? ` · ${esc(nx.tag)}` : ""}</small><b>${nx.title}</b><i>→</i></a>`;
    const head = `<a class="ar-back" href="#/ung-dung">← AI ứng dụng</a><span class="ar-no">${tuLbl(a)}</span>`;
    if (a.md) {   // bài .md: chữ + motion, theo khung 4 phần (ui.js tự chia thẻ)
      let src = ""; try { src = stripMeta(await text(a.md.file)); } catch (e) { app.innerHTML = `<p class="empty">Không tải được bài. <a href="#/ung-dung">Về AI ứng dụng</a></p>`; return; }
      if (cur !== app) return;
      const { html, blocks } = markdown(src, a.md.tenfile);
      app.innerHTML = `<div class="ar ar-ung">${head}<h1 class="ar-h1">${a.title}</h1><p class="ar-gain"><b>Kết quả</b>${a.gain}</p>
        <article class="md">${html.replace(/^<h1[^>]*>.*?<\/h1>/, "")}</article>${next}</div>`;
      bindBlocks(blocks, a.md.tenfile, app); toTop(app); return;
    }
    app.innerHTML = `<article class="ar">${head}${a.body()}${next}</article>`;
    bindRL(app); if (a.job) bindLand(app, "tu", a.job); toTop(app);
  }
  function bindRL(app) {
    bindSv(app);
    app.querySelectorAll("[data-cl]").forEach((el) => el.querySelectorAll("[data-cl-b]").forEach((b) => b.addEventListener("click", () => {
      el.querySelectorAll("[data-cl-b]").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); });
      el.classList.add("play"); el.querySelector("[data-cl-body]").innerHTML = clBody(+b.dataset.clB); })));
    const st = app.querySelector("#st-stage");
    app.querySelectorAll("[data-job]").forEach((b) => b.addEventListener("click", () => {
      app.querySelectorAll("[data-job]").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); });
      st.innerHTML = (st.dataset.wide ? stageWide : stage)(JOBS.find((j) => j.id === b.dataset.job)); }));
    const panel = app.querySelector("#mp-panel");
    app.querySelectorAll("[data-stop]").forEach((b) => b.addEventListener("click", () => { const at = +b.dataset.stop; store.set("stop", at);
      app.querySelectorAll("[data-stop]").forEach((x, i) => { x.className = i === at ? "on" : i < at ? "past" : ""; x.setAttribute("aria-selected", i === at); });
      panel.innerHTML = stopPanel(at); bindSv(panel); }));
  }
  const HOME_LO = {
    // Option 2 · Ba việc: chọn một việc văn phòng, bên phải hiện ngay cách làm (chuyển động + so sánh trước/sau)
    2: ({ ex }) => `
      <section class="rl-hero2">
        <div class="h2-l"><span class="rl-tag">Cho người đi làm văn phòng</span><h1 class="mg-h1">Hôm nay bạn muốn <b>AI giúp việc gì?</b></h1>
          <div class="jb-list" role="tablist" aria-label="Chọn việc">${JOBS.map((j, i) => `<button class="jb${i ? "" : " on"}" data-job="${j.id}" role="tab" aria-selected="${!i}">${jobIc(j)}<b>${j.name}</b><em>−${jobPct(j)}%</em></button>`).join("")}</div></div>
        <div class="h2-r" id="st-stage">${stage(JOBS[0])}</div>
      </section>
      <section class="lb-sec">${secHead("Bạn đang dùng", "AI nào?")}${aiPick()}</section>
      <section class="lb-sec">${saver()}</section>
      <section class="lb-sec" id="lb-eg">${egHead(more("#/tin"))}<div class="eg-grid eg-track">${ex.map(egCard).join("")}</div></section>
      <section class="lb-sec rl-two" id="lb-kho">${startCard()}${khoHub()}</section>
      ${zaloEnd()}`,
    // Option 3 · Bản đồ: người xem tự chọn mình đang ở chặng nào, trang chỉ hiện đúng một việc tiếp theo
    3: ({ ex }) => { const at = Math.min(STOPS.length - 1, Math.max(0, +store.get("stop", 0) || 0));
      return `
      <section class="rl-hero3"><h1 class="mg-h1">Bạn đang ở <b>chặng nào</b> với AI?</h1>
        ${stopMap(at)}<div class="mp-panel" id="mp-panel">${stopPanel(at)}</div></section>
      <section class="lb-sec">${secHead("Bạn đang dùng", "AI nào?")}${aiPick()}</section>
      <section class="lb-sec" id="lb-eg">${egHead(more("#/tin"))}<div class="eg-grid">${ex.slice(0, 3).map(egCard).join("")}</div></section>
      <section class="lb-sec rl-two" id="lb-kho">${khoHub()}<a class="rl-start alt" href="#/model"><span class="rl-tag">Top AI</span><h2><b>AI nào đang giỏi nhất?</b> Bảng xếp hạng cập nhật mỗi ngày</h2><span class="rl-cta">Xem bảng <i>→</i></span></a></section>
      ${zaloEnd()}`; },
    // Option 4 · Đề xuất: một trang, một việc. Màn đầu cho người xem thử ngay; bên dưới là đúng ba bước, mỗi bước một hình bấm được.
    4: ({ ex }) => `
      <section class="rl-hero4"><span class="rl-tag">Miễn phí · cho người chưa dùng AI bao giờ</span>
        <h1 class="mg-h1">AI làm giúp việc văn phòng. <b>Bạn chỉ cần biết bấm vào đâu.</b></h1>
        <div class="jc" role="tablist" aria-label="Chọn việc">${JOBS.map((j, i) => `<button class="jb${i ? "" : " on"}" data-job="${j.id}" role="tab" aria-selected="${!i}">${jobIc(j)}<b>${j.name}</b></button>`).join("")}</div>
        <div class="h2-r wide" id="st-stage" data-wide="1">${stageWide(JOBS[0])}</div></section>
      <section class="lb-sec">${secHead("Ba bước,", "từ số 0 tới dùng quen")}<div class="s4">
        <article class="s4-c"><b class="s4-n">1</b><div class="s4-b"><h3>Mở một AI miễn phí</h3>${aiPick()}</div></article>
        <article class="s4-c"><b class="s4-n">2</b><div class="s4-b"><h3>Hỏi cho rõ ngay câu đầu</h3>${clarity()}</div></article>
        <article class="s4-c"><b class="s4-n">3</b><div class="s4-b">${saver()}</div></article></div></section>
      <section class="lb-sec" id="lb-eg">${egHead(more("#/tin"))}<div class="eg-grid eg-track">${ex.map(egCard).join("")}</div></section>
      <section class="lb-sec rl-two" id="lb-kho">${startCard()}${khoHub()}</section>
      ${zaloEnd()}`,
    // Option 5 · Trang đích: một video, một việc, một trang. Màn đầu là lời hứa của video + bằng chứng; hai nút luôn ở dưới ngón tay.
    5: () => { const j = curJob(), x = JOBX[j.id];
      return `<div class="land l5" id="land">
        <section class="l5-hero"><h1 class="mg-h1"><b>${x.hook}</b></h1>
          <div class="l5-m">${motion(j.mo, j.ask, j.file, j.tip)}</div>
          <div class="l5-a"><div class="l5-act">${tryBtn("rl-cta big")}${saveBtn("rl-ghost")}</div>${ba(j)}</div></section>
        <section class="lb-sec">${secHead("Làm theo,", "đúng 3 bước")}<ol class="l5-steps">
          <li><b>1</b><div><h3>${x.steps[0]}</h3>${aiBtns()}</div></li>
          <li><b>2</b><div><h3>${x.steps[1]}</h3>${j.mo === "attach" ? `<p class="l5-file">${esc(j.file)}</p>` : promptBox(j)}</div></li>
          <li><b>3</b><div><h3>${x.steps[2]}</h3>${j.mo === "attach" ? promptBox(j) : `<p class="l5-done">Xong. Đọc lại một lượt rồi gửi đi.</p>`}</div></li></ol>
          <a class="rl-more" href="#/doc/${j.doc}" data-tk="bai_day_du">Xem bài hướng dẫn đầy đủ →</a></section>
        <section class="lb-sec">${saver()}</section>
        <section class="lb-sec">${secHead("Việc khác,", "cũng làm được như vậy")}${otherJobs(5, j)}</section>
        ${whoStrip()}${zaloEnd()}
        <div class="l5-bar">${tryBtn("rl-cta")}${saveBtn("rl-ghost", "Lưu lại")}</div></div>`; },
    // Option 6 · Story: giữ thói quen lướt của mạng xã hội. Năm thẻ cao bằng màn hình, mỗi thẻ một ý, lướt là sang thẻ sau.
    6: () => { const j = curJob(), x = JOBX[j.id], n = 20, pct = Math.round((1 - svSum(n, 5) / svSum(n)) * 100);
      return `<div class="land s6" id="land">
        <div class="s6-side"><span class="rl-tag">Lướt xuống như xem story</span><h1 class="mg-h1"><b>${x.hook}</b></h1>
          <div class="jc">${JOBS.map((y) => `<a class="jb${y === j ? " on" : ""}" href="?lo=6&amp;viec=${y.id}" data-tk="doi_viec">${jobIc(y)}<b>${y.name}</b></a>`).join("")}</div></div>
        <div class="s6-phone"><div class="s6-deck" data-deck>
          <article class="s6-c k1"><small>1 / 5</small><h2>${x.hook}</h2>${motion(j.mo, j.ask, j.file, j.tip)}<em class="s6-hint">Lướt lên để xem tiếp ↑</em></article>
          <article class="s6-c k2"><small>2 / 5 · Bạn chỉ cần gõ</small><p class="s6-ask">“${esc(j.ask)}”</p><button class="rl-cta" data-copy-ask data-tk="sao_chep_cau">Sao chép câu này</button>${aiBtns()}</article>
          <article class="s6-c k3"><small>3 / 5 · Nhanh hơn bao nhiêu</small><b class="s6-pct">−${jobPct(j)}%</b>${baRows(j)}<span class="rl-tag">Ước tính</span></article>
          <article class="s6-c k4"><small>4 / 5 · Mẹo giữ lượt</small><h2>Xong một việc, <b>mở cuộc trò chuyện mới.</b></h2>
            <p class="s6-lab">Hỏi mãi một cuộc</p><div class="sv-cols">${svCols(n)}</div><p class="s6-lab">5 câu thì mở cuộc mới</p><div class="sv-cols new">${svCols(n, 5)}</div>
            <p class="s6-res">AI đọc lại ít hơn ${pct}% · số minh hoạ</p></article>
          <article class="s6-c k5"><small>5 / 5</small><h2>Mai tới công ty, <b>mở lại trang này.</b></h2>${saveBtn("rl-cta")}${tryBtn("rl-ghost")}<a class="rl-more" href="#/doc/${j.doc}" data-tk="bai_day_du">Xem bài hướng dẫn đầy đủ →</a></article>
        </div><div class="s6-dots" data-dots>${[0, 1, 2, 3, 4].map((i) => `<i${i ? "" : ' class="on"'}></i>`).join("")}</div></div></div>`; }
  };
  async function home() {
    const app = cur;
    document.title = "Hello AI Vietnam · Dùng AI đúng cách ngay từ đầu";
    const lo = new URLSearchParams(location.search).get("lo");
    document.documentElement.dataset.lo = HOME_LO[lo] ? lo : "";
    if (HOME_LO[lo]) {   // các phương án làm lại cho dân văn phòng (chưa chốt). Option 5 và 6 vẽ ngay, không chờ tệp dữ liệu nào.
      const fast = lo === "5" || lo === "6";
      document.title = fast ? `${JOBX[curJob().id].hook} Hello AI Vietnam` : "Hello AI Vietnam · Dùng AI đúng cách ngay từ đầu";
      const models = null, ex = fast ? [] : await loadExperts();
      app.innerHTML = loBar(lo) + HOME_LO[lo]({ models, ex }); bindRL(app); if (fast) bindLand(app, lo, curJob()); return;
    }
    // Thứ tự từ 07/12/2026: Top AI · Học AI · Tối ưu · Chuyên gia · Kho AI · Cộng đồng chia sẻ kiến thức (Zalo · Fanpage · Nhóm Facebook · Messenger)
    // TRANG CHỦ ĐÃ CHỐT (06/12/2026): Option 1 "Kế thừa", người dùng chỉnh: bảng điện về lại đầu trang · Bài học · Tối ưu AI · Kho AI · Chuyên gia (Kho AI đưa lên trên Chuyên gia 06/12/2026)
    // Thứ tự Kho AI (06/12/2026, đang so, chưa chốt): mặc định Kho nằm dưới Tối ưu; /?thu-tu=2 đưa Kho lên trên Tối ưu (ngay sau Học AI).
    const [models, ex] = await Promise.all([loadModels(), loadExperts(), loadUng()]);
    const tt = new URLSearchParams(location.search).get("thu-tu"), khoUp = tt === "2";
    const sToiUu = `<section class="lb-sec tu-dark" id="lb-toiuu">${tuHome()}</section>`, sKho = `<section class="lb-sec" id="lb-kho">${khoHome()}</section>`;
    const ttBar = tt ? `<nav class="eg-bar tt-bar" aria-label="Thứ tự mục Kho AI">${[["1", "Kho dưới Tối ưu"], ["2", "Kho trên Tối ưu"]].map(([n, t]) =>
      `<a href="/?thu-tu=${n}#lb-kho"${(n === "2") === khoUp ? ' aria-current="true"' : ""}>Thứ tự ${n} · ${t}</a>`).join("")}</nav>` : "";
    /* CẤU TRÚC MỚI 07/12/2026, học theo trang chủ The Rundown (người dùng yêu cầu), giữ nhận diện xanh neon, bảng Top AI, thẻ Học AI, Kho "kệ chạy":
       1 Hero (lời hứa, nút Bắt đầu bài 1, con số thật, Top AI làm bằng chứng) · 2 Học AI (có giá) · 3 Tối ưu (lọc theo nghề, người dùng đưa lên sau khoá học 07/12/2026)
       · 4 Góc nhìn chuyên gia (thay Bản tin + Tin của Rundown) · 5 Kho AI · 6 Cộng đồng 4 ô · 7 Chân trang 3 cột (index.html). Bỏ khối Podcast (người dùng yêu cầu 07/12/2026; hàm podHome giữ lại). */
    const live = ACADEMY.filter((a) => !a.soon && acOrdered(a).length);
    const nBai = live.reduce((t, a) => t + acOrdered(a).length, 0), nTool = TOOLS().length;
    app.innerHTML = `
      <section class="mg-hero rd-hero"><h1 class="rd-h1">Mỗi ngày <b>5 phút</b><br>học AI.</h1>
        <p class="rd-sub">Học cách dùng Gemini, ChatGPT, Claude cho việc văn phòng. Không hết lượt, không phí tiền.</p>
        ${proofRow([["book", nBai, "bài học"], ["grid", nTool, "món AI"], ["user", new Set(ex.map((e) => e.name)).size, "chuyên gia"], ["gift", "Miễn phí", '<span class="pr-lt">lộ trình </span>bước 0']])}
        <div class="rd-top">${rdBoard(models)}</div>${ttBar}</section>
      <section class="lb-sec" id="lb-hoc">${hocHome().replace(", viết cho chủ doanh nghiệp", "")}</section>
      ${sToiUu}
      <section class="lb-sec" id="lb-eg">${nlHome(ex)}</section>
      ${sKho}
      <section class="lb-sec" id="lb-cm">${cmHome()}</section>`;
    bindRL(app);
  }
  /* ---------- các trang riêng của từng mục ---------- */
  // #/ung-dung · chuyên mục AI ứng dụng (09/12/2026, trước là #/toi-uu "Tối ưu AI"): nhãn lọc theo 5 phòng ban, mỗi nhóm một lưới thẻ
  async function toiUuPage() {
    const app = cur; await loadUng(); if (cur !== app) return;
    document.title = "AI ứng dụng theo phòng ban · Hello AI Vietnam";
    const L = TU.map((a) => ({ ...a, tag: a.tag || TU_TAG[a.id] || "" })), G = tuGroups(L);
    app.innerHTML = `<div class="tu-dark">${tuHead("", true)}${secSub(TU_SUB, "tu-sub")}
      <div class="tu-b3w">${tuChips(G)}${G.map(([id, , X], k) => `<div data-tu-pane="${esc(id)}"${k ? " hidden" : ""}>${tuGrid(X)}</div>`).join("")}</div></div>`;
    toTop(app);
  }
  async function newsPage() {   // từ 06/12/2026: mục Tin tức thành "Chuyên gia" (chuyen-gia.md); đường dẫn vẫn là /tin/
    const app = cur;
    document.title = "Góc nhìn chuyên gia · Hello AI Vietnam";
    const ex = await loadExperts();
    if (cur !== app) return;
    const credits = [...new Map(ex.filter((e) => e.credit).map((e) => [e.name, e.credit])).entries()];
    app.innerHTML = `${secHead("Góc nhìn", "chuyên gia", "", true)}
      <p class="eg-note">Hello AI chỉ thuật lại điều chuyên gia đã nói và giải thích cho dễ hiểu, không thêm ý kiến riêng. Mỗi bài có tên người nói, ngày và link bài gốc để bạn tự kiểm.</p>
      <div class="cg-grid cg-list">${ex.map((e, i) => cgCard(e, i, i === 0)).join("")}</div>
      ${credits.length ? `<p class="eg-credit"><b>Ảnh</b>${credits.map(([n, c]) => `${esc(n)}: ${esc(c)}`).join(" · ")}</p>` : ""}`;
    toTop(app);
  }
  /* Trang đọc một bài chuyên gia (09/12/2026): ảnh rõ mặt + người nói, tiêu đề, Chi tiết, Gom gọn ý (khung riêng), Nguồn (tự thêm từ phần khai) */
  async function expertDoc(id) {
    const app = cur, ex = await loadExperts(), L = ex.filter((e) => e.file), i = L.findIndex((e) => e.id === id), e = L[i];
    if (!e) return go("#/tin", true);
    document.title = `${e.title} · Góc nhìn chuyên gia · Hello AI Vietnam`;
    let src = ""; try { src = stripMeta(await text(e.file)); } catch (er) { app.innerHTML = `<p class="empty">Không tải được bài. <a href="#/tin">Về Góc nhìn chuyên gia</a></p>`; return; }
    if (cur !== app) return;
    let { html } = markdown(src);
    html = html.replace(/(<h2[^>]*>Gom gọn ý<\/h2>)([\s\S]*?)(?=<h2|$)/i, '<section class="cg-gom">$1$2</section>');
    const nx = L[(i + 1) % L.length];
    app.innerHTML = `<div class="ar cg-ar"><a class="ar-back" href="#/tin">← Góc nhìn chuyên gia</a>
      <header class="cg-who">${egAv(e, "cg-ph")}<span><b>${esc(e.name)}</b><small>${esc(e.role)}</small><em>${cgMeta(e)}${e.min ? ` · đọc ${e.min} phút` : ""}</em></span></header>
      <h1 class="ar-h1">${esc(e.title)}</h1>
      <article class="md cg-md" data-kb="1">${html}</article>
      <aside class="cg-src"><b>Nguồn</b><p>${esc(e.loai ? e.loai + ": " : "")}${esc(e.srcName)}${e.date ? ` · ${esc(e.date)}` : ""}</p>
        <a href="${esc(e.url)}" target="_blank" rel="noopener">Xem bài gốc →</a>
        <small>Hello AI chỉ thuật lại và giải thích cho dễ hiểu, không thêm ý kiến riêng.${e.credit ? ` Ảnh: ${esc(e.credit)}.` : ""}</small></aside>
      ${nx && nx !== e ? `<a class="ar-next" href="#/tin/${esc(nx.id)}"><small>Bài tiếp theo</small><b>${esc(nx.title)}</b><i>→</i></a>` : ""}</div>`;
    toTop(app);
  }
  const acStat = (a) => { const L = acOrdered(a), k = (a.courses || []).filter((c) => acLessons(a.id, c.id).length).length;
    return [k > 1 ? `${k} khoá` : "", `${L.length} bài`, `khoảng ${hocMins(L)} phút`].filter(Boolean); };
  /* Trang chủ · mục Học AI (chốt 05/12/2026: "Con đường ngang", tone xanh + glow lấy từ ảnh mẫu): không khung, tiêu đề kiểu secHead,
     5 bài trải ngang trên một vệt sáng, dưới là thẻ các academy với logo đúng hãng. Bài phía trước giảm màu, vẫn bấm được. */
  /* Trang chủ · mục Học AI (chốt 06/12/2026: phương án 1 "Tab lộ trình", người dùng chỉnh lại):
     - Tiêu đề "Học AI, đi tới đâu sáng tới đó" (cũ là "AI từ bước 0", dễ lẫn với tên một lộ trình).
     - Tab trên cùng: logo + tên lộ trình. Thứ tự: AI từ bước 0, rồi Gemini trước ChatGPT và Claude.
     - Ô to (rộng hơn bản cũ 20%) chỉ có: tên lộ trình, số bài, tổng số phút, nút học. Bên phải là các bài kế tiếp trên con đường.
     - Bấm "bản đồ" thì hiện đủ mọi bài của lộ trình ngay bên dưới. 3 kiểu gợi ý bấm (chưa chốt): /?map=1 nút cuối đường, /?map=2 dải bản đồ thu nhỏ, /?map=3 mép mờ + nút mở. */
  const HH_RANK = { "buoc-0": 0, gemini: 1, chatgpt: 2, claude: 3 };
  // gợi ý mở bản đồ: chốt kiểu 1 "nút cuối đường" (06/12/2026); ?map=2|3 vẫn xem lại được
  const hhMapKind = () => { const k = new URLSearchParams(location.search).get("map"); return ["1", "2", "3"].includes(k) ? k : "1"; };
  const hhOpenLbl = (open, shut) => `<span class="hh-op">${open}</span><span class="hh-cl">${shut}</span>`;
  /* (06/12/2026, người dùng chỉnh tiếp) Ô xanh là thẻ đứng giới thiệu lộ trình, thiết kế như một lá bài.
     Con đường bên phải luôn bắt đầu từ bài 1. Phần còn lại của đường nằm ẩn; bấm gợi ý thì đường ẩn hiện ra, nối tiếp thành đường đầy đủ. */
  /* Thẻ lộ trình (chốt 06/12/2026): kiểu "lá bài gọn". Giữ tone xanh neon có ánh sáng bên trong, khung viền trong, ô sáng quanh logo;
     nội dung chỉ có logo, tên, số bài · số phút, nút học (và nhãn "Đã học n/t" khi đã học). Gợi ý mở bản đồ: kiểu 1 "nút cuối đường". */
  /* Giá lộ trình (người dùng chốt 07/12/2026): AI từ bước 0 miễn phí; Gemini, ChatGPT, Claude trả 1 lần, giá gốc 499k còn 145k.
     Hiện chỉ HIỂN THỊ giá, chưa có trang thanh toán. Đổi giá thì sửa ở đây. */
  const GIA = { "buoc-0": null };   // 09/12/2026 Tâm: bỏ giá 145k ở Gemini, ChatGPT, Claude (không hiện nhãn giá); bước 0 vẫn "Miễn phí"
  const giaTag = (A, cls = "gia") => { if (!(A.id in GIA)) return ""; const g = GIA[A.id];
    return g ? `<span class="${cls}"><s>${g[0]}k</s><b>${g[1]}k</b><small>trả 1 lần</small></span>` : `<span class="${cls} free"><b>Miễn phí</b></span>`; };
  /* Thẻ lá bài (07/12/2026, người dùng): bấm vào thẻ thì mở HẾT bài của lộ trình, bấm lần nữa thì thu gọn. Nút "Bắt đầu học" trong thẻ vẫn mở bài.
     Trên máy tính thẻ dính theo khi cuộn (position:sticky) để luôn thấy thẻ cạnh danh sách bài đã mở. */
  const hhCard = (A) => { const S = xpState(A), L = S.L, d = L[Math.min(S.at, L.length - 1)], more = L.length > 8;
    return `<div class="lc-card${more ? " lc-tg" : ""}"${more ? ` data-hh-map role="button" tabindex="0" aria-expanded="false" aria-label="Xem hoặc thu gọn tất cả ${L.length} bài của ${esc(A.name)}"` : ""}>${S.n ? `<span class="lc-pill">Đã học ${S.n}/${L.length}</span>` : ""}<span class="lc-art"><span class="lc-logo">${acLogo(A)}</span></span>
      <span class="lc-body"><b class="lc-name">${esc(A.name)}</b><span class="lc-meta">${L.length} bài · ${hocMins(L)} phút</span>${giaTag(A, "gia lc-gia")}
      ${more ? `<small class="lc-tog"><span class="hh-op">Bấm thẻ để xem cả ${L.length} bài ⌄</span><span class="hh-cl">Bấm thẻ để thu gọn ⌃</span></small>` : ""}
      <a class="lc-cta" ${xpLink(d)}>${S.n ? "Học tiếp" : "Bắt đầu học"} →</a></span></div>`; };
  /* Bài "chương cuối" (07/12/2026, người dùng): bài có "chuong: cuoi" (Mở khoá sức mạnh thật sự của AI, cài AI vào terminal) là bài cuối của AI từ bước 0.
     Trên đường bài học nó là một trạm nổi bật kiểu lá bài xanh tối neon, có 3 logo Claude Code · Codex · Antigravity, vẫn cùng hệ thiết kế. */
  // Nút chương cuối (chốt 07/12/2026): tấm áo choàng xanh chanh gấu 3 mũi nhọn, giữa lưng có tia sét, trong chấm xanh tối viền neon cùng cỡ các bài khác.
  const FIN_CAPE = '<svg viewBox="0 0 48 48"><path class="fi-cape fi-cb fi-long" d="M16 2.5Q24 7.5 32 2.5L42 43.5 33 39.5 24 44.5 15 39.5 6 43.5Z"/><path class="fi-bolt" d="M26.5 11L18 26h6.5l-3 11.5 10-16h-6.5l3-10.5z"/></svg>';
  const finShape = (c) => `<i class="xp-dot fin-btn"><span class="fin-ic">${FIN_CAPE}</span></i>`;
  const finNode = (d, c, cls, i) => `<li class="${cls} ${c} fin fin-orb fin-n"><a ${xpLink(d)}>${finShape(c)}
        <small>Bài ${String(i + 1).padStart(2, "0")}<em class="xp-min">${d.minutes || 1} phút</em></small><b>${esc(d.title)}</b></a></li>`;
  const hhRoad = (A, mk) => { const S = xpState(A), L = S.L, fin = L.length > 0 && L[L.length - 1].chuong === "cuoi",   // bài chương cuối (áo choàng) luôn hiện ở ô cuối, kể cả khi thu gọn (08/12/2026)
      more = L.length > (mk === "1" ? 8 : 8), vis = (mk === "1" ? 7 : 8) - (fin && more ? 1 : 0), left = L.length - vis - (fin && more ? 1 : 0);   // hiện sẵn 2 hàng (người dùng chốt 06/12/2026: bên phải thẻ không để trống); lộ trình dài thì trạm "+N" ở ô thứ 8 mở hết
    return `<ol class="lc-line${mk === "3" && more ? " hh-fade" : ""}">${L.map((d, i) => { const c = xpCls(d, i, S);
        if (d.chuong === "cuoi") return finNode(d, c, `lc-st${i === L.length - 1 ? " last" : ""}`, i);
        return `<li class="lc-st ${c}${more && i >= vis ? " x" : ""}${i === L.length - 1 ? " last" : ""}"><a ${xpLink(d)}><i class="xp-dot">${c === "done" ? "✓" : i + 1}</i>
        <small>Bài ${String(i + 1).padStart(2, "0")}<em class="xp-min">${d.minutes || 1} phút</em></small><b>${esc(d.title)}</b></a></li>`; }).join("")}
      ${mk === "1" && more ? `<li class="lc-st hh-mapnode"><button type="button" data-hh-map aria-expanded="false" aria-label="Mở thêm ${left} bài">${moBtn("down")}
        <small>+${left} bài</small></button></li><li class="lc-less"><button type="button" class="mo-up" data-hh-map aria-expanded="false" aria-label="Thu gọn">${moBtn("up")}</button></li>` : ""}</ol>`; };
  /* Nút mở thêm bài (chốt 06/12/2026, kiểu "mũi tên nảy"): chỉ là ký hiệu mũi tên xuống nhún nhẹ trong vòng tròn xanh chanh, kèm "+N bài";
     không chữ "Xem cả bản đồ". Mở ra thì cuối đường có mũi tên lên để thu gọn. */
  const MO_SVG = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d === "up" ? "M6 15l6-6 6 6" : "M6 9l6 6 6-6"}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const moBtn = (d) => `<i class="mo-b"><span class="mo-a">${MO_SVG(d)}</span></i>`;
  const hhHint = (A, mk) => { const S = xpState(A), L = S.L;
    if (mk === "2") return `<button type="button" class="hh-mini" data-hh-map aria-expanded="false"><span class="hh-mini-d">${L.map((d, i) => `<i class="${xpCls(d, i, S)}"></i>`).join("")}</span>
      <span class="hh-mini-t"><b>Bản đồ ${L.length} bài</b>${hhOpenLbl("Bấm để mở ⌄", "Thu gọn ⌃")}</span></button>`;
    if (mk === "3") return `<div class="hh-peek-w"><button type="button" class="hh-peek" data-hh-map aria-expanded="false">${hhOpenLbl(`Mở cả bản đồ ${L.length} bài <i>⌄</i>`, "Thu gọn <i>⌃</i>")}</button></div>`;
    return ""; };
  const hhMap = (A) => { const S = xpState(A);
    return `<ol class="hh-map">${S.L.map((d, i) => { const c = xpCls(d, i, S);
      return `<li class="${c}" style="--i:${i}"><a ${xpLink(d)}><i>${c === "done" ? "✓" : i + 1}</i><b>${esc(d.title)}</b><em>${d.minutes || 1} phút</em></a></li>`; }).join("")}</ol>`; };
  const hhBar = (k) => `<nav class="eg-bar" aria-label="Kiểu gợi ý mở bản đồ">${[["1", "Nút cuối đường"], ["2", "Dải bản đồ thu nhỏ"], ["3", "Mép mờ + nút mở"]].map(([n, t]) =>
    `<a href="/?map=${n}#lb-hoc"${n === k ? ' aria-current="true"' : ""}>Gợi ý ${n} · ${t}</a>`).join("")}</nav>`;
  // bấm tab: đổi lộ trình tại chỗ · bấm gợi ý bản đồ: mở/đóng bản đồ đủ bài của lộ trình đó
  document.addEventListener("click", (e) => { const t = e.target.closest ? e.target : null; if (!t) return;
    const b = t.closest("[data-hh-go]");
    if (b) { const box = b.closest(".hh"); box.querySelectorAll("[data-hh-go]").forEach((x) => x.setAttribute("aria-selected", String(x === b)));
      box.querySelectorAll("[data-hh-pane]").forEach((x) => { x.hidden = x.dataset.hhPane !== b.dataset.hhGo; }); return; }
    if (t.closest(".lc-card a")) return;   // nút "Bắt đầu học" trong thẻ: mở bài, không gập/mở danh sách
    const m = t.closest("[data-hh-map]"); if (!m) return; const pane = m.closest(".hh-pane"), open = !pane.classList.contains("map-open");
    pane.classList.toggle("map-open", open); pane.querySelectorAll("[data-hh-map]").forEach((x) => x.setAttribute("aria-expanded", String(open))); });
  document.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("lc-tg")) { e.preventDefault(); e.target.click(); } });
  function hocHome() {
    const live = ACADEMY.filter((a) => !a.soon && acOrdered(a).length).sort((x, y) => (HH_RANK[x.id] ?? 9) - (HH_RANK[y.id] ?? 9)); if (!live.length) return "";
    const A = live.find((a) => { const S = xpState(a); return S.n && S.at < S.L.length; }) || live[0], mk = hhMapKind();
    return `<div class="hh hh2 hh-lo1 hh-mk${mk} lc-v1 mo1">${secHeadAI("Cách sử dụng")}${secSub("Chọn AI bạn đang dùng, học từ bài 1. Mỗi bài chỉ vài phút.")}
      <div class="hhA-tabs" role="tablist" aria-label="Chọn lộ trình">${live.map((a) => `<button type="button" role="tab" data-hh-go="${esc(a.id)}" aria-selected="${a === A}"><span class="xp-logo">${acLogo(a)}</span><b>${esc(a.name)}</b></button>`).join("")}</div>
      ${live.map((a) => `<div class="hh-pane" data-hh-pane="${esc(a.id)}"${a === A ? "" : " hidden"}>${hhCard(a)}<div class="lc-right">${hhRoad(a, mk)}${xpState(a).L.length > 4 ? hhHint(a, mk) : ""}</div></div>`).join("")}
      ${secFoot(`<a class="mg-more" href="#/lop-5">Xem tất cả lộ trình →</a>`)}</div>`;
  }
  /* #/lop-5 · cổng Học AI: mỗi academy một thẻ (thêm academy mới trong hoc-ai.json) */
  function hocHub() {
    const app = cur;
    document.title = "Học AI · Hello AI Vietnam";
    const live = ACADEMY.filter((a) => !a.soon && acOrdered(a).length), all = live.flatMap((a) => acOrdered(a)), done = xpDone(), n = all.filter((d) => done.has(d.id)).length;
    const cont = live.find((a) => { const S = xpState(a); return S.n && S.at < S.L.length; }) || live[0], CS = cont ? xpState(cont) : null, nx = CS ? CS.L[CS.at] : null;
    app.innerHTML = `${whoChip()}<section class="xp-hero hub h-lime">
        <div class="xp-hl"><span class="xp-brand"><span class="xp-logo"><img src="logo/hello-ai/bieu-tuong_den.svg" alt="" width="240" height="240"></span>Học AI · Hello AI Vietnam</span>
          <h1>Học AI, <b>đi tới đâu sáng tới đó</b></h1>
          <p>Mỗi lộ trình là một con đường. Bạn chọn một đường, đi từng bài ngắn, và quay lại lúc nào cũng thấy mình đang ở đâu.</p>
          <div class="xp-chips"><span>${live.length} lộ trình</span><span>${all.length} bài</span><span>Miễn phí</span><span>Không cần biết lập trình</span></div></div>
        <div class="xp-hr">${xpRing(n, all.length)}
          ${nx ? `<a class="xp-cta" ${xpLink(nx)}>${CS.n ? "Học tiếp " + esc(cont.name) : "Bắt đầu từ " + esc(cont.name)} <i>→</i></a>` : ""}</div>
      </section>
      <div class="ac-grid xp-hubg">${ACADEMY.map((a) => { const L = acOrdered(a), t = L.length, soon = a.soon || !t, S = soon ? null : xpState(a), d = S ? S.L[S.at] : null;
        return `<${soon ? "div" : `a href="#/hoc/${esc(a.id)}"`} class="ac-card ${esc(a.tone || "h-lime")}${soon ? " soon" : ""}${a === cont ? " cur" : ""}">
          <div class="ac-top"><span class="ac-logo">${acLogo(a)}</span>${soon ? `<span class="ac-tag">Sắp có</span>` : `<span class="ac-tag on">${S.n ? `${S.n}/${t} bài` : "Miễn phí"}</span>`}</div>
          <h3 aria-level="2">${esc(a.name)}</h3><p>${esc(a.desc || "")}</p>
          <div class="ac-meta">${soon ? `<span>${esc(a.by || "Đang chuẩn bị")}</span>` : acStat(a).map((x) => `<span>${x}</span>`).join("")}</div>
          ${soon ? "" : `<span class="ac-trail">${L.slice(0, 14).map((x, i) => `<i class="${done.has(x.id) ? "d" : i === S.at ? "n" : ""}"></i>`).join("")}${t > 14 ? `<em>+${t - 14}</em>` : ""}</span>
          ${d ? `<span class="ac-next"><small>${S.n ? "Bài tiếp theo" : "Bài đầu tiên"}</small>${esc(d.title)}</span>` : `<span class="ac-next"><small>Đã đi hết</small>Bấm để ôn lại</span>`}
          <span class="ac-go">${S.n ? "Học tiếp" : "Bắt đầu khám phá"} <i>→</i></span>`}</${soon ? "div" : "a"}>`; }).join("")}</div>`;
    toTop(app);
  }
  /* ---------- Học AI kiểu khám phá (05/12/2026): kiểu Đường mòn ----------
     Bài đã học lưu trong máy người xem (localStorage). Bài chưa học tới KHÔNG khoá, chỉ giảm màu; rê chuột là sáng lại. */
  const XP_KEY = "hello-ai-hoc-done";
  const xpDone = () => { try { return new Set(JSON.parse(localStorage.getItem(XP_KEY) || "[]")); } catch (e) { return new Set(); } };
  const xpMark = (id) => { try { const s = xpDone(); if (s.has(id)) return; s.add(id); localStorage.setItem(XP_KEY, JSON.stringify([...s])); } catch (e) {} hsSync(); };
  const xpReset = (ids) => { try { const s = xpDone(); ids.forEach((i) => s.delete(i)); localStorage.setItem(XP_KEY, JSON.stringify([...s])); } catch (e) {} hsSync(true); };
  /* ---------- Đăng nhập để học (05/12/2026) ----------
     Bấm vào học (trang academy /hoc/<id> hoặc một bài) mà chưa có hồ sơ thì hiện hộp đăng nhập. Hai cách:
     1) Google (Firebase Auth, tải thư viện chỉ khi cần): tiến độ lưu lên mây (Firestore, bảng "hoc/<uid>"), học tiếp trên mọi máy.
     2) Chọn một con vật, đánh số (ví dụ "Tê giác #4821"): hồ sơ chỉ nằm trên máy này; 30 ngày không vào học thì hồ sơ và tiến độ tự xoá.
     Bật Google: dán cấu hình Firebase vào FIREBASE bên dưới (hướng dẫn: cuối HUONG-DAN.md). Để null thì nút Google báo "sắp có". */
  // Dự án Firebase "helloai-web" (tạo 05/12/2026, gói Spark miễn phí). Mã này công khai theo thiết kế của Firebase; dữ liệu được bảo vệ bằng firebase/firestore.rules.
  const FIREBASE = { apiKey: "AIzaSyAuFEDbdoAIRMQZsjQYJIExjxxEDDLF7oU", authDomain: "helloai-web-d282e.firebaseapp.com", projectId: "helloai-web-d282e", appId: "1:453016229241:web:39b43fda5d685795288ba8" };
  const FB_V = "https://www.gstatic.com/firebasejs/11.0.2/";
  const HS_KEY = "hello-ai-hoso", HS_TTL = 30 * 864e5;
  const PETS = [["meo", "Mèo", "🐱"], ["te-giac", "Tê giác", "🦏"], ["cao", "Cáo", "🦊"], ["gau-truc", "Gấu trúc", "🐼"], ["ho", "Hổ", "🐯"], ["cu", "Cú", "🦉"],
    ["rua", "Rùa", "🐢"], ["voi", "Voi", "🐘"], ["su-tu", "Sư tử", "🦁"], ["canh-cut", "Cánh cụt", "🐧"], ["bach-tuoc", "Bạch tuộc", "🐙"], ["tho", "Thỏ", "🐰"]];
  const hsGet = () => { try { return JSON.parse(localStorage.getItem(HS_KEY)) || null; } catch (e) { return null; } };
  const hsSet = (p) => { try { if (p) localStorage.setItem(HS_KEY, JSON.stringify(p)); else localStorage.removeItem(HS_KEY); } catch (e) {} };
  const hsWipe = () => { hsSet(null); try { localStorage.removeItem(XP_KEY); } catch (e) {} };
  const hsTouch = () => { const p = hsGet(); if (p) { p.seen = Date.now(); hsSet(p); } };
  // hồ sơ con vật quá 30 ngày không vào học: xoá hồ sơ và tiến độ
  (function () { const p = hsGet(); if (p && p.kind === "thu" && Date.now() - (p.seen || p.created || 0) > HS_TTL) hsWipe(); else hsTouch(); })();
  const inApp = () => /Zalo|FBAN|FBAV|FB_IAB|Messenger|Instagram|Line\/|TikTok|musical_ly/i.test(navigator.userAgent);
  let FB = null;
  async function fbLoad() {
    if (FB) return FB;
    const [P, A, S] = await Promise.all([import(FB_V + "firebase-app.js"), import(FB_V + "firebase-auth.js"), import(FB_V + "firebase-firestore-lite.js")]);
    const app = P.initializeApp(FIREBASE);
    FB = { A, S, auth: A.getAuth(app), db: S.getFirestore(app) };
    return FB;
  }
  // gộp tiến độ trên mây với tiến độ trên máy (lấy hợp của hai bên), rồi ghi lại cả hai
  async function cloudSync() {
    const p = hsGet(); if (!p || p.kind !== "google" || !FIREBASE) return false;
    const { S, db, auth } = await fbLoad();
    if (!auth.currentUser) await new Promise((ok) => { const off = FB.A.onAuthStateChanged(auth, () => { off(); ok(); }); });
    const u = auth.currentUser; if (!u) { hsWipe(); return true; }   // phiên Google đã hết: coi như chưa đăng nhập
    const ref = S.doc(db, "hoc", u.uid), snap = await S.getDoc(ref), cloud = snap.exists() ? snap.data().done || [] : [];
    const local = [...xpDone()], all = [...new Set([...cloud, ...local])];
    try { localStorage.setItem(XP_KEY, JSON.stringify(all)); } catch (e) {}
    if (all.length !== cloud.length) await S.setDoc(ref, { done: all, updated: Date.now() });
    return all.length !== local.length;
  }
  let pushT = 0;
  const hsSync = (replace) => { const p = hsGet(); if (!p || p.kind !== "google" || !FIREBASE) return;
    clearTimeout(pushT); pushT = setTimeout(async () => { try { const { S, db, auth } = await fbLoad(); const u = auth.currentUser; if (u) await S.setDoc(S.doc(db, "hoc", u.uid), { done: [...xpDone()], updated: Date.now() }); } catch (e) {} }, replace ? 0 : 800); };
  let synced = false;
  const syncOnce = () => { if (synced) return; synced = true; cloudSync().then((chg) => { if (chg) { shownMain = null; route(); } }).catch(() => {}); };
  const needLogin = (h) => { if (/^#\/hoc\//.test(h)) return true; const m = h.match(/^#\/doc\/(.+)$/), d = m && ITEMS.find((x) => x.id === decodeURIComponent(m[1])); return !!d && d.type === "Hướng dẫn" && !FREE_DOCS.has(d.id); };   // FREE_DOCS: bài đầu và 3 bài việc văn phòng mở thẳng
  // Logo "G" nguyên bản của Google (lấy đúng từ bộ nhận diện nút "Sign in with Google"), không đổi màu, không đổi tỉ lệ
  const G_IC = `<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>`;
  /* hộp đăng nhập; then = việc làm tiếp khi đã có hồ sơ, cancel = khi bấm đóng */
  function openLogin(then, cancel) {
    document.querySelector(".lg-wrap")?.remove();
    const cur0 = hsGet(), upgrade = cur0 && cur0.kind === "thu";
    const w = document.createElement("div");
    w.className = "lg-wrap";
    const LOCK = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`;
    w.innerHTML = `<div class="lg-box" role="dialog" aria-modal="true" aria-labelledby="lg-t" tabindex="-1">
      <button class="lg-x" type="button" aria-label="Đóng">×</button>
      <div class="lg-s1">
        <img class="lg-logo" src="/logo/hello-ai/ngang_den.svg" alt="Hello AI Vietnam" width="838" height="252">
        <h2 id="lg-t">${upgrade ? "Lưu tiến độ <b>lên Google</b>" : "Vào học <b>miễn phí</b>"}</h2>
        <p class="lg-lead">${upgrade ? "Bài đã học trên máy này sẽ chuyển sang tài khoản Google." : "Chọn một cách để Hello AI nhớ được bạn đã học tới đâu."}</p>
        <div class="lg-opts${upgrade ? " one" : ""}">
          <div class="lg-opt"><b>Tài khoản Google</b><small>Học tiếp trên mọi máy</small>
            ${inApp() ? `<p class="lg-warn">Zalo, Facebook không cho đăng nhập Google. Bấm <b>⋯</b> → <b>Mở bằng trình duyệt</b>.</p>` : `<button class="gsi-btn" type="button" data-lg-google><span class="gsi-ic">${G_IC}</span><span class="gsi-t">Tiếp tục với Google</span></button>`}</div>
          ${upgrade ? "" : `<div class="lg-opt"><b>Không cần tài khoản</b><small>30 ngày không vào sẽ tự xoá</small>
            <button class="gsi-btn" type="button" data-lg-pets><span class="gsi-ic pet">🦊</span><span class="gsi-t">Chọn con vật</span></button></div>`}
        </div>
        <p class="lg-foot">${LOCK}<span>Đăng nhập qua trang của Google. Web không thấy mật khẩu, không đăng gì lên tài khoản của bạn.</span></p>
      </div>
      ${upgrade ? "" : `<div class="lg-s2" hidden>
        <button class="lg-back" type="button" data-lg-back>← Quay lại</button>
        <h2>Chọn <b>con vật</b> của bạn</h2>
        <p class="lg-lead">Web sẽ đặt cho bạn một số, ví dụ "Tê giác #4821".</p>
        <div class="lg-pets">${PETS.map(([k, n, e]) => `<button type="button" data-pet="${k}" title="${n}"><i>${e}</i><small>${n}</small></button>`).join("")}</div>
      </div>`}
    </div>`;
    document.body.appendChild(w);
    document.documentElement.classList.add("lg-open");
    const close = (ok) => { w.remove(); document.documentElement.classList.remove("lg-open"); document.removeEventListener("keydown", esc_); if (ok) then && then(); else cancel && cancel(); };
    const esc_ = (e) => { if (e.key === "Escape") close(false); };
    document.addEventListener("keydown", esc_);
    w.addEventListener("click", (e) => { if (e.target === w || e.target.closest(".lg-x")) close(false); });
    const step = (two) => { w.querySelector(".lg-s1").hidden = two; w.querySelector(".lg-s2").hidden = !two; w.querySelector(two ? "[data-pet]" : "[data-lg-pets]")?.focus(); };
    w.querySelector("[data-lg-pets]")?.addEventListener("click", () => step(true));
    w.querySelector("[data-lg-back]")?.addEventListener("click", () => step(false));
    w.querySelectorAll("[data-pet]").forEach((b) => b.addEventListener("click", () => {
      const [k, n, e] = PETS.find((x) => x[0] === b.dataset.pet), num = 1000 + Math.floor(Math.random() * 9000);
      hsSet({ kind: "thu", pet: k, name: `${n} #${num}`, emoji: e, created: Date.now(), seen: Date.now() });
      track("dang_nhap", { cach: "con_vat", con_vat: k });
      toast(`Chào ${n} #${num}!`); close(true);
    }));
    w.querySelector("[data-lg-google]")?.addEventListener("click", async (ev) => {
      if (!FIREBASE) { toast("Đăng nhập Google sắp có. Tạm thời bạn chọn một con vật nhé."); return; }
      const btn = ev.currentTarget; btn.disabled = true; btn.querySelector(".gsi-t").textContent = "Đang mở Google…";
      try {
        const { A, auth } = await fbLoad();
        const r = await A.signInWithPopup(auth, new A.GoogleAuthProvider()), u = r.user;
        hsSet({ kind: "google", name: u.displayName || "bạn", photo: u.photoURL || "", created: Date.now(), seen: Date.now() });
        track("dang_nhap", { cach: "google" });
        await cloudSync().catch(() => {}); synced = true;
        toast(`Chào ${(u.displayName || "bạn").split(" ").pop()}!`); close(true);
      } catch (err) {
        btn.disabled = false; btn.querySelector(".gsi-t").textContent = "Tiếp tục với Google";
        if (!/popup-closed|cancelled-popup/.test(String(err && err.code))) toast("Chưa đăng nhập được. Bạn thử lại, hoặc chọn một con vật.");
      }
    });
    setTimeout(() => w.querySelector(".lg-box")?.focus(), 30);
  }
  /* dòng "đang học với tư cách…" trên đầu các trang học */
  function whoChip() {
    const p = hsGet(); if (!p) return "";
    const av = p.kind === "google" ? (p.photo ? `<img src="${esc(p.photo)}" alt="" referrerpolicy="no-referrer">` : esc((p.name || "?")[0])) : esc(p.emoji);
    const left = p.kind === "thu" ? Math.max(1, Math.ceil((HS_TTL - (Date.now() - (p.seen || 0))) / 864e5)) : 0;
    return `<div class="hs-chip"><span class="hs-av">${av}</span><span class="hs-t"><b>${esc(p.name)}</b><small>${p.kind === "google" ? "Tiến độ lưu trên tài khoản Google" : `Hồ sơ trên máy này · tự xoá nếu ${left} ngày không học`}</small></span>
      ${p.kind === "thu" && !inApp() ? `<button type="button" data-who-up>Lưu lên Google</button>` : ""}<button type="button" data-who-out>${p.kind === "google" ? "Đăng xuất" : "Xoá hồ sơ"}</button></div>`;
  }
  document.addEventListener("click", async (e) => {
    if (e.target.closest("[data-who-up]")) { openLogin(() => { shownMain = null; route(); }); return; }
    if (!e.target.closest("[data-who-out]")) return;
    const p = hsGet(); if (!p) return;
    if (p.kind === "thu" && !confirm(`Xoá hồ sơ ${p.name} và toàn bộ tiến độ học trên máy này?`)) return;
    if (p.kind === "google") { try { const { A, auth } = await fbLoad(); await A.signOut(auth); } catch (err) {} }
    hsWipe(); synced = false; toast(p.kind === "google" ? "Đã đăng xuất" : "Đã xoá hồ sơ"); go("#/lop-5");
  });
  /* logo của đúng chủ khoá học: academy có "logo" thì lấy biểu tượng hãng đó, không thì là biểu tượng Hello AI */
  // now === true: logo nằm trong màn hình đầu (khối đầu trang của một academy), tải ngay; còn lại tải khi cuộn tới
  const acLogo = (a, now) => { const lz = now === true ? "" : lazy;
    return a && a.logo ? `<img class="lg-full" style="--ls:${+a.logoScale || 0.88}" src="https://www.google.com/s2/favicons?domain=${esc(a.logo)}&sz=256" alt="${esc(a.name || "")}" width="256" height="256"${lz}>` : `<img class="lg-mark" src="logo/hello-ai/bieu-tuong_den.svg" alt="Hello AI" width="240" height="240"${lz}>`; };
  const xpState = (A) => { const L = acOrdered(A), done = xpDone(), at = L.findIndex((d) => !done.has(d.id));
    return { L, done, at: at < 0 ? L.length : at, n: L.filter((d) => done.has(d.id)).length }; };
  const xpRing = (n, t) => { const r = 52, c = 2 * Math.PI * r, p = t ? n / t : 0;
    return `<div class="xp-ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="${r}" class="bg"/><circle cx="60" cy="60" r="${r}" class="fg" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p)}"/></svg><div><b>${n}</b><span>/ ${t} bài</span></div></div>`; };
  const xpCls = (d, i, S) => S.done.has(d.id) ? "done" : i === S.at ? "now" : "ahead";
  const xpKhoa = (A, d) => (A.courses || []).find((c) => c.id === d.khoa);
  const xpLink = (d) => `href="#/doc/${encodeURIComponent(d.id)}"`;
  /* Đường mòn (người dùng chốt 05/12/2026): một con đường dọc, đi tới đâu sáng tới đó; chặng xa thì thu gọn, bấm để hé xem */
  const xpV2 = (A, S) => { const show = S.at + 4; let last = null;
    const items = S.L.map((d, i) => { const K = xpKhoa(A, d), head = K && K.id !== last ? `<li class="xp-mile${i > S.at ? " ahead" : ""}"><span>Chặng ${(A.courses || []).indexOf(K) + 1}</span><b>${esc(K.name)}</b></li>` : ""; last = K ? K.id : last;
      const st = xpCls(d, i, S), dist = Math.max(0, i - S.at);
      const fin = d.chuong === "cuoi";
      return `${head}<li class="xp-s ${st}${i > show ? " far" : ""}${fin ? " fin" : ""}" style="--d:${Math.min(dist, 6)}"><a ${xpLink(d)}><i class="xp-dot">${fin ? FIN_CAPE : st === "done" ? "✓" : st === "now" ? acLogo(A) : i + 1}</i>
        <span><small>Bài ${hocNo(d, i)}${st === "now" ? " · bạn đang ở đây" : ""}<em class="xp-min">${d.minutes || 1} phút</em></small><b>${esc(d.title)}</b>${st === "now" ? `<p>${esc(d.desc || "")}</p>` : ""}${st === "now" ? `<u>${S.n ? "Học tiếp" : "Bắt đầu học"} →</u>` : ""}</span></a></li>`; }).join("");
    const hid = Math.max(0, S.L.length - show - 1);
    return `<ol class="xp2${hid ? " fold" : ""}">${items}</ol>${hid ? `<button class="xp-more" type="button" data-xp-more>Còn ${hid} bài phía trước · Hé xem đoạn tiếp</button>` : ""}`; };
  /* #/hoc/<id> · trang một academy */
  function lessonsPage(id) {
    const app = cur, A = acGet(id) || acGet("buoc-0") || { id: "buoc-0", name: "AI từ bước 0" };
    const S = xpState(A), words = A.name.split(" "), d = S.L[S.at], multi = (A.courses || []).length > 0;
    document.title = `${A.name} · Hello AI Vietnam`;
    app.innerHTML = `<div class="xp-top"><a class="back" href="#/lop-5">← Học AI</a>${whoChip()}</div>
      <section class="xp-hero ${esc(A.tone || "h-lime")}">
        <span class="xp-wm" aria-hidden="true">${acLogo(A, true)}</span>
        <div class="xp-hl"><span class="xp-brand"><span class="xp-logo">${acLogo(A, true)}</span>${multi ? "Academy" : "Khoá học"} · ${esc(A.by || "Hello AI")}</span>
          <h1>${esc(words[0])} <b>${esc(words.slice(1).join(" "))}</b></h1>
          <p>${esc(A.desc || "")}</p>
          <div class="xp-chips">${acStat(A).map((x) => `<span>${x}</span>`).join("")}<span>Miễn phí</span><span>Không cần biết lập trình</span></div></div>
        <div class="xp-hr">${xpRing(S.n, S.L.length)}
          ${d ? `<a class="xp-cta" ${xpLink(d)}>${S.n ? "Học tiếp bài " + (S.at + 1) : "Bắt đầu khám phá"} <i>→</i></a>` : `<span class="xp-cta off">Đã học xong</span>`}
          ${S.n ? `<button class="xp-reset" type="button" data-xp-reset>Đi lại từ đầu</button>` : ""}</div>
      </section>
      ${xpV2(A, S)}
      ${A.own ? `<p class="ac-note">${esc(A.note || "")}${A.src ? ` Tài liệu tham khảo: <a href="${esc(A.src)}" target="_blank" rel="noopener">${esc(A.srcName || A.src)}</a>.` : ""}</p>` : A.src ? `<p class="ac-note">Các bài ở đây do Hello AI tự viết bằng tiếng Việt, đi theo thứ tự chủ đề của ${esc(A.srcName || "khoá gốc")}. Đây không phải bản dịch chính thức. Khoá gốc bằng tiếng Anh, miễn phí: <a href="${esc(A.src)}" target="_blank" rel="noopener">${esc(A.srcName || A.src)}</a>.</p>` : ""}`;
    app.querySelector("[data-xp-reset]")?.addEventListener("click", () => { xpReset(S.L.map((x) => x.id)); lessonsPage(id); });
    app.querySelector("[data-xp-more]")?.addEventListener("click", (e) => { const far = [...app.querySelectorAll(".xp-s.far")]; far.slice(0, 5).forEach((n) => n.classList.remove("far"));
      const left = far.length - 5; if (left > 0) e.target.textContent = `Còn ${left} bài phía trước · Hé xem đoạn tiếp`; else { e.target.remove(); app.querySelector(".xp2")?.classList.remove("fold"); } });
    toTop(app);
  }

  /* ---------- Kho tool: Prompt, Skill & .md, Repo ---------- */
  const TOOLS = () => ITEMS.filter((d) => d.type !== "Hướng dẫn");
  function kho() {
    const app = cur;
    const t = state.type === "Tất cả" ? null : typeOf(state.type);
    document.title = `${t ? t.label + " · " : ""}Kho AI · Hello AI Vietnam`;
    app.innerHTML = `
      ${t ? secHead(`${t.sec},`, t.ex, "", true) : secHead("Kho AI,", "cài một lần, dùng mãi", "", true)}
      <div class="tools"><label class="search">${svg("search")}<input id="q" type="search" aria-label="Tìm trong Kho AI" placeholder="Tìm prompt, skill, repo…" value="${esc(state.q)}" autocomplete="off"></label></div>
      ${t ? "" : `<a class="mg-promo" href="#/bo-nang-cap" style="margin:0 0 34px"><span class="bolt">${svg("bolt")}</span><span><b>Bộ nâng cấp AI.</b> Chọn món, web tạo sẵn lệnh cài cho cả máy.</span><span class="go">→</span></a>`}
      <p class="sr-only" id="list-status" role="status" aria-live="polite"></p>
      <div id="list"></div>`;
    const q = document.getElementById("q");
    q.addEventListener("input", () => { state.q = q.value; renderList(); });
    renderList();
    toTop(app);
  }
  function renderList() {
    const k = norm(state.q.trim());
    const match = (d) => !k || norm(`${d.ten || ""} ${d.title} ${d.desc} ${d.type} ${typeOf(d.type).label} ${d.for || ""} ${d.repo || ""} ${cache[d.id] || ""}`).includes(k);
    const pool = k ? ITEMS : TOOLS();                       // tìm kiếm thì tìm cả bài học lớp 5
    const list = pool.filter((d) => (state.type === "Tất cả" || d.type === state.type) && match(d));
    const box = document.getElementById("list"), card2 = (d, i) => card(d, i, 2);
    // báo kết quả tìm cho máy đọc màn hình (vùng role="status" ẩn, chỉ đổi chữ khi đang tìm)
    const say = document.getElementById("list-status");
    if (say) say.textContent = !k ? "" : list.length ? `Kết quả tìm kiếm: ${list.length} mục` : `Chưa có mục nào khớp với "${state.q}".`;
    if (!list.length) { box.innerHTML = `<p class="empty">Chưa có mục nào khớp với "${esc(state.q)}".</p>`; return; }
    if (state.type === "Tất cả" && !k) {
      box.innerHTML = Object.keys(TYPE).map((t) => {
        const g = list.filter((d) => d.type === t); if (!g.length) return "";
        return `<section class="sec ${typeOf(t).cls}"><p class="sec-title"><span class="st"><b>${esc(typeOf(t).sec)}.</b> <span class="ex">${esc(typeOf(t).ex)}</span></span><span>${g.length} mục</span></p>
          <div class="mg-grid">${g.map(card2).join("")}</div></section>`;
      }).join("");
    } else if (!k) {
      box.innerHTML = `<div class="mg-grid">${list.map(card2).join("")}</div>`;   // tiêu đề ngăn đã nằm ở đầu trang
    } else {
      box.innerHTML = `<p class="sec-title ${k || state.type === "Tất cả" ? "t-all" : typeOf(state.type).cls}"><span class="st">${k ? "<b>Kết quả tìm kiếm</b>" : `<b>${esc(typeOf(state.type).sec)}.</b> <span class="ex">${esc(typeOf(state.type).ex)}</span>`}</span><span>${list.length} mục</span></p><div class="mg-grid">${list.map(card2).join("")}</div>`;
    }
  }
  [mainApp, kapp].forEach((app) => app.addEventListener("click", (e) => {
    const act = e.target.closest("[data-act]");
    if (act) { e.stopPropagation(); const d = ITEMS.find((x) => x.id === act.dataset.act); if (d) quickAction(d); return; }
    const c = e.target.closest("[data-open]");
    if (c) go(`#/doc/${encodeURIComponent(c.dataset.open)}`);
  }));
  [mainApp, kapp].forEach((app) => app.addEventListener("keydown", (e) => {
    const c = e.target.closest?.("[data-open]");
    if (c && e.key === "Enter" && !e.target.closest("[data-act]")) go(`#/doc/${encodeURIComponent(c.dataset.open)}`);
  }));

  /* ---------- trang đọc một mục ---------- */
  const markSeen = (id) => { const s = store.get("seen", []); if (!s.includes(id)) store.set("seen", [...s, id]); };
  async function reader(id) {
    const app = cur;
    markSeen(id);
    const d = ITEMS.find((x) => x.id === id);
    if (!d) { app.innerHTML = `<p class="empty">Không tìm thấy mục này. <a href="#/">Về trang chủ</a></p>`; return; }
    const body = await load(d);
    const { html, toc, blocks } = markdown(body, d.tenfile);
    const rest = html.replace(/^<h1[^>]*>.*?<\/h1>/, "");
    const t = typeOf(d.type);
    document.title = `${d.title} · Hello AI Vietnam`;
    let btns = "";
    if (d.type === "Hướng dẫn") btns = `<button class="btn" data-ai="chatgpt" data-doc>Học cùng ChatGPT</button><button class="btn" data-ai="claude" data-doc>Học cùng Claude</button><button class="btn ghost" data-copy-doc>Sao chép nội dung</button><a class="btn ghost" href="${esc(d.file)}" download>Tải file .md</a>`;
    if (d.type === "Prompt") btns = `<button class="btn" data-ai="chatgpt" data-block="0">Gửi sang ChatGPT</button><button class="btn" data-ai="claude" data-block="0">Gửi sang Claude</button><button class="btn ghost" data-copy-block="0">Sao chép prompt</button>`;
    if (d.type === "Skill & .md") btns = `<button class="btn" data-dl-block="0">Tải ${esc(d.tenfile || "file")}</button><button class="btn ghost" data-copy-block="0">Sao chép nội dung</button>`;
    if (d.type === "Repo") btns = `<button class="btn" data-copy-cmd>Sao chép lệnh cài (${OS === "win" ? "Windows" : "Mac"})</button><a class="btn ghost" href="${esc(d.url)}" target="_blank" rel="noopener">Mở GitHub</a>`;
    if (d.tai) btns = `<a class="btn" href="${esc(d.tai)}" download>Tải PDF miễn phí</a>`;   // món chỉ giới thiệu + file tải về (khai "tai:" trong .md), 09/12/2026
    const badge = badgeOf(d, "Top ");
    const AC = acGet(acOf(d)) || { name: "Học AI" }, KH = (AC.courses || []).find((c) => c.id === d.khoa);
    const seq = d.type === "Hướng dẫn" ? acOrdered(AC.id ? AC : { id: acOf(d) }) : [], at = seq.findIndex((x) => x.id === d.id);
    const step = (x, dir) => x ? `<a class="ls-step ${dir}" href="#/doc/${encodeURIComponent(x.id)}"><small>${dir === "prev" ? "← Bài trước" : "Bài tiếp theo →"}</small><b>${esc(x.title)}</b></a>` : "<span></span>";
    const lessonFoot = d.type !== "Hướng dẫn" ? "" : `
      ${AC && AC.own ? `<p class="ac-note">Bài này thuộc lộ trình do Hello AI tự soạn, không phải khoá học của Google. Thông tin về tính năng đối chiếu với <a href="${esc((KH && KH.src) || AC.src)}" target="_blank" rel="noopener">${esc((KH && KH.srcName) || AC.srcName)}</a>. Tính năng có thể thay đổi theo thời gian và theo gói tài khoản.</p>` : KH && (KH.src || AC.src) ? `<p class="ac-note">Bài này do Hello AI tự viết bằng tiếng Việt, đi theo chủ đề của khoá <a href="${esc(KH.src || AC.src)}" target="_blank" rel="noopener">${esc(KH.srcName || KH.name)}</a> (${esc(AC.srcName || "khoá gốc")}, tiếng Anh, miễn phí). Đây không phải bản dịch chính thức.</p>` : ""}
      ${at >= 0 && seq.length > 1 ? `<nav class="ls-nav">${step(seq[at - 1], "prev")}${step(seq[at + 1], "next")}</nav>` : ""}`;
    app.innerHTML = `
      ${d.type === "Hướng dẫn" ? `<a class="back" href="#/hoc/${esc(acOf(d))}">← ${esc(AC.name)}</a>` : `<a class="back" href="#/kho">← Kho AI</a>`}
      ${d.type === "Hướng dẫn" ? `<div class="doc-head ls-head"><h1>${heading(d)}</h1></div>` : `<div class="doc-head ${t.cls}">
        <div class="card-top"><span class="t"><span class="ic">${svg(t.ic)}</span>${esc(d.type === "Hướng dẫn" ? (KH ? `${AC.name} · ${KH.name}` : AC.name) : t.label)}</span>${badge ? `<span class="badge">${esc(badge)}</span>` : ""}</div>
        <h1>${heading(d)}</h1>
        <div class="ai-bar">${btns}</div>
        ${d.type === "Hướng dẫn" && body.length > LIMIT && !isPublic() ? `<p class="ai-note">Tài liệu dài: khi web chưa đưa lên mạng, AI chỉ nhận phần đầu. Dùng "Sao chép nội dung" để dán đầy đủ.</p>` : ""}
      </div>`}
      ${toc.length > 2 ? `<div class="toc-chips">${toc.map((x) => `<a href="#${x.id}" data-jump="${x.id}">${esc(x.text)}</a>`).join("")}</div>` : ""}
      <article class="md">${rest}</article>${lessonFoot}`;
    toTop(app);
    bindBlocks(blocks, d.tenfile, app);
    if (d.type === "Hướng dẫn") { const end = app.querySelector(".ls-nav") || app.querySelector("article.md > :last-child");
      if (end && "IntersectionObserver" in window) { const io = new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting)) { xpMark(d.id); io.disconnect(); } }); io.observe(end); }
      app.querySelector(".ls-step.next")?.addEventListener("click", () => xpMark(d.id)); }
    app.querySelectorAll("[data-ai][data-doc]").forEach((b) => b.addEventListener("click", () => window.open(aiLink(b.dataset.ai, docPrompt(d, body)), "_blank", "noopener")));
    app.querySelector("[data-copy-doc]")?.addEventListener("click", () => copy(body, "Đã sao chép toàn bộ tài liệu"));
    app.querySelector("[data-copy-cmd]")?.addEventListener("click", () => quickAction(d));
  }
  function bindBlocks(blocks, fileName, app) {
    app.querySelectorAll("[data-jump]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); document.getElementById(a.dataset.jump).scrollIntoView({ behavior: "smooth" }); }));
    app.querySelectorAll("[data-ai][data-block]").forEach((b) => b.addEventListener("click", () => window.open(aiLink(b.dataset.ai, blocks[+b.dataset.block] || ""), "_blank", "noopener")));
    app.querySelectorAll("[data-copy-block]").forEach((b) => b.addEventListener("click", () => copy(blocks[+b.dataset.copyBlock] || "", "Đã sao chép")));
    app.querySelectorAll("[data-dl-block]").forEach((b) => b.addEventListener("click", () => download(fileName || "file.md", (blocks[+b.dataset.dlBlock] || "") + "\n")));
  }

  /* ---------- Bộ nâng cấp AI ---------- */
  async function kit() {
    const app = cur;
    markSeen("bo-nang-cap");
    document.title = "Bộ nâng cấp AI · Hello AI Vietnam";
    const raw = await text("bo-nang-cap.md");
    const updated = (raw.match(/^updated:\s*(.+)$/m) || [])[1];
    const src = stripMeta(raw).replace(/<!--[\s\S]*?-->/g, "");
    const intro = src.split(/^##\s/m)[0].trim();
    const groups = src.split(/^##\s+/m).slice(1).map((chunk) => {
      const [title, ...rest] = chunk.split("\n");
      const items = rest.filter((l) => /^\s*-\s+/.test(l)).map((l) => {
        const [name, desc, mac, win, url] = l.replace(/^\s*-\s+/, "").split("|").map((s) => (s || "").trim());
        const def = name.startsWith("*");
        const full = name.replace(/^\*\s*/, "");
        const m2 = full.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
        const nm = m2 ? m2[1] : full, ten = m2 ? m2[2] : "";
        return { key: slug(ten || nm), name: nm, ten, desc, mac, win, url, def };
      });
      return { title: title.trim(), items };
    });
    const all = groups.flatMap((g) => g.items);
    let picked = store.get("kit", null);
    if (!Array.isArray(picked)) picked = all.filter((x) => x.def).map((x) => x.key);
    const visible = (x) => !(OS === "win" && /chỉ mac/i.test(x.desc)) && !(OS === "mac" && /chỉ windows/i.test(x.desc));

    app.innerHTML = `
      <a class="back" href="#/kho">← Kho AI</a>
      <div class="kit-head">
        <span class="bolt">${svg("bolt")}</span>
        <h1>Bộ nâng cấp AI</h1>
        <p>${inline(intro)}</p>
      </div>
      <div class="os"><button data-os="mac">Mac</button><button data-os="win">Windows</button></div>
      <div class="kit">
        <div id="groups"></div>
        <div class="script">
          <div class="prompt"><div class="prompt-bar"><span><i class="dot"></i><b id="cnt"></b></span><div><button class="btn sm" id="copy-all">Sao chép tất cả</button></div></div><pre id="cmds"></pre></div>
          <p class="hint" id="hint"></p>
          <div id="manual"></div>
        </div>
      </div>
      ${updated ? `<p class="ai-note" style="margin-top:18px">Kiểm tra lần cuối: ${esc(updated)}</p>` : ""}
      <a class="soft-link" href="#/ho-tro">Cần AI chạy thật trong công việc hoặc cả đội? <b>Dịch vụ tích hợp AI</b></a>`;
    toTop(app);

    function paint() {
      app.querySelectorAll("[data-os]").forEach((b) => b.classList.toggle("on", b.dataset.os === OS));
      document.getElementById("groups").innerHTML = groups.map((g) => {
        const rows = g.items.filter(visible);
        if (!rows.length) return "";
        return `<div class="group"><h3 aria-level="2">${esc(g.title)}</h3>${rows.map((x) => `
          <label class="row"><input type="checkbox" data-key="${x.key}"${picked.includes(x.key) ? " checked" : ""}>
            <span>${x.ten ? `<span class="nm">${esc(x.ten)}.</span> <span class="ex">${esc(x.name)}</span>` : `<span class="nm">${esc(x.name)}</span>`}${x[OS] ? "" : `<span class="manual">Cài bằng tay</span>`}<div class="ds">${esc(x.desc)}</div></span>
            ${x.url ? `<a class="lk" href="${esc(x.url)}" target="_blank" rel="noopener">Trang chủ</a>` : ""}</label>`).join("")}</div>`;
      }).join("");
      document.querySelectorAll("[data-key]").forEach((c) => c.addEventListener("change", () => {
        picked = c.checked ? [...new Set([...picked, c.dataset.key])] : picked.filter((k) => k !== c.dataset.key);
        store.set("kit", picked); paintScript();
      }));
      paintScript();
    }
    function paintScript() {
      const chosen = all.filter((x) => picked.includes(x.key) && visible(x));
      const auto = chosen.filter((x) => x[OS]), manual = chosen.filter((x) => !x[OS]);
      const head = OS === "win" ? "# Dán vào PowerShell" : "# Dán vào Terminal";
      const body = auto.map((x) => `# ${x.ten || x.name}\n${x[OS]}`).join("\n\n");
      document.getElementById("cmds").textContent = auto.length ? `${head}\n\n${body}` : "Chọn ít nhất một món ở bên trái.";
      document.getElementById("cnt").textContent = `${auto.length} lệnh cài · ${OS === "win" ? "Windows" : "Mac"}`;
      document.getElementById("hint").textContent = OS === "win"
        ? "Mở PowerShell (bấm Start, gõ PowerShell), dán toàn bộ và nhấn Enter."
        : "Mở Terminal (bấm Cmd + Space, gõ Terminal), dán toàn bộ và nhấn Enter.";
      document.getElementById("manual").innerHTML = manual.length
        ? `<div class="manual-list"><b>Cài bằng tay (${manual.length})</b>${manual.map((x) => `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.name)}: tải tại trang chủ</a>`).join("")}</div>` : "";
      document.getElementById("copy-all").onclick = () => auto.length && copy(`${head}\n\n${body}`, `Đã sao chép ${auto.length} lệnh cài`);
    }
    app.querySelectorAll("[data-os]").forEach((b) => b.addEventListener("click", () => { OS = b.dataset.os; store.set("os", OS); paint(); }));
    paint();
  }

  /* ---------- Dịch vụ tích hợp AI (trang #/ho-tro, nội dung ở ho-tro.md) ---------- */
  const SVC_IC = [
    '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M18.5 15.5l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6z"/>',          // AI căn bản
    '<rect x="3" y="6" width="12.5" height="12" rx="3"/><path d="M15.5 10.5 21 7.5v9l-5.5-3"/>',                                                // video
    '<path d="M4 7.5h11M12 4.5l3 3-3 3M20 16.5H9M12 13.5l-3 3 3 3"/>',                                                                        // tự động hóa
    '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',                                                                                   // chương trình
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/>'                                    // web
  ];
  const WHO_IC = [
    '<path d="M4 20V6l8-3v17M12 9h8v11M3 20h18M7.5 8h1.5M7.5 12h1.5M7.5 16h1.5M15 13h2M15 17h2"/>',
    '<circle cx="9" cy="8" r="3"/><path d="M3 19c0-3 2.7-5 6-5s6 2 6 5"/><circle cx="17" cy="9" r="2.4"/><path d="M16.5 14c2.6 0 4.5 1.8 4.5 4.5"/>',
    '<circle cx="12" cy="8" r="4"/><path d="M5 20c0-4 3.1-6 7-6s7 2 7 6"/>'
  ];
  const ic = (p) => `<svg viewBox="0 0 24 24">${p}</svg>`;
  async function support() {
    const app = cur;
    const raw = stripMeta((await text("ho-tro.md")).replace(/\r/g, "")).replace(/<!--[\s\S]*?-->/g, "");
    const title = (raw.match(/^#\s+(.+)$/m) || [])[1] || "Dịch vụ tích hợp AI";
    const intro = ((raw.split(/^##\s/m)[0].split(/^#\s.+$/m)[1]) || "").trim();
    const secs = raw.split(/^##\s+/m).slice(1).map((s) => { const [h, ...b] = s.split("\n"); return { h: h.trim(), body: b.join("\n").trim() }; });
    const items = (b) => [...b.matchAll(/^\s*-\s+\*\*(.+?)\*\*\s*(.*)$/gm)].map((m) => ({ name: m[1].replace(/[.:]\s*$/, ""), desc: m[2] }));

    /* Thiết kế lại 05/12/2026 cho đồng bộ với Học AI: khối đầu nền đen ánh xanh (xp-hero), tiêu đề mục kiểu "Chặng",
       thẻ dịch vụ có số lớn, "Cách làm việc" là một con đường 3 chặng phát sáng, khối liên hệ nền xanh đen viền neon.
       Nội dung vẫn lấy nguyên từ ho-tro.md, không thêm lời mời chào. */
    const links = (b) => [...b.matchAll(/\[(.+?)\]\((.+?)\)/g)].map((m) => `<a class="xp-cta" href="${esc(m[2])}"${/^https?:/.test(m[2]) ? ' target="_blank" rel="noopener"' : ""}>${esc(m[1])} <i>→</i></a>`).join("");
    const find = (key) => secs.find((x) => slug(x.h).includes(key));
    const who = find("danh-cho"), contact = find("lien-he");
    const head = (h) => `<h2 class="sv-h">${esc(h)}</h2>`;
    const part = (s) => {
      const k = slug(s.h);
      if (k.includes("dich-vu")) return `<section class="sv-sec">${head(s.h)}<div class="sv-grid">${items(s.body).map((x, i) => `
        <article class="sv-card"><span class="sv-no" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><span class="sv-ic">${ic(SVC_IC[i % SVC_IC.length])}</span>
          <h3>${esc(x.name)}</h3><p>${inline(x.desc)}</p></article>`).join("")}</div></section>`;
      if (k.includes("danh-cho")) return `<section class="sv-sec">${head(s.h)}<div class="sv-who">${items(s.body).map((x, i) => `
        <div class="sv-w"><span class="sv-wic">${ic(WHO_IC[i % WHO_IC.length])}</span><b>${esc(x.name)}</b><span>${inline(x.desc)}</span></div>`).join("")}</div></section>`;
      if (k.includes("cach-lam")) return `<section class="sv-sec">${head(s.h)}<ol class="sv-road">${[...s.body.matchAll(/^\s*\d+\.\s+(.+)$/gm)].map((m, i) => `<li${i ? "" : ' class="now"'}><span class="sv-dot">${i + 1}</span><small>Bước ${i + 1}</small><b>${inline(m[1])}</b></li>`).join("")}</ol></section>`;
      if (k.includes("lien-he")) return `<section class="sv-end"><div><h2>${esc(s.h)}</h2>${intro ? `<p>${inline(intro.split(/(?<=\.)\s+/).slice(-1)[0])}</p>` : ""}</div><div class="sv-end-go">${links(s.body)}</div></section>`;
      return `<section class="sv-sec">${head(s.h)}<article class="md">${markdown(s.body).html}</article></section>`;
    };
    const cut = title.indexOf(" cho ");
    const h1 = cut > 0 ? `${esc(title.slice(0, cut))} <b>${esc(title.slice(cut + 1))}</b>` : esc(title);
    document.title = `${title} · Hello AI Vietnam`;
    app.innerHTML = `
      <div class="svc sv2">
        <section class="xp-hero h-lime sv-hero">
          <div class="xp-hl"><span class="xp-brand"><span class="xp-logo"><img src="logo/hello-ai/bieu-tuong_den.svg" alt="" width="240" height="240"></span>Dịch vụ tích hợp AI</span>
            <h1>${h1}</h1>
            ${intro ? `<p>${inline(intro)}</p>` : ""}
            ${who ? `<div class="xp-chips">${items(who.body).map((x) => `<span>${esc(x.name)}</span>`).join("")}</div>` : ""}</div>
          ${contact ? `<div class="xp-hr">${links(contact.body)}</div>` : ""}
        </section>
        ${secs.map(part).join("")}
      </div>`;
    toTop(app);
  }

  /* ---------- Chính sách bảo mật (trang /chinh-sach-bao-mat/, nội dung ở chinh-sach-bao-mat.md) ---------- */
  async function policy() {
    const app = cur;
    const raw = stripMeta((await text("chinh-sach-bao-mat.md")).replace(/\r/g, "")).replace(/<!--[\s\S]*?-->/g, "");
    const title = (raw.match(/^#\s+(.+)$/m) || [])[1] || "Chính sách bảo mật";
    document.title = `${title} · Hello AI Vietnam`;
    app.innerHTML = `<a class="back" href="#/">← Trang chủ</a>
      <div class="doc-head t-guide"><h1>${esc(title)}</h1></div>
      <article class="md">${markdown(raw.replace(/^#\s+.+$/m, "")).html}</article>`;
    app.querySelectorAll('article.md a[href^="http"]').forEach((a) => { a.target = "_blank"; a.rel = "noopener"; });
    toTop(app);
  }

  /* ---------- KHO TOOL: một "thế giới" riêng phủ lên trang ----------
     Trang chủ chỉ có một cổng vào (khoHub, kiểu thư mục logo). Bấm vào, kho phóng ra từ chỗ bấm
     thành lớp #kho-world nền đen có điều hướng riêng (chốt 04/12/2026: Option 3). */
  const KW = document.getElementById("kho-world");
  const KHO_KEYS = { prompt: "Prompt", skill: "Skill & .md", repo: "Repo" };
  let inKho = false, lastMain = "#/", shownMain = null, mainTitle = document.title, kwTimer = 0, ox = "50%", oy = "40%";
  function toTop(app) { if (app === kapp) KW.scrollTo(0, 0); else window.scrollTo(0, 0); }
  function isKho(h) {
    if (/^#\/kho(\/|$)/.test(h) || h === "#/bo-nang-cap") return true;
    const m = h.match(/^#\/doc\/(.+)$/);
    const d = m && ITEMS.find((x) => x.id === decodeURIComponent(m[1]));
    return !!d && d.type !== "Hướng dẫn";
  }
  const ghLogo = (o, sz = 120) => `<img src="https://github.com/${o}.png?size=${sz}" alt="" width="${sz}" height="${sz}" decoding="async">`;   // cổng kho nằm trong màn hình đầu của trang chủ: tải ngay
  function khoHub() {
    const all = TOOLS(), n = (t) => all.filter((d) => d.type === t).length;
    const owners = [...new Set(all.map((d) => LOGO[d.ten]).filter(Boolean))];
    const chips = Object.values(KHO_KEYS).map((t) => `<span class="hub-chip ${typeOf(t).cls}"><span class="ic">${svg(typeOf(t).ic)}</span>${esc(typeOf(t).label)} <b>${n(t)}</b></span>`).join("");
    return `<section class="mg-sec hub-wrap" id="kho"><a class="hub hub-3" href="#/kho">
        <span class="hub-folder">${owners.slice(0, 9).map((o) => `<i>${ghLogo(o)}</i>`).join("")}</span>
        <span class="hub-txt"><span class="hub-k">Kho AI · ${all.length} món</span><h2><b>Bấm để mở kho.</b> Prompt, skill, repo trong một thế giới riêng.</h2><span class="hub-chips">${chips}</span></span>
        <span class="hub-go"><i>→</i></span></a></section>`;
  }
  /* Trang chủ · cổng Kho AI (chốt 06/12/2026: "Kệ chạy"): khối xanh neon có ánh sáng bên trong, tiêu đề số món + số theo loại,
     3 hàng thẻ (logo + tên) trôi ngang ngược chiều, rê chuột thì dừng. Càng nhiều tool/repo thì hàng càng dài, khối không cao lên.
     Đặt ngay sau mục Tối ưu, trên mục Chuyên gia. */
  const khIc = (d) => { const o = LOGO[d.ten], t = typeOf(d.type); return o ? `<i class="kh-ic">${ghLogo(o, 96)}</i>` : `<i class="kh-ic kh-t ${t.cls}">${svg(t.ic)}</i>`; };
  const khFill = (L, n) => { const out = []; for (let i = 0; L.length && out.length < n; i++) out.push(L[i % L.length]); return out; };
  function khoHome() {
    const all = TOOLS(); if (!all.length) return khoHub();
    const nums = Object.values(KHO_KEYS).map((t) => `<span><b>${all.filter((d) => d.type === t).length}</b>${esc(typeOf(t).label)}</span>`).join("");
    const rows = [0, 1, 2].map((r) => khFill(all.filter((_, i) => i % 3 === r), 10));
    return `<section class="mg-sec hub-wrap" id="kho">${secHeadAI("Công cụ hỗ trợ")}<a class="kh kh1" href="#/kho">
      <span class="kh-head"><span class="kh-k">Kho AI</span><h2><b>${all.length} món</b> AI dùng ngay, miễn phí</h2><span class="kh-nums">${nums}</span></span>
      <span class="kh-rows" aria-hidden="true">${rows.map((R, r) => `<span class="kh-row${r % 2 ? " rev" : ""}"><span class="kh-track">${[...R, ...R].map((d) => `<span class="kh-pill">${khIc(d)}<span>${esc(d.ten || d.title)}</span></span>`).join("")}</span></span>`).join("")}</span>
      <span class="kh-go">Mở kho <i>→</i></span></a></section>`;
  }
  function paintKho(h) {
    const m = h.match(/^#\/doc\/(.+)$/);
    const item = m && ITEMS.find((x) => x.id === decodeURIComponent(m[1]));
    const on = item ? `#/kho/${Object.keys(KHO_KEYS).find((k) => KHO_KEYS[k] === item.type)}` : h;
    const nav = [["#/kho", "Tất cả", "all", "t-all", TOOLS().length],
      ...Object.entries(KHO_KEYS).map(([k, t]) => [`#/kho/${k}`, typeOf(t).label, typeOf(t).ic, typeOf(t).cls, TOOLS().filter((d) => d.type === t).length]),
      ["#/bo-nang-cap", "Bộ nâng cấp", "bolt", "t-kit", ""]];
    document.getElementById("kw-nav").innerHTML = nav.map(([href, label, icn, cls, cnt]) =>
      `<a href="${href}" class="${cls}${href === on ? " on" : ""}"${href === on ? ' aria-current="page"' : ""} title="${esc(label)}"><span class="ic">${svg(icn)}</span><span class="tx">${esc(label)}</span><span class="cnt">${cnt}</span></a>`).join("");
    KW.querySelectorAll(".kw-exit").forEach((a) => { a.href = toPath(lastMain); });
  }
  /* Trợ năng (05/12/2026): kho là hộp thoại phủ kín trang. Khi kho mở, trang nền (.shell) được đặt inert để phím Tab và máy đọc
     màn hình không lọt xuống dưới; khi đóng thì gỡ inert, trả tiêu điểm về phần tử đã mở kho và trả trang nền về đúng vị trí cuộn cũ. */
  const SHELL = document.querySelector(".shell");
  let khoFrom = null, khoY = 0, lastHit = null;
  const jumpY = (y) => window.scrollTo({ top: y, left: 0, behavior: "instant" });
  // Trang nền không được trôi khi kho đang mở (trình duyệt có thể tự cuộn nền khi đưa tiêu điểm vào ô trong kho)
  window.addEventListener("scroll", () => { if (inKho && Math.abs(window.scrollY - khoY) > 1) jumpY(khoY); }, { passive: true });
  function openKho() {
    clearTimeout(kwTimer);
    if (!inKho) {
      mainTitle = document.title; khoY = window.scrollY;
      const a = document.activeElement;
      khoFrom = a && a !== document.body && SHELL.contains(a) ? a : lastHit;
    }
    SHELL.inert = true; SHELL.setAttribute("inert", "");
    KW.style.setProperty("--ox", ox); KW.style.setProperty("--oy", oy);
    KW.classList.remove("enter", "leave");
    KW.hidden = false; inKho = true;
    document.documentElement.classList.add("in-kho");
    void KW.offsetWidth; KW.classList.add("enter");
    kwTimer = setTimeout(() => KW.classList.remove("enter"), 900);
  }
  function closeKho() {
    clearTimeout(kwTimer); inKho = false; document.title = mainTitle;
    SHELL.inert = false; SHELL.removeAttribute("inert");
    if (Math.abs(window.scrollY - khoY) > 1) jumpY(khoY);
    KW.style.setProperty("--ox", ox); KW.style.setProperty("--oy", oy);
    KW.classList.remove("enter"); KW.classList.add("leave");
    document.documentElement.classList.remove("in-kho");
    kwTimer = setTimeout(() => { KW.hidden = true; KW.classList.remove("leave"); }, 520);
  }
  document.addEventListener("pointerdown", (e) => { ox = `${e.clientX}px`; oy = `${e.clientY}px`; }, true);
  // nhớ phần tử vừa được bấm ở trang nền (Safari không đưa tiêu điểm vào link khi bấm chuột) để lúc đóng kho trả tiêu điểm về đó
  document.addEventListener("click", (e) => { const t = e.target.closest && e.target.closest("a[href], button, [data-open]"); if (t && SHELL.contains(t)) lastHit = t; }, true);
  // Link "Bỏ qua menu, tới nội dung": đưa tiêu điểm vào vùng nội dung (trong kho thì là nội dung kho), không đổi đường dẫn
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("a[data-skip]");
    if (!a) return;
    e.preventDefault();
    const t = inKho ? kapp : mainApp;
    t.focus({ preventScroll: true });
    if (inKho) return KW.scrollTo(0, 0);
    const rail = document.querySelector(".rail"), r = rail ? rail.getBoundingClientRect() : null;
    const pin = r && /sticky|fixed/.test(getComputedStyle(rail).position) && r.top < window.innerHeight / 2 ? r.height : 0;   // thanh menu dính trên đầu che mất một đoạn
    const y = t.getBoundingClientRect().top + window.scrollY - pin - 8;
    if (t.getBoundingClientRect().top < pin || t.getBoundingClientRect().top > window.innerHeight * 0.6) window.scrollTo(0, Math.max(0, y));
  }, true);
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-kho-exit]")) go(lastMain);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && inKho) go(lastMain); });

  /* ---------- điều hướng: đường dẫn thật (/tin/, /kho/, /doc/<id>/...) từ 05/12/2026 ----------
     Bên trong code vẫn gọi trang bằng chuỗi kiểu "#/tin" cho gọn; toPath/fromPath đổi qua lại với đường dẫn thật.
     Link cũ dạng helloaivn.com/#/tin tự chuyển sang /tin/. Mỗi trang có file HTML thật do tools/tao-trang.py sinh ra. */
  const ROUTE_RE = /^\/(tin|kho|bo-nang-cap|lop-5|hoc|doc|model|ho-tro|chinh-sach-bao-mat|ung-dung|toi-uu)(\/|$)/;
  const toPath = (h) => { const p = String(h || "#/").replace(/^#/, "").replace(/\/+$/, ""); return p ? p + "/" : "/"; };
  const fromPath = (p) => "#" + (String(p || "/").replace(/\/+$/, "") || "/");
  const curH = () => fromPath(location.pathname);
  function setMeta(h) {
    const url = location.origin + toPath(h);
    const c = document.querySelector('link[rel="canonical"]'); if (c) c.href = url;
    const o = document.querySelector('meta[property="og:url"]'); if (o) o.content = url;
  }
  function go(h, replace) {
    if (needLogin(h) && !hsGet()) return openLogin(() => go(h, replace));   // bấm vào học mà chưa có hồ sơ: hỏi đăng nhập trước
    const path = toPath(h);
    if (path !== location.pathname) history[replace ? "replaceState" : "pushState"](null, "", path);
    route();
  }
  // Mọi link nội bộ "#/..." trong trang được đổi thành đường dẫn thật (để mở tab mới, sao chép link đều đúng)
  const fixLinks = (root) => root.querySelectorAll && root.querySelectorAll('a[href^="#/"]').forEach((a) => { a.setAttribute("href", toPath(a.getAttribute("href"))); });
  new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1) { if (n.matches('a[href^="#/"]')) fixLinks(n.parentNode); else fixLinks(n); } })))
    .observe(document.body, { childList: true, subtree: true });
  fixLinks(document);
  // Bấm link nội bộ: đổi trang tại chỗ, không tải lại
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest("a[href]");
    if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
    const raw = a.getAttribute("href");
    let h = null;
    if (raw.startsWith("#/")) h = raw;
    else {
      const u = new URL(a.href, location.href);
      if (u.origin === location.origin && (u.pathname === "/" || ROUTE_RE.test(u.pathname)) && !/\.[a-z0-9]+$/i.test(u.pathname)) h = fromPath(u.pathname);
    }
    if (h === null) return;
    e.preventDefault();
    go(h);
  });
  window.addEventListener("popstate", route);
  // Link cũ "#/tin" hoặc trang 404 chuyển về "?p=/tin/": đổi sang đường dẫn thật trước khi vẽ
  (function () {
    const qs = new URLSearchParams(location.search);
    if (location.hash.startsWith("#/")) history.replaceState(null, "", toPath(location.hash) + location.search);
    else if (qs.get("p") && (qs.get("p") === "/" || ROUTE_RE.test(qs.get("p")))) { const p = qs.get("p"); qs.delete("p"); const q = qs.toString(); history.replaceState(null, "", toPath(fromPath(p)) + (q ? "?" + q : "")); }
  })();

  /* ---------- điều hướng ---------- */
  function setNav(route) {
    document.querySelectorAll(".rail [data-route]").forEach((a) => {
      const on = a.dataset.route === route;
      a.classList.toggle("on", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }
  /* Sau khi vẽ xong trang: đưa tiêu điểm tới vùng nội dung để máy đọc màn hình biết trang đã đổi (không làm trang cuộn).
     Lần tải đầu thì không đụng tiêu điểm, trừ khi vào thẳng kho (kho là hộp thoại nên tiêu điểm phải nằm trong đó). */
  let routed = false;
  function route() {
    const first = !routed, wasKho = inKho, before = shownMain; routed = true;
    const done = () => {
      if (document.querySelector(".lg-wrap")) return;   // hộp đăng nhập đang mở: để tiêu điểm ở trong hộp
      if (inKho) return kapp.focus({ preventScroll: true });
      if (first) return;
      if (wasKho && before === shownMain && khoFrom && document.contains(khoFrom) && SHELL.contains(khoFrom)) return khoFrom.focus({ preventScroll: true });
      mainApp.focus({ preventScroll: true });
    };
    const p = draw();
    if (p && p.then) p.then(done, done); else done();
  }
  function draw() {
    const h = curH();
    setMeta(h);
    if (isKho(h)) {
      if (!inKho) { if (shownMain === null) mainRoute(lastMain); openKho(); }
      cur = kapp; paintKho(h);
      const m = h.match(/^#\/doc\/(.+)$/);
      if (m) return reader(decodeURIComponent(m[1]));
      if (h === "#/bo-nang-cap") return kit();
      state.type = KHO_KEYS[(h.match(/^#\/kho\/(\w+)/) || [])[1]] || "Tất cả";
      return kho();
    }
    lastMain = h;
    if (inKho) closeKho();
    if (shownMain !== h) return mainRoute(h);
  }
  function mainRoute(h) {
    cur = mainApp; shownMain = h;
    if (needLogin(h)) { if (!hsGet()) setTimeout(() => !hsGet() && openLogin(() => { shownMain = null; route(); }, () => go("#/lop-5", true)), 0); else hsTouch(); }
    if (hsGet()) syncOnce();   // tài khoản Google: kéo tiến độ từ mây về một lần mỗi lần mở web
    const m = h.match(/^#\/doc\/(.+)$/);
    if (m) { setNav("lop-5"); return reader(decodeURIComponent(m[1])); }
    if (h === "#/ho-tro") { setNav("ho-tro"); return support(); }
    if (h === "#/chinh-sach-bao-mat") { setNav(""); return policy(); }
    if (h === "#/tin") { setNav("tin"); return newsPage(); }
    const mcg = h.match(/^#\/tin\/([\w-]+)$/);   // bài chuyên gia (09/12/2026)
    if (mcg) { setNav("tin"); return expertDoc(mcg[1]); }
    const old = h.match(/^#\/toi-uu(\/[\w-]+)?$/);   // đường dẫn cũ (trước 09/12/2026) chuyển sang /ung-dung/
    if (old) return go("#/ung-dung" + (old[1] || ""), true);
    if (h === "#/ung-dung") { setNav("ung-dung"); return toiUuPage(); }
    const mt = h.match(/^#\/ung-dung\/([\w-]+)$/);
    if (mt) { setNav("ung-dung"); return toiUuDoc(mt[1]); }
    const mk = h.match(/^#\/model(?:\/(\d))?$/);
    if (mk) { setNav("model"); return modelPage(mk[1] || "3"); }
    if (h === "#/lop-5") { setNav("lop-5"); return hocHub(); }
    const mh = h.match(/^#\/hoc\/([\w-]+)$/);
    if (mh) { setNav("lop-5"); return lessonsPage(mh[1]); }
    setNav(""); const p = home(); window.scrollTo(0, 0);
    return p;
  }
  document.addEventListener("click", (e) => {
    const k = e.target.closest(".rail-logo");
    if (k) { state.type = "Tất cả"; state.q = ""; }
  });

  Promise.all([fetch("docs/index.json", { cache: "no-cache" }).then((r) => r.json()), loadWords(),
    fetch("hoc-ai.json", { cache: "no-cache" }).then((r) => r.json()).catch(() => [{ id: "buoc-0", name: "AI từ bước 0", by: "Hello AI" }])]).then(([list, , acs]) => {
    ITEMS = list; ACADEMY = acs; route();
    /* Tải sẵn nội dung các bài (để nút Sao chép / Gửi sang AI phản hồi ngay), nhưng CHỜ trang hiện xong và trình duyệt rảnh,
       mỗi lúc chỉ 3 bài: trước đây hơn 100 bài tải cùng lúc ngay khi mở web, tranh đường truyền với nội dung đang xem trên điện thoại. */
    const warm = () => { let i = 0; const next = () => { const d = ITEMS[i++]; if (d) load(d).catch(() => {}).then(next); }; for (let k = 0; k < 3; k++) next(); };
    const later = () => setTimeout(() => ("requestIdleCallback" in window ? requestIdleCallback(warm, { timeout: 4000 }) : warm()), 2500);
    if (document.readyState === "complete") later(); else window.addEventListener("load", later, { once: true });
  }).catch(() => {
    mainApp.innerHTML = `<p class="empty">Không đọc được mục lục. Hãy mở web qua máy chủ (python3 -m http.server) thay vì mở file trực tiếp.</p>`;
  });
})();

/* ===== Điện thoại: thanh menu tự ẩn khi cuộn xuống, hiện lại khi cuộn lên (chủ web chốt 05/12/2026; làm mượt 06/12/2026) =====
   Thanh BÁM THEO NGÓN TAY như thanh địa chỉ của trình duyệt điện thoại: cuộn xuống bao nhiêu thanh trôi lên bấy nhiêu, kéo ngược lên bao nhiêu
   thanh tụt xuống bấy nhiêu (không còn kiểu "bật/tắt" theo ngưỡng). Khi ngón tay buông và trang dừng mà thanh đang lưng chừng thì nó tự trượt
   nốt về phía gần hơn. Luôn hiện đủ ở đầu trang. Chỉ chạy ở màn ≤ 760px; CSS ở khối "THANH MENU TỰ ẨN" cuối style.css (biến --bar-y, class bar-snap). */
(function () {
  var rail = document.querySelector(".rail"); if (!rail) return;
  var mq = window.matchMedia("(max-width:760px)"), last = Math.max(0, window.scrollY), off = 0, max = 0, tick = false, idle = 0, touching = false, dir = 0;
  var measure = function () { max = rail.offsetHeight + 20; };   // quãng phải trôi để khuất hẳn (cả bóng đổ)
  var put = function (v, snap) {
    off = v;
    rail.classList.toggle("bar-snap", !!snap);   // bar-snap = có chuyển động mềm; không có = bám sát ngón tay
    rail.style.setProperty("--bar-y", (-v).toFixed(1) + "px");
  };
  var settle = function () {   // trang đã dừng: thanh lưng chừng thì trượt nốt
    if (touching || !mq.matches) return;
    var y = Math.max(0, window.scrollY);
    if (off <= 0 || off >= max) return;
    // theo ý ngón tay: đang kéo lên mà thanh đã ló ra hơn 1/5 thì hiện hẳn; đang cuộn xuống mà đã trôi hơn 1/5 thì ẩn hẳn
    var hide = dir > 0 ? off > max * .2 : off > max * .8;
    put(hide && y > max ? max : 0, true);
  };
  var run = function () {
    tick = false;
    if (!mq.matches) { if (off) put(0, false); last = Math.max(0, window.scrollY); return; }
    if (!max) measure();
    var y = Math.max(0, window.scrollY), d = y - last; last = y;
    if (!d) return;
    dir = d;
    if (Math.abs(d) > 240) put(d > 0 && y > max ? max : 0, true);   // nhảy xa (đổi trang, bấm mục lục): trượt mềm, không giật
    else put(Math.min(max, Math.max(0, off + d), y), false);         // bám theo quãng cuộn; không bao giờ khuất nhiều hơn quãng đã cuộn
    clearTimeout(idle); idle = setTimeout(settle, 130);
  };
  window.addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(run); } }, { passive: true });
  window.addEventListener("touchstart", function () { touching = true; }, { passive: true });
  var up = function () { touching = false; clearTimeout(idle); idle = setTimeout(settle, 130); };
  window.addEventListener("touchend", up, { passive: true });
  window.addEventListener("touchcancel", up, { passive: true });
  window.addEventListener("resize", function () { measure(); if (off > max) put(max, false); }, { passive: true });
  mq.addEventListener ? mq.addEventListener("change", run) : mq.addListener(run);
  rail.addEventListener("focusin", function () { put(0, true); });   // dùng bàn phím tới menu thì thanh phải hiện
})();
