---
title: Vì sao AI lúc thông minh, lúc ngớ ngẩn?
bai: 4
khoa: hieu-ai
desc: Hiểu vì sao cùng một AI có lúc trả lời rất hay, có lúc rất chung chung, và biết cách lấy được câu trả lời tốt.
date: 2026-12-08
---

# Vì sao AI lúc thông minh, lúc ngớ ngẩn?

## Là gì?

Cùng một AI, hỏi rõ thì trả lời xuất sắc, hỏi mơ hồ thì trả lời chung chung. Giống như bạn nhờ đồng nghiệp "làm cái báo cáo nhé": người đó sẽ làm đại một bản. Còn nếu bạn nói rõ báo cáo gì, cho ai, hạn khi nào, kết quả khác hẳn. Phần lớn chất lượng câu trả lời nằm ở **cách bạn hỏi**.

## Khái niệm chính

**Thiếu bối cảnh.** AI không biết bạn là ai, làm nghề gì, viết cho ai, nên nó trả lời theo kiểu trung bình cho tất cả mọi người. *Ví dụ:* "viết email chào hàng" cho ra một bản ai dùng cũng được, chẳng hợp với ai.

**Câu hỏi mơ hồ.** Câu hỏi càng ngắn và chung, AI càng phải tự đoán ý bạn. *Ví dụ:* "tóm tắt giúp tôi" mà không nói tóm tắt mấy dòng, để làm gì.

**Chat dài lẫn nhiều việc.** Một cuộc trò chuyện dồn nhiều việc khác nhau sẽ làm AI lẫn lộn. *Ví dụ:* đang viết thư mời họp thì nó chèn cả giá sản phẩm từ việc báo giá trước đó.

**Chọn bản AI nhẹ cho việc khó.** Mỗi AI có bản nhẹ (nhanh, dùng nhiều) và bản mạnh (chậm hơn, suy nghĩ kỹ hơn); việc khó mà dùng bản nhẹ thì dễ hời hợt. *Ví dụ:* phân tích bảng doanh thu 12 tháng bằng bản nhẹ, nó bỏ sót xu hướng quan trọng.

## Làm thế nào?

1. Thêm bối cảnh: bạn là ai, viết cho ai, dài bao nhiêu, giọng thế nào. Thay vì "viết email chào hàng", hãy hỏi như sau.

```ui gemini-chat
ask: Tôi bán văn phòng phẩm. Viết email chào hàng ngắn gửi chị Lan, trưởng phòng hành chính một công ty 50 người. Giọng lịch sự, dưới 120 chữ.
answer: Kính gửi chị Lan, em là Minh bên văn phòng phẩm An Phát. Bên em có gói giao định kỳ hằng tháng cho công ty khoảng 50 người, giảm 10% và giao tận nơi. Chị cho em xin 10 phút để gửi bảng giá nhé.
caption: Có người nhận, quy mô, giọng văn và độ dài, nên email dùng được ngay.
```

2. Mỗi việc một cuộc trò chuyện riêng, đừng dồn nhiều việc vào một chỗ.
3. Việc khó như phân tích số liệu, so sánh hợp đồng, hãy chọn bản AI mạnh hơn hoặc bật chế độ **suy nghĩ** nếu có.
4. Thử ngay: lấy một câu bạn từng hỏi AI mà kết quả dở, viết lại theo mẫu dưới rồi hỏi lại.

```prompt
Tôi là [vị trí], đang cần [việc cụ thể] cho [người đọc].
Yêu cầu: [độ dài], giọng [lịch sự / thân thiện], có [điều bắt buộc phải có].
```

## Mẹo nhỏ

- Kết quả dở thì mở cuộc trò chuyện mới với yêu cầu rõ hơn, thay vì sửa mãi trong cuộc cũ.
- AI có yếu tố **ngẫu nhiên**: cùng một câu hỏi có thể ra hai đáp án khác nhau. Chưa ưng thì bấm tạo lại để có bản khác.
- Đưa một ví dụ mẫu bạn thích, AI sẽ bắt chước khá sát.
