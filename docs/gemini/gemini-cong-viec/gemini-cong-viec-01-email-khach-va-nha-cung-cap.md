---
title: Viết và trả lời email cùng Gemini
bai: 1
academy: gemini
khoa: gemini-cong-viec
desc: Bạn biết nhờ Gemini soạn nháp email cho khách và nhà cung cấp, chỉnh giọng văn, và kiểm tra lại trước khi bấm gửi.
date: 2026-12-05
---

# Viết và trả lời email cùng Gemini

## Email ngốn thời gian ở chỗ nào

Chị Hạnh có một xưởng in nhỏ. Mỗi sáng chị mở hộp thư và gặp đủ loại: khách hỏi giá in hộp bánh, khách phàn nàn giao trễ, nhà cung cấp giấy báo tăng giá. Chị biết mình muốn nói gì. Cái lâu là ngồi viết cho tròn câu, đủ ý, đúng mực.

Đó là phần Gemini làm tốt: bạn đưa ý, nó viết thành thư. Bạn vẫn là người quyết định nói gì và có gửi hay không.

## Hai nơi để nhờ viết

**Help me write trong Gmail.** Đây là nút "giúp tôi viết" nằm ngay trong khung soạn thư. Bạn mở thư mới hoặc bấm trả lời, gõ yêu cầu vào thanh nhập lệnh ở cuối khung soạn, rồi bấm Create (tạo). Gemini viết một bản nháp ngay tại chỗ. Giao diện tiếng Việt có thể ghi tên nút khác đi một chút.

Chưa vừa ý thì bạn gõ thêm một câu, ví dụ "nhắc hạn chót là thứ Sáu". Có sẵn vài nút chỉnh nhanh: Formalize (trang trọng hơn), Friendly (thân thiện hơn), Shorten (ngắn lại). Hai nút Undo và Redo cho bạn đi qua lại giữa các bản nháp.

Tính năng này có hay không là tuỳ gói tài khoản Google của bạn. Với tài khoản công ty, còn tuỳ công ty có bật hay chưa.

**Ứng dụng Gemini.** Không thấy nút đó trong Gmail thì bạn vẫn làm được việc y hệt. Mở gemini.google.com, dán thư của khách vào, nói bạn muốn trả lời thế nào. Xong thì chép bản nháp về Gmail.

```ui gemini-chat
ask: Mình là chủ xưởng in. Dưới đây là thư khách phàn nàn giao hộp bánh trễ. Viết thư xin lỗi, giọng ấm áp, không tự thêm ngày giao mới.
answer: Chào anh, xưởng in thành thật xin lỗi vì đơn hộp bánh đã giao trễ so với hẹn. Xưởng hiểu việc này làm anh lỡ kế hoạch. Xưởng sẽ báo anh ngày giao chính xác trong hôm nay ạ.
caption: Dán thư của khách vào ô chat, nói ý muốn trả lời, rồi chép bản nháp về Gmail
```

## Đưa đủ bốn thứ để thư ra đúng

Một câu "viết thư trả lời khách" sẽ cho ra một lá thư chung chung. Hãy nói thêm:

- **Gửi cho ai.** Khách quen hay khách mới, nhà cung cấp đã làm việc lâu hay mới gặp.
- **Chuyện gì.** Báo giá, xin lỗi, nhắc thanh toán, xin lùi ngày giao.
- **Muốn người nhận làm gì.** Xác nhận đơn, chuyển khoản đặt cọc, gửi lại file thiết kế.
- **Giọng văn.** Lịch sự mà ấm áp, hay ngắn gọn dứt khoát.

Khi trả lời một thư có sẵn, hãy để Gemini nhìn thấy thư đó. Trong Gmail, bạn bấm trả lời rồi mới nhờ viết. Trong ứng dụng Gemini, bạn dán cả thư vào. Có thư gốc trước mặt, nó ít viết sai chi tiết hơn.

```ui gemini-chat
ask: Đây là thư nhà cung cấp giấy báo tăng giá. Viết thư trả lời: đồng ý giá mới, xin giữ giá cũ cho các đơn đã đặt. Giọng lịch sự.
answer: Kính gửi Quý công ty, xưởng in đã nhận thông báo điều chỉnh giá giấy. Xưởng đồng ý áp dụng giá mới, và mong Quý công ty giữ giá cũ cho các đơn đã đặt trước ngày thông báo. Rất mong nhận phản hồi.
caption: Có thư gốc trước mặt, Gemini ít viết sai chi tiết hơn
```

## Ba việc phải tự làm trước khi gửi

**Soát con số và lời hứa.** Giá, ngày giao, số lượng, điều kiện đổi trả. Gemini có thể viết ra một con số nghe rất hợp lý nhưng không phải của bạn. Thư đã gửi là lời cam kết của xưởng, không phải của AI.

**Xem Gemini đã lấy thông tin ở đâu.** Trong Gmail, Help me write có thể tự dùng thông tin từ thư cũ và tệp trong Drive (kho lưu tệp trực tuyến của Google) của bạn để viết cho sát. Bấm Sources (nguồn) để biết nó đã dựa vào thư nào, tệp nào.

**Đọc to một lần.** Nghe có giống bạn nói không. Thư xin lỗi mà quá trơn tru thì khách dễ thấy xa cách. Sửa vài chữ theo cách bạn vẫn xưng hô với khách.

## Thử ngay

Chọn một email bạn đang ngại trả lời. Dán vào ứng dụng Gemini cùng mẫu dưới đây, hoặc gõ phần yêu cầu vào Help me write trong Gmail.

```prompt
Mình là chủ [loại hình kinh doanh]. Dưới đây là email của [khách hàng / nhà cung cấp].
Hãy viết thư trả lời với các ý sau: [ý 1], [ý 2], [ý 3].
Mình muốn người nhận: [việc cần họ làm, trước ngày nào].
Giọng văn: [lịch sự, thân thiện, ngắn gọn...]. Không tự thêm giá hay ngày tháng mà mình chưa nêu.

[dán email vào đây]
```
