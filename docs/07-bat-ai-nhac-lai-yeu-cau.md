---
title: Bắt AI nhắc lại yêu cầu
bai: 7
khoa: lam-viec
desc: Bạn biết cách bảo AI kể lại yêu cầu bằng lời của nó, để sửa chỗ hiểu sai trước khi nó bắt tay làm.
date: 2026-12-08
---

# Bắt AI nhắc lại yêu cầu

## Là gì?

Trước khi làm, bạn bảo AI nhắc lại bằng lời của nó: bạn cần gì, cho ai, kết quả trông thế nào. Đọc lại là thấy ngay nó hiểu đúng hay sai. Giống gọi món ở quán: nhân viên đọc lại "2 phở bò, 1 không hành" để bạn sửa trước khi bếp nấu.

## Khái niệm chính

**Nhắc lại.** AI kể lại yêu cầu của bạn bằng lời của nó, chưa làm gì cả. *Ví dụ:* "Bạn cần báo giá in 500 tờ rơi, gửi chị Lan bên công ty ABC, dạng bảng."

**Xác nhận.** Bạn đọc, thấy đúng thì gõ "Đúng rồi, làm đi". Sai chỗ nào thì sửa chỗ đó. *Ví dụ:* "Sai rồi, là 1.000 tờ chứ không phải 500."

**Khác Grill me thế nào.** Grill me là AI hỏi bạn, hợp khi bạn chưa nghĩ kỹ. Nhắc lại là AI kể lại cho bạn kiểm tra, hợp khi bạn đã biết rõ mình muốn gì. *Ví dụ:* Đã có sẵn số liệu báo giá thì dùng Nhắc lại cho nhanh.

## Làm thế nào?

1. Viết yêu cầu như bình thường, rồi thêm câu dặn dưới đây vào cuối.

```prompt
Trước khi làm, hãy nhắc lại bằng lời của bạn: tôi cần gì, cho ai, kết quả trông thế nào. Chờ tôi xác nhận rồi mới làm.
```

2. Đọc kỹ phần AI nhắc lại. Tìm chỗ sai về số liệu, người nhận, độ dài, giọng văn.

```ui chatgpt-chat
ask: Soạn email báo giá in 1.000 tờ rơi A5 gửi chị Lan, giá 1.200đ/tờ. Trước khi làm, hãy nhắc lại yêu cầu và chờ tôi xác nhận.
answer: Mình hiểu thế này: bạn cần email báo giá in 1.000 tờ rơi khổ A4, giá 1.200đ/tờ, gửi chị Lan, giọng lịch sự, ngắn gọn. Bạn xác nhận giúp mình nhé?
caption: AI ghi nhầm khổ A4, bạn sửa "khổ A5 nhé" rồi mới cho làm
```

3. Sửa chỗ sai bằng một câu ngắn, ví dụ "Khổ A5 chứ không phải A4, còn lại đúng, làm đi".

4. Thử ngay: lấy một việc bạn biết rõ, như thông báo đổi giờ họp cho cả phòng, thêm câu dặn trên và xem AI nhắc lại có đúng không.

## Mẹo nhỏ

- Lưu 2 câu dặn (Grill me và Nhắc lại) vào **ghi chú** trên điện thoại hoặc máy tính để dán nhanh.
- Việc có nhiều số liệu như báo giá, lịch họp thì càng nên bắt AI nhắc lại.
- AI nhắc lại đúng hết thì chỉ cần gõ "Đúng, làm đi".
