---
title: Làm sao để kết quả tốt hơn
bai: 3
academy: claude
khoa: claude-101
desc: Bạn biết sửa những lỗi hay gặp khi mới dùng AI, biết bốn kỹ năng dùng AI và tự thử xem Claude có đáng tin với việc của mình không.
date: 2026-12-04
---

# Làm sao để kết quả tốt hơn

## Bản đầu là bản nháp

Người mới thường thất vọng vì câu trả lời đầu chưa đúng ý. Người dùng quen thì coi đó là bản nháp. Họ đọc, xem chỗ nào được, chỗ nào chưa, rồi góp ý cụ thể.

"Sửa lại đi" không giúp gì nhiều. "Bỏ đoạn mở đầu, đưa giá lên dòng đầu tiên" thì Claude làm được ngay.

```ui claude-chat
ask: Bỏ đoạn mở đầu, đưa giá lên dòng đầu tiên.
answer: Combo gội dưỡng sinh 45 phút: 199k. Áp dụng 11h–14h, từ thứ Hai đến thứ Năm. Nhắn tiệm trước một ngày để được giữ chỗ nhé.
caption: Góp ý cụ thể chỗ cần đổi, Claude sửa đúng chỗ đó ngay.
```

Nếu cuộc trò chuyện đã đi lạc quá xa, mở cuộc trò chuyện mới với lời yêu cầu rõ hơn thường nhanh hơn là cố kéo lại.

## Bốn chỗ hay vấp và cách gỡ

- **Trả lời chung chung.** Bạn chưa kể đủ hoàn cảnh. Thêm vào: khách là ai, chuyện gì đã xảy ra, bạn muốn đạt điều gì.
- **Quá dài hoặc quá ngắn.** Claude đang đoán. Nói thẳng con số: "ba câu", "dưới 100 chữ", "viết kỹ, dài cũng được".
- **Sai hình thức hoặc sai giọng.** Tả bằng lời không bằng đưa mẫu. Dán một bài bạn từng viết và bảo: "viết theo kiểu này".
- **Nói chắc nịch mà sai.** AI đôi khi bịa ra thông tin nghe rất hợp lý. Với việc hệ trọng như số liệu thuế, điều khoản hợp đồng, liều thuốc, bạn phải tự kiểm tra, và nên yêu cầu nó ghi nguồn.

## Bốn kỹ năng để dùng AI cho đúng

Dùng AI giỏi không chỉ là biết bấm nút nào, mà là có óc phán đoán để dùng cho đúng. Tiếng Anh gọi là **AI Fluency**, nghĩa là thành thạo AI. Hai giáo sư Rick Dakan và Joseph Feller gom việc này thành bốn kỹ năng, gọi là khung 4D vì tên tiếng Anh của cả bốn đều bắt đầu bằng chữ D:

1. **Delegation (giao việc).** Việc nào để AI làm, việc nào bạn giữ.
2. **Description (mô tả).** Nói cho AI hiểu bạn cần gì. Bài 2 chính là kỹ năng này.
3. **Discernment (thẩm định).** Đọc kết quả bằng con mắt khó tính.
4. **Diligence (trách nhiệm).** Dùng AI tử tế, minh bạch, và chịu trách nhiệm về thứ bạn gửi đi.

## Thử trên việc bạn đã biết đáp án

Làm sao biết Claude có giỏi đúng việc của bạn? Người trong nghề gọi cách kiểm tra này là **eval** (viết tắt của evaluation, nghĩa là đánh giá). Nghe to tát nhưng làm rất đơn giản.

Anh chủ xưởng in vẫn tự tay tính báo giá cho đơn in hộp giấy. Anh lấy năm đơn tháng trước, những đơn anh đã tính xong và biết chắc con số đúng. Anh đưa cho Claude thông tin đầu vào của từng đơn, nhờ nó tính, rồi so với kết quả của mình.

```ui claude-chat
ask: Đơn 500 hộp kraft 20x20cm, in 1 màu. Giấy 2.100đ/hộp, in 600đ/hộp, bế dán 400đ/hộp. Tính báo giá, ghi rõ từng bước.
answer: Bước 1, giấy: 500 × 2.100đ = 1.050.000đ. Bước 2, in: 500 × 600đ = 300.000đ. Bước 3, bế dán: 500 × 400đ = 200.000đ. Tổng: 1.550.000đ. Mình chưa có phí cán màng, bạn cho thêm nhé.
caption: So từng bước với cách bạn tự tính, chỗ lệch cho biết phải kiểm lại đâu.
```

Chỗ nào lệch, anh xem lý do. Có khi Claude thiếu thông tin, ví dụ chưa biết phí cán màng. Lần sau anh ghi thêm vào lời yêu cầu. Có khi nó sai hẳn ở một bước, và anh biết bước đó mình phải tự làm.

Sau vài lượt, anh có câu trả lời dựa trên bằng chứng: việc này giao được tới đâu, cần kiểm lại chỗ nào.

## Thử ngay

Tìm một việc bạn đã làm xong tuần trước và biết kết quả đúng: một báo giá, một email trả lời khiếu nại, một bảng chia ca. Đưa đầu vào cho AI và so sánh.

```prompt
Đây là thông tin đầu vào của một việc mình đã tự làm xong: [dán thông tin].
Hãy làm việc này: [mô tả việc].
Ghi rõ từng bước bạn làm để mình so với cách của mình.
```

Ghi lại một điều AI làm tốt và một điều bạn sẽ phải tự kiểm tra.
