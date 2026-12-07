---
title: AI là gì và nó trả lời ra sao
bai: 1
academy: chatgpt
khoa: nen-tang-ai
desc: Bạn hiểu AI là gì, vì sao nó trả lời trôi chảy mà vẫn có lúc sai, và khi nào nên chọn kiểu trả lời nhanh hay kiểu nghĩ kỹ.
date: 2026-12-04
---

# AI là gì và nó trả lời ra sao

Ai cũng nhắc tới AI, nhưng ít ai giải thích cho dễ hiểu. Nó là gì? Vì sao nó viết trôi chảy mà có lúc vẫn sai? Học xong bài này, bạn kể lại được bằng lời của mình.

## AI đã ở cạnh bạn từ lâu

Bạn mở ứng dụng đặt đồ ăn, nó gợi ý đúng quán bạn hay gọi. Hộp thư tự đẩy thư rác sang một bên. Bàn phím điện thoại đoán chữ bạn sắp gõ.

Đó đều là **AI (trí tuệ nhân tạo)**: phần mềm không được ai viết sẵn từng câu trả lời, mà tự rút ra quy luật sau khi xem rất nhiều dữ liệu. Xem đủ nhiều đơn hàng, nó nhận ra bạn hay ăn gì vào trưa thứ Sáu.

AI là một lĩnh vực rộng. ChatGPT chỉ là một nhánh trong đó, nhánh biết đọc và viết.

## Mô hình: bộ não đã học xong

Bạn sẽ nghe chữ **mô hình** (tiếng Anh là model) rất nhiều. Hiểu đơn giản, mô hình là một hệ thống đã được dạy xong và sẵn sàng làm việc. Giống một thợ làm bánh đã qua học nghề: bạn không thấy quá trình học, bạn chỉ thấy tay nghề.

Loại mô hình đứng sau ChatGPT gọi là **mô hình ngôn ngữ lớn** (large language model, viết tắt LLM). Nó làm một việc nghe rất đơn giản: đoán chữ nào hợp lý nhất để viết tiếp.

Bạn gõ "Kính gửi quý khách, tiệm xin thông báo lịch nghỉ", mô hình đoán chữ tiếp theo nhiều khả năng là "Tết". Rồi chữ sau đó. Rồi chữ sau nữa. Đoán nối đoán thành cả một bức thư.

```ui chatgpt-chat
ask: Viết tiếp giúp mình: Kính gửi quý khách, tiệm xin thông báo lịch nghỉ
answer: Kính gửi quý khách, tiệm xin thông báo lịch nghỉ Tết Nguyên đán từ 28 tháng Chạp đến hết mùng 5. Tiệm mở cửa lại từ mùng 6. Kính chúc quý khách năm mới an khang!
caption: Mỗi chữ hiện ra là một lần mô hình đoán chữ hợp lý nhất để viết tiếp
```

Điều này giải thích hai chuyện cùng lúc:

- **Vì sao nó viết hay.** Nó đã thấy vô số cách con người viết, nên câu chữ rất tự nhiên.
- **Vì sao nó có lúc sai.** Nó không mở sổ ra tra. Nó chọn chữ nghe hợp lý. Một con số nghe hợp lý chưa chắc là con số đúng.

## Hai chặng học của một mô hình

Một mô hình không tự nhiên mà giỏi. Nó đi qua hai chặng.

1. **Pre-training (học nền).** Mô hình đọc một lượng văn bản khổng lồ để nắm ngôn ngữ và kiến thức chung. Giống giai đoạn một người đọc sách, đi học phổ thông.
2. **Post-training (rèn nghề).** Mô hình được chỉnh thêm để trả lời có ích, đúng mực và an toàn hơn. Giống giai đoạn học việc, có người kèm và sửa.

Các hãng liên tục ra mô hình mới. Vì vậy câu trả lời bạn nhận hôm nay có thể khác vài tháng trước. Kiến thức của mô hình cũng dừng ở thời điểm nó học xong, nên chuyện mới xảy ra thì nó có thể chưa biết.

## Trả lời nhanh hay nghĩ kỹ

Trong ChatGPT, bạn sẽ gặp hai kiểu mô hình.

- **Instant.** Kiểu trả lời nhanh. Hợp với việc gọn như viết lại một tin nhắn, đặt tên món mới, dịch một câu.
- **Thinking.** Kiểu suy nghĩ từng bước trước khi trả lời. Chậm hơn, nhưng hợp với việc nhiều tầng như so sánh hai phương án thuê mặt bằng hay rà một bảng chi phí.

Nếu chưa biết chọn gì, hãy để **Auto.** Chế độ này tự chọn kiểu phù hợp với câu hỏi của bạn. Người mới cứ để Auto là đủ.

## Thử ngay

Mở một chat AI bất kỳ và gửi yêu cầu dưới đây. Mục đích là để chính AI cho bạn thấy nó đoán chữ thế nào.

```prompt
Mình mới học về AI. Hãy viết tiếp câu sau theo 3 cách khác nhau:
"Sáng thứ Hai, [tên cửa hàng của bạn] mở cửa và..."
Sau đó giải thích bằng lời đơn giản vì sao bạn chọn được 3 cách viết tiếp đó,
và vì sao cách bạn làm việc có thể dẫn đến thông tin sai.
```

Đọc phần giải thích. Nếu bạn kể lại được cho một người bạn trong ba câu, bạn đã nắm bài này.
