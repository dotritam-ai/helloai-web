---
title: Tìm hiểu kỹ trước khi quyết với Research
bai: 10
academy: claude
khoa: claude-101
desc: Bạn biết Research làm việc ra sao, khi nào nên dùng thay cho tra cứu nhanh và cách viết đề bài để nhận về một báo cáo có nguồn.
date: 2026-12-04
---

# Tìm hiểu kỹ trước khi quyết với Research

## Tra nhanh và tìm hiểu kỹ là hai việc khác nhau

Muốn biết giờ mở cửa của một hội chợ, bạn tra một lần là xong. Muốn biết có nên mở quầy ở hội chợ đó không, bạn phải đọc nhiều nơi, so sánh, rồi mới kết luận. Việc thứ hai thường mất cả buổi.

**Research.** Tính năng để Claude tự làm cuộc tìm hiểu nhiều bước đó rồi viết thành báo cáo có ghi nguồn. Tính năng này có ở các gói trả phí.

## Claude làm gì khi bạn bật Research

1. **Lập kế hoạch.** Claude nghĩ trước khi tìm: chia câu hỏi lớn thành các phần nhỏ, xác định mỗi phần cần thông tin gì.
2. **Tìm nhiều lượt nối nhau.** Không phải một lần tra. Kết quả lượt trước quyết định lượt sau tìm gì, chỗ nào còn thiếu thì tìm bù.
3. **Tổng hợp.** Gom thông tin từ web, và từ các công cụ bạn đã kết nối nếu có, thành một báo cáo có bố cục.
4. **Ghi nguồn.** Các nhận định trong báo cáo dẫn về nơi lấy thông tin để bạn mở ra kiểm tra.

Vì vậy Research chậm hơn tra cứu thường, mất vài phút hoặc lâu hơn. Bạn cứ làm việc khác trong lúc chờ.

Cách bật: bấm nút **+** trong ô nhập tin nhắn, chọn Research, rồi gửi đề bài.

## Chọn đúng công cụ cho câu hỏi

| Bạn cần | Nên dùng |
|---|---|
| Một thông tin cụ thể, một hai nguồn là đủ | Tìm kiếm thường trên web |
| So sánh, đánh giá, báo cáo từ nhiều nguồn | Research |
| Suy luận trên dữ kiện đã có, không cần tìm thêm | Để Claude suy nghĩ kỹ hơn |
| Câu hỏi về chuyện nội bộ công ty | Tìm kiếm trong công ty, bài 9 |

Ví dụ hợp với Research: chủ shop quần áo online muốn so sánh ba đơn vị giao hàng về phí, thời gian và chính sách đền bù.

## Viết đề bài cho một cuộc tìm hiểu

Đề bài mơ hồ thì báo cáo lan man. Đề bài tốt có bốn ý:

- **Bạn sẽ quyết định gì.** "Mình cần chọn một trong ba."
- **Phạm vi.** Khu vực, khoảng thời gian, loại hình.
- **Tiêu chí so sánh.** Những điều bạn thật sự quan tâm.
- **Hình thức báo cáo.** Bảng so sánh, tóm tắt đầu trang, độ dài.

```ui claude-chat
ask: Shop quần áo online ở TP.HCM cần chọn GHN, GHTK hoặc Viettel Post. So sánh phí, thời gian giao, chính sách đền bù. Tóm tắt 5 dòng rồi lập bảng.
answer: Tóm tắt: phí nội thành của ba hãng chênh nhau không nhiều. Khác biệt lớn nằm ở thời gian giao đi tỉnh và mức đền bù tối đa khi mất hàng. Hàng giá trị cao nên khai giá để được đền đủ [1][2][3].
caption: Số trong ngoặc vuông dẫn về nguồn. Hãy mở thử vài nguồn trước khi quyết.
```

## Đọc báo cáo bằng con mắt khó tính

Có nguồn không có nghĩa là đúng. Trước khi dựa vào báo cáo để tiêu tiền:

- Mở nguồn của những con số quan trọng nhất và tự đọc.
- Xem nguồn đó là ai: cơ quan chính thức, báo chí, hay trang bán hàng.
- Xem thông tin còn mới không. Giá và quy định thay đổi thường xuyên.

Research rút ngắn phần gom thông tin. Phần kết luận vẫn là của bạn.

## Thử ngay

Nghĩ tới một quyết định bạn đang lần lữa vì chưa có thời gian tìm hiểu. Viết đề bài theo mẫu. Không có Research thì gửi cho bất kỳ AI nào có tìm kiếm web, rồi mở thử hai nguồn nó dẫn.

```prompt
Mình là chủ [loại hình kinh doanh] ở [khu vực]. Mình cần quyết định: [quyết định].
Hãy tìm hiểu và so sánh [các lựa chọn] theo các tiêu chí: [tiêu chí 1], [tiêu chí 2], [tiêu chí 3].
Trình bày: tóm tắt 5 dòng ở đầu, một bảng so sánh, rồi những điểm chưa chắc chắn.
Ghi nguồn cho mọi con số.
```
