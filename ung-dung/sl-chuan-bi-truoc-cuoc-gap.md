---
title: Một trang chuẩn bị trước khi gặp khách
nganh: Sales
bai: 1
gain: Lục email, CRM trước khi gặp khách → AI tóm hồ sơ khách trong một trang
desc: Gom thông tin công ty khách, lần trao đổi trước, đơn hàng đang mở thành một trang tóm tắt kèm câu hỏi nên hỏi, đọc trong 2 phút trước cuộc gặp.
kieu: ho-so
date: 2026-12-09
---

# Một trang chuẩn bị trước khi gặp khách

## Cái gì

Mười phút nữa gặp khách. Bạn mở email cũ, lật lại ghi chú, vào trang web của khách, xem đơn hàng đang bàn tới đâu. AI gom hết những thứ đó thành **một trang**: khách là ai, lần trước nói gì, đang vướng gì, hôm nay nên hỏi gì.

Anthropic công bố bộ kỹ năng **Sales** cho Claude trong kho [knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins). Kỹ năng **call-prep** làm đúng trang này: người tham dự, lịch sử với khách, nội dung các cuộc gọi trước, tình trạng cơ hội bán hàng đang mở, và các câu hỏi khám phá nên dùng. Khi không có kết nối CRM, nó làm việc với tệp bạn tải lên.

```ui ung-ho-so
title: Chuẩn bị gặp Công ty Nội thất Sao Mai · 14h00
nguon: Trang web của khách | Email 3 lần trao đổi | Ghi chú cuộc gọi lần trước | Báo giá đang mở
muc: Khách là ai;Chuỗi 6 cửa hàng nội thất, đang mở thêm ở Cần Thơ | Lần trước;Chị Ngọc (trưởng mua hàng) chê giá cao 8% so với bên khác | Đang mở;Báo giá 420 triệu, hạn chốt 20/12 | Nên hỏi;Cửa hàng Cần Thơ cần hàng khi nào? Ai duyệt ngân sách cuối?
caption: AI đọc các nguồn rời rạc rồi gom thành một trang chuẩn bị, đọc trong 2 phút.
```

## Giúp được gì

- Vào cuộc gặp tự tin, không hỏi lại điều khách đã nói lần trước.
- Có sẵn câu hỏi để dẫn cuộc nói chuyện, không bị động.
- Người mới nhận khách từ đồng nghiệp nắm được bối cảnh ngay.

## Cách thực hiện

1. Gom email, ghi chú cuộc gọi, báo giá gần nhất với khách.
2. Mở AI có tìm kiếm web, dán câu lệnh bên dưới kèm các nguồn đó.
3. Đọc trang tóm tắt, chọn 2 câu hỏi quan trọng nhất.

```
Tôi sắp gặp [tên khách, công ty] lúc [giờ]. Mục tiêu cuộc gặp: [mục tiêu].
Dưới đây là email, ghi chú cuộc gọi trước và báo giá đang mở: [dán vào đây].
Hãy tìm thêm trên web tin mới nhất về công ty này (3 tháng gần đây).
Viết một trang tóm tắt, tối đa 250 chữ, gồm:
1. Khách là ai, đang ưu tiên điều gì.
2. Lần trước nói gì, đã hứa gì với nhau.
3. Đơn hàng đang ở đâu, vướng ở đâu.
4. 5 câu hỏi nên hỏi hôm nay, câu nào quan trọng nhất đặt lên đầu.
Mỗi thông tin ghi nguồn (email ngày nào, trang nào). Điều gì không tìm thấy thì nói "chưa có thông tin".
```

## Tips

- Bắt AI ghi nguồn cho từng ý. Tin tức trên web có thể cũ hoặc nhầm công ty trùng tên.
- Đừng đưa thông tin nhạy cảm của khách (hợp đồng, giá vốn của bạn) vào AI cá nhân. Dùng tài khoản công ty.
- Lưu câu lệnh vào một Project "Chuẩn bị gặp khách". Mỗi khách một cuộc trò chuyện để giữ lịch sử.
- Trang tóm tắt dài quá 1 trang là chưa đạt. Yêu cầu AI cắt bớt.

## Nguồn tham khảo

- [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins), bộ Sales, kỹ năng call-prep.
