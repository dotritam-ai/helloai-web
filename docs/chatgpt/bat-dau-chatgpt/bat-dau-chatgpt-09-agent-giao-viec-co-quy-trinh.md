---
title: Giao hẳn một việc lặp lại cho Agent
bai: 9
academy: chatgpt
khoa: bat-dau-chatgpt
desc: Bạn hiểu agent, kiểu AI tự chạy một việc theo lịch, gồm những phần nào, nhận ra việc nào hợp để giao và phác được một agent trên giấy.
date: 2026-12-04
---

# Giao hẳn một việc lặp lại cho Agent

## Từ trả lời sang tự chạy

Sáng nào bạn cũng mở ChatGPT, dán bảng đơn hôm qua và gõ lại đúng một lời nhờ. Có cách nào để việc đó tự chạy không? Học xong bài này, bạn hiểu agent là gì và phác được một agent trên giấy.

Đến giờ, mọi thứ trong khóa này đều bắt đầu khi bạn gõ một câu. Agent thì khác: bạn thiết kế một lần, rồi nó tự chạy mỗi khi đến lượt.

**Agent.** Một hệ thống thực hiện một nhiệm vụ nhờ ba thứ: một tín hiệu khởi động, một quy trình để làm theo, và những công cụ nó được phép dùng. Trong ChatGPT, tính năng này có tên **Workspace agents.** Tức là agent dùng trong không gian làm việc của một nhóm hay một công ty.

Agent hợp với việc lặp lại, có cấu trúc rõ, gắn với lịch hoặc sự kiện, và cần đụng tới công cụ. Việc cần bàn qua bàn lại, nghĩ ý tưởng tự do thì chat thường vẫn hợp hơn.

## Bốn phần của một agent

Lấy ví dụ một chuỗi ba tiệm giặt ủi. Mỗi sáng anh chủ muốn có bản tóm tắt tình hình hôm qua.

| Phần | Nghĩa là gì | Với tiệm giặt ủi |
|---|---|---|
| **Trigger** (tín hiệu khởi động) | Cái gì làm agent bắt đầu: theo lịch, hoặc có người bấm chạy | 7 giờ sáng mỗi ngày |
| **Quy trình và skills** | Các bước nó làm theo. Skills là quy trình lưu sẵn, bài trước đã nói | Đọc bảng đơn của ba tiệm, tìm đơn trễ hẹn, viết tóm tắt 5 dòng |
| **Công cụ** | Những hệ thống được duyệt cho nó kết nối | Bảng tính đơn hàng dùng chung, nhóm chat của quản lý |
| **Kiểm soát** | Nó được làm gì, lúc nào phải dừng lại hỏi người | Chỉ đọc và báo cáo. Không tự nhắn cho khách |

Phần thứ tư là phần hay bị bỏ quên. Agent dùng mô hình AI (bộ máy đứng sau ChatGPT) để hiểu tình huống và tự quyết trong khuôn khổ bạn đặt ra, nên nó không chạy cứng nhắc như một công thức trong bảng tính. Vì vậy cần ghi rõ: việc nhạy cảm phải có người duyệt trước.

## Năm kiểu việc hay giao cho agent

- **Tóm tắt định kỳ.** Gom thông tin từ nhiều nơi, rút ý chính, gửi cho người cần đọc.
- **Phân loại và chuyển tiếp.** Xếp các yêu cầu gửi đến theo loại và mức gấp, rồi báo đúng người phụ trách.
- **Phân tích và đề xuất.** Xem dữ liệu, đưa ra khuyến nghị, soạn sẵn bản trình bày.
- **Soạn nội dung.** Viết nháp từ tài liệu gốc, chỉnh cho hợp từng kênh.
- **Lập kế hoạch và điều phối.** Xếp lịch theo các ràng buộc, kiểm việc nào phụ thuộc việc nào.

## Dựng, thử, sửa, chia sẻ

Trong ChatGPT, bạn dựng agent bằng cách trò chuyện với trình tạo agent. Có bốn việc cần làm: tả công việc cùng kết quả mong muốn và các ràng buộc, chọn công cụ được duyệt rồi đăng nhập kết nối, đặt trigger (người bấm chạy hoặc chạy theo lịch), thêm các điểm dừng để người duyệt.

Trước khi dùng thật, hãy thử ở phần xem trước (preview). Đừng chỉ thử với dữ liệu sạch đẹp. Đưa cả trường hợp lộn xộn: đơn thiếu ngày hẹn, ghi chú mơ hồ. Agent xử lý ca khó thế nào mới cho bạn biết lời dặn còn hở chỗ nào.

```ui chatgpt-chat
ask: Chạy thử với bảng đơn hôm qua của ba tiệm.
answer: Hôm qua ba tiệm có 142 đơn, 4 đơn trễ hẹn, đều ở tiệm số 2. Có 1 đơn thiếu ngày hẹn nên mình chưa xếp được, cần người kiểm. Mình chỉ đọc và báo cáo, chưa nhắn cho khách nào.
caption: Thử ở phần preview trước, nhất là với ca lộn xộn như đơn thiếu ngày hẹn
```

Sửa xong lần nào, thử lại lần đó. Khi chia sẻ cho nhóm, ghi kèm vài dòng: agent này làm việc gì, dùng lúc nào, cần đầu vào gì, kết quả trông ra sao.

Một lưu ý: ở tài khoản doanh nghiệp, người quản trị quyết định ai được dựng agent và kết nối nào được dùng. Nếu bạn chưa thấy tính năng này thì cũng không sao. Phần thiết kế trên giấy dưới đây vẫn đáng làm.

## Thử ngay

Chọn một việc lặp lại hằng ngày hoặc hằng tuần ở chỗ bạn. Nhờ AI cùng phác bản thiết kế:

```prompt
Mình muốn thiết kế một agent AI cho việc: [việc lặp lại, ví dụ: tóm tắt đơn hàng mỗi sáng].
Hãy giúp mình điền bản thiết kế gồm 5 mục:
1. Mục tiêu: kết quả cuối cùng là gì, ai đọc.
2. Tín hiệu khởi động: chạy theo lịch nào hoặc ai bấm chạy.
3. Các bước làm theo thứ tự.
4. Công cụ và dữ liệu cần đọc: [liệt kê thứ bạn đang dùng].
5. Giới hạn: việc gì agent không được tự làm, khi nào phải hỏi người.
Sau đó nêu 2 tình huống lộn xộn mình nên dùng để thử agent này.
```

Đọc lại mục 5 kỹ nhất. Một agent tốt bắt đầu từ việc biết rõ nó không được làm gì.
