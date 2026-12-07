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
    return `<figure class="ui ui-chat${art ? " has-art" : ""}" data-ui="chat" data-ask="${esc(o.ask)}" data-answer="${esc(o.answer)}" role="img" aria-label="${esc(`Mô phỏng ${b.name}: bạn gõ “${o.ask || ""}”, ${b.name} trả lời “${(o.answer || "").slice(0, 160)}”`)}">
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
    return `<figure class="ui ui-term-fig" data-ui="term" role="img" aria-label="${esc(o.caption || "Mô phỏng cửa sổ terminal")}">${termWin(os, o.title || (os === "win" ? "Windows PowerShell" : "Terminal — zsh"), termLines(o.lines))}${o.caption ? `<figcaption>${esc(o.caption)}</figcaption>` : ""}</figure>`; };

  /* ---------- Cài AI vào terminal: 3 tab ---------- */
  // Lệnh đã tra theo tài liệu chính thức (xem ghi-chu-hoc-ai/TRA-CUU-CLI-LOGO.md). Sửa ở đây khi hãng đổi lệnh.
  const cp = (c) => `<span class="ct-cmd"><code>${esc(c)}</code><button type="button" data-copy-txt="${esc(c)}">Sao chép</button></span>`;
  const OPEN = { mac: "Mở <b>Terminal</b>: bấm <kbd>⌘</kbd> + <kbd>Space</kbd>, gõ <b>Terminal</b>, bấm Enter.",
    win: "Mở <b>PowerShell</b>: bấm phím <kbd>⊞ Windows</kbd>, gõ <b>PowerShell</b>, bấm Enter." };
  const TOOLS = [
    { id: "claude", name: "Claude Code", by: "Anthropic", logo: "claude-color",
      mac: "$ curl -fsSL https://claude.ai/install.sh | bash\n> Setting up Claude Code…\n! ✔ Claude Code successfully installed!\n# Location: ~/.local/bin/claude\n$ cd du-an-cua-toi\n$ claude",
      win: "$ irm https://claude.ai/install.ps1 | iex\n> Setting up Claude Code…\n! ✔ Claude Code successfully installed!\n$ cd du-an-cua-toi\n$ claude",
      welcome: `<div class="t-wel w-cc"><pre class="w-clawd"> ▐▛███▜▌\n▝▜█████▛▘\n  ▘▘ ▝▝</pre><span><b>Claude Code</b> <i>v2.1.335</i><br>Opus 5.5 · Claude Pro<br><i>~/du-an-cua-toi</i></span></div><div class="t-wel w-box">› Giải thích giúp tôi thư mục này làm gì</div>`,
      steps: { mac: [OPEN.mac, `Dán lệnh cài rồi bấm Enter:${cp("curl -fsSL https://claude.ai/install.sh | bash")}`, "Vào thư mục làm việc bằng lệnh <code>cd</code>, gõ <code>claude</code> rồi Enter.", "Lần đầu: chọn màu giao diện, chọn <b>Claude account with subscription</b>, đăng nhập trên trình duyệt rồi quay lại terminal."],
               win: [OPEN.win, `Dán lệnh cài rồi bấm Enter:${cp("irm https://claude.ai/install.ps1 | iex")}`, "Nên cài thêm <b>Git for Windows</b> (git-scm.com) để Claude Code chạy đầy đủ.", "Gõ <code>claude</code> rồi Enter, chọn <b>Claude account with subscription</b> và đăng nhập trên trình duyệt."] },
      note: "Cần gói Claude trả phí (Pro trở lên). Gói miễn phí chưa dùng được Claude Code." },
    { id: "codex", name: "Codex CLI", by: "OpenAI · ChatGPT", logo: "codex",
      mac: "$ curl -fsSL https://chatgpt.com/codex/install.sh | sh\n> Downloading Codex…\n! ✔ Codex installed\n$ cd du-an-cua-toi\n$ codex",
      win: "$ powershell -ExecutionPolicy ByPass -c \"irm https://chatgpt.com/codex/install.ps1 | iex\"\n> Downloading Codex…\n! ✔ Codex installed\n$ cd du-an-cua-toi\n$ codex",
      welcome: `<div class="t-wel w-cx"><b><em>&gt;_</em> OpenAI Codex</b> <i>(v0.174.0)</i><br><i>model:</i> gpt-5-codex <i>/model to change</i><br><i>directory:</i> ~/du-an-cua-toi</div><div class="t-wel t-dim">To get started, describe a task or try one of these commands:</div><div class="t-wel t-out">/init <i class="t-dim">- create an AGENTS.md file with instructions for Codex</i></div><div class="t-wel t-out">/model <i class="t-dim">- choose what model and reasoning effort to use</i></div><div class="t-wel w-box">› Viết giúp tôi trang giới thiệu cửa hàng</div>`,
      steps: { mac: [OPEN.mac, `Dán lệnh cài rồi bấm Enter:${cp("curl -fsSL https://chatgpt.com/codex/install.sh | sh")}`, "Vào thư mục làm việc, gõ <code>codex</code> rồi Enter.", "Chọn <b>Sign in with ChatGPT</b>, đăng nhập trên trình duyệt bằng tài khoản ChatGPT của bạn."],
               win: [OPEN.win, `Dán lệnh cài rồi bấm Enter:${cp('powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex"')}`, "Gõ <code>codex</code> rồi Enter.", "Chọn <b>Sign in with ChatGPT</b>, đăng nhập trên trình duyệt."] },
      note: "Đăng nhập bằng tài khoản ChatGPT gói Plus trở lên, hoặc dùng API key của OpenAI." },
    { id: "agy", name: "Antigravity CLI", by: "Google · lệnh agy", logo: "google-antigravity",
      mac: "$ curl -fsSL https://antigravity.google/cli/install.sh | bash\n> Installing Antigravity CLI…\n! ✔ Installed agy to ~/.local/bin\n$ cd du-an-cua-toi\n$ agy",
      win: "$ irm https://antigravity.google/cli/install.ps1 | iex\n> Installing Antigravity CLI…\n! ✔ Installed agy\n$ cd du-an-cua-toi\n$ agy",
      welcome: `<div class="t-wel w-ag"><b>▲ Antigravity</b><br>Welcome to the Antigravity CLI. <i>You are currently not signed in.</i></div><div class="t-wel t-out"><span class="w-sel">› 1. Google OAuth</span><br>  2. Use a Google Cloud project</div><div class="t-wel t-dim">[Use arrow keys to navigate, Enter to select]</div>`,
      steps: { mac: [OPEN.mac, `Dán lệnh cài rồi bấm Enter:${cp("curl -fsSL https://antigravity.google/cli/install.sh | bash")}`, "Vào thư mục làm việc, gõ <code>agy</code> rồi Enter.", "Chọn <b>Google OAuth</b>, đăng nhập Google trên trình duyệt, chép mã hiện ra và dán lại vào terminal."],
               win: [OPEN.win, `Dán lệnh cài rồi bấm Enter:${cp("irm https://antigravity.google/cli/install.ps1 | iex")}`, "Gõ <code>agy</code> rồi Enter.", "Chọn <b>Google OAuth</b>, đăng nhập Google, chép mã và dán lại vào terminal."] },
      note: "Chỉ cần tài khoản Google cá nhân. Antigravity CLI (lệnh agy) thay cho Gemini CLI với tài khoản cá nhân từ 06/2026." }
  ];
  const welcome = (t, os) => (t.welcome || "").replace(/~\/du-an-cua-toi/g, os === "win" ? "C:\\Users\\ban\\du-an-cua-toi" : "~/du-an-cua-toi");
  const installer = () => {
    if (!TOOLS.length) return "";
    const tabs = TOOLS.map((t, k) => `<button type="button" role="tab" aria-selected="${!k}" data-ct="${k}"><img src="${L(t.logo)}" alt="" width="22" height="22"><span><b>${esc(t.name)}</b><small>${esc(t.by)}</small></span></button>`).join("");
    const panes = TOOLS.map((t, k) => `<div class="ct-pane" data-cp="${k}"${k ? " hidden" : ""}>
        <div class="ct-os" role="tablist" aria-label="Hệ điều hành">${["mac", "win"].map((os, j) => `<button type="button" data-os="${os}" aria-selected="${!j}">${os === "mac" ? " macOS" : "⊞ Windows"}</button>`).join("")}</div>
        ${["mac", "win"].map((os, j) => `<div class="ct-run" data-run="${os}"${j ? " hidden" : ""}>
          ${termWin(os, os === "win" ? "Windows PowerShell" : "Terminal — zsh", termLines(t[os]) + welcome(t, os), "t-" + t.id)}
          <ol class="ct-steps">${(t.steps && t.steps[os] || []).map((s) => `<li>${s}</li>`).join("")}</ol></div>`).join("")}
        ${t.note ? `<p class="ct-note">${t.note}</p>` : ""}</div>`).join("");
    return `<figure class="ui ui-ct" data-ui="ct"><div class="ct-tabs" role="tablist" aria-label="Chọn công cụ">${tabs}</div>${panes}</figure>`;
  };

  function html(kind, body) {
    const o = parse(body);
    if (BRAND[kind]) return chat(kind, o);
    if (kind === "terminal") return terminal(o);
    if (kind === "cai-terminal") return installer();
    return "";
  }

  /* ---------- chuyển động ---------- */
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const alive = (el) => el.isConnected && el._seen;

  async function runChat(fig) {
    const ask = fig.dataset.ask || "", ans = fig.dataset.answer || "";
    const typed = fig.querySelector(".u-typed"), stream = fig.querySelector(".u-stream"), cur = fig.querySelector(".u-cur"), send = fig.querySelector(".u-send");
    const final = () => { fig.classList.add("st-sent", "st-done"); stream.textContent = ans; };
    if (calm()) return final();
    while (fig.isConnected) {
      if (!fig._seen) { await wait(400); continue; }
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
      await wait(5200);
    }
  }

  async function typeCmds(box) { // gõ từng lệnh trong một cửa sổ terminal, dòng ra hiện dần
    const rows = [...box.querySelectorAll(".t-body > *")];
    const final = () => { rows.forEach((p) => { p.classList.add("on"); if (p.dataset.type) p.querySelector("span").textContent = p.dataset.type; }); };
    if (calm()) return final();
    while (box.isConnected) {
      if (!box._seen || box.closest("[hidden]")) { await wait(400); continue; }
      rows.forEach((p) => { p.classList.remove("on"); if (p.dataset.type) p.querySelector("span").textContent = ""; });
      await wait(500);
      for (const p of rows) {
        if (!box.isConnected || box.closest("[hidden]")) break;
        p.classList.add("on");
        if (p.dataset.type) { const sp = p.querySelector("span"), t = p.dataset.type; p.classList.add("typing");
          for (let i = 1; i <= t.length; i += t.length > 50 ? 2 : 1) { sp.textContent = t.slice(0, i); await wait(34); }
          sp.textContent = t; p.classList.remove("typing"); await wait(520); }
        else await wait(p.classList.contains("t-wel") ? 700 : 260);
      }
      await wait(6000);
    }
  }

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
    if (c) { navigator.clipboard && navigator.clipboard.writeText(c.dataset.copyTxt).then(() => { const t = c.textContent; c.textContent = "Đã chép ✓"; setTimeout(() => { c.textContent = t; }, 1600); }); return; }
    const t = e.target.closest && e.target.closest("[data-ct]"), os = e.target.closest && e.target.closest("[data-os]");
    if (t) { const f = t.closest(".ui-ct"); f.querySelectorAll("[data-ct]").forEach((x) => x.setAttribute("aria-selected", String(x === t)));
      f.querySelectorAll("[data-cp]").forEach((p) => { p.hidden = p.dataset.cp !== t.dataset.ct; }); }
    if (os) { try { localStorage.setItem("hello-os", os.dataset.os); } catch (e) {} const p = os.closest(".ct-pane"); p.querySelectorAll("[data-os]").forEach((x) => x.setAttribute("aria-selected", String(x === os)));
      p.querySelectorAll("[data-run]").forEach((r) => { r.hidden = r.dataset.run !== os.dataset.os; }); }
  });
  new MutationObserver(() => boot()).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", () => boot());


  /* ---------- Khung bài chuẩn (07/12/2026): Là gì? · Khái niệm chính · Làm thế nào? · Mẹo nhỏ ----------
     Bài viết H2 đúng 4 tên đó thì mỗi phần thành một thẻ riêng. Trong bài, hai H3 liền nhau "### macOS" rồi "### Windows"
     thành MỘT khối có nút chuyển hệ điều hành (không bao giờ hiện Mac rồi kéo xuống mới thấy Windows).
     Khối Windows kéo tới dòng "---" (hoặc H2/H3 kế tiếp); phần sau "---" là chung cho cả hai máy. */
  const KB = [
    [/^là gì/i, "what", "Là gì?", '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17.2v.3"/></svg>'],
    [/^khái niệm/i, "con", "Khái niệm chính", '<svg viewBox="0 0 24 24"><path d="M4 6.5C4 5 5 4 6.5 4H20v14H6.5C5 18 4 19 4 20.5z"/><path d="M4 20.5C4 19 5 18 6.5 18H20v2.5"/></svg>'],
    [/^làm thế nào/i, "how", "Làm thế nào?", '<svg viewBox="0 0 24 24"><path d="M5 12l4 4 10-10"/></svg>'],
    [/^mẹo/i, "tip", "Mẹo nhỏ", '<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>']];
  const OSK = "hello-os";
  const myOS = () => { try { const v = localStorage.getItem(OSK); if (v) return v; } catch (e) {} return /Win/i.test(navigator.platform || navigator.userAgent) ? "win" : "mac"; };
  const setOS = (os) => { try { localStorage.setItem(OSK, os); } catch (e) {}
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
      box.innerHTML = `<div class="kb-osbar" role="tablist" aria-label="Chọn hệ điều hành"><button type="button" role="tab" data-kos="mac"> macOS</button><button type="button" role="tab" data-kos="win">⊞ Windows</button></div><div data-kpane="mac"></div><div data-kpane="win"></div>`;
      h.before(box); mac.forEach((x) => box.children[1].append(x)); win.forEach((x) => box.children[2].append(x)); h.remove(); wh.remove();
    });
  }
  function khung(art) {
    if (!art || art.dataset.kb) return; const hs = [...art.querySelectorAll(":scope > h2")];
    const hit = hs.map((h) => KB.find(([re]) => re.test(h.textContent.trim())));
    if (hit.filter(Boolean).length < 3) return;            // chỉ bài viết theo khung mới đổi
    art.dataset.kb = "1"; art.classList.add("kb-on");
    hs.forEach((h, k) => { const K = hit[k]; if (!K) return;
      const sec = document.createElement("section"); sec.className = `kb kb-${K[1]}`; sec.id = h.id;
      sec.innerHTML = `<header class="kb-h"><i class="kb-ic">${K[3]}</i><span><small>Phần ${KB.indexOf(K) + 1}</small><b>${K[2]}</b></span></header><div class="kb-b"></div>`;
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
    osTabs(art); setOS(myOS());
  }
  document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("[data-kos]"); if (b) setOS(b.dataset.kos); });
  new MutationObserver(() => { const a = document.querySelector("article.md:not([data-kb])"); if (a) khung(a); }).observe(document.documentElement, { childList: true, subtree: true });

  window.HelloUI = { html, boot, khung };
})();
