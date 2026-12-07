---
title: Claude là gì và giúp được gì cho bạn
bai: 1
academy: claude
khoa: claude-101
desc: Bạn hiểu Claude là gì, nó giỏi những việc nào và có thể mở nó ở đâu để bắt đầu dùng cho công việc hằng ngày.
date: 2026-12-04
---

# Claude là gì và giúp được gì cho bạn

Bạn nghe nhiều về trợ lý AI nhưng chưa rõ nó giúp được gì cho việc của mình. Bài này giới thiệu Claude, những việc nó làm tốt, và nơi mở nó ra để thử ngay hôm nay.

## Một người cùng nghĩ, không chỉ là máy trả lời

**Claude.** Trợ lý AI do công ty Anthropic làm ra. Bạn gõ chữ, nó đọc và trả lời bằng chữ.

Nhiều người coi AI như ô tìm kiếm: hỏi một câu, nhận một câu. Với Claude, cách dùng hiệu quả hơn là coi nó như một người cùng nghĩ. Bạn kể tình huống, nó hỏi lại, gợi ý, rồi hai bên sửa dần cho tới khi ra thứ dùng được.

Ví dụ chị chủ tiệm bánh muốn mở thêm chi nhánh. Thay vì hỏi "mở chi nhánh cần gì", chị kể doanh thu hiện tại, số thợ, khu định mở, rồi nhờ Claude chỉ ra những điểm chị chưa tính tới. Đó là cùng nghĩ.

```ui claude-chat
ask: Mình là chủ tiệm bánh, doanh thu khoảng 120 triệu mỗi tháng, có 5 thợ. Mình định mở chi nhánh ở Quận 7. Mình còn chưa tính tới điểm nào?
answer: Có 3 điểm chị nên tính thêm: ai đứng bếp ở chi nhánh mới khi 5 thợ đang kín việc, tiền thuê và cọc mặt bằng cho 6 tháng đầu, và bánh làm tại chỗ hay chở từ tiệm cũ sang.
caption: Kể đủ tình huống rồi nhờ chỉ chỗ chưa tính tới: đó là cùng nghĩ.
```

## Được dạy để cư xử an toàn

Anthropic huấn luyện Claude theo một bộ nguyên tắc về an toàn và trung thực, cách làm này có tên **Constitutional AI** (tạm hiểu: AI có "hiến pháp" riêng để tuân theo). Ý nghĩa thực tế với bạn: Claude được thiết kế để tránh nội dung độc hại, không tiếp tay cho việc phạm pháp, và nghe theo hướng dẫn của bạn về giọng văn hay cách trả lời.

An toàn không có nghĩa là luôn đúng. Claude vẫn có thể sai, nên việc quan trọng bạn vẫn phải kiểm tra lại.

## Những việc Claude làm tốt

- **Viết.** Bài đăng, email cho khách, báo cáo. Bạn chỉnh giọng văn tới khi nghe giống mình.
- **Đọc và phân tích tài liệu dài.** Bạn tải lên hợp đồng thuê mặt bằng hay bảng số liệu, nó tóm tắt và chỉ ra điểm đáng chú ý.
- **Lập trình.** Đây là một thế mạnh lớn, hữu ích nếu công ty bạn có người làm phần mềm.
- **Suy luận từng bước.** Với bài toán khó, Claude có thể nghĩ kỹ trước khi trả lời. Khả năng này gọi là **Thinking** (suy nghĩ).
- **Kèm bạn học.** Bạn có thể nhờ nó giải thích một chủ đề mới theo tốc độ của bạn, hoặc gợi mở để bạn tự tìm ra đáp án.

## Mở Claude ở đâu

Cách phổ biến nhất là trang **claude.ai** và ứng dụng trên máy tính, điện thoại. Mọi gói, kể cả gói miễn phí, đều dùng được các ứng dụng này. Khi đăng nhập cùng một tài khoản, cuộc trò chuyện của bạn theo bạn sang mọi thiết bị.

Ngoài ra Claude còn xuất hiện ở vài nơi khác, bạn chỉ cần biết tên:

- **Claude Code.** Công cụ cho người viết phần mềm.
- **Claude Tag.** Claude nằm ngay trong Slack, ứng dụng nhắn tin nội bộ của nhiều công ty.
- **Claude Design.** Biến ý tưởng thành bản mẫu giao diện xem được, bấm được.
- **Claude for Microsoft 365.** Claude hiện ở khung bên cạnh trong Excel, Word, PowerPoint, Outlook.

Khoá này tập trung vào claude.ai. Các công cụ còn lại sẽ gặp lại ở bài 12.

## Thử ngay

Mở lịch tuần này của bạn. Chọn một việc bạn đang ngại vì chưa biết bắt đầu từ đâu. Kể cho AI nghe và nhờ nó cùng nghĩ, đừng nhờ làm hộ ngay.

```prompt
Mình là chủ [loại hình kinh doanh]. Tuần này mình phải [việc đang ngại].
Trước khi gợi ý, hãy hỏi mình 3 câu để hiểu rõ tình hình.
Sau đó chỉ ra 2 điểm mình có thể chưa nghĩ tới.
```

```ui claude-chat
ask: Mình là chủ tiệm bánh. Tuần này mình phải lên kế hoạch mở chi nhánh. Trước khi gợi ý, hãy hỏi mình 3 câu để hiểu rõ tình hình.
answer: Mình hỏi trước nhé. Câu 1: Doanh thu mỗi tháng của tiệm hiện khoảng bao nhiêu? Câu 2: Khu định mở cách tiệm cũ bao xa? Câu 3: Ai sẽ trông chi nhánh mới?
caption: Claude hỏi lại trước khi gợi ý. Trả lời càng thật, gợi ý càng sát.
```
