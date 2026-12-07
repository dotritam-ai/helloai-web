---
title: Terminal là gì và mở nó ở đâu
bai: 1
academy: terminal
khoa: cai-ai-terminal
desc: Bạn biết terminal là cửa sổ gõ lệnh có sẵn trong máy, mở được nó trên Mac và Windows, và gõ thử hai lệnh đầu tiên.
date: 2026-12-07
---

# Terminal là gì và mở nó ở đâu

Bạn hẳn đã thấy trên mạng: một người gõ một câu, AI tự dựng nguyên trang web, tự sửa hàng trăm tệp, tự làm bảng báo cáo từ cả thư mục dữ liệu. Những màn đó không làm trong khung chat. Chúng chạy trong **terminal**, bằng Claude Code của Anthropic, Codex của OpenAI hoặc Antigravity của Google.

Khung chat chỉ trả lời bằng chữ, bạn phải tự chép đi dán lại. AI trong terminal thì làm thẳng trên máy bạn: tạo tệp, sửa tệp, chạy thử, rồi báo lại. Đây là chương cuối, phần mở khoá sức mạnh thật sự của AI.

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

Trước khi cài, bạn cần quen với cái cửa sổ đen này. Nó không khó như vẻ ngoài.

**Cần có trước:** một máy tính Mac hoặc Windows. Không cần biết lập trình.

**Học xong làm được:** mở terminal, gõ lệnh xem mình đang ở thư mục nào, và đi vào một thư mục.

## Terminal là một ô chat với máy tính

**Terminal.** Cửa sổ để bạn gõ chữ ra lệnh cho máy tính, thay vì bấm chuột. Trên Mac nó tên là Terminal, trên Windows là PowerShell.

Hình dung thế này: ô chat với Claude thì bạn nói chuyện với AI, còn terminal thì bạn nói chuyện thẳng với máy tính. Gõ một dòng, bấm Enter, máy làm ngay và in kết quả ra bên dưới.

## Mở terminal trên Mac

Bấm tổ hợp phím ⌘ Command + Space để mở ô tìm kiếm Spotlight, gõ chữ Terminal, rồi bấm Enter. Một cửa sổ hiện ra với dòng chữ kết thúc bằng dấu %. Đó là chỗ máy chờ bạn gõ.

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

## Mở terminal trên Windows

Bấm phím Windows, gõ chữ PowerShell, rồi bấm Enter. Cửa sổ hiện ra với dòng bắt đầu bằng PS C:\Users\tên-bạn>. Trên Windows 11 bạn cũng có thể mở ứng dụng Terminal, bên trong mặc định cũng là PowerShell.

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

## Hai lệnh đầu tiên

Bạn chỉ cần ba lệnh để đủ dùng với AI trong terminal:

- `pwd`: in ra bạn đang đứng ở thư mục nào.
- `ls`: liệt kê các tệp và thư mục ở chỗ bạn đứng.
- `cd tên-thư-mục`: đi vào một thư mục. Gõ `cd ..` để lùi ra một cấp.

Vì sao cần? Các trợ lý AI trong terminal làm việc với đúng thư mục bạn đang đứng. Bạn đứng ở thư mục dự án nào thì AI đọc và sửa tệp trong thư mục đó.

## Thử ngay

Mở terminal, gõ `pwd` rồi Enter. Gõ `cd Desktop` rồi Enter, sau đó gõ `ls` để xem các tệp trên màn hình nền hiện ra dưới dạng chữ.

## Tự kiểm tra

1. Trên Mac, bạn mở terminal bằng tổ hợp phím nào?
2. Lệnh nào cho biết bạn đang đứng ở thư mục nào?
3. Vì sao phải `cd` vào đúng thư mục trước khi gọi AI?

Bài tiếp theo: cài Claude Code, Codex hoặc Antigravity chỉ bằng một dòng lệnh.
