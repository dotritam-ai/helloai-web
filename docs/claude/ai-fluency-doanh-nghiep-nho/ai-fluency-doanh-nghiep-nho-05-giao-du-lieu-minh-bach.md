---
title: Đưa thông tin cho AI sao cho an toàn
bai: 5
academy: claude
khoa: ai-fluency-doanh-nghiep-nho
desc: Bạn biết chọn thông tin nào được đưa cho AI, cách che thông tin riêng trong một tài liệu, và cách nói thật về phần việc AI đã góp.
date: 2026-12-04
---

# Đưa thông tin cho AI sao cho an toàn

Bạn định dán bảng lịch hẹn của khách vào AI để nhờ phân tích. Trong đó có tên và số điện thoại. Dán cả vào có sao không? Bài này giúp bạn biết đưa gì, giữ lại gì, và nói thế nào về phần AI đã làm.

## Ba câu hỏi trước khi dán bất cứ thứ gì

Hai năng lực dùng ở đây là **Giao việc** (Delegation, quyết định đưa gì cho AI) lúc đầu và **Chịu trách nhiệm** (Diligence, đứng tên cho kết quả) lúc cuối. Bài 2 gọi cặp này là vòng ngoài.

Trước khi dán một tài liệu vào AI, hãy dừng lại ba giây và hỏi:

1. Việc này có đáng giao cho AI không?
2. Công cụ nào hợp với việc này?
3. AI cần biết những gì để làm, và những gì không cần biết?

Câu thứ ba hay bị bỏ qua nhất. Người ta thường dán cả tệp cho nhanh.

## Mỗi công cụ giữ dữ liệu một cách khác nhau

Các công cụ AI không xử lý thông tin bạn nhập theo cùng một cách. Có công cụ có thể dùng nội dung bạn gõ để huấn luyện các phiên bản sau. Vì vậy:

- **Đọc chính sách dữ liệu.** Đây là trang công cụ đó nói rõ họ làm gì với nội dung của bạn. Thường nằm ở phần cài đặt hoặc quyền riêng tư.
- **Dữ liệu càng nhạy cảm, cài đặt càng chặt.** Bài đăng quảng cáo thì thoải mái. Danh sách khách hàng thì khác hẳn.
- **Lỡ dán quá tay thì xử lý ngay.** Xoá cuộc trò chuyện đó, và nếu công cụ cho phép, gửi yêu cầu xoá dữ liệu.

## Che tên thật trước khi gửi

Phần lớn trường hợp, AI không cần tên thật để giúp bạn. Hãy làm một bản sao "sạch" của tài liệu. Việc này gọi là ẩn danh.

Ví dụ: một spa muốn hiểu vì sao khách ít quay lại. Chủ spa có bảng lịch hẹn ba tháng, trong đó có tên, số điện thoại và ghi chú về da của từng khách. Trước khi nhờ AI, chị làm ba việc:

- Đổi tên khách thành "Khách 1", "Khách 2".
- Xoá cột số điện thoại và ghi chú sức khoẻ.
- Chỉ giữ ngày hẹn, loại dịch vụ và khoảng giá.

AI vẫn tìm ra được quy luật, ví dụ nhóm dịch vụ nào khách hay quay lại. Không thông tin riêng tư nào của khách rời khỏi spa.

```ui claude-chat
ask: Đây là lịch hẹn 3 tháng của spa, tên khách đã đổi thành Khách 1, Khách 2. Nhóm dịch vụ nào khách hay quay lại nhất?
file: lich-hen-an-danh.xlsx
answer: Khách làm chăm sóc da mặt quay lại nhiều nhất: 41 trên 63 khách đặt lần hai trong 6 tuần. Gội dưỡng sinh có tỷ lệ quay lại thấp nhất, chỉ khoảng 1 trên 5 khách.
caption: Bảng đã che tên và số điện thoại, AI vẫn tìm ra quy luật.
```

## Soát lại, nói thật, đứng tên

Chịu trách nhiệm gồm ba việc nhỏ:

- **Soát lại.** So kết quả của AI với điều bạn đã biết về tiệm mình. Mẹo: trước khi hỏi, viết ra hai ba điều bạn đang ngờ. Nếu AI nói ngược hẳn, hãy dò kỹ trước khi tin.
- **Nói thật.** Khi AI góp phần đáng kể, hãy cho người liên quan biết, kể cả khách hàng nếu điều đó quan trọng với họ.
- **Đứng tên.** Bản cuối là của bạn. Sai thì bạn sửa, không đổ cho máy.

Cách nào làm tốt, hãy ghi lại để lần sau lặp lại được, thay vì mỗi lần lại thử may rủi.

## Thử ngay

Chọn một tài liệu thật mà bạn đã hiểu rõ, ví dụ báo cáo bán hàng tháng trước. Làm trong 5 phút:

1. Gạch dưới mọi thứ không nên ra khỏi tiệm: tên, số điện thoại, địa chỉ, con số chính xác không cần thiết.
2. Tạo bản sao, thay tên bằng nhãn, xoá thông tin liên lạc.
3. Viết ba dòng trước khi mở AI: mục tiêu của mình là gì, mình đang ngờ điều gì, kết quả thế nào thì dùng được.

Ba dòng đó giúp bạn nói rõ với AI, và cũng là thước đo để chấm câu trả lời của nó.
