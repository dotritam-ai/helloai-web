---
title: Mỗi mảng việc một góc riêng với Projects
bai: 5
academy: claude
khoa: claude-101
desc: Bạn biết tạo một project, viết lời dặn cố định, nạp tài liệu nền và hiểu các mức chia sẻ khi làm việc theo nhóm.
date: 2026-12-04
---

# Mỗi mảng việc một góc riêng với Projects

## Vì sao cần một góc riêng

Mỗi cuộc trò chuyện mới, Claude bắt đầu như tờ giấy trắng. Bạn lại phải kể tiệm mình bán gì, khách là ai, giọng văn ra sao. Làm mười lần thì mệt.

**Projects.** Mỗi project là một góc làm việc khép kín, có các cuộc trò chuyện riêng, tài liệu riêng và lời dặn riêng. Hãy hình dung một ngăn tủ hồ sơ: mở ngăn "Thực đơn mùa hè" ra là mọi thứ liên quan đã nằm sẵn.

Nên tạo project khi bạn có một mảng việc kéo dài và lặp lại: chăm sóc khách của phòng khám nha khoa, nội dung fanpage của quán cà phê, hồ sơ tuyển nhân viên.

## Tạo project trong ba bước

1. Vào mục Projects ở cột trái, bấm tạo project mới.
2. Đặt tên và viết vài dòng mô tả mục đích.
3. Bấm tạo. Từ đây, mọi cuộc trò chuyện mở trong project sẽ dùng chung nền tảng bạn sắp thêm vào.

## Hai thứ làm nên một project tốt

**Project instructions.** Lời dặn cố định, áp dụng cho mọi cuộc trò chuyện trong project. Viết ở đây những điều bạn không muốn nhắc lại: giọng văn, mức độ chuyên môn, cách trình bày, kết quả bạn hướng tới.

Ví dụ của một phòng khám nha khoa: "Luôn xưng phòng khám, gọi khách là anh chị. Không hứa kết quả điều trị. Câu ngắn, không dùng từ chuyên môn nếu chưa giải thích."

```ui claude-chat
ask: Soạn tin nhắc khách tái khám sau 6 tháng.
answer: Dạ, phòng khám xin nhắc anh chị đã đến hẹn kiểm tra răng định kỳ 6 tháng. Anh chị nhắn lại ngày giờ thuận tiện để phòng khám xếp lịch nhé.
caption: Câu hỏi rất ngắn, nhưng Claude đã theo lời dặn: xưng phòng khám, gọi anh chị.
```

**Project knowledge.** Tài liệu nền. Bạn tải lên bảng giá, quy trình đón khách, các câu hỏi thường gặp. Claude tra các tài liệu này mỗi khi trả lời trong project, bạn không phải tải lại.

Khi tài liệu nhiều tới mức không đọc hết một lượt được, Claude tự chuyển sang cách tìm trong kho và chỉ lấy ra phần liên quan tới câu hỏi. Bạn không cần làm gì thêm.

Hai điều dễ nhầm:

- Các cuộc trò chuyện trong cùng project không tự biết nội dung của nhau. Điều gì cần dùng chung thì đưa vào tài liệu nền.
- Tệp bạn đính kèm trong một cuộc trò chuyện chỉ dùng cho cuộc đó, không lẫn vào kho chung. Tiện khi bạn chỉ cần đưa một ví dụ dùng một lần.

## Dùng chung với đồng nghiệp

Với gói dành cho tổ chức (Team và Enterprise), bạn chia sẻ project cho người khác trong công ty được. Có ba mức quyền:

- **Can view.** Được xem, dùng tài liệu và trò chuyện, không sửa được gì.
- **Can edit.** Được sửa lời dặn, cập nhật tài liệu, thêm bớt thành viên.
- **Owner.** Người tạo, nắm toàn quyền và quyết định ai được thấy project.

Một cách dùng hay: người hiểu thương hiệu nhất soạn project về giọng văn, cả cửa hàng mở ra dùng để viết cho đồng nhất.

## Thử ngay

Chưa cần tạo project thật. Hãy soạn trước lời dặn cho mảng việc bạn làm nhiều nhất, lưu lại để dán vào khi tạo.

```prompt
Mình muốn lập một góc làm việc với AI cho mảng [tên mảng việc] của [loại hình kinh doanh].
Hãy hỏi mình 5 câu về khách hàng, giọng văn và điều cần tránh.
Sau đó viết giúp mình một đoạn lời dặn cố định dưới 120 chữ.
```

```ui claude-chat
ask: Mình muốn lập góc làm việc với AI cho mảng chăm sóc khách của phòng khám nha khoa. Hãy hỏi mình 5 câu về khách hàng, giọng văn và điều cần tránh.
answer: Mình hỏi từng câu nhé. Câu 1: Khách của phòng khám chủ yếu là ai, gia đình có trẻ nhỏ hay người đi làm? Bạn trả lời xong mình hỏi tiếp câu 2.
caption: Trả lời đủ 5 câu, Claude viết đoạn lời dặn để bạn dán vào project.
```

Viết xong, liệt kê ba tài liệu bạn sẽ nạp vào làm tài liệu nền.
