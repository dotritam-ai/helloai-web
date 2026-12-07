---
title: Mở khoá sức mạnh thật sự của AI
bai: 7
chuong: cuoi
desc: Chương cuối. Những màn AI tự làm web, tự sửa hàng trăm tệp bạn thấy trên mạng đều chạy trong terminal. Bạn mở terminal, cài Claude Code, Codex hoặc Antigravity bằng một dòng lệnh và giao việc đầu tiên.
date: 2026-12-07
---

# Mở khoá sức mạnh thật sự của AI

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

**Cần có trước:** đã học 6 bài trước, có máy tính Mac hoặc Windows. Không cần biết lập trình.

**Học xong làm được:** mở terminal, cài một trợ lý AI chạy trong terminal, và nhờ nó tự làm một trang web trên máy bạn.

Bài này đi qua 3 bước: mở terminal, cài một trợ lý AI, rồi giao việc đầu tiên. Cái cửa sổ đen này không khó như vẻ ngoài.

## Bước 1. Terminal là một ô chat với máy tính

**Terminal.** Cửa sổ để bạn gõ chữ ra lệnh cho máy tính, thay vì bấm chuột. Trên Mac nó tên là Terminal, trên Windows là PowerShell.

Hình dung thế này: ô chat với Claude thì bạn nói chuyện với AI, còn terminal thì bạn nói chuyện thẳng với máy tính. Gõ một dòng, bấm Enter, máy làm ngay và in kết quả ra bên dưới.

### Mở terminal trên Mac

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

### Mở terminal trên Windows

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

### Ba lệnh cần biết

Bạn chỉ cần ba lệnh để đủ dùng với AI trong terminal:

- `pwd`: in ra bạn đang đứng ở thư mục nào.
- `ls`: liệt kê các tệp và thư mục ở chỗ bạn đứng.
- `cd tên-thư-mục`: đi vào một thư mục. Gõ `cd ..` để lùi ra một cấp.

Vì sao cần? Các trợ lý AI trong terminal làm việc với đúng thư mục bạn đang đứng. Bạn đứng ở thư mục dự án nào thì AI đọc và sửa tệp trong thư mục đó.



## Bước 2. Cài một trợ lý AI bằng một dòng lệnh

Ba hãng AI lớn đều có trợ lý chạy trong terminal, cách cài giống nhau: dán một dòng lệnh, bấm Enter, chờ vài chục giây, gõ tên lệnh để mở.

Bấm vào logo của công cụ bạn muốn, rồi chọn macOS hoặc Windows. Cửa sổ bên trái chạy lại đúng những gì bạn sẽ thấy, các bước bên phải có nút sao chép lệnh cài.

```ui cai-terminal
```

### Ba công cụ khác nhau thế nào

| Công cụ | Lệnh mở | Tài khoản cần có | Hợp với |
|---|---|---|---|
| Claude Code (Anthropic) | `claude` | Claude Pro trở lên | Làm web, sửa tệp, viết tài liệu dài |
| Codex (OpenAI) | `codex` | ChatGPT Plus trở lên | Người đang dùng ChatGPT hằng ngày |
| Antigravity (Google) | `agy` | Tài khoản Google cá nhân | Muốn thử miễn phí trước |

Bạn không cần cài cả ba. Đang trả tiền cho hãng nào thì cài công cụ của hãng đó.

### Nếu gặp lỗi

- **Mac báo "command not found" khi gõ tên lệnh:** đóng cửa sổ terminal, mở lại cửa sổ mới rồi gõ lại.
- **Windows báo không chạy được tập lệnh:** mở PowerShell bằng cách bấm chuột phải, chọn Run as administrator, rồi dán lại lệnh cài.
- **Trình duyệt không tự mở để đăng nhập:** terminal in ra một đường link. Giữ phím ⌘ (Mac) hoặc Ctrl (Windows) rồi bấm vào link đó.

Lệnh cài lấy từ trang hướng dẫn chính thức của từng hãng, kiểm tra ngày 07/12/2026. Hãng có thể đổi lệnh, nên nếu lệnh không chạy, mở trang chính thức: code.claude.com, github.com/openai/codex, antigravity.google.

## Bước 3. Giao việc đầu tiên

Khác với khung chat, AI trong terminal tự tạo và sửa tệp trên máy bạn, nên nó luôn hỏi trước khi làm. Việc của bạn là nói rõ muốn gì và duyệt từng bước.

### Tạo thư mục riêng cho mỗi việc

Luôn làm trong một thư mục mới, để AI không đụng vào tài liệu khác của bạn. Gõ lần lượt hai lệnh: tạo thư mục, rồi đi vào nó. Sau đó gọi công cụ bạn đã cài.

```ui terminal
os: mac
title: Terminal — zsh
lines: $ mkdir tiem-banh-nha-lan
  $ cd tiem-banh-nha-lan
  $ claude
  > ✻ Claude Code v2.1.335 · ~/tiem-banh-nha-lan
caption: Tạo thư mục mới, đi vào đó rồi mới gọi AI. Thay claude bằng codex hoặc agy nếu bạn cài công cụ khác
```

### Nói việc như nhờ một người làm web

Gõ yêu cầu bằng tiếng Việt, đủ ba phần: bạn là ai, cần làm gì, có quy tắc gì. Ví dụ: "Mình bán bánh mì ở Hội An. Làm một trang web một tệp index.html giới thiệu tiệm, có bảng giá 5 món, nút gọi điện, màu kem và nâu."

AI sẽ trình bày kế hoạch, rồi hỏi bạn có cho phép tạo tệp không. Đọc qua, thấy đúng thì chọn Yes.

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

### Mở kết quả và sửa tiếp

Mở thư mục tiem-banh-nha-lan bằng Finder (Mac) hoặc File Explorer (Windows), bấm đúp vào tệp index.html để xem trên trình duyệt. Muốn sửa thì quay lại terminal, gõ tiếp như nhắn tin: "Đổi giá bánh mì thịt thành 25.000đ, thêm địa chỉ 12 Trần Phú".

Gõ `/exit` hoặc bấm Ctrl + C hai lần để thoát.

## Thử ngay

Làm đúng ví dụ trên với tiệm của bạn. Sau khi có trang đầu tiên, nhờ AI thêm một mục đánh giá của khách và xem nó hỏi bạn những gì trước khi sửa.

## Tự kiểm tra

1. Những màn AI tự làm web bạn thấy trên mạng chạy ở đâu, khung chat hay terminal?
2. Lệnh để mở Claude Code, Codex và Antigravity sau khi cài là gì?
3. Vì sao nên tạo thư mục mới trước khi gọi AI?
4. Khi AI hỏi "Create file index.html?", bạn làm gì trước khi chọn Yes?

Bạn đã đi hết lộ trình AI từ bước 0. Muốn học sâu từng AI, chọn Gemini, ChatGPT hoặc Claude Academy ở trang Học AI.
