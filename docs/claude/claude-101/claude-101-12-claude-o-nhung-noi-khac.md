---
title: Claude ở những nơi khác ngoài khung chat
bai: 12
academy: claude
khoa: claude-101
desc: Bạn biết năm công cụ mang Claude tới nơi công việc đang diễn ra và nhận ra công cụ nào hợp với mình, công cụ nào chưa cần.
date: 2026-12-04
---

# Claude ở những nơi khác ngoài khung chat

## Cùng một bộ óc, nhiều cửa vào

Bạn làm sổ sách trong Excel, bàn việc trong nhóm chat, xem giá trên web. Mỗi lần muốn nhờ Claude lại phải chép sang claude.ai. Bài này chỉ ra những nơi Claude có mặt sẵn, để bạn chọn nơi hợp với mình.

Claude là phần trí tuệ. Trang claude.ai chỉ là một cửa để vào. Anthropic còn mở thêm vài cửa khác, mỗi cửa đặt ngay tại nơi một kiểu công việc diễn ra.

Nguyên tắc chọn rất gọn: việc của bạn đang nằm ở đâu thì dùng Claude ở đó. Đỡ phải chép qua chép lại giữa các cửa sổ.

## Năm công cụ, mỗi thứ một chỗ

**Claude Code.** Công cụ lập trình. Claude hiểu bộ mã nguồn, viết mã, chạy lệnh và xử lý cả chuỗi việc phát triển phần mềm theo lời tả bằng tiếng thường.
Hợp khi: công ty bạn có lập trình viên, hoặc đang thuê người làm web, làm ứng dụng. Nếu không, bạn bỏ qua được.

```ui terminal
os: mac
title: Terminal — zsh
lines: $ cd web-dat-ban
  $ claude
  > ✻ Welcome to Claude Code!
  › Thêm ô chọn số khách vào trang đặt bàn
  # Đọc tệp dat-ban.html…
  ! ✓ Đã thêm ô Số khách (1–20 người) và chạy thử trang.
caption: Claude Code chạy trong cửa sổ terminal, bạn tả việc bằng lời thường.
```

**Claude Tag.** Claude trong Slack, ứng dụng nhắn tin nội bộ. Bạn gọi tên Claude ngay trong một luồng trao đổi để nhờ tóm tắt, soạn câu trả lời hay gom lại những gì nhóm đã bàn.
Hợp khi: nhóm của bạn trao đổi công việc trên Slack hằng ngày.

**Claude Design.** Biến lời tả, bản phác tay hoặc ảnh chụp màn hình thành bản mẫu giao diện bấm được, dưới dạng artifact (thành phẩm để giữ, đã học ở bài 6) để sửa tiếp và chia sẻ. Dùng được ngay trong cuộc trò chuyện, trong tab Artifacts, và có cả một không gian riêng.
Hợp khi: bạn muốn hình dung trang đặt bàn hay trang giới thiệu sản phẩm trước khi thuê người làm thật.

```ui claude-chat
ask: Làm bản mẫu trang đặt bàn cho quán cà phê: chọn ngày, giờ, số khách, nút xác nhận màu nâu.
answer: Bản mẫu ở khung bên phải đã bấm thử được: chọn ngày, giờ, số khách rồi xác nhận. Bạn có muốn thêm ô ghi chú, ví dụ “cần ghế trẻ em”, không?
artifact: Trang đặt bàn · bản mẫu
caption: Bản mẫu bấm được hiện ở khung bên phải, xem trước khi thuê người làm thật.
```

**Claude for Microsoft 365.** Claude hiện ở khung bên cạnh trong Excel, PowerPoint, Word và Outlook. Bạn hỏi và nhờ sửa ngay trên tệp đang mở.
Hợp khi: sổ sách của bạn nằm trong Excel. Ví dụ nhờ giải thích một công thức rối, lần ra ô gây lỗi, dựng nhanh biểu đồ doanh thu.

**Claude in Chrome.** Tiện ích cài thêm, đặt Claude vào khung bên cạnh của trình duyệt Chrome. Nó thấy trang bạn đang mở và thao tác được trên trang đó. Có ở các gói trả phí.
Hợp khi: bạn hay phải gom thông tin từ nhiều trang, ví dụ xem giá của các đối thủ.

## Bảng chọn nhanh

| Việc của bạn nằm ở | Thử |
|---|---|
| Bảng tính, văn bản, hộp thư Outlook | Claude for Microsoft 365 |
| Nhóm chat công việc trên Slack | Claude Tag |
| Ý tưởng về giao diện, trang web | Claude Design |
| Các trang web cần xem đi xem lại | Claude in Chrome |
| Mã nguồn phần mềm | Claude Code |
| Chưa rõ, hoặc mỗi nơi một ít | claude.ai như đã học |

## Hai lưu ý trước khi cài thêm

**Quyền truy cập đi theo công cụ.** Một trợ lý trong hộp thư hay trong trình duyệt nhìn thấy những gì ở đó. Áp dụng lại nguyên tắc của bài 8: cho quyền từng bước, bắt đầu ở nơi ít nhạy cảm.

**Ít mà dùng sâu.** Một công cụ dùng thành thói quen có ích hơn năm công cụ cài cho có.

## Thử ngay

Hôm nay, hãy để ý xem bạn mở phần mềm nào nhiều nhất khi làm việc. Rồi hỏi AI xem việc ở đó có thể nhẹ đi thế nào.

```prompt
Trong một ngày làm việc ở [loại hình kinh doanh], mình mở nhiều nhất: [phần mềm 1], [phần mềm 2], [phần mềm 3].
Ở mỗi nơi, mình thường làm: [mô tả ngắn].
Hãy chỉ ra việc nào tốn thời gian nhất mà AI có thể đỡ, và mình nên chuẩn bị gì trước khi thử.
```

**Muốn cài Claude Code ngay?** Bài [Cài Claude Code, Codex và Antigravity bằng một dòng lệnh](#/doc/terminal-02-cai-claude-code-codex-antigravity) có mô phỏng từng bước cho Mac và Windows.
