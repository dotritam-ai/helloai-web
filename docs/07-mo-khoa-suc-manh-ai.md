---
title: Unlock siêu sức mạnh AI
bai: 7
chuong: cuoi
desc: Những màn AI tự làm web, tự sửa hàng trăm tệp bạn thấy trên mạng đều chạy trong terminal. Bạn cài Claude Code, Codex hoặc Antigravity bằng một dòng lệnh và giao việc đầu tiên.
date: 2026-12-07
---

# Unlock siêu sức mạnh AI

## Là gì?

Bạn hẳn đã thấy trên mạng: một người gõ một câu, AI tự dựng nguyên trang web, tự sửa hàng trăm tệp. Những màn đó không làm trong khung chat mà chạy trong **terminal**, bằng Claude Code, Codex hoặc Antigravity. Khung chat chỉ trả lời bằng chữ, còn AI trong terminal làm thẳng trên máy bạn: tạo tệp, sửa tệp, rồi báo lại.

```ui terminal
os: mac
title: claude — tiem-banh-nha-lan
lines: › Làm trang web giới thiệu tiệm bánh, có bảng giá và nút gọi điện
  > ● Mình sẽ tạo 3 tệp: index.html, style.css, menu.json
  ! ✔ Created index.html
  ! ✔ Created style.css
  ! ✔ Created menu.json
  > Xong. Mở index.html để xem trang web của tiệm.
caption: Một câu yêu cầu, AI tự tạo cả trang web trên máy bạn. Đây là thứ bạn sẽ làm được ở cuối chương
```

## Khái niệm chính

**Terminal.** Cửa sổ để gõ chữ ra lệnh cho máy tính, giống một ô chat nhưng nói chuyện thẳng với máy. *Ví dụ:* trên Mac nó tên là Terminal, trên Windows là PowerShell.

**Trợ lý AI trong terminal.** Bản AI chạy trong cửa sổ terminal, được phép tạo và sửa tệp trên máy bạn sau khi hỏi ý bạn. *Ví dụ:* Claude Code của Anthropic, Codex của OpenAI, Antigravity của Google.

**Thư mục làm việc.** Thư mục bạn đang đứng khi gọi AI. AI chỉ đọc và sửa tệp trong thư mục đó. *Ví dụ:* đứng trong thư mục tiem-banh thì AI chỉ làm việc với các tệp của tiệm bánh.

**Lệnh.** Một dòng chữ bạn gõ rồi bấm Enter. *Ví dụ:* `pwd` cho biết bạn đang ở đâu, `cd tên-thư-mục` để đi vào một thư mục.

## Làm thế nào?

### macOS

1. Mở terminal: bấm ⌘ Command + Space, gõ Terminal, bấm Enter. Dòng kết thúc bằng dấu % là chỗ bạn gõ lệnh.

```ui terminal
os: mac
title: Terminal — zsh
lines: # Last login: Mon Dec 7 09:12:03 on ttys000
  $ pwd
  > /Users/ban
  $ ls
  > Desktop    Documents    Downloads    Pictures
caption: Dòng kết thúc bằng dấu % là chỗ bạn gõ lệnh, bấm Enter để chạy
```

### Windows

1. Mở terminal: bấm phím Windows, gõ PowerShell, bấm Enter. Dòng bắt đầu bằng PS là chỗ bạn gõ lệnh.

```ui terminal
os: win
title: Windows PowerShell
lines: # Windows PowerShell
  $ pwd
  > C:\Users\ban
  $ ls
  > Desktop    Documents    Downloads    Pictures
caption: Trên Windows, dòng chờ gõ bắt đầu bằng PS và đường dẫn thư mục của bạn
```

---

2. Cài một trợ lý AI bằng một dòng lệnh. Bấm logo công cụ bạn muốn, bấm Sao chép, dán vào terminal rồi Enter. Claude Code cần gói Claude trả phí, Codex cần ChatGPT Plus trở lên, Antigravity chỉ cần tài khoản Google.

```ui cai-terminal
```

3. Tạo một thư mục riêng cho việc này, đi vào đó, rồi gọi AI bằng `claude`, `codex` hoặc `agy`.

```ui terminal
os: mac
title: Terminal — zsh
lines: $ mkdir tiem-banh-nha-lan
  $ cd tiem-banh-nha-lan
  $ claude
  > ✻ Claude Code v2.1.335 · ~/tiem-banh-nha-lan
caption: Tạo thư mục mới, đi vào đó rồi mới gọi AI. Thay claude bằng codex hoặc agy nếu bạn cài công cụ khác
```

4. Gõ việc bằng tiếng Việt, đủ ba ý: bạn là ai, cần làm gì, có yêu cầu gì. AI sẽ đưa kế hoạch và hỏi trước khi tạo tệp. Đọc kỹ rồi mới chọn Yes.

```ui terminal
os: mac
title: claude — tiem-banh-nha-lan
lines: › Làm một trang web index.html giới thiệu tiệm bánh mì ở Hội An, bảng giá 5 món, nút gọi điện, màu kem và nâu
  > ● Mình sẽ tạo một tệp index.html gồm: phần giới thiệu, bảng giá 5 món, nút gọi điện.
  > Create file index.html?
  ! › 1. Yes
  >   2. Yes, and don't ask again this session
  >   3. No, and tell Claude what to do differently
  ! ✔ Created index.html (128 lines)
caption: AI luôn hỏi trước khi tạo hay sửa tệp. Đọc kế hoạch rồi mới chọn Yes
```

5. Mở thư mục vừa tạo, bấm đúp vào tệp index.html để xem trang web trên trình duyệt. Muốn sửa thì gõ tiếp vào terminal như nhắn tin. Gõ `/exit` để thoát.
6. Thử ngay: làm một trang giới thiệu cho chính tiệm hoặc công việc của bạn.

## Mẹo nhỏ

- Nếu cài không được, tắt máy mở lại và làm lại từ đầu. Đừng cố mở nhiều cửa sổ terminal chồng lên nhau.
- Gõ tên lệnh mà máy báo không tìm thấy, hãy đóng cửa sổ terminal và mở một cửa sổ mới rồi gõ lại.
- Mỗi việc một thư mục riêng, để AI không đụng vào tài liệu khác của bạn.
