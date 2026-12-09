---
title: Tin nhắn chào hàng viết riêng cho từng người
nganh: Sales
bai: 2
gain: Gửi một tin mẫu cho mọi khách → AI viết tin chào hàng riêng từng người
desc: Thay tin chào hàng gửi chung bằng tin có chi tiết riêng của người nhận: việc họ vừa làm, vấn đề họ có thể gặp, một đề nghị nhỏ dễ đồng ý.
kieu: nhan-tin
date: 2026-12-09
---

# Tin nhắn chào hàng viết riêng cho từng người

## Cái gì

Tin chào hàng gửi chung kiểu "Chào anh/chị, bên em chuyên cung cấp..." gần như không ai trả lời. Tin có **một chi tiết riêng** của người nhận thì khác: nhắc đúng việc họ vừa làm, đoán đúng vấn đề họ có thể gặp, đề nghị một bước nhỏ dễ đồng ý. AI giữ khung tin của bạn và thay vào những chi tiết riêng đó cho từng người.

Kỹ năng **draft-outreach** trong bộ **Sales** của Anthropic (kho [knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins)) làm việc này: tìm điểm móc nối từ lịch sử trao đổi hoặc thông tin công khai, viết thư ngắn, lưu thành **bản nháp** để người bán đọc lại, và chỉ gửi khi người dùng yêu cầu.

```ui ung-nhan-tin
title: Thư mới · Nháp
nguoi: Anh Tuấn · Trưởng phòng vận hành, Chuỗi cà phê Gió
mau: Chào {tên}, em thấy {chi tiết riêng}. {vấn đề} Bên em vừa giúp {khách tương tự} {kết quả}. Anh có tiện {đề nghị nhỏ} không ạ?
dien: anh Tuấn | bên mình vừa mở thêm 3 quán ở Thủ Đức | Mở nhanh vậy thì đặt hàng nguyên liệu cho từng quán thường hay lệch. | một chuỗi 8 quán ở Đà Nẵng | giảm 20% hàng tồn sau 2 tháng | gọi 15 phút vào thứ Năm
caption: Giữ khung tin của bạn, AI thay từng chỗ trống bằng chi tiết riêng của người nhận.
```

## Giúp được gì

- Tỷ lệ được trả lời cao hơn vì người nhận thấy tin viết cho chính họ.
- Viết được tin riêng cho cả danh sách mà không mất cả ngày.
- Giữ đúng giọng của bạn và của công ty vì AI chỉ điền vào khung bạn đặt.

## Cách thực hiện

1. Viết một khung tin, chỗ cần điền để trong ngoặc nhọn.
2. Mở AI có tìm kiếm web, dán câu lệnh bên dưới kèm khung và danh sách khách.
3. Sửa tin nào nghe gượng, rồi tự gửi từng tin.

```
Đây là khung tin chào hàng của tôi: [dán khung, chỗ trống trong ngoặc nhọn].
Đây là danh sách người nhận: [dán danh sách].
Với mỗi người, hãy tìm trên web một chi tiết công khai gần đây (mở chi nhánh, tuyển dụng, ra sản phẩm, bài phỏng vấn) và điền vào khung.
Quy tắc:
- Mỗi tin dưới 80 chữ, xưng hô lịch sự, không khen quá đà.
- Chỉ dùng chi tiết có nguồn. Ghi nguồn bên dưới mỗi tin (không gửi kèm cho khách).
- Không tìm được chi tiết thật thì ghi "không có chi tiết, nên gửi tin chung", đừng bịa.
- Đề nghị cuối tin phải nhỏ: một cuộc gọi 15 phút, gửi một tài liệu, không phải "chốt đơn".
```

## Tips

- Một chi tiết đúng tốt hơn ba lời khen chung chung. Bỏ những câu kiểu "em rất ấn tượng với công ty anh".
- Đừng nhắc thông tin cá nhân riêng tư (gia đình, nơi ở) dù tìm thấy trên mạng. Người nhận sẽ thấy bị theo dõi.
- AI soạn, bạn gửi. Đừng để công cụ tự gửi hàng loạt: dễ bị đánh dấu thư rác và mất uy tín tên miền.
- Theo dõi tin nào được trả lời, đưa lại cho AI để nó học kiểu chi tiết nào hiệu quả.

## Nguồn tham khảo

- [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins), bộ Sales, kỹ năng draft-outreach.
