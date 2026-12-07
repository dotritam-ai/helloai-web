---
title: Dùng Gemini sao cho an toàn
bai: 8
academy: gemini
khoa: gemini-lam-quen
desc: Bạn biết điều gì không nên đưa vào cuộc trò chuyện, xem và xóa lịch sử ở đâu, và kiểm tra gì trước khi làm theo câu trả lời.
date: 2026-12-05
---

# Dùng Gemini sao cho an toàn

Bạn định dán danh sách khách hàng vào Gemini để nhờ soạn tin nhắn. Khoan đã. Những gì bạn gửi sẽ đi đâu, ai đọc được? Bài này giúp bạn biết thứ gì nên giữ lại, và xem, xóa lịch sử ở đâu.

## Điều gì nên để ngoài cuộc trò chuyện

Trước hết, một sự thật ít người để ý. Trang quyền riêng tư của Gemini cho biết: Google lưu lại những gì bạn gửi, gồm cả lời yêu cầu và tệp đính kèm. Một phần các cuộc trò chuyện có thể được người thật đọc để cải thiện dịch vụ. Chính Google dặn: đừng nhập thông tin mật mà bạn không muốn người duyệt nhìn thấy.

Vì vậy, quy tắc đơn giản là: thứ gì bạn không dám đưa cho một người lạ đọc thì đừng dán vào ô chat. Ví dụ:

- Số căn cước, số tài khoản, mật khẩu, mã OTP.
- Danh sách khách hàng có tên và số điện thoại.
- Hồ sơ bệnh án của khách, nếu bạn làm phòng khám hay spa.
- Hợp đồng chưa ký, giá nhập, công thức riêng của quán.

Vẫn cần AI giúp thì hãy **che bớt**. Thay tên khách bằng "Khách A". Thay con số thật bằng số làm tròn. Gemini vẫn giúp được, còn thông tin thật thì ở lại với bạn.

```ui gemini-chat
ask: Soạn tin nhắn nhắc lịch hẹn cho Khách A, 15 giờ thứ Năm, giọng lịch sự.
answer: Chào chị A, spa xin nhắc chị lịch hẹn lúc 15 giờ thứ Năm này. Nếu cần đổi giờ, chị cứ nhắn lại cho spa nhé. Hẹn gặp chị!
caption: Tên thật đã thay bằng Khách A, Gemini vẫn soạn được tin nhắn
```

## Xem và xóa lịch sử ở đâu

**Gemini History.** Nơi ghi lại các cuộc trò chuyện của bạn với Gemini. Với tài khoản cá nhân, bạn là người quản lý nó.

Trên máy tính: vào gemini.google.com, bấm **Settings** (cài đặt) ở phía dưới, chọn **Gemini History**. Tại đây bạn có thể:

- **Xem** những gì đã lưu.
- **Xóa** một mục, một ngày, một khoảng thời gian, hoặc tất cả.
- **Tắt** việc lưu lịch sử.
- **Chọn tự động xóa** sau một khoảng thời gian, hoặc không tự xóa.
- **Chọn** có cho dùng nội dung trò chuyện của bạn để cải thiện AI của Google hay không.

Một chi tiết nên biết: theo Google, kể cả khi bạn tắt lịch sử, cuộc trò chuyện vẫn được giữ với tài khoản thêm một thời gian ngắn để dịch vụ vận hành và để bảo vệ an toàn. Tắt lịch sử không có nghĩa là không còn gì được lưu.

**Temporary chat.** Trò chuyện tạm thời. Nút này nằm cạnh nút New chat. Cuộc trò chuyện kiểu này không hiện trong danh sách trò chuyện gần đây và trong lịch sử của bạn. Nó chỉ có với tài khoản cá nhân.

## Tài khoản công ty thì khác

Nếu bạn đăng nhập Gemini bằng tài khoản do công ty hoặc trường học cấp, luật chơi đổi:

- Lịch sử do **người quản trị** của tổ chức kiểm soát. Bạn có thể không tự đổi được thời gian lưu.
- Dữ liệu có thể được xử lý theo điều khoản riêng dành cho tổ chức, khác với tài khoản cá nhân.

Với chủ doanh nghiệp, có hai việc nên làm. Một: dùng tài khoản công việc cho việc công ty, tài khoản cá nhân cho việc riêng, đừng trộn. Hai: nói rõ với nhân viên loại thông tin nào không được đưa vào AI. Một trang giấy dán ở bàn làm việc là đủ.

## Kiểm tra trước khi làm theo

Google viết thẳng trên trang của mình: Gemini có thể đưa thông tin không chính xác, và bạn không nên dựa vào nó thay cho lời khuyên y tế, pháp lý, tài chính hay chuyên môn khác.

Trước khi làm theo một câu trả lời, tự hỏi ba câu:

1. **Nếu sai thì mất gì?** Sai một câu chúc mừng thì không sao. Sai một điều khoản hợp đồng thì mất tiền.
2. **Mình đã kiểm ở nguồn gốc chưa?** Văn bản luật, hóa đơn, trang chính thức, người có chuyên môn.
3. **Ai chịu trách nhiệm?** Luôn là bạn. Khách hàng không chấp nhận lý do "AI nói thế".

Việc càng hệ trọng thì AI càng chỉ nên dừng ở vai soạn nháp và gợi ý câu hỏi để bạn mang đi hỏi người thật.

## Thử ngay

Dành 5 phút cho hai việc.

Một: mở Settings, vào Gemini History. Xem bạn đang để chế độ nào, rồi chọn chế độ bạn thấy yên tâm.

Hai: nhờ Gemini soạn bản quy tắc cho cửa hàng của bạn.

```prompt
Mình là chủ [loại hình kinh doanh] có [số] nhân viên.
Hãy soạn bản quy tắc dùng AI dài tối đa 8 gạch đầu dòng cho nhân viên.
Nêu rõ: loại thông tin không được đưa vào AI, việc nào được nhờ AI, và việc nào phải có người duyệt trước khi gửi cho khách.
Viết đơn giản, dễ nhớ.
```

Đọc lại, sửa cho hợp với cửa hàng, rồi mới gửi cho mọi người.

*Thông tin theo các trang "Gemini Apps Privacy Hub", "Manage & delete your history in Gemini Apps" và "Use Gemini Apps" của Trung tâm trợ giúp Gemini, xem ngày 05/12/2026. Cài đặt có thể thay đổi.*
