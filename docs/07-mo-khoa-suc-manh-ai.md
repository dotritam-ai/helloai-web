---
title: Unlock siêu sức mạnh AI
bai: 12
khoa: dung-vao-viec
chuong: cuoi
desc: Những màn AI tự làm web, tự sửa hàng trăm tệp bạn thấy trên mạng đều chạy trong terminal. Bạn cài Claude Code, Codex hoặc Antigravity bằng một dòng lệnh, rồi kiểm tra đã cài xong.
date: 2026-12-07
---

# Unlock siêu sức mạnh AI

## Là gì?

Những màn AI tự làm web, tự sửa hàng trăm tệp bạn thấy trên mạng không nằm trong khung chat. Chúng chạy trong **terminal**, bằng các trợ lý như **Claude Code**, **Codex** hay **Antigravity**. Cài chúng vào máy nghĩa là bạn cho AI **can thiệp sâu hơn vào máy tính**: tự mở, tạo, sửa tệp để làm việc cho bạn. AI vẫn có giới hạn, luôn hỏi bạn trước khi làm và không chiếm quyền máy. Đổi lại, sức mạnh tăng lên thì rủi ro cũng tăng, ví dụ xoá nhầm hay sửa nhầm tệp.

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

> **Lưu ý quan trọng:** cài AI vào terminal là giao cho AI nhiều quyền hơn trên máy của bạn. Quyền của AI càng cao thì trách nhiệm quản lý rủi ro của bạn càng lớn: đọc kỹ trước khi cho phép, và chỉ cho AI làm việc trong thư mục bạn đã chọn.

## Khái niệm chính

**Terminal.** Một cửa sổ để nói chuyện với máy tính bằng chữ thay vì bấm chuột. *Ví dụ:* giống như thay vì bấm nút trên điều khiển TV, em gõ "mở kênh 3" và TV làm ngay.

**Claude Code, Codex, Antigravity.** Một bạn trợ lý AI sống trong cửa sổ terminal, được phép mở, viết và sửa tệp trong máy giúp em, nhưng luôn hỏi em trước khi làm. *Ví dụ:* như một bạn lớp trưởng được cô giao chìa khoá tủ lớp: làm được nhiều việc hơn, nên em phải dặn kỹ và kiểm tra lại.

## Làm thế nào?

### macOS

1. **Mở terminal**: bấm ⌘ Command + Space, gõ Terminal, bấm Enter.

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

1. **Mở terminal**: bấm phím Windows, gõ PowerShell, bấm Enter.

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

2. **Dán lệnh cài**: chọn một AI bạn muốn, bấm **Sao chép** ở hàng của nó, dán vào terminal bằng [[mac:⌘ Command + V|win:Ctrl + V]] rồi bấm Enter. Chờ vài chục giây.

```ui lenh-cai
```

3. **Kiểm tra**: đóng cửa sổ terminal, mở cửa sổ mới, dán lệnh kiểm tra của AI vừa cài rồi bấm Enter. Máy in ra số phiên bản như bên phải là đã cài xong.

```ui lenh-kiem-tra
```

## Mẹo nhỏ

- Nếu cài không được, tắt máy mở lại và làm lại từ đầu. Đừng cố mở nhiều cửa sổ terminal chồng lên nhau.
- Lệnh kiểm tra báo không tìm thấy (command not found): đóng cửa sổ terminal, mở cửa sổ mới rồi gõ lại.
- Khi AI hỏi xoá hay sửa tệp, đọc kỹ rồi mới đồng ý. Chỉ cần cài một công cụ, của hãng bạn đang dùng.
