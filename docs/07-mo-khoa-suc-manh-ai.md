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

**Terminal.** Cửa sổ để gõ chữ ra lệnh cho máy tính, giống một ô chat nhưng nói chuyện thẳng với máy. *Ví dụ:* trên Mac nó tên là **Terminal**, trên Windows là **PowerShell**.

**Trợ lý AI trong terminal.** Bản AI chạy trong cửa sổ terminal, được phép tạo và sửa tệp trên máy bạn sau khi hỏi ý bạn. *Ví dụ:* **Claude Code** của Anthropic, **Codex** của OpenAI, **Antigravity** của Google.

**Lệnh kiểm tra.** Một dòng lệnh hỏi máy "đã cài chưa, bản nào". *Ví dụ:* gõ `claude --version`, máy in ra số phiên bản là đã cài xong.

## Làm thế nào?

### macOS

1. **Mở terminal**: bấm ⌘ Command + Space, gõ Terminal, bấm Enter. Dòng kết thúc bằng dấu % là chỗ bạn gõ lệnh.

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

1. **Mở terminal**: bấm phím Windows, gõ PowerShell, bấm Enter. Dòng bắt đầu bằng PS là chỗ bạn gõ lệnh.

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

2. **Chọn công cụ và cài**: bấm logo công cụ bạn muốn, bấm **Sao chép** ở dòng A (lệnh cài), dán vào terminal bằng [[mac:⌘ Command + V|win:Ctrl + V]], rồi bấm Enter. Chờ vài chục giây.

```ui cai-terminal
```

3. **Kiểm tra đã cài xong**: đóng cửa sổ terminal, mở một cửa sổ mới, dán dòng B (lệnh kiểm tra) rồi bấm Enter. Máy in ra số phiên bản là xong.

## Mẹo nhỏ

- Nếu cài không được, tắt máy mở lại và làm lại từ đầu. Đừng cố mở nhiều cửa sổ terminal chồng lên nhau.
- Lệnh kiểm tra báo không tìm thấy (command not found): đóng cửa sổ terminal, mở cửa sổ mới rồi gõ lại.
- Chỉ cần cài một công cụ. Đang trả tiền cho hãng nào thì cài công cụ của hãng đó.
