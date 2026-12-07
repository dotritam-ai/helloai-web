---
title: Bốn phần của một lời yêu cầu tốt
bai: 3
academy: gemini
khoa: gemini-lam-quen
desc: Bạn viết được lời yêu cầu có đủ vai, việc, bối cảnh và định dạng để Gemini trả lời sát ý hơn ngay từ lần đầu.
date: 2026-12-05
---

# Bốn phần của một lời yêu cầu tốt

## Vì sao câu trả lời hay bị chung chung

Bạn thuê một nhân viên mới rồi nói: "Viết cho chị cái bài quảng cáo." Bạn ấy sẽ hỏi lại ngay: bán gì, cho ai, đăng ở đâu, dài bao nhiêu?

Gemini không hỏi lại. Nó tự đoán phần còn thiếu. Vì thế câu trả lời hay bị chung chung.

Tài liệu "Prompting guide 101" của Google gợi ý một lời yêu cầu tốt gồm bốn phần: **Persona, Task, Context, Format**. Bài này dùng đúng bốn tên đó. Ví dụ bên dưới là của Hello AI.

## Bốn phần, từng phần một

**Persona.** Vai. Bạn là ai, hoặc bạn muốn Gemini đứng ở vai nào. Ví dụ: "Mình là chủ một spa nhỏ" hoặc "Hãy đóng vai người viết quảng cáo có kinh nghiệm".

**Task.** Việc. Bạn muốn nó làm gì: viết, tóm tắt, so sánh, lên danh sách. Đây là phần không được thiếu. Dùng một động từ rõ ràng.

**Context.** Bối cảnh. Những điều nó cần biết để làm đúng: khách là ai, sản phẩm gì, chuyện gì đang xảy ra.

**Format.** Định dạng. Kết quả trông ra sao: mấy câu, gạch đầu dòng hay bảng, giọng văn thế nào.

Cũng theo tài liệu đó, bạn không cần đủ cả bốn phần trong mọi lần hỏi. Có vài phần đã tốt hơn nhiều so với một câu trống trơn.

## Từ câu mơ hồ đến câu rõ ràng

Chị Hạnh có một spa ở Đà Nẵng. Lần đầu chị gõ:

*"Viết bài khuyến mãi cho spa."*

Kết quả: một bài dài, chữ nghĩa kêu, dùng cho spa nào cũng được.

```ui gemini-chat
ask: Viết bài khuyến mãi cho spa.
answer: Chào đón mùa mới, spa dành tặng quý khách chương trình ưu đãi đặc biệt với hàng loạt dịch vụ chăm sóc sắc đẹp đẳng cấp, mang đến trải nghiệm thư giãn tuyệt vời...
caption: Câu thiếu bối cảnh cho ra bài chung chung, spa nào dùng cũng được
```

Chị viết lại, đủ bốn phần:

- **Persona:** Mình là chủ một spa nhỏ ở Đà Nẵng, khách chủ yếu là nữ nhân viên văn phòng.
- **Task:** Viết một bài đăng Facebook giới thiệu ưu đãi tháng này.
- **Context:** Ưu đãi là giảm giá gói gội đầu dưỡng sinh vào các buổi trưa thứ Hai đến thứ Năm, vì giờ đó spa vắng. Khách hay ngại vì sợ không kịp giờ làm buổi chiều.
- **Format:** Tối đa 80 chữ, giọng nhẹ nhàng, có một câu kêu gọi nhắn tin đặt lịch ở cuối.

Lần này bài viết nói đúng nỗi lo của khách: gội xong vẫn kịp giờ làm. Gemini không giỏi lên. Chỉ là chị đã đưa đủ thông tin.

```ui gemini-chat
ask: Mình có spa ở Đà Nẵng, khách là nữ văn phòng. Viết bài Facebook ưu đãi gội đầu dưỡng sinh trưa thứ Hai đến thứ Năm, tối đa 80 chữ.
answer: Trưa bận vẫn kịp gội đầu dưỡng sinh! Từ thứ Hai đến thứ Năm, spa giảm giá gói gội đầu buổi trưa. Thư giãn nhẹ nhàng, gội xong vẫn kịp giờ làm buổi chiều. Nhắn tin cho spa để đặt lịch nhé!
caption: Đủ bốn phần, bài viết nói đúng nỗi lo của khách: gội xong vẫn kịp giờ làm
```

## Ba lỗi hay gặp

- **Thiếu bối cảnh.** Bạn biết rõ về cửa hàng của mình nên quên rằng Gemini thì không. Cứ kể ra.
- **Nhiều việc trong một câu.** "Viết bài, làm bảng giá, nghĩ tên chương trình" nên tách thành từng lần hỏi.
- **Quên định dạng.** Không nói độ dài thì dễ nhận về cả trang giấy.

Và dù lời yêu cầu tốt đến đâu, bạn vẫn đọc lại kết quả trước khi dùng. Bản cuối cùng là trách nhiệm của bạn.

## Thử ngay

Lấy một việc bạn định nhờ AI hôm nay. Điền vào khuôn dưới đây rồi gửi cho Gemini.

```prompt
Mình là [bạn là ai, kinh doanh gì, ở đâu].
Hãy [việc cần làm, bắt đầu bằng một động từ].
Bối cảnh: [khách là ai, sản phẩm gì, tình huống hiện tại].
Định dạng: [độ dài, kiểu trình bày, giọng văn].
```

Sau đó gửi thử câu chỉ có phần "việc cần làm" trong một cuộc trò chuyện mới. Đặt hai kết quả cạnh nhau và xem khác nhau ở đâu.

*Bốn thuật ngữ Persona, Task, Context, Format lấy từ "Prompting guide 101" của Google Workspace: https://workspace.google.com/resources/ai/writing-effective-prompts/*
