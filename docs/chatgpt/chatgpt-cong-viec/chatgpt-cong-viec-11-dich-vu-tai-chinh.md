---
title: Nghề kế toán, bảo hiểm dùng AI thế nào
bai: 11
academy: chatgpt
khoa: chatgpt-cong-viec
desc: Bạn biết những loại việc ChatGPT hỗ trợ trong ngành tài chính, và cách đưa AI vào một văn phòng nhỏ sao cho kiểm tra lại được.
date: 2026-12-04
---

# Nghề kế toán, bảo hiểm dùng AI thế nào

## Ngành này khác ở chỗ nào

Một văn phòng dịch vụ kế toán năm người, một đại lý bảo hiểm, một nhóm tư vấn tài chính cá nhân. Quy mô nhỏ, nhưng làm việc với tiền và hồ sơ của người khác, dưới nhiều quy định.

Ở những nơi như vậy, một câu trả lời nghe hay là chưa đủ. Nó phải rõ ràng, nhất quán giữa các lần, và kiểm tra lại được: ai hỏi cũng chỉ ra được con số đó lấy từ đâu.

**ChatGPT Enterprise.** Phiên bản ChatGPT dành cho doanh nghiệp. Bộ câu lệnh mẫu cho ngành tài chính được soạn cho phiên bản này.

## Năm loại việc AI hỗ trợ

- **Phân tích số liệu và lập mô hình.** Mô hình ở đây là bảng tính toán. AI giúp dựng bảng, thử kịch bản, tìm điểm bất thường.
- **Tìm kiếm và tổng hợp.** Đọc nhiều nguồn rồi gom thành một bản tóm tắt.
- **Đọc hiểu quy định.** Diễn giải một chính sách, một quy định thuế bằng lời dễ hiểu để bạn nắm ý trước khi đọc bản gốc.
- **Soát hợp đồng và hồ sơ.** Tìm các điều khoản đáng chú ý, so hai phiên bản của một tài liệu.
- **Rút dữ liệu.** Lấy số từ tài liệu đưa vào bảng tính, hỗ trợ thao tác trên Excel và phần mềm kế toán.

Mọi mục trên đều là hỗ trợ. Kết luận chuyên môn gửi cho khách vẫn do người có nghề đọc, kiểm và ký.

```ui chatgpt-chat
ask: So bản hợp đồng dịch vụ kế toán mới này với bản cũ, liệt kê các điều khoản đã đổi.
answer: Có 3 điểm đổi: phạt chậm thanh toán tăng từ 0,05% lên 0,1% mỗi ngày; thời hạn báo chấm dứt rút từ 30 còn 15 ngày; phí dịch vụ tính theo quý thay vì theo tháng. Người có nghề nên đọc lại trước khi ký.
file: hop-dong-ban-moi.pdf
caption: AI tìm chỗ khác nhau, còn kết luận gửi khách vẫn do người có nghề kiểm và ký
```

## Bốn chặng để đưa AI vào văn phòng

Các tổ chức tài chính lớn đi theo một trình tự. Văn phòng nhỏ cũng nên theo, ở quy mô nhỏ hơn.

**1. Nền móng.** Thống nhất trước: loại thông tin nào được đưa vào AI, loại nào không. Ai được dùng, dùng tài khoản nào. Đây là chuyện quản trị và bảo mật, phải xong trước khi ai đó dán hồ sơ khách vào ô chat.

**2. Biết dùng.** Cho mọi người học cách hỏi và cách kiểm kết quả.

**3. Danh mục việc.** Liệt kê các việc có thể giao cho AI, rồi chọn vài việc có lợi nhiều mà rủi ro thấp để làm trước.

**4. Làm rồi sửa.** Thử trên ít việc, xem kết quả, chỉnh, rồi mới mở rộng.

## Dùng chung một bộ câu lệnh đã duyệt

Trong ngành này, nên có một bộ câu lệnh dùng chung đã được người có chuyên môn xem qua. Lợi ích là sự nhất quán: hai nhân viên làm cùng một việc sẽ ra kết quả cùng khuôn, và khi có sai sót thì biết sai từ đâu.

## Giới hạn cần nói thẳng

Quy định ở Việt Nam thay đổi thường xuyên, và AI có thể diễn giải theo một văn bản đã hết hiệu lực. Luôn đối chiếu với văn bản gốc đang áp dụng. Thông tin định danh của khách chỉ đưa vào khi quy định của ngành và thỏa thuận với khách cho phép.

## Thử ngay

Chưa cần đụng tới hồ sơ khách. Hãy làm bước nền móng trước: nhờ AI giúp bạn soạn bản quy ước dùng AI cho văn phòng mình.

```prompt
Mình điều hành một [loại hình dịch vụ tài chính] với [số] nhân viên.
Hãy giúp mình soạn bản quy ước nội bộ một trang về việc dùng AI, gồm:
- Loại thông tin được và không được đưa vào AI.
- Việc nào được giao cho AI, việc nào không.
- Ai kiểm tra kết quả trước khi gửi cho khách.
Hãy hỏi mình tối đa 5 câu trước khi viết, để bản quy ước sát với thực tế văn phòng.
Ghi rõ rằng bản này cần được đối chiếu với quy định hiện hành của ngành.
```
