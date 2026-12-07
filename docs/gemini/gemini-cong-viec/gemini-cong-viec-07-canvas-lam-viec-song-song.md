---
title: Sửa từng đoạn ngay trên trang với Canvas
bai: 7
academy: gemini
khoa: gemini-cong-viec
desc: Bạn biết mở Canvas trong ứng dụng Gemini để soạn một tài liệu hoặc một công cụ nhỏ, sửa từng đoạn tại chỗ và xuất sang Google Docs.
date: 2026-12-05
---

# Sửa từng đoạn ngay trên trang với Canvas

## Khi câu trả lời cứ trôi mất

Chị Ngân có một homestay ở Đà Lạt. Chị nhờ Gemini viết bản hướng dẫn nhận phòng cho khách. Bản đầu khá ổn. Chị xin sửa đoạn giờ giấc, Gemini viết lại cả bài. Xin thêm mục gửi xe, lại ra một bài mới. Sau năm lượt, chị phải kéo ngược lên để tìm bản nào là bản đúng.

Canvas sinh ra để giải quyết chuyện đó. Hết bài này, bạn sửa được đúng đoạn cần sửa, phần còn lại giữ nguyên.

## Canvas là gì

**Canvas.** Đây là một trang làm việc mở ra bên cạnh cuộc trò chuyện trong ứng dụng Gemini. Bên này bạn nói, bên kia là tài liệu. Mỗi lần bạn yêu cầu, Gemini sửa ngay trên tài liệu đó, không viết ra một bài mới.

Để mở, bạn vào gemini.google.com, tìm Canvas trong menu công cụ ngay dưới ô nhập, chọn nó, rồi gõ yêu cầu như thường. Bạn cần đăng nhập tài khoản Google. Muốn kết quả ở một dạng cụ thể thì nói rõ trong yêu cầu.

```ui gemini-chat
ask: Soạn bản hướng dẫn nhận phòng cho khách homestay ở Đà Lạt, có mục giờ nhận trả phòng và gửi xe.
answer: Mình đã soạn bản hướng dẫn nhận phòng trong Canvas, gồm hai mục: giờ nhận và trả phòng, chỗ gửi xe. Thông tin bạn chưa đưa, mình để [trong ngoặc vuông] để bạn tự điền.
caption: Chọn Canvas trong menu công cụ dưới ô nhập trước khi gửi yêu cầu
```

Canvas nằm trong ứng dụng Gemini, nên bạn không cần Gemini trong Docs hay Gmail mới dùng được.

## Sửa tài liệu ngay tại chỗ

Trong Canvas, bạn có ba cách sửa.

**Gõ thẳng vào trang.** Sai một chữ, đổi một con số, bạn tự sửa như trong mọi trình soạn thảo. Có đủ in đậm, in nghiêng, tiêu đề, gạch đầu dòng.

**Bôi đen rồi nhờ.** Chọn đúng một đoạn, gõ yêu cầu cho riêng đoạn đó: "Viết đoạn này ngắn lại, thêm số điện thoại lễ tân." Phần còn lại giữ nguyên. Bạn cũng có thể bấm Suggest edits để Gemini tự đề xuất chỗ nên sửa.

**Nút chỉnh nhanh.** Change length (đổi độ dài) và Change tone (đổi giọng văn, từ thân mật tới trang trọng).

Lỡ sửa hỏng thì không sao. Phía trên trang có nút quay về phiên bản trước và đi tới phiên bản sau.

## Không chỉ là văn bản

Canvas còn tạo được một công cụ nhỏ chạy ngay trên trang. Chị Ngân thử: "Làm một công cụ tính tiền phòng. Nhập số đêm, số khách, có ăn sáng hay không, ra tổng tiền." Gemini viết phần mã, tức là các dòng lệnh cho máy tính, và hiện luôn công cụ để chị bấm thử. Chị không cần đọc mã. Muốn đổi gì thì nói bằng lời: "Thêm ô phụ thu cuối tuần."

Từ một tài liệu trong Canvas, menu Create (tạo) còn cho bạn chuyển nội dung sang dạng khác, như bộ câu hỏi trắc nghiệm, hình tóm tắt thông tin, trang web hay bài trình chiếu. Bản hướng dẫn nhận phòng có thể thành một trang web nhỏ để gửi khách.

## Mang kết quả ra ngoài

Ở góc trên bên phải có mục Share & export (chia sẻ và xuất). Với văn bản, bạn chọn Export to Docs để chuyển sang Google Docs, hoặc chép toàn bộ nội dung. Bạn cũng có thể tạo một đường liên kết để gửi người khác xem.

Cẩn thận với công cụ nhỏ. Khi bạn chia sẻ nó bằng liên kết công khai, ai có liên kết cũng xem và sửa được dữ liệu gắn với công cụ đó. Đừng để thông tin khách hàng trong một công cụ đã chia sẻ.

Và như mọi lần: công cụ tính tiền do AI viết có thể tính sai. Hãy thử vài trường hợp bạn đã biết đáp số trước khi dùng thật.

## Thử ngay

Mở ứng dụng Gemini, chọn Canvas, và gửi mẫu sau. Khi có bản nháp, hãy bôi đen một đoạn và nhờ sửa riêng đoạn đó.

```prompt
Soạn [bản hướng dẫn / quy trình / bảng câu hỏi thường gặp] cho [loại hình kinh doanh].
Người đọc: [khách hàng / nhân viên mới].
Các mục cần có: [mục 1], [mục 2], [mục 3].
Viết ngắn, dễ hiểu, mỗi mục không quá vài dòng. Thông tin mình chưa đưa thì để [trong ngoặc vuông].
```
