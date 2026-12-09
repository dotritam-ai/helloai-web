---
title: Một nội dung gốc, đăng đủ năm kênh
nganh: Marketing
bai: 2
gain: Viết lại từng bản cho từng kênh → AI chuyển một bài gốc thành 5 kênh
desc: Đưa một bài viết hay một video gốc, AI viết lại thành bài Facebook, kịch bản TikTok, tin Zalo, email và tiêu đề web, mỗi bản đúng độ dài và giọng của kênh.
kieu: toa
date: 2026-12-09
---

# Một nội dung gốc, đăng đủ năm kênh

## Cái gì

Bạn có một nội dung tốt: một bài blog, một buổi livestream, một bài phỏng vấn khách hàng. Đăng y nguyên lên mọi kênh thì không hợp: TikTok cần câu mở 3 giây, email cần tiêu đề, Zalo cần ngắn. AI viết lại một nội dung gốc thành nhiều bản, mỗi bản đúng kiểu của từng kênh.

Trong bộ **Marketing** của Anthropic (kho [knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins)), kỹ năng **content-creation** và **draft-content** làm việc này: soạn nội dung cho blog, mạng xã hội, email, trang đích, thông cáo báo chí, với định dạng riêng của từng kênh.

```ui ung-toa
goc: Phỏng vấn khách: quán cà phê tăng 40% đơn mang đi nhờ đổi menu
goc-mo: Bài blog 1.200 chữ
kenh: Facebook;Bài 150 chữ, mở bằng con số 40% | TikTok;Kịch bản 30 giây, 3 cảnh, câu mở 3 giây | Zalo OA;Tin 2 dòng kèm link đọc tiếp | Email;Tiêu đề + 3 ý chính + nút xem | Web;Tiêu đề SEO và đoạn mô tả 155 ký tự
caption: Một nội dung gốc đi vào AI, ra năm bản, mỗi bản đúng kiểu một kênh.
```

## Giúp được gì

- Một lần nghĩ ý tưởng, dùng được cho cả tuần trên nhiều kênh.
- Mỗi kênh có bản hợp với người xem kênh đó, không phải bản dán chung.
- Thông điệp thống nhất giữa các kênh, không mỗi nơi nói một kiểu.

## Cách thực hiện

1. Chọn một bài gốc có số liệu hoặc câu chuyện thật.
2. Đưa bài vào AI, dán câu lệnh bên dưới, xoá kênh không dùng.
3. Sửa giọng từng bản cho đúng thương hiệu rồi lên lịch đăng.

```
Đây là nội dung gốc: [dán vào đây].
Viết lại thành các bản sau, giữ đúng số liệu và ý chính, không thêm thông tin mới:
1. Facebook: 120 đến 180 chữ, câu đầu gây tò mò, kết bằng một câu hỏi cho người đọc.
2. TikTok: kịch bản 30 giây, chia cảnh, ghi rõ lời nói và hình ảnh, câu mở trong 3 giây đầu.
3. Zalo OA: 2 dòng, kèm chỗ để link.
4. Email: 3 tiêu đề để chọn, thân thư 3 ý chính, một nút kêu gọi.
5. Web: tiêu đề chuẩn SEO dưới 60 ký tự và đoạn mô tả dưới 155 ký tự.
Giọng văn: [thân thiện / chuyên nghiệp / vui]. Xưng hô: [mình - bạn].
```

## Tips

- Lưu một "tờ giọng thương hiệu" (cách xưng hô, từ nên dùng, từ cấm) vào Project hoặc Gem. Mọi bản viết ra sẽ cùng một giọng.
- Kịch bản TikTok do AI viết thường dài quá. Đọc to bấm giờ, cắt cho vừa 30 giây.
- Bản nào có số liệu, kiểm lại với nội dung gốc. AI đôi khi làm tròn hoặc đổi số.
- Đăng lệch ngày giữa các kênh để một nội dung sống được cả tuần.

## Nguồn tham khảo

- [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins), bộ Marketing, kỹ năng content-creation và draft-content.
