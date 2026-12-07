---
title: Bán hàng, kế toán, nhân sự dùng Claude làm gì?
bai: 11
academy: claude
khoa: claude-101
desc: Bạn chọn được hai ba việc cụ thể để thử ngay theo đúng vai trò của mình, và biết tìm thêm ý tưởng ở đâu.
date: 2026-12-04
---

# Bán hàng, kế toán, nhân sự dùng Claude làm gì?

## Ở công ty nhỏ, một người đội nhiều mũ

Công ty lớn có phòng bán hàng, phòng marketing, phòng kế toán. Ở công ty nhỏ, cả ba thường là bạn, cộng thêm một hai người nữa. Học xong các tính năng, câu hỏi còn lại là dùng vào việc gì trước. Bài này đi qua từng chiếc mũ và gợi ý một vài việc đáng thử.

Mỗi gợi ý đều ghép từ những thứ đã học: lời yêu cầu ba phần, project (góc làm việc riêng), artifact (thành phẩm để giữ và sửa), skill (tờ quy trình cho AI), connector (đầu nối tới ứng dụng khác) và Research (tìm hiểu kỹ có ghi nguồn).

## Việc chung, ai cũng cần

- **Báo cáo tình hình.** Đưa ghi chú tuần, nhận lại bản cập nhật gọn để gửi đối tác hay cổ đông.
- **Đọc phản hồi của khách.** Dán vài chục bình luận, đánh giá, nhờ gom thành nhóm: khen gì, chê gì, xin gì.
- **Giữ giọng thương hiệu.** Đóng gói quy tắc thương hiệu thành skill để bài nào viết ra cũng đúng giọng.

```ui claude-chat
ask: Đây là 40 bình luận của khách trên fanpage. Gom thành ba nhóm: khen gì, chê gì, xin gì.
answer: Khen (18): giao nhanh, đóng gói đẹp. Chê (9): áo size M nhỏ hơn bảng size, vải hơi mỏng. Xin (5): thêm màu be, có size XXL. 8 bình luận còn lại chỉ hỏi giá.
caption: Dán thẳng bình luận vào, nhận về bản gom nhóm để biết khách đang nói gì.
```

## Theo từng chiếc mũ

**Bán hàng.** Trước khi gặp một khách sỉ, nhờ Claude tìm hiểu về họ và soạn các ý cần nói. Lập sẵn bảng so sánh sản phẩm của mình với đối thủ để nhân viên trả lời khách cho nhất quán. Biến số liệu đơn hàng thành báo cáo bán hàng dễ đọc.

**Marketing.** Đưa số liệu một đợt quảng cáo và hỏi cái gì hiệu quả, cái gì nên dừng. Lấy một bài viết dài, chuyển thành bài đăng Facebook, kịch bản video ngắn và tin nhắn Zalo, mỗi kênh một giọng.

**Tài chính, kế toán.** Dựng bảng dự tính dòng tiền. Nhờ giải thích một bảng tính do người cũ để lại mà không ai hiểu công thức. Soạn bản phân tích trước một khoản đầu tư lớn như mua máy mới.

```ui claude-chat
ask: Giải thích công thức ở ô F12 của bảng doanh thu này. Người cũ để lại, mình không hiểu.
file: doanh-thu-2026.xlsx
answer: Ô F12 cộng doanh thu các dòng có trạng thái “Đã giao” từ tháng 1 đến tháng 11. Công thức chỉ tính tới dòng 230, nên các đơn tháng 12 từ dòng 231 trở đi chưa được cộng.
caption: Đính kèm bảng tính, nhờ Claude giải thích công thức và chỉ ra chỗ sót.
```

**Nhân sự.** Viết tài liệu đón nhân viên mới theo từng vị trí: tuần đầu học gì, gặp ai, cần đạt gì.

**Pháp lý.** Sắp xếp mốc thời gian của một hồ sơ, một hợp đồng dài, và chỉ ra điểm lặp lại đáng chú ý. Phần tư vấn và quyết định vẫn thuộc về luật sư.

**Nghiên cứu.** Lên kế hoạch đọc tài liệu về một chủ đề. Kiểm tra lại số liệu thống kê từ dữ liệu gốc.

## Chọn việc nào để bắt đầu

Đừng thử hết. Chọn theo ba câu hỏi:

1. Việc này có lặp lại hằng tuần không? Lặp lại thì công học một lần dùng được nhiều lần.
2. Mình có tự đánh giá được kết quả không? Bắt đầu ở mảng bạn rành, vì bạn nhận ra ngay khi AI sai.
3. Nếu sai thì hậu quả có nhỏ không? Bài đăng sai còn sửa được. Tờ khai thuế sai thì khác.

Việc nào được ba câu "có" là ứng viên tốt nhất.

## Tìm thêm ý tưởng

Anthropic có một thư viện tình huống sử dụng, tên tiếng Anh là Use Case Gallery, trong đó mỗi tình huống có hướng dẫn từng bước. Thư viện viết bằng tiếng Anh, bạn có thể nhờ chính AI tóm tắt lại bằng tiếng Việt.

## Thử ngay

Để AI gợi ý riêng cho bạn, rồi làm thử gợi ý đầu tiên ngay trong cuộc trò chuyện đó.

```prompt
Mình điều hành [loại hình kinh doanh] với [số] người. Trong tuần, mình tự làm các việc: [liệt kê 6 đến 8 việc].
Hãy chọn ra 3 việc đáng thử với AI nhất, theo tiêu chí: lặp lại thường xuyên, mình tự kiểm tra được kết quả, sai cũng ít hậu quả.
Với việc xếp đầu, hỏi mình những gì bạn cần biết để cùng làm thử ngay.
```
