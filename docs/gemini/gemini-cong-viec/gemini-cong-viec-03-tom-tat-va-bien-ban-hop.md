---
title: Tóm tắt thư dài và ghi chú cuộc họp
bai: 3
academy: gemini
khoa: gemini-cong-viec
desc: Bạn biết nhờ Gemini rút một chuỗi thư, một tài liệu dài hay ghi chép cuộc họp thành danh sách việc cần làm, có người phụ trách và hạn.
date: 2026-12-05
---

# Tóm tắt thư dài và ghi chú cuộc họp

## Đọc xong vẫn chưa biết phải làm gì

Anh Khoa điều hành một công ty du lịch nhỏ. Đoàn khách đi Hà Giang sắp khởi hành, và chuỗi thư với nhà xe, khách sạn, trưởng đoàn đã dài mấy chục lượt trả lời. Anh đọc hết, nhưng vẫn phải lục lại để biết ai đã chốt gì.

Tóm tắt là việc Gemini làm nhanh. Nhưng thứ bạn cần không phải là một đoạn văn ngắn hơn. Bạn cần biết: đã quyết gì, ai làm gì, khi nào xong.

## Tóm tắt ở đâu

**Ask Gemini trong Gmail.** Đây là nút "hỏi Gemini" ở góc trên bên phải khi bạn mở một thư. Bấm vào, một khung bên cạnh hiện ra. Bạn chọn câu gợi ý hỏi thư này nói về gì, hoặc tự gõ yêu cầu, ví dụ nhờ liệt kê các việc bạn cần làm sau chuỗi thư này. Câu trả lời nằm ngay trong khung bên.

**Help me write trong Google Docs.** Bôi đen phần văn bản dài, bấm nút Help me write ở lề trái, chọn Summarize (tóm tắt). Bạn chọn Insert để đặt bản tóm tắt bên dưới, hoặc Replace để thay phần cũ.

**Take notes for me trong Google Meet.** Đây là tính năng "ghi chú giúp tôi" cho cuộc họp trực tuyến. Khi bật, mọi người trong cuộc họp đều được báo là đang có ghi chú. Sau họp, bạn nhận một tài liệu Google Docs có phần tóm tắt và các việc cần làm. Lưu ý: theo trang trợ giúp của Google, tính năng này mới hỗ trợ cuộc họp nói bằng một số ngôn ngữ như tiếng Anh, tiếng Nhật, tiếng Hàn. Danh sách chưa có tiếng Việt.

Cả ba đều tuỳ gói tài khoản Google của bạn.

**Ứng dụng Gemini.** Cách này ai cũng dùng được. Dán chuỗi thư, đính kèm tài liệu, hoặc dán ghi chép cuộc họp của bạn vào gemini.google.com rồi nhờ tóm tắt. Với họp bằng tiếng Việt, đây là cách chắc nhất: cử một người ghi nhanh các ý, sau đó nhờ Gemini sắp lại.

```ui gemini-chat
ask: Dưới đây là chuỗi thư về đoàn khách đi Hà Giang. Chia ba phần: đã chốt, còn treo, việc cần làm kèm người phụ trách và hạn.
answer: Đã chốt: nhà xe đón đoàn sáng thứ Bảy. Còn treo: khách sạn chưa xác nhận số phòng. Việc cần làm: gửi danh sách khách cho khách sạn, người phụ trách: chưa rõ, hạn: chưa rõ.
caption: Xin ba phần rõ ràng, thiếu thông tin thì Gemini ghi chưa rõ thay vì đoán
```

## Xin danh sách việc, không xin đoạn văn

Câu "tóm tắt giúp mình" thường cho ra vài dòng chung chung. Hãy nói rõ bạn cần ba phần:

- **Đã chốt.** Những điều các bên đã đồng ý.
- **Còn treo.** Những câu hỏi chưa ai trả lời.
- **Việc cần làm.** Mỗi việc ghi kèm người phụ trách và hạn. Thiếu thông tin thì ghi "chưa rõ", không đoán.

Câu cuối rất quan trọng. Nếu không dặn, Gemini có thể gán việc cho một người nghe có vẻ hợp lý, trong khi chưa ai nhận việc đó.

## Kiểm tra trước khi chuyển cho người khác

Bản tóm tắt có thể bỏ sót một ý nhỏ mà lại là ý quyết định, ví dụ nhà xe chỉ giữ giá đến hết tuần. Trước khi gửi danh sách việc vào nhóm, hãy làm hai việc.

Một, đối chiếu từng con số, ngày tháng, tên người với bản gốc. Hai, hỏi thêm: "Có điều kiện, hạn chót hay lời từ chối nào trong bản gốc mà bản tóm tắt chưa nhắc tới không?"

```ui gemini-chat
ask: Có điều kiện, hạn chót hay lời từ chối nào trong bản gốc mà bản tóm tắt chưa nhắc tới không?
answer: Có một điểm bị sót: nhà xe chỉ giữ giá đến hết tuần này. Bạn nên chốt với nhà xe trước cuối tuần để không bị tăng giá.
caption: Hỏi thêm câu này để bắt những ý nhỏ mà quan trọng
```

Với cuộc họp, hãy gửi bản ghi chú cho người dự họp xem lại. Họ nhớ những điều AI không nghe ra.

## Thử ngay

Chọn chuỗi thư dài nhất tuần này, hoặc ghi chép cuộc họp gần nhất. Dán vào ứng dụng Gemini cùng mẫu sau.

```prompt
Dưới đây là [chuỗi email / ghi chép cuộc họp] về [việc gì].
Hãy chia làm ba phần:
1. Đã chốt.
2. Còn treo, chưa ai trả lời.
3. Việc cần làm, dạng bảng: việc, người phụ trách, hạn.
Thông tin nào bản gốc không nói rõ thì ghi "chưa rõ", không tự đoán.

[dán nội dung vào đây]
```
