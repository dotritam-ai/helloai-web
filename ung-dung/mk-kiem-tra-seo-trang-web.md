---
title: Kiểm tra SEO một trang web và biết sửa gì trước
nganh: Marketing
bai: 3
gain: Thuê kiểm tra SEO hoặc đoán mò → AI kiểm từng mục, xếp việc cần sửa
desc: Đưa đường dẫn trang và từ khoá muốn lên top, AI kiểm tiêu đề, mô tả, nội dung, tốc độ, so với đối thủ, rồi xếp việc cần sửa theo thứ tự dễ làm trước.
kieu: kiem
date: 2026-12-09
---

# Kiểm tra SEO một trang web và biết sửa gì trước

## Cái gì

SEO là làm cho trang web dễ được tìm thấy trên Google. Thuê kiểm tra SEO thì tốn tiền, tự làm thì không biết bắt đầu từ đâu. AI kiểm một trang theo danh sách: tiêu đề, đoạn mô tả, đề mục, nội dung có trả lời đúng điều người ta tìm không, ảnh có chú thích không, trang có chậm không. Rồi nó xếp việc cần sửa thành hai nhóm: sửa nhanh và đầu tư lâu dài.

Kỹ năng **seo-audit** trong bộ **Marketing** của Anthropic (kho [knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins)) làm đúng việc này: nghiên cứu từ khoá, phân tích trên trang, tìm chủ đề đối thủ có mà mình chưa có, kiểm kỹ thuật, và ra kế hoạch hành động chia "sửa nhanh" và "đầu tư chiến lược".

```ui ung-kiem
url: tiembanhmay.vn/banh-kem-noel
muc: Tiêu đề trang;ok;Có từ khoá "bánh kem Noel" | Đoạn mô tả;loi;Đang để trống | Đề mục H1;ok;Chỉ có một H1, đúng chủ đề | Ảnh;canh;8 ảnh chưa có chú thích | Tốc độ;loi;Ảnh nặng, tải 6 giây trên điện thoại | Nội dung;canh;Thiếu giá và cách đặt hàng
diem: 62
caption: AI kiểm từng mục trên trang: xanh là đạt, đỏ là lỗi, cam là nên sửa; điểm tổng hiện ở vòng tròn.
```

## Giúp được gì

- Biết chính xác trang đang yếu ở đâu, không sửa mò.
- Việc được xếp theo thứ tự: cái dễ, hiệu quả nhanh làm trước.
- Biết đối thủ đang có nội dung gì mà mình chưa có.

## Cách thực hiện

1. Chọn một trang, một từ khoá, và 3 trang đối thủ đứng đầu Google.
2. Mở AI có tìm kiếm web, dán câu lệnh bên dưới.
3. Làm nhóm "sửa nhanh" trước, 4 tuần sau kiểm lại.

```
Kiểm tra SEO cho trang [đường dẫn], từ khoá chính "[từ khoá]".
Đối thủ đang đứng đầu: [3 đường dẫn].
Hãy kiểm: tiêu đề trang, đoạn mô tả, đề mục H1 và H2, nội dung có trả lời đúng điều người tìm cần không, ảnh và chú thích ảnh, liên kết trong trang, dấu hiệu tải chậm.
So với 3 đối thủ: họ có chủ đề, câu hỏi, thông tin gì mà trang tôi chưa có?
Trả về bảng: Mục | Hiện trạng | Đạt / Lỗi / Nên sửa | Cách sửa cụ thể.
Cuối cùng chia việc thành "Sửa nhanh (dưới 1 giờ)" và "Đầu tư lâu dài", mỗi nhóm tối đa 5 việc.
Điều gì bạn không kiểm được trực tiếp thì nói rõ, đừng đoán.
```

## Tips

- Kiểm từng trang một. Câu lệnh "kiểm cả website" sẽ cho câu trả lời chung chung.
- Nhờ AI viết sẵn tiêu đề và đoạn mô tả mới, mỗi thứ 3 phương án để bạn chọn.
- AI có thể đọc nhầm hoặc không đọc được trang dùng nhiều JavaScript. Nếu kết quả lạ, dán nội dung trang trực tiếp vào.
- SEO cần thời gian. Ghi lại thứ hạng hôm nay để 4 tuần sau so sánh.
- Đo tốc độ trang bằng PageSpeed Insights (miễn phí, của Google), dán kết quả cho AI nếu nó không tự đọc được.

## Nguồn tham khảo

- [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins), bộ Marketing, kỹ năng seo-audit.
- [PageSpeed Insights](https://pagespeed.web.dev/), công cụ đo tốc độ trang miễn phí của Google.
