---
title: "Grill me: để AI hỏi bạn trước"
bai: 6
khoa: lam-viec
desc: Bạn biết cách bảo AI hỏi bạn từng câu một trước khi làm, để việc lớn ra đúng ý mà không cần nghĩ sẵn mọi thứ.
date: 2026-12-08
---

# Grill me: để AI hỏi bạn trước

## Là gì?

**Grill me** là tiếng Anh, nghĩa là "hỏi vặn tôi". Thay vì bạn cố nghĩ ra một câu hỏi thật đủ, bạn bảo AI phỏng vấn bạn trước, từng câu một, cho tới khi nó đủ thông tin. Giống đi may áo: thợ may đo vai, đo eo, hỏi kiểu dáng xong mới cắt vải, nên áo vừa người.

## Khái niệm chính

**Hỏi từng câu một.** AI hỏi một câu, bạn trả lời, rồi nó mới hỏi câu tiếp. *Ví dụ:* "Buổi họp này dành cho ai?" rồi sau đó "Họp bao lâu?"

**Chưa làm vội.** Bạn dặn AI đừng làm gì cho tới khi bạn trả lời xong. *Ví dụ:* AI chưa viết kế hoạch, chỉ hỏi cho đủ ý đã.

**Dùng cho việc lớn.** Hợp nhất khi việc to mà bạn chưa nghĩ kỹ: kế hoạch, đề xuất, bài thuyết trình. *Ví dụ:* "Lên kế hoạch tiệc tất niên công ty 30 người."

## Làm thế nào?

1. Mở AI, dán câu dặn "hỏi tôi trước" lên đầu, rồi viết việc cần làm ngay bên dưới.

```prompt
Trước khi làm, hãy hỏi tôi từng câu một cho tới khi bạn đủ thông tin để làm thật tốt. Đừng làm gì cho tới khi tôi trả lời xong.

Việc của tôi: [việc cần làm, ví dụ: viết đề xuất xin ngân sách mua máy in mới cho phòng]
```

2. Trả lời từng câu AI hỏi. Không biết thì cứ nói "chưa biết, bạn gợi ý giúp".

```ui claude-chat
ask: Trước khi làm, hãy hỏi tôi từng câu một cho tới khi đủ thông tin. Việc của tôi: lên kế hoạch tiệc tất niên cho công ty.
answer: Được, mình hỏi từng câu nhé. Câu 1: Công ty bạn có khoảng bao nhiêu người tham dự, và ngân sách dự kiến cho cả buổi là bao nhiêu?
caption: AI chưa viết gì, chỉ hỏi câu đầu tiên để hiểu việc của bạn
```

3. Khi AI hỏi đủ, nó sẽ tự làm. Đọc kết quả rồi nhắn tiếp để sửa nếu cần.

4. Thử ngay: dùng mẫu trên cho một việc bạn đang lăn tăn tuần này, ví dụ kế hoạch họp đầu tháng hoặc bài thuyết trình cho khách.

## Mẹo nhỏ

- Trả lời ngắn cũng được, vài chữ là đủ, AI sẽ hỏi thêm nếu cần.
- Đang vội thì thêm câu "**hỏi tối đa 5 câu** thôi".
- Việc nhỏ như tin nhắn ngắn thì không cần Grill me, cứ hỏi thẳng là nhanh hơn.
