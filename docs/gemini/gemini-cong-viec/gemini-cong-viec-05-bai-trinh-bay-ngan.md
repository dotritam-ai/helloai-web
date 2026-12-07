---
title: Làm bài trình bày ngắn trong Google Slides
bai: 5
academy: gemini
khoa: gemini-cong-viec
desc: Bạn biết nhờ Gemini dựng từng trang chiếu, viết lại chữ cho gọn và tạo hình minh hoạ cho một bài trình bày ngắn.
date: 2026-12-05
---

# Làm bài trình bày ngắn trong Google Slides

## Năm trang là đủ

Bác sĩ Minh có một phòng khám nha khoa. Tuần sau anh đến một trường mầm non nói chuyện với phụ huynh về chăm sóc răng cho trẻ. Anh rành chuyên môn, nhưng làm trang chiếu thì ngại: chọn chữ, tìm hình, căn lề.

Một bài nói ngắn chỉ cần vài trang: mở đầu, ba ý chính, lời kết. Gemini giúp bạn dựng nhanh từng trang. Phần nội dung chuyên môn vẫn là của bạn.

## Dựng trang chiếu bằng lời

**Ask Gemini trong Google Slides.** Google Slides là công cụ làm trang chiếu của Google. Nút "hỏi Gemini" nằm ở góc trên bên phải. Bấm vào, một khung trò chuyện mở ra bên cạnh bài trình bày. Ngoài ra, trên thanh công cụ có nút Help me create a slide (giúp tôi tạo một trang chiếu).

Bạn tả trang mình cần, mỗi lần một trang. Ví dụ: "Tạo một trang về ba thói quen làm hỏng răng sữa, mỗi thói quen một dòng ngắn, cho phụ huynh đọc." Trang mới dùng đúng bộ màu và kiểu chữ của bài bạn đang mở. Bấm Insert (chèn) để nhận, Retry (thử lại) để xem bản khác.

Nếu bạn đã có dàn ý trong một tài liệu trên Drive, hãy gõ ký tự @ kèm tên tệp ngay trong câu yêu cầu. Gemini sẽ dựa vào tệp đó để viết. Bấm Sources (nguồn) dưới câu trả lời để xem nó đã dùng tệp nào.

## Thêm hình minh hoạ

**Help me create an image.** Đây là mục "giúp tôi tạo hình ảnh", nằm trong menu Insert, phần Image. Một khung mở ra bên phải. Bạn tả hình, có thể chọn thêm một phong cách ở mục Add a style, rồi bấm Create (tạo). Gemini đưa ra vài hình. Chọn hình ưng ý rồi bấm Insert.

Tả hình càng rõ càng tốt: vật gì, ở đâu, nhìn gần hay xa, nền thế nào. "Một em bé đang đánh răng" sẽ kém hơn "Tranh vẽ màu nước, một bé gái đứng trên ghế nhỏ trước bồn rửa mặt, đang đánh răng, nền sáng".

Hai điều cần biết. Hình tạo ra ở đây chỉ để dùng trong Google Slides. Và hình có thể không giống thực tế, nên đừng dùng nó để minh hoạ kết quả điều trị hay sản phẩm thật.

## Gọt chữ cho vừa trang

Trang chiếu nhiều chữ thì không ai đọc. Bạn có thể nhờ Gemini rút ngắn hoặc viết lại phần chữ trên trang. Với ô tiêu đề còn trống, có gợi ý Write a title (viết tiêu đề). Với ô nội dung, có Help me write.

Một mẹo: sau khi xong cả bài, hãy nhờ Gemini tóm tắt bài trình bày trong vài câu. Nếu bản tóm tắt không khớp với điều bạn định nói, bài đang lạc ý ở đâu đó.

Giống bảng tính, cuộc trò chuyện trong khung bên sẽ mất khi bạn tải lại trang. Thứ gì ưng thì chèn vào bài ngay.

## Khi tài khoản chưa có Gemini trong Slides

Các tính năng trên cần một gói Google Workspace hoặc Google AI phù hợp, tức là tuỳ gói tài khoản Google của bạn. Chưa có thì mở ứng dụng Gemini, nhờ viết dàn ý từng trang: tiêu đề, ba dòng nội dung, gợi ý hình. Sau đó bạn chép vào Slides. Chậm hơn một chút, kết quả vẫn dùng tốt.

```ui gemini-chat
ask: Viết dàn ý một trang chiếu về ba thói quen làm hỏng răng sữa, cho phụ huynh mầm non: tiêu đề, ba dòng nội dung, gợi ý hình.
answer: Tiêu đề: Ba thói quen làm hỏng răng sữa. Nội dung: 1. Ngậm bình sữa khi ngủ. 2. Ăn vặt đồ ngọt cả ngày. 3. Bỏ đánh răng buổi tối. Hình gợi ý: tranh màu nước, một bé đang đánh răng.
caption: Chưa có Gemini trong Slides thì nhờ dàn ý từng trang rồi chép vào Slides
```

## Thử ngay

Nghĩ tới một bài nói ngắn bạn sắp cần: giới thiệu dịch vụ, hướng dẫn nhân viên mới, báo cáo tháng. Gửi mẫu sau trong Gemini.

```prompt
Mình cần bài trình bày [số trang] trang về [chủ đề] cho [người nghe].
Mục đích: sau khi nghe, họ sẽ [điều bạn muốn họ làm hoặc nhớ].
Với mỗi trang, hãy cho mình: tiêu đề, tối đa ba dòng ngắn, và mô tả một hình minh hoạ phù hợp.
Giọng văn: [gần gũi, dễ hiểu...].
```
