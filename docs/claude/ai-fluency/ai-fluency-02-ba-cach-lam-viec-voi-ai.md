---
title: Ba cách làm việc cùng AI
bai: 2
academy: claude
khoa: ai-fluency
desc: Bạn phân biệt được ba kiểu làm việc với AI là sai việc, cùng nghĩ và giao quyền, rồi chọn đúng kiểu cho từng việc.
date: 2026-12-04
---

# Ba cách làm việc cùng AI

## Vì sao phải học cách dùng

Hai chủ shop quần áo cùng dùng một công cụ AI. Người thứ nhất gõ "viết bài bán váy", nhận một đoạn văn nhạt, rồi kết luận AI vô dụng. Người thứ hai kể rõ khách của mình là ai, váy có gì đặc biệt, đọc lại bản nháp, sửa hai lần, và có bài đăng dùng được.

Cùng một công cụ, kết quả khác xa nhau. Khoảng cách nằm ở người dùng. AI giờ đã có mặt trong viết lách, tính toán, chăm sóc khách. Ai dùng khéo thì nhẹ việc. Ai dùng ẩu thì có thể gửi nhầm thông tin sai cho khách mà không biết.

Vì vậy thành thạo AI gồm bốn thứ đi cùng nhau: tay nghề thực hành, hiểu biết về cách AI vận hành, óc phán đoán, và tinh thần trách nhiệm. Thiếu một thứ là dễ vấp.

## Kiểu 1: sai việc

**Automation.** Tạm gọi là tự động hóa: bạn giao một việc rõ ràng, AI làm, bạn nhận kết quả.

Ví dụ: bạn dán 30 tin nhắn của khách vào và nhờ AI xếp thành ba nhóm là hỏi giá, hỏi size, khiếu nại. Việc có đầu có cuối, bạn biết chính xác mình muốn gì.

```ui claude-chat
ask: Xếp 30 tin nhắn khách dưới đây thành 3 nhóm: hỏi giá, hỏi size, khiếu nại. Mỗi nhóm ghi số lượng.
answer: Hỏi giá: 14 tin. Hỏi size: 11 tin. Khiếu nại: 5 tin, chủ yếu về giao chậm và sai màu. Bạn muốn mình soạn sẵn câu trả lời mẫu cho từng nhóm không?
caption: Kiểu sai việc: việc rõ ràng, có đầu có cuối, dễ kiểm tra.
```

## Kiểu 2: cùng nghĩ

**Augmentation.** Tạm gọi là cộng tác: bạn và AI cùng suy nghĩ, qua lại nhiều lượt, mỗi bên góp một phần.

Ví dụ: bạn đang phân vân có nên mở thêm chi nhánh. Bạn kể tình hình, AI hỏi lại, nêu vài góc nhìn bạn chưa tính tới, bạn phản biện. Quyết định cuối vẫn là của bạn, nhưng bạn nghĩ được rộng hơn khi có người cùng bàn.

```ui claude-chat
ask: Mình phân vân có nên mở thêm chi nhánh. Đừng trả lời ngay, hãy hỏi mình 3 câu trước.
answer: Được, mình hỏi trước nhé. 1. Tiệm hiện tại đã có lãi đều mấy tháng liền? 2. Ai sẽ trông chi nhánh mới khi bạn ở tiệm cũ? 3. Khu định mở đã có khách quen của bạn chưa?
caption: Kiểu cùng nghĩ: AI hỏi lại để bạn nghĩ rộng hơn, quyết định vẫn là của bạn.
```

## Kiểu 3: giao quyền

**Agency.** Tạm gọi là ủy quyền: bạn dặn trước cách làm và giới hạn, rồi AI tự hành động thay bạn, kể cả khi bạn không ngồi đó.

Ví dụ: bạn thiết lập một trợ lý trả lời câu hỏi thường gặp của khách theo đúng bảng giá và chính sách đổi trả bạn đã soạn. Bạn không duyệt từng câu. Vì thế phần dặn dò ban đầu phải rất kỹ.

## Chọn kiểu nào

Không kiểu nào hơn kiểu nào. Mỗi việc hợp một kiểu, và một việc lớn thường dùng cả ba.

| Việc của bạn | Kiểu hợp |
|---|---|
| Rõ ràng, lặp lại, dễ kiểm tra | Sai việc |
| Cần ý tưởng, cần cân nhắc | Cùng nghĩ |
| Diễn ra khi bạn vắng mặt | Giao quyền |

Một điều cần nhớ: càng giao nhiều quyền, bạn càng phải chuẩn bị kỹ và kiểm tra đều. Dù ở kiểu nào, người chịu trách nhiệm cuối cùng vẫn là bạn.

## Thử ngay

Viết ra ba việc bạn làm trong tuần này. Ghi bên cạnh mỗi việc một chữ: "sai việc", "cùng nghĩ" hoặc "giao quyền". Rồi chọn việc "cùng nghĩ" và gửi cho AI:

```prompt
Mình là chủ [loại hình kinh doanh]. Mình đang cân nhắc [việc đang phân vân].
Đừng trả lời ngay. Hãy hỏi mình 3 câu để hiểu tình hình, rồi nêu 2 góc nhìn mình có thể chưa nghĩ tới.
```
