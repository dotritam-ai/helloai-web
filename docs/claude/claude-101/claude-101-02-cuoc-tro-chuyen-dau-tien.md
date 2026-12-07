---
title: Cuộc trò chuyện đầu tiên với Claude
bai: 2
academy: claude
khoa: claude-101
desc: Bạn biết mở một cuộc trò chuyện, viết yêu cầu đủ ba phần, đính kèm tài liệu và nhắn tiếp để sửa câu trả lời cho đúng ý.
date: 2026-12-04
---

# Cuộc trò chuyện đầu tiên với Claude

Lần đầu mở Claude, nhiều người không biết gõ gì. Gõ một câu ngắn thì nhận về câu trả lời chung chung. Bài này chỉ bạn cách viết một yêu cầu đủ ý, rồi nhắn tiếp để sửa cho đúng.

## Màn hình chỉ có một ô để gõ

Mở claude.ai, bạn thấy một ô nhập tin nhắn ở giữa. Cột bên trái có nút tạo cuộc trò chuyện mới và danh sách các cuộc trò chuyện cũ để quay lại.

Câu bạn gõ vào ô đó gọi là **prompt** (lời yêu cầu). Không cần viết kiểu máy móc. Cứ nói như đang nhờ một đồng nghiệp: tự nhiên, gọn, đủ ý.

```ui claude-chat
ask: Mình là chủ spa nhỏ ở Đà Nẵng. Viết tin nhắn Zalo nhắc khách lịch hẹn ngày mai, dưới 40 chữ, xưng em gọi chị.
answer: Dạ chị ơi, em nhắc chị lịch chăm sóc da lúc 9h sáng mai (thứ Bảy) tại Spa Mộc nha. Chị cần đổi giờ cứ nhắn em qua số 0905 123 456 ạ. Hẹn gặp chị!
caption: Gõ yêu cầu vào ô giữa màn hình, bấm nút mũi tên màu cam để gửi
```

## Ba phần của một yêu cầu rõ ràng

Trước khi bấm gửi, tự hỏi ba điều.

**1. Bối cảnh.** Bạn là ai, đang làm gì, mục tiêu là gì. Claude không biết gì về tiệm của bạn cho tới khi bạn kể.

**2. Việc cần làm.** Viết, tóm tắt, so sánh, lập bảng hay góp ý. Nói rõ động từ.

**3. Quy tắc.** Độ dài, giọng văn, hình thức. Có mẫu sẵn thì đưa mẫu.

So sánh hai cách nhờ của một chủ spa:

| Thiếu | Đủ ba phần |
|---|---|
| Viết tin nhắn nhắc lịch hẹn | Mình là chủ spa nhỏ ở Đà Nẵng, khách chủ yếu là nữ văn phòng. Viết tin nhắn Zalo nhắc khách lịch hẹn ngày mai. Dưới 40 chữ, thân mật, xưng em gọi chị, có giờ hẹn và số điện thoại đổi lịch. |

Cách bên phải dài hơn vài dòng, nhưng bạn đỡ phải sửa ba bốn lượt.

## Đưa tài liệu thay vì kể lại

Kể bằng lời đôi khi không đủ. Bạn có thể đính kèm tệp ngay trong cuộc trò chuyện: bảng giá dạng PDF, bảng tính doanh thu, ảnh chụp tờ rơi cũ. Claude đọc tệp đó và dựa vào nó để trả lời.

Nút **+** trong ô nhập tin nhắn là nơi bạn thêm tệp và bật thêm công cụ cho Claude. Giao diện có thể thay đổi theo thời gian, nhưng ý chính vẫn vậy: càng cho Claude xem đúng thứ bạn đang nhìn, câu trả lời càng sát.

```ui claude-chat
ask: Đây là bảng giá của Spa Mộc. Viết tin nhắn giới thiệu combo chăm sóc da cho khách mới, dưới 50 chữ.
file: bang-gia-spa.pdf
answer: Dạ chào chị, Spa Mộc đang có combo chăm sóc da cơ bản 60 phút giá 350k, tặng kèm đắp mặt nạ dưỡng ẩm. Chị muốn đặt lịch cứ nhắn em giờ rảnh nhé!
caption: Bấm nút + để đính kèm tệp. Thẻ tệp hiện trong ô nhập trước khi gửi.
```

## Câu trả lời đầu tiên chưa phải là cuối

Đọc xong, đừng đóng lại nếu chưa ưng. Nhắn tiếp ngay bên dưới:

- "Ngắn hơn một nửa."
- "Bỏ câu chào, vào thẳng giờ hẹn."
- "Viết thêm một bản cho khách mới, lịch sự hơn."

Claude nhớ những gì đã nói trong cùng cuộc trò chuyện, nên bạn không phải kể lại từ đầu. Sức mạnh nằm ở chỗ trao đổi qua lại, không nằm ở một câu lệnh hoàn hảo.

```ui claude-chat
ask: Ngắn hơn một nửa, bỏ câu chào.
answer: 9h sáng mai (thứ Bảy) chị có lịch chăm sóc da tại Spa Mộc. Cần đổi giờ, chị nhắn 0905 123 456 ạ.
caption: Nhắn tiếp ngay bên dưới, Claude sửa bản cũ mà không cần kể lại.
```

Khi dùng lâu, bạn còn có thể để Claude ghi nhớ sở thích của mình và đóng gói cách làm quen thuộc thành kỹ năng dùng lại. Phần kỹ năng sẽ học ở bài 7.

## Phần nào là của bạn

Claude góp sự nhanh nhẹn và vốn hiểu biết rộng. Bạn góp thứ nó không có: hiểu khách của mình, hiểu nghề, và quyền quyết định cuối cùng. Cách viết ba phần ở trên thuộc về kỹ năng mô tả, một trong bốn kỹ năng dùng AI mà bài sau sẽ nhắc tới.

## Thử ngay

Chọn một tin nhắn bạn phải gửi khách trong hôm nay. Điền mẫu dưới đây, gửi đi, rồi nhắn tiếp ít nhất một lần để chỉnh.

```prompt
Bối cảnh: mình là [bạn là ai], khách của mình là [kiểu khách].
Việc cần làm: viết [loại tin nhắn] về [nội dung].
Quy tắc: [độ dài], giọng [thân mật / trang trọng], gửi qua [kênh].
Nếu thiếu thông tin thì hỏi lại mình trước khi viết.
```
