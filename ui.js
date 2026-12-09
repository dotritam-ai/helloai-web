/* Hello AI · bộ giao diện mô phỏng cho bài học (07/12/2026)
   Trong file bài học (.md) viết một khối:
     ```ui claude-chat
     ask: Viết giúp tôi email xin lỗi khách vì giao hàng trễ 2 ngày
     answer: Dạ, đây là bản nháp email...
     file: don-hang-thang-12.xlsx      (tuỳ chọn: tệp đính kèm)
     artifact: Bảng giá tháng 12       (tuỳ chọn: mở khung thành phẩm bên phải, chỉ claude-chat)
     caption: Gõ yêu cầu vào ô chat rồi bấm nút gửi màu cam
     ```
   Loại có sẵn: claude-chat · chatgpt-chat · gemini-chat · terminal · cai-terminal (3 tab Claude Code / Codex / Antigravity).
   Khung chat tự chạy: gõ chữ → bấm gửi → AI trả lời từng chữ → lặp lại. Người bật "giảm chuyển động" thì thấy ngay kết quả cuối. */
(function () {
  "use strict";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const L = (b) => `/logo/thuong-hieu/${b}.svg`;
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  // đọc "khoá: giá trị", dòng không có khoá thì nối vào khoá trước
  const parse = (body) => { const o = {}; let k = null;
    String(body || "").split("\n").forEach((ln) => { const m = ln.match(/^([a-z-]+)\s*:\s?(.*)$/i);
      if (m) { k = m[1].toLowerCase(); o[k] = m[2]; } else if (k && ln.trim()) o[k] += "\n" + ln.trim(); });
    return o; };

  const I = { // biểu tượng nét mảnh dùng chung
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    up: '<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
    mic: '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
    tune: '<svg viewBox="0 0 24 24"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>',
    side: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16"/></svg>',
    pen: '<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16v4z"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4-4"/></svg>',
    chat: '<svg viewBox="0 0 24 24"><path d="M5 5h14v10H9l-4 4V5z"/></svg>',
    folder: '<svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"/></svg>',
    file: '<svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/></svg>',
    down: '<svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5"/></svg>',
    globe: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>',
    lock: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    copy: '<svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>'
  };
  // Logo hệ điều hành (simple-icons): dùng cho mọi nút chuyển máy
  const OSI = { mac: '<svg class="os-ic os-mac" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>', win: '<svg class="os-ic os-win" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="hw11" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3CCBF4"/><stop offset="1" stop-color="#0F6CDB"/></linearGradient></defs><g fill="url(#hw11)"><rect x="1" y="1" width="10.6" height="10.6" rx="1"/><rect x="12.4" y="1" width="10.6" height="10.6" rx="1"/><rect x="1" y="12.4" width="10.6" height="10.6" rx="1"/><rect x="12.4" y="12.4" width="10.6" height="10.6" rx="1"/></g></svg>' };
  const osBtn = (os) => `${OSI[os]}<span>${os === "mac" ? "macOS" : "Windows"}</span>`;
  const ic = (n) => `<i class="u-ic">${I[n]}</i>`;

  // khung trình duyệt: 3 chấm + ô địa chỉ, để người xem nhận ra "đây là trang web thật"
  const browser = (url, inner, cls) => `<div class="u-win ${cls}"><div class="u-top"><span class="u-dots"><i></i><i></i><i></i></span>
      <span class="u-url">${ic("lock")}${esc(url)}</span><span class="u-top-r"></span></div><div class="u-body">${inner}</div></div>`;

  /* ---------- 3 khung chat ---------- */
  const BRAND = {
    "claude-chat": { cls: "u-claude", url: "claude.ai/new", logo: "claude-color", name: "Claude", ph: "How can I help you today?", reply: "Reply to Claude…", model: "Opus 5.5",
      side: ["pen:New chat", "chat:Chats", "folder:Projects"], greet: "Good evening" },
    "chatgpt-chat": { cls: "u-gpt", url: "chatgpt.com", logo: "openai", name: "ChatGPT", ph: "Ask ChatGPT", reply: "Ask ChatGPT", model: "ChatGPT",
      side: ["pen:New chat", "search:Search chats", "folder:Projects"], greet: "Where should we begin?" },
    "gemini-chat": { cls: "u-gem", url: "gemini.google.com/app", logo: "gemini", name: "Gemini", ph: "Ask Gemini", reply: "Ask Gemini", model: "Gemini",
      side: ["pen:New chat", "search:Search", "folder:Gems"], greet: "Hello there" }
  };
  const chat = (kind, o) => {
    const b = BRAND[kind], file = o.file ? `<span class="u-chip">${ic("file")}<b>${esc(o.file)}</b></span>` : "";
    const side = `<aside class="u-side"><img class="u-side-logo" src="${L(b.logo)}" alt="" width="20" height="20">${b.side.map((x) => { const [n, t] = x.split(":"); return `<span title="${esc(t)}">${ic(n)}</span>`; }).join("")}</aside>`;
    const greet = kind === "claude-chat" ? `<div class="u-greet"><img src="${L("claude-color")}" alt="" width="30" height="30"><span>${esc(o.greeting || b.greet)}</span></div>`
      : `<div class="u-greet"><span>${esc(o.greeting || b.greet)}</span></div>`;
    const tools = kind === "chatgpt-chat" ? `<span class="u-round">${ic("plus")}</span><span class="u-pill">${ic("tune")}Tools</span>`
      : kind === "gemini-chat" ? `<span class="u-round">${ic("plus")}</span><span class="u-pill">${ic("tune")}Tools</span>`
      : `<span class="u-sq">${ic("plus")}</span><span class="u-sq">${ic("tune")}</span>`;
    const right = kind === "chatgpt-chat" ? `<span class="u-round u-mic">${ic("mic")}</span><span class="u-send">${ic("up")}</span>`
      : kind === "gemini-chat" ? `<span class="u-model">2.5 Flash ${ic("down")}</span><span class="u-round u-mic">${ic("mic")}</span><span class="u-send">${ic("up")}</span>`
      : `<span class="u-model">${esc(o.model || b.model)} ${ic("down")}</span><span class="u-send">${ic("up")}</span>`;
    const box = `<div class="u-box"><div class="u-in">${file}<span class="u-typed"></span><span class="u-ph">${esc(b.ph)}</span></div><div class="u-row"><div>${tools}</div><div>${right}</div></div></div>`;
    const ansHead = kind === "claude-chat" ? "" : `<img class="u-ans-logo" src="${L(b.logo)}" alt="" width="22" height="22">`;
    const art = o.artifact && kind === "claude-chat" ? `<div class="u-art"><div class="u-art-top">${ic("file")}<b>${esc(o.artifact)}</b><span>${ic("copy")}</span></div><div class="u-art-body"><i></i><i></i><i></i><i></i><i></i><i class="s"></i></div></div>` : "";
    const artCard = o.artifact && kind === "claude-chat" ? `<div class="u-artcard">${ic("file")}<span><b>${esc(o.artifact)}</b><small>Click to open document</small></span></div>` : "";
    const thread = `<div class="u-thread"><div class="u-msg u-user">${o.file ? `<span class="u-chip">${ic("file")}<b>${esc(o.file)}</b></span>` : ""}<p>${esc(o.ask)}</p></div>
        <div class="u-msg u-ai">${ansHead}<div class="u-ai-tx"><span class="u-think"><i></i><i></i><i></i></span><p class="u-stream"></p>${artCard}${kind === "claude-chat" ? `<img class="u-spark" src="${L("claude-color")}" alt="" width="22" height="22">` : ""}</div></div></div>`;
    const main = `<div class="u-main">${greet}${thread}${box}${kind === "claude-chat" ? '<small class="u-disc">Claude can make mistakes. Please double-check responses.</small>' : kind === "chatgpt-chat" ? '<small class="u-disc">ChatGPT can make mistakes. Check important info.</small>' : '<small class="u-disc">Gemini can make mistakes, so double-check it</small>'}</div>`;
    const cap = o.caption ? `<figcaption>${esc(o.caption)}</figcaption>` : "";
    return `<figure class="ui ui-chat${art ? " has-art" : ""}" data-ui="chat" data-kind="${kind}" data-o="${esc(JSON.stringify(o))}" data-ask="${esc(o.ask)}" data-answer="${esc(o.answer)}" role="img" aria-label="${esc(`Mô phỏng ${b.name}: bạn gõ “${o.ask || ""}”, ${b.name} trả lời “${(o.answer || "").slice(0, 160)}”`)}">
      ${browser(b.url, `${side}${main}${art}`, b.cls)}<i class="u-cur" aria-hidden="true"></i>${cap}</figure>`;
  };

  /* ---------- cửa sổ terminal ---------- */
  // dòng: "$ lệnh" = người dùng gõ · "> chữ" = máy in ra · "! chữ" = dòng nổi bật (xanh) · "# chữ" = dòng mờ
  const termLines = (txt) => String(txt || "").split("\n").filter((x) => x.trim()).map((ln) => {
    const t = ln.trim(), k = t[0], s = t.slice(1).trim();
    if (k === "$") return `<p class="t-cmd" data-type="${esc(s)}"><b class="t-ps"></b><span></span></p>`;
    if (k === "›") return `<p class="t-cmd t-ai" data-type="${esc(s)}"><b class="t-ps"></b><span></span></p>`;
    if (k === "!") return `<p class="t-ok">${esc(s)}</p>`;
    if (k === "#") return `<p class="t-dim">${esc(s)}</p>`;
    return `<p class="t-out">${esc(k === ">" ? s : t)}</p>`; }).join("");
  const termWin = (os, title, inner, extra) => `<div class="u-term t-${os}${extra ? " " + extra : ""}"><div class="t-top">${os === "win"
      ? `<span class="t-tab"><i class="t-ps-ic">&gt;_</i>${esc(title)}<em>×</em></span><span class="t-winbtn"><i>—</i><i>▢</i><i>✕</i></span>`
      : `<span class="u-dots"><i></i><i></i><i></i></span><span class="t-title">${esc(title)}</span>`}</div><div class="t-body">${inner}</div></div>`;
  const terminal = (o) => { const os = /win/i.test(o.os || "") ? "win" : "mac";
    return `<figure class="ui ui-term-fig" data-ui="term"${o.os ? ` data-osv="${os}"` : ""} role="img" aria-label="${esc(o.caption || "Mô phỏng cửa sổ terminal")}">${termWin(os, o.title || (os === "win" ? "Windows PowerShell" : "Terminal — zsh"), termLines(o.lines))}${o.caption ? `<figcaption>${esc(o.caption)}</figcaption>` : ""}</figure>`; };

  /* ---------- Cài AI vào terminal: 3 tab ---------- */
  // Lệnh đã tra theo tài liệu chính thức (xem ghi-chu-hoc-ai/TRA-CUU-CLI-LOGO.md). Sửa ở đây khi hãng đổi lệnh.
  // Khung cài (07/12/2026, tối ưu): mỗi công cụ chỉ 2 lệnh: LỆNH CÀI và LỆNH KIỂM TRA (in ra số phiên bản là cài xong).
  // Không có bước con, không đăng nhập, không giao việc. Lệnh theo tài liệu chính thức (ghi-chu-hoc-ai/TRA-CUU-CLI-LOGO.md).
  const TOOLS = [
    { id: "claude", name: "Claude Code", by: "Anthropic", logo: "claude-color",
      inst: { mac: "curl -fsSL https://claude.ai/install.sh | bash", win: "irm https://claude.ai/install.ps1 | iex" },
      done: "✔ Claude Code successfully installed!", check: "claude --version", out: "2.1.335 (Claude Code)",
      note: "Cần gói Claude trả phí (Pro trở lên) để dùng." },
    { id: "codex", name: "Codex CLI", by: "OpenAI · ChatGPT", logo: "codex",
      inst: { mac: "curl -fsSL https://chatgpt.com/codex/install.sh | sh", win: 'powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex"' },
      done: "✔ Codex installed", check: "codex --version", out: "codex-cli 0.174.0",
      note: "Dùng tài khoản ChatGPT gói Plus trở lên, hoặc API key của OpenAI." },
    { id: "agy", name: "Antigravity CLI", by: "Google · lệnh agy", logo: "google-antigravity",
      inst: { mac: "curl -fsSL https://antigravity.google/cli/install.sh | bash", win: "irm https://antigravity.google/cli/install.ps1 | iex" },
      done: "✔ Installed agy", check: "agy --version", out: "agy 1.2.0",
      note: "Chỉ cần tài khoản Google cá nhân." }
  ];
  const cmdRow = (n, label, c) => `<div class="ct-row"><span class="ct-l"><b>${n}</b>${label}</span><span class="ct-cmd"><code>${esc(c)}</code><button type="button" class="ct-copy" data-copy-txt="${esc(c)}" aria-label="Sao chép lệnh">${I.copy}<span>Sao chép</span></button></span></div>`;
  const installer = () => {
    const tabs = TOOLS.map((t, k) => `<button type="button" role="tab" aria-selected="${!k}" data-ct="${k}"><img src="${L(t.logo)}" alt="" width="22" height="22"><span><b>${esc(t.name)}</b><small>${esc(t.by)}</small></span></button>`).join("");
    const panes = TOOLS.map((t, k) => `<div class="ct-pane" data-cp="${k}"${k ? " hidden" : ""}>
        <div class="ct-os" role="tablist" aria-label="Hệ điều hành">${["mac", "win"].map((os, j) => `<button type="button" data-os="${os}" aria-selected="${!j}">${osBtn(os)}</button>`).join("")}</div>
        ${["mac", "win"].map((os, j) => `<div class="ct-run" data-run="${os}"${j ? " hidden" : ""}>
          ${termWin(os, os === "win" ? "Windows PowerShell" : "Terminal — zsh", termLines(`$ ${t.inst[os]}\n! ${t.done}\n$ ${t.check}\n> ${t.out}`), "t-" + t.id)}
          <div class="ct-rows">${cmdRow("A", "Lệnh cài", t.inst[os])}${cmdRow("B", "Lệnh kiểm tra", t.check)}<p class="ct-ok">✓ Máy in ra <code>${esc(t.out)}</code> là đã cài xong.</p></div></div>`).join("")}
        <p class="ct-note">${t.note}</p></div>`).join("");
    return `<figure class="ui ui-ct" data-ui="ct"><div class="ct-tabs" role="tablist" aria-label="Chọn công cụ">${tabs}</div>${panes}</figure>`;
  };


  /* 3 hàng ngang: logo AI · lệnh · Sao chép (08/12/2026). "lenh-cai" = lệnh cài, "lenh-kiem-tra" = lệnh kiểm tra.
     Lệnh cài đổi theo nút macOS/Windows của phần (mỗi máy một dòng lệnh, chỉ hiện dòng của máy đang chọn). */
  const cmdBox = (c, os) => `<span class="ct-cmd"${os ? ` data-osv="${os}"` : ""}><code>${esc(c)}</code><button type="button" class="ct-copy" data-copy-txt="${esc(c)}" aria-label="Sao chép lệnh">${I.copy}<span>Sao chép</span></button></span>`;
  const lenh = (check) => `<figure class="ui ui-lenh">${TOOLS.map((t) => `<div class="lh-row"><span class="lh-ai"><img src="${L(t.logo)}" alt="" width="26" height="26"><b>${esc(t.name.replace(/ CLI$/, ""))}</b></span>
      <span class="lh-cmds">${check ? cmdBox(t.check) : cmdBox(t.inst.mac, "mac") + cmdBox(t.inst.win, "win")}</span>${check ? `<span class="lh-out">→ ${esc(t.out)}</span>` : ""}</div>`).join("")}</figure>`;
  function html(kind, body) {
    if (/^ung-/.test(kind)) return window.HelloUng ? window.HelloUng.html(kind.slice(4), body) : "";   // motion chuyên mục AI ứng dụng (ung.js)
    const o = parse(body);
    if (BRAND[kind]) return chat(kind, o);
    if (kind === "terminal") return terminal(o);
    if (kind === "cai-terminal") return installer();
    if (kind === "lenh-cai") return lenh(false);
    if (kind === "lenh-kiem-tra") return lenh(true);
    return "";
  }

  /* ---------- chuyển động ----------
     LUẬT MOTION TOÀN WEB (Tâm chốt 09/12/2026, xem CLAUDE.md): mọi motion chỉ chạy 1 lần, bắt đầu khi người xem lướt tới,
     chạy xong đứng ở khung cuối; lướt qua rồi quay lại không chạy lại; bật prefers-reduced-motion thì hiện thẳng khung cuối. */
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const alive = (el) => el.isConnected;
  const seenOnce = async (el) => { while (el.isConnected && (!el._seen || el.closest("[hidden]"))) await wait(300); return el.isConnected; };

  async function runChat(fig) {   // gõ câu hỏi → con trỏ bấm gửi → câu trả lời chạy ra; 1 lần, xong giữ nguyên
    const ask = fig.dataset.ask || "", ans = fig.dataset.answer || "";
    const typed = fig.querySelector(".u-typed"), stream = fig.querySelector(".u-stream"), cur = fig.querySelector(".u-cur"), send = fig.querySelector(".u-send");
    const final = () => { fig.classList.add("st-sent", "st-done"); stream.textContent = ans; };
    if (calm()) return final();
    if (!(await seenOnce(fig))) return;
    {
      fig.className = fig.className.replace(/\s?st-[a-z]+/g, ""); typed.textContent = ""; stream.textContent = "";
      await wait(700);
      for (let i = 1; i <= ask.length && alive(fig); i += 1 + (ask.length > 60 ? 1 : 0)) { typed.textContent = ask.slice(0, i); fig.classList.add("st-typing"); await wait(38); }
      typed.textContent = ask;
      // con trỏ đi tới nút gửi
      const r = fig.getBoundingClientRect(), s = send.getBoundingClientRect();
      cur.style.setProperty("--x", `${s.left - r.left + s.width / 2}px`); cur.style.setProperty("--y", `${s.top - r.top + s.height / 2}px`);
      fig.classList.add("st-aim"); await wait(900);
      fig.classList.add("st-press"); await wait(260);
      fig.classList.add("st-sent"); typed.textContent = ""; await wait(1100);
      fig.classList.add("st-answer");
      const words = ans.split(/(\s+)/);
      for (let i = 0; i < words.length && alive(fig); i++) { stream.textContent += words[i]; if (words[i].trim()) await wait(55); }
      stream.textContent = ans; fig.classList.add("st-done");
    }
  }

  async function typeCmds(box) { // gõ từng lệnh trong một cửa sổ terminal, dòng ra hiện dần
    const rows = [...box.querySelectorAll(".t-body > *")];
    const final = () => { rows.forEach((p) => { p.classList.add("on"); if (p.dataset.type) p.querySelector("span").textContent = p.dataset.type; }); };
    if (calm()) return final();
    if (!(await seenOnce(box))) return;
    rows.forEach((p) => { p.classList.remove("on"); if (p.dataset.type) p.querySelector("span").textContent = ""; });
    await wait(500);
    for (const p of rows) {
      if (!box.isConnected || box.closest("[hidden]")) break;   // bị ẩn giữa chừng (đổi tab): hiện luôn khung cuối
      p.classList.add("on");
      if (p.dataset.type) { const sp = p.querySelector("span"), t = p.dataset.type; p.classList.add("typing");
        for (let i = 1; i <= t.length; i += t.length > 50 ? 2 : 1) { sp.textContent = t.slice(0, i); await wait(34); }
        sp.textContent = t; p.classList.remove("typing"); await wait(520); }
      else await wait(p.classList.contains("t-wel") ? 700 : 260);
    }
    final();   // 1 lần rồi đứng ở khung cuối
  }

  /* Motion viết bằng CSS (style.css): phần tử nào khớp ONCE thì dừng ở khung đầu (lớp once-w) cho tới khi lướt tới (lớp once-on),
     sau đó CSS cho chạy đúng 1 lượt rồi đứng ở khung cuối. Thêm motion CSS mới thì thêm bộ chọn vào ONCE và vào khối "LUẬT MOTION" cuối style.css.
     NGOẠI LỆ (Tâm chốt 09/12/2026): các dấu hiệu nhỏ ĐƯỢC LẶP, không đưa vào ONCE: chấm đỏ .live, đèn bài đang học (.now .xp-dot, .nx-cells .n, .hh-mini-d .now),
     nút +N bài nhún + mũi tên gợi ý (.hh-mapnode, .mo-a, .s6-hint, .hh-peek), ánh sáng logo thẻ lộ trình (.lc-logo), chấm "AI đang nghĩ" + con trỏ nháy (ui.css). */
  const ONCE = ".rvs-run, .rv2-track, .mo, .kh-track, .pc-wave, .lc-st.fin, .xp-s.fin";
  const onceIO = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("once-on"); onceIO.unobserve(e.target); } }), { threshold: 0, rootMargin: "0px 0px -12% 0px" }) : null;   // không dùng tỉ lệ: băng chạy rất rộng, không bao giờ hiện đủ 20%
  const once = () => { if (!onceIO) return;   // bật giảm chuyển động: vẫn gắn once-w để CSS tắt hẳn motion (hiện khung cuối), không cần canh lướt tới
    document.querySelectorAll(ONCE).forEach((el) => { if (el._once) return; el._once = 1; el.classList.add("once-w"); if (!calm()) onceIO.observe(el); }); };

  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => { e.target._seen = e.isIntersecting; }), { threshold: 0.35 }) : null;
  function boot(root) {
    (root || document).querySelectorAll("[data-ui]:not([data-ui-on])").forEach((fig) => {
      fig.setAttribute("data-ui-on", "");
      const watch = (el) => { if (io) io.observe(el); else el._seen = true; };
      if (fig.dataset.ui === "chat") { watch(fig); runChat(fig); }
      else fig.querySelectorAll(".u-term").forEach((t) => { watch(t); typeCmds(t); });
    });
  }
  // bấm tab công cụ / hệ điều hành / sao chép lệnh
  document.addEventListener("click", (e) => {
    const c = e.target.closest && e.target.closest("[data-copy-txt]");
    if (c) { navigator.clipboard && navigator.clipboard.writeText(c.dataset.copyTxt).then(() => { const sp = c.querySelector("span") || c, t = sp.textContent; sp.textContent = "Đã chép"; c.classList.add("ok"); setTimeout(() => { sp.textContent = t; c.classList.remove("ok"); }, 1600); }); return; }
    const t = e.target.closest && e.target.closest("[data-ct]"), os = e.target.closest && e.target.closest("[data-os]");
    if (t) { const f = t.closest(".ui-ct"); f.querySelectorAll("[data-ct]").forEach((x) => x.setAttribute("aria-selected", String(x === t)));
      f.querySelectorAll("[data-cp]").forEach((p) => { p.hidden = p.dataset.cp !== t.dataset.ct; }); }
    if (os) { try { localStorage.setItem("hello-os", os.dataset.os); } catch (e) {} const p = os.closest(".ct-pane"); p.querySelectorAll("[data-os]").forEach((x) => x.setAttribute("aria-selected", String(x === os)));
      p.querySelectorAll("[data-run]").forEach((r) => { r.hidden = r.dataset.run !== os.dataset.os; }); }
  });
  new MutationObserver(() => { boot(); once(); }).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", () => { boot(); once(); });


  /* ---------- Khung bài chuẩn (07/12/2026): Là gì? · Khái niệm chính · Làm thế nào? · Mẹo nhỏ ----------
     Bài viết H2 đúng 4 tên đó thì mỗi phần thành một thẻ riêng. Trong bài, hai H3 liền nhau "### macOS" rồi "### Windows"
     thành MỘT khối có nút chuyển hệ điều hành (không bao giờ hiện Mac rồi kéo xuống mới thấy Windows).
     Khối Windows kéo tới dòng "---" (hoặc H2/H3 kế tiếp); phần sau "---" là chung cho cả hai máy. */
  const KB = [
    [/^là gì/i, "what", "Là gì?", '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17.2v.3"/></svg>'],
    [/^khái niệm/i, "con", "Khái niệm chính", '<svg viewBox="0 0 24 24"><path d="M4 6.5C4 5 5 4 6.5 4H20v14H6.5C5 18 4 19 4 20.5z"/><path d="M4 20.5C4 19 5 18 6.5 18H20v2.5"/></svg>'],
    [/^làm thế nào/i, "how", "Làm thế nào?", '<svg viewBox="0 0 24 24"><path d="M5 12l4 4 10-10"/></svg>'],
    [/^mẹo/i, "tip", "Mẹo nhỏ", '<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>'],
    /* Khung bài AI ỨNG DỤNG (09/12/2026): Cái gì · Giúp được gì · Cách thực hiện · Tips. Ô thứ 5 là số "Phần N". */
    [/^cái gì/i, "what", "Cái gì?", '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17.2v.3"/></svg>', 1],
    [/^giúp được gì/i, "gain", "Giúp được gì?", '<svg viewBox="0 0 24 24"><path d="M4 17l5-5 4 4 7-8"/><path d="M15 8h5v5"/></svg>', 2],
    [/^cách thực hiện/i, "how", "Cách thực hiện", '<svg viewBox="0 0 24 24"><path d="M5 12l4 4 10-10"/></svg>', 3],
    [/^tips?\b/i, "tip", "Tips", '<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>', 4]];
  const OSK = "hello-os";
  const myOS = () => { try { const v = localStorage.getItem(OSK); if (v) return v; } catch (e) {} return /Win/i.test(navigator.platform || navigator.userAgent) ? "win" : "mac"; };
  const setOS = (os) => { try { localStorage.setItem(OSK, os); } catch (e) {}
    document.querySelectorAll(".kb-has-os [data-osv]").forEach((f) => { f.hidden = f.dataset.osv !== os; });   // chỉ trong phần có nút chuyển máy
    document.querySelectorAll(".kb-osmain [data-kos]").forEach((x) => x.setAttribute("aria-selected", String(x.dataset.kos === os)));
    document.querySelectorAll(".kb-os").forEach((b) => { b.querySelectorAll("[data-kos]").forEach((x) => x.setAttribute("aria-selected", String(x.dataset.kos === os))); b.querySelectorAll("[data-kpane]").forEach((p) => { p.hidden = p.dataset.kpane !== os; }); });
    document.querySelectorAll(".ui-ct .ct-pane").forEach((p) => { const btn = p.querySelector(`[data-os="${os}"]`); if (btn) { p.querySelectorAll("[data-os]").forEach((x) => x.setAttribute("aria-selected", String(x === btn))); p.querySelectorAll("[data-run]").forEach((r) => { r.hidden = r.dataset.run !== os; }); } }); };
  function osTabs(root) {
    [...root.querySelectorAll("h3")].forEach((h) => {
      if (!/^mac/i.test(h.textContent.trim()) || !h.isConnected) return;
      const mac = [], win = []; let n = h.nextElementSibling, wh = null;
      while (n && !/^H[23]$/.test(n.tagName)) { mac.push(n); n = n.nextElementSibling; }
      if (!n || n.tagName !== "H3" || !/^windows/i.test(n.textContent.trim())) return;
      wh = n; n = n.nextElementSibling;
      while (n && !/^H[23]$/.test(n.tagName) && n.tagName !== "HR") { win.push(n); n = n.nextElementSibling; }
      if (n && n.tagName === "HR") n.remove();             // dòng "---" trong bài = hết phần riêng cho Windows
      const box = document.createElement("div"); box.className = "kb-os";
      box.innerHTML = `<div class="kb-osbar" role="tablist" aria-label="Chọn hệ điều hành"><button type="button" role="tab" data-kos="mac">${osBtn("mac")}</button><button type="button" role="tab" data-kos="win">${osBtn("win")}</button></div><div data-kpane="mac"></div><div data-kpane="win"></div>`;
      h.before(box); mac.forEach((x) => box.children[1].append(x)); win.forEach((x) => box.children[2].append(x)); h.remove(); wh.remove();
    });
  }

  // Trong một câu: [[mac:⌘ Command + V|win:Ctrl + V]] → chỉ hiện phần của máy đang chọn
  function osInline(root) {
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); const L = []; while (tw.nextNode()) if (/\[\[mac:/.test(tw.currentNode.nodeValue)) L.push(tw.currentNode);
    L.forEach((n) => { const sp = document.createElement("span");
      sp.innerHTML = esc(n.nodeValue).replace(/\[\[mac:(.*?)\|win:(.*?)\]\]/g, (m, a, b) => `<span data-osv="mac">${a}</span><span data-osv="win">${b}</span>`);
      n.replaceWith(...sp.childNodes); });
  }

  /* Bài theo khung (AI từ bước 0): mỗi khung chat có 3 tab logo ChatGPT · Claude · Gemini, cùng câu hỏi, đúng giao diện từng AI.
     Chọn một lần, mọi khung trong trang đổi theo và web nhớ lựa chọn. */
  const AIK = "hello-ai-pick", AIS = [["chatgpt-chat", "ChatGPT", "openai"], ["claude-chat", "Claude", "claude-color"], ["gemini-chat", "Gemini", "gemini"]];
  const setAI = (k) => { try { localStorage.setItem(AIK, k); } catch (e) {}
    document.querySelectorAll(".ui-ai").forEach((w) => { w.querySelectorAll("[data-aik]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.aik === k))); w.querySelectorAll(":scope > .ui-chat").forEach((f) => { f.hidden = f.dataset.kind !== k; }); }); };
  function aiTabs(root) {
    let pick = null; try { pick = localStorage.getItem(AIK); } catch (e) {}
    root.querySelectorAll("figure.ui-chat:not([data-in-ai])").forEach((fig) => {
      let o = {}; try { o = JSON.parse(fig.dataset.o || "{}"); } catch (e) {}
      const w = document.createElement("div"); w.className = "ui-ai";
      w.innerHTML = `<div class="ai-tabs" role="tablist" aria-label="Chọn AI bạn dùng">${AIS.map(([k, n, lg]) => `<button type="button" role="tab" data-aik="${k}"><img src="${L(lg)}" alt="" width="22" height="22"><span>${n}</span></button>`).join("")}</div>`;
      fig.before(w);
      AIS.forEach(([k]) => { let f; if (k === fig.dataset.kind) f = fig; else { const t = document.createElement("div"); t.innerHTML = chat(k, Object.assign({}, o, { artifact: "" })); f = t.firstElementChild; }
        f.dataset.inAi = "1"; w.append(f); });
      if (!pick) pick = fig.dataset.kind;
    });
    if (pick) setAI(pick);
  }
  document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("[data-aik]"); if (b) setAI(b.dataset.aik); });
  function khung(art) {
    if (!art || art.dataset.kb) return; const hs = [...art.querySelectorAll(":scope > h2")];
    const hit = hs.map((h) => KB.find(([re]) => re.test(h.textContent.trim())));
    if (hit.filter(Boolean).length < 3) return;            // chỉ bài viết theo khung mới đổi
    art.dataset.kb = "1"; art.classList.add("kb-on");
    hs.forEach((h, k) => { const K = hit[k]; if (!K) return;
      const sec = document.createElement("section"); sec.className = `kb kb-${K[1]}`; sec.id = h.id;
      sec.innerHTML = `<header class="kb-h"><i class="kb-ic">${K[3]}</i><span><small>Phần ${K[4] || KB.indexOf(K) + 1}</small><b>${K[2]}</b></span></header><div class="kb-b"></div>`;
      const body = sec.lastElementChild; let n = h.nextElementSibling;
      while (n && n.tagName !== "H2") { const nx = n.nextElementSibling; body.append(n); n = nx; }
      h.replaceWith(sec);
      if (K[1] === "con") { // **Tên.** giải thích *Ví dụ:* ... → thẻ khái niệm
        const ps = [...body.querySelectorAll(":scope > p")].filter((p) => p.firstElementChild && p.firstElementChild.tagName === "STRONG" && p.firstChild === p.firstElementChild);
        if (ps.length) { const grid = document.createElement("div"); grid.className = "kb-cards"; ps[0].before(grid);
          ps.forEach((p) => { const b = p.firstElementChild, card = document.createElement("div"); card.className = "kb-card";
            const name = b.textContent.replace(/[.:]\s*$/, ""); b.remove();
            card.innerHTML = `<b>${esc(name)}</b>`; const tx = document.createElement("p"); tx.innerHTML = p.innerHTML.trim();
            const ex = tx.innerHTML.split(/<em>\s*Ví dụ\s*:?\s*<\/em>\s*:?/i);
            const nxt = p.nextElementSibling, tbl = nxt && (nxt.tagName === "TABLE" || (nxt.querySelector && nxt.matches(".tbl, .table-wrap") )) ? nxt : null;
            if (ex.length > 1) { tx.innerHTML = ex[0]; const e = document.createElement("div"); e.className = "kb-ex"; e.innerHTML = `<small>Ví dụ</small>${ex.slice(1).join("")}`; if (tbl && !ex.slice(1).join("").trim()) e.append(tbl); card.append(tx, e); if (tbl && tbl.parentNode === e) card.classList.add("kb-wide"); } else card.append(tx);
            grid.append(card); p.remove(); }); } }
    });
    osTabs(art); osInline(art);
    art.querySelectorAll(".kb").forEach((sec) => { if (!sec.querySelector(".kb-os, .ui-ct, span[data-osv], .ui-lenh")) return;
      sec.classList.add("kb-has-os"); const bar = document.createElement("div"); bar.className = "kb-osbar kb-osmain"; bar.setAttribute("role", "tablist");
      bar.innerHTML = `<span>Máy của bạn:</span><button type="button" role="tab" data-kos="mac">${osBtn("mac")}</button><button type="button" role="tab" data-kos="win">${osBtn("win")}</button>`;
      sec.querySelector(".kb-h").append(bar); });
    aiTabs(art); keys(art); setOS(myOS());
  }
  document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("[data-kos]"); if (b) setOS(b.dataset.kos); });
  new MutationObserver(() => { const a = document.querySelector("article.md:not([data-kb])"); if (a) khung(a); }).observe(document.documentElement, { childList: true, subtree: true });


  /* Phím bấm thành nút bàn phím (07/12/2026, áp dụng toàn trang học / hướng dẫn): "⌘ Command + Space", "Ctrl + C", "phím Windows", "Enter"…
     tự bọc thành <kbd>. Bỏ qua chữ trong code, khối mô phỏng, link và nút. */
  const KEY = "⌘\\s?Command|⌘|Command|Cmd|Ctrl|Control|Shift|Alt|Option|Fn|Enter|Return|Space|Spacebar|Esc|Escape|Tab|Backspace|Delete|Windows|⊞\\s?Windows|F\\d{1,2}|[A-Z0-9]";
  const COMBO = new RegExp(`(?<![\\wÀ-ỹ])((?:${KEY})(?:\\s*\\+\\s*(?:${KEY}))+)(?![\\wÀ-ỹ])`, "g");
  const SINGLE = /(phím\s+)(⌘\s?Command|Command|Ctrl|Shift|Alt|Option|Enter|Space|Esc|Tab|Windows|Backspace|Delete)(?![\wÀ-ỹ])|(?<![\wÀ-ỹ"“])(Enter|Esc|Backspace)(?![\wÀ-ỹ"”])/g;
  const kbd = (k) => `<kbd>${esc(k.trim())}</kbd>`;
  function keys(root) {
    if (!root) return;
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => n.parentElement.closest("code, pre, kbd, a, button, .ui:not(.ui-ct), .ct-cmd, .u-term, script, style") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const list = []; while (tw.nextNode()) list.push(tw.currentNode);
    list.forEach((n) => { const t = n.nodeValue; COMBO.lastIndex = 0; SINGLE.lastIndex = 0;
      if (!COMBO.test(t) && !SINGLE.test(t)) return;
      let h = esc(t).replace(COMBO, (m) => m.split(/\s*\+\s*/).map(kbd).join('<i class="kbd-plus">+</i>'));
      h = h.replace(SINGLE, (m, pre, k1, k2) => pre ? `${pre}${kbd(k1)}` : kbd(k2));
      const span = document.createElement("span"); span.innerHTML = h; n.replaceWith(...span.childNodes); });
  }
  new MutationObserver(() => { document.querySelectorAll("article.md:not([data-kk]), .ct-steps:not([data-kk])").forEach((a) => { a.dataset.kk = "1"; keys(a); }); }).observe(document.documentElement, { childList: true, subtree: true });


  /* Tự cập nhật (08/12/2026): khi web có bản mới (đổi ?v= trong trang), trang đang mở tự tải lại lúc người xem quay lại tab
     hoặc mỗi 10 phút, để không ai phải tự bấm Ctrl+F5. */
  const myV = (document.querySelector('script[src*="ui.js?v="]') || {}).src?.split("v=")[1];
  const checkV = () => { if (!myV || document.hidden) return;
    fetch("/?vc=" + Date.now(), { cache: "no-store" }).then((r) => r.text()).then((h) => { const m = h.match(/ui\.js\?v=([\w-]+)/); if (m && m[1] !== myV) location.reload(); }).catch(() => {}); };
  document.addEventListener("visibilitychange", checkV); setInterval(checkV, 600000); setTimeout(checkV, 4000);

  window.HelloUI = { html, boot, khung, keys };
})();
