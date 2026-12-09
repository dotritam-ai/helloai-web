---
title: Lịch nội dung 4 tuần trong một buổi sáng
nganh: Marketing
bai: 1
gain: Nghĩ bài đăng từng ngày → AI lên lịch nội dung cả tháng
desc: Đưa mục tiêu, khách hàng và các mốc trong tháng, AI lên lịch nội dung 4 tuần theo từng kênh, mỗi bài có ý chính và lời kêu gọi.
kieu: lich
date: 2026-12-09
---

# Lịch nội dung 4 tuần trong một buổi sáng

## Cái gì

Đầu tháng, người làm marketing nhìn vào một trang lịch trắng và hỏi "tháng này đăng gì?". AI giúp bạn đi từ mục tiêu tới lịch: mỗi tuần một chủ đề, mỗi bài có ngày, kênh, ý chính và lời kêu gọi hành động, có tính tới các mốc như ngày lễ, đợt khuyến mãi.

Anthropic công bố bộ kỹ năng **Marketing** cho Claude trong kho [knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins). Kỹ năng **campaign-plan** trong đó đi đúng các bước này: hỏi mục tiêu, khách hàng, thời gian, ngân sách; rồi viết thông điệp, chọn kênh và lập lịch nội dung theo từng tuần. Bạn làm được điều tương tự với bất kỳ AI nào bằng câu lệnh bên dưới.

```ui ung-lich
title: Lịch tháng 12 · Tiệm bánh Mây
bai: 1;fb;Ra mắt bánh Noel | 2;tt;Hậu trường làm bánh | 4;zl;Mở đặt trước | 6;fb;Khách review | 8;tt;3 mẫu bánh dưới 300k | 10;em;Ưu đãi khách cũ | 12;fb;Hỏi đáp giao hàng | 15;tt;Trang trí bánh tại nhà | 17;zl;Nhắc chốt đơn | 19;fb;Hộp quà doanh nghiệp | 22;tt;Đếm ngược Noel | 24;zl;Giao đơn cuối | 26;fb;Cảm ơn khách | 28;em;Tổng kết, hẹn Tết
caption: AI xếp từng bài vào đúng ngày và đúng kênh, theo mục tiêu của tháng.
```

## Giúp được gì

- Không còn cảnh sáng nào cũng nghĩ "hôm nay đăng gì".
- Các bài nối với nhau thành một câu chuyện cả tháng, cùng hướng về một mục tiêu.
- Dễ chia việc: ai viết bài nào, ai quay video nào, hạn khi nào.

## Cách thực hiện

1. Ghi mục tiêu tháng, khách chính, kênh đang dùng, các mốc ngày.
2. Dán câu lệnh bên dưới vào AI, điền phần trong ngoặc.
3. Chép bảng sang Excel, sửa ý chưa hợp, giao người phụ trách.

```
Bạn là trưởng nhóm nội dung. Lập lịch nội dung 4 tuần cho [tên thương hiệu, sản phẩm].
Mục tiêu tháng: [mục tiêu có số].
Khách hàng chính: [mô tả ngắn].
Kênh: [Facebook, TikTok, Zalo OA, email...], mỗi kênh tối đa [số] bài/tuần.
Mốc trong tháng: [ngày lễ, ngày ra sản phẩm, đợt giảm giá].
Mỗi tuần một chủ đề, tuần sau dẫn tiếp tuần trước.
Trả về bảng: Ngày | Kênh | Dạng bài (ảnh, video, bài viết) | Ý chính | Lời kêu gọi | Chỉ số theo dõi.
Không bịa số liệu, giải thưởng hay lời khách hàng. Chỗ cần thông tin thật ghi [cần bổ sung].
```

## Tips

- Cho AI xem 5 bài đã đăng có tương tác tốt nhất. Lịch mới sẽ đi theo kiểu nội dung khách của bạn thích.
- Đừng để mọi bài đều là bài bán hàng. Dặn AI tỷ lệ, ví dụ 3 bài hữu ích hoặc giải trí rồi mới tới 1 bài bán.
- Cuối tháng đưa số liệu thật (lượt xem, tin nhắn, đơn) cho AI và nhờ nó đề xuất sửa lịch tháng sau.
- Khung "Chỉ số theo dõi" giúp bạn biết bài nào hiệu quả, đừng bỏ cột này.

## Nguồn tham khảo

- [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins), bộ Marketing, kỹ năng campaign-plan (mục tiêu, khách hàng, thông điệp, kênh, lịch nội dung theo tuần, chỉ số thành công).
