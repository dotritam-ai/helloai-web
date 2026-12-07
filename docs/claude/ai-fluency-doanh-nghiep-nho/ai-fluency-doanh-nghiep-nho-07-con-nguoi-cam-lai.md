---
title: Đặt quy định dùng AI cho cả nhóm
bai: 7
academy: claude
khoa: ai-fluency-doanh-nghiep-nho
desc: Bạn hiểu vai trò người giám sát AI trong tiệm mình và viết được một trang quy định dùng AI cho cả nhóm.
date: 2026-12-04
---

# Đặt quy định dùng AI cho cả nhóm

## Có người bấm duyệt ở cuối là chưa đủ

Tiệm bạn có vài nhân viên, và ai cũng bắt đầu dùng AI, mỗi người một kiểu. Ai trông chừng để máy không làm sai với khách? Bài này nói về vai trò đó, rồi giúp bạn viết một trang quy định cho cả nhóm.

Nguyên tắc chung là luôn có con người nằm trong quy trình. Tiếng Anh gọi là **human in the loop**. Nhiều người hiểu đơn giản là có ai đó bấm nút duyệt ở cuối. Hiểu vậy là thiếu.

Vai trò này gồm hai việc lớn hơn:

- **Chọn bài toán.** Chính bạn quyết định AI được dùng cho việc gì trong tiệm, chứ không để công cụ tự dẫn đường.
- **Giải thích được.** Khi khách hay nhân viên hỏi "AI đang làm gì ở đây", bạn trả lời được bằng lời thường. Nếu không giải thích nổi, tức là bạn chưa thật sự nắm quy trình đó.

## Thời gian tiết kiệm được, đem đi đâu

AI đỡ cho bạn một giờ mỗi ngày. Câu hỏi đáng nghĩ là giờ đó dùng vào đâu.

Ví dụ: một phòng khám nha khoa nhỏ dùng AI soạn tin nhắc lịch và soạn nháp hướng dẫn chăm sóc sau điều trị, bác sĩ đọc lại trước khi gửi. Lễ tân đỡ được khá nhiều thời gian gõ phím. Phòng khám quyết định dùng thời gian đó để gọi điện hỏi thăm bệnh nhân vừa làm thủ thuật lớn.

Máy làm phần lặp lại. Người làm phần quan hệ. Với doanh nghiệp nhỏ, quan hệ với khách chính là thứ khó thay thế nhất.

## Đặt quy ước sớm, khi nhóm còn nhỏ

Nếu bạn không đặt quy ước, mỗi nhân viên sẽ tự dùng AI theo cách riêng. Người dán cả danh sách khách vào. Người gửi thẳng bài AI viết mà không đọc lại.

Một trang giấy là đủ. Trang đó cần ba phần:

1. **Việc được dùng AI.** Ví dụ: soạn nháp bài đăng, tóm tắt ghi chú họp, soạn tin nhắc lịch.
2. **Việc chỉ con người làm.** Ví dụ: trả lời khiếu nại, tư vấn chuyên môn, mọi thứ có thông tin riêng của khách.
3. **Ai chịu trách nhiệm.** Ai duyệt trước khi gửi ra ngoài, và khi có sai sót thì báo cho ai.

Viết ngắn, dùng từ dễ hiểu, dán ở nơi cả nhóm nhìn thấy. Nhân viên biết rõ giới hạn thì yên tâm dùng AI hơn.

```ui claude-chat
ask: Soạn trang quy định dùng AI cho phòng khám nha khoa 5 người, gồm 3 phần: việc được dùng AI, việc chỉ con người làm, ai chịu trách nhiệm.
answer: Mình đã soạn bản nháp một trang ở khung bên phải. Phần 2 ghi rõ thông tin riêng của bệnh nhân không được dán vào AI. Bạn điền tên người duyệt cho đúng nhé.
artifact: Quy định dùng AI · Phòng khám nha khoa
caption: Bản quy định hiện ở khung bên phải, sửa xong in ra dán cho cả nhóm.
```

## Thử quy định bằng tình huống khó

Một quy định chỉ tốt khi nó trả lời được các tình huống thật. Hãy thử nó trước khi áp dụng:

- Nhân viên mới dán số điện thoại khách vào AI để soạn tin. Quy định có nói rõ việc này không được làm không?
- AI soạn sai giá trong báo giá và báo giá đã gửi đi. Ai nhận, ai sửa?
- Khách hỏi thẳng "tin nhắn này do máy viết à". Nhân viên trả lời thế nào?

Chỗ nào quy định chưa trả lời được, bổ sung chỗ đó.

```ui claude-chat
ask: Khách hỏi thẳng: tin nhắn này do máy viết à? Gợi ý cho nhân viên một câu trả lời thật thà.
answer: Gợi ý: “Dạ, phòng khám có dùng công cụ AI hỗ trợ soạn tin, bác sĩ đã đọc lại trước khi gửi ạ. Anh chị cần hỏi thêm gì, em xin trả lời trực tiếp.”
caption: Quy định tốt phải trả lời được cả những câu hỏi khó như thế này.
```

## Thử ngay

Lấy danh sách ba rổ việc ở bài 6. Dán câu sau vào AI để có bản nháp đầu tiên:

```prompt
Mình là chủ [loại hình kinh doanh] có [số người] nhân viên.
Hãy soạn một trang quy định dùng AI cho nhóm, gồm 3 phần: việc được dùng AI, việc chỉ con người làm, ai chịu trách nhiệm.
Việc mình cho phép AI làm: [liệt kê]
Việc mình muốn giữ cho con người: [liệt kê]
Viết ngắn, từ ngữ dễ hiểu. Cuối cùng, nêu 3 tình huống khó mà quy định này có thể chưa xử lý được.
```

Đọc ba tình huống AI nêu, tự quyết cách xử lý, rồi sửa bản nháp.
