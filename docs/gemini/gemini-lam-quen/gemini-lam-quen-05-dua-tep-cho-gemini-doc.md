---
title: Đưa tệp cho Gemini đọc
bai: 5
academy: gemini
khoa: gemini-lam-quen
desc: Bạn đính kèm được tệp vào cuộc trò chuyện, biết nên hỏi gì về tệp đó và biết kiểm lại những con số quan trọng.
date: 2026-12-05
---

# Đưa tệp cho Gemini đọc

## Khi gõ lại thì quá dài

Bạn có một bảng báo giá 6 trang của nhà cung cấp. Bạn muốn biết điều khoản nào bất lợi. Gõ lại cả 6 trang vào ô chat thì không ai làm nổi.

Cách nhanh hơn: đưa thẳng tệp cho Gemini đọc. Gemini nhận được nhiều loại tệp: văn bản, bảng tính, ảnh, video và nhiều loại khác. Nó đọc rồi trả lời câu hỏi, tóm tắt, hoặc rút ra những điểm đáng chú ý.

## Cách đính kèm trên máy tính

Bạn cần đăng nhập thì mới gửi được tệp.

1. Vào gemini.google.com.
2. Gõ câu hỏi vào ô nhập ở phía dưới.
3. Bấm biểu tượng **Add files** (thêm tệp) trong ô nhập.
4. Chọn **Upload Files** để lấy tệp từ máy. Hoặc chọn **Add from Drive** để lấy tệp đang lưu trên Google Drive, kho lưu trữ trực tuyến của Google.
5. Bấm gửi.

Lấy tệp từ Drive cần thêm một bước: bạn phải cho phép Gemini kết nối với các ứng dụng Google của mình. Lần đầu, Gemini sẽ hỏi bạn có muốn kết nối không. Với tài khoản công ty, việc này do người quản trị bật.

Tên nút ở trên là theo giao diện tiếng Anh. Giao diện tiếng Việt có thể ghi khác một chút.

```ui gemini-chat
ask: Trong báo giá này, thời hạn thanh toán là bao lâu? Chỉ ra nằm ở trang nào.
answer: Thời hạn thanh toán là 30 ngày kể từ ngày giao hàng, ghi ở trang 4, mục 5.2. Lưu ý thêm: trang 5 ghi phạt chậm thanh toán, bạn nên đọc kỹ đoạn này.
file: bao-gia-nha-cung-cap.pdf
caption: Tệp đính kèm hiện ngay trên câu hỏi, mở tệp gốc để kiểm lại trang 4
```

## Hỏi gì với một tệp

Đừng chỉ gửi tệp rồi chờ. Tệp là nguyên liệu, câu hỏi của bạn mới là việc cần làm. Vài cách hỏi hay dùng:

- **Tóm tắt.** *"Tóm tắt hợp đồng thuê mặt bằng này thành 7 ý, ý nào liên quan đến tiền thì ghi rõ con số."*
- **Tìm một điểm cụ thể.** *"Trong báo giá này, thời hạn thanh toán là bao lâu? Chỉ ra nằm ở trang nào."*
- **So sánh.** Gửi hai báo giá cùng lúc và hỏi: *"Hai bên khác nhau ở những điểm nào? Trình bày thành bảng."* Bạn gửi được nhiều tệp trong một lần hỏi, trong giới hạn cho phép.
- **Đọc số liệu.** Gửi bảng tính doanh thu và hỏi món nào bán chạy nhất theo từng tháng. Với bảng tính, Gemini còn vẽ được biểu đồ.

Chị chủ một shop quần áo online gửi tệp ghi lại 200 lời nhận xét của khách và hỏi: *"Khách khen gì nhiều nhất, chê gì nhiều nhất? Mỗi bên 3 ý, kèm một câu trích làm ví dụ."* Việc đọc mất cả buổi tối giờ xong trong vài phút.

```ui gemini-chat
ask: Khách khen gì nhiều nhất, chê gì nhiều nhất? Mỗi bên 3 ý, kèm một câu trích làm ví dụ.
answer: Khen: vải mát, giao nhanh, đóng gói đẹp. Ví dụ: Áo mặc mát, đúng như hình. Chê: cỡ hơi nhỏ, màu khác ảnh, phản hồi tin nhắn chậm. Ví dụ: Áo cỡ M mà mặc như S.
file: nhan-xet-khach.xlsx
caption: Gemini đọc cả tệp 200 lời nhận xét rồi gom lại thành ý chính
```

## Những điều cần biết trước

- **Có giới hạn.** Số tệp mỗi lần gửi, dung lượng mỗi tệp và số lần trò chuyện có kèm tệp đều có mức trần. Mức này tùy theo gói bạn đang dùng. Khi chạm trần, Gemini sẽ báo.
- **Tệp quá lớn thì dễ sót.** Google nói rõ: với tệp rất dài, câu trả lời có thể bỏ qua một số chi tiết. Hãy tách tệp ra, hoặc hỏi từng phần.
- **Đọc sai thì gửi lại.** Nếu Gemini phân tích tệp không đúng, thử đính kèm lại lần nữa.
- **Con số quan trọng phải tự kiểm.** Mở tệp gốc, tìm đúng chỗ đó, xem có khớp không. Nhờ Gemini chỉ ra trang hoặc dòng để bạn kiểm nhanh hơn.
- **Cân nhắc trước khi gửi.** Tệp có thông tin riêng tư của khách hay bí mật kinh doanh thì chưa nên gửi. Bài 8 sẽ nói kỹ.

## Thử ngay

Chọn một tệp không nhạy cảm bạn đang có sẵn: một bảng giá, một bài hướng dẫn, một thực đơn. Đính kèm và gửi:

```prompt
Hãy đọc tệp mình vừa gửi.
1. Tóm tắt nội dung thành 5 ý ngắn.
2. Chỉ ra 2 chỗ viết chưa rõ hoặc dễ gây hiểu lầm cho [khách hàng / nhân viên].
3. Với mỗi ý, ghi rõ nó nằm ở phần nào của tệp.
```

Mở tệp gốc và kiểm thử một ý xem Gemini chỉ có đúng chỗ không.

*Thông tin tính năng theo trang "Attach & analyze files in Gemini Apps" của Trung tâm trợ giúp Gemini, xem ngày 05/12/2026. Tính năng có thể thay đổi.*
