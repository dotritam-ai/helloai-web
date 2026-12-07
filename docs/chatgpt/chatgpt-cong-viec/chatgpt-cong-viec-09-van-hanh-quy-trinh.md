---
title: Biến việc lộn xộn thành quy trình rõ ràng
bai: 9
academy: chatgpt
khoa: chatgpt-cong-viec
desc: Bạn biết dùng ChatGPT để gom thông tin rời rạc thành bức tranh rõ việc, viết cập nhật ít bị hỏi lại và soạn quy trình cho việc lặp lại.
date: 2026-12-04
---

# Biến việc lộn xộn thành quy trình rõ ràng

## Vận hành là giữ cho mọi thứ chạy

Một công ty du lịch nhỏ sắp đưa đoàn bốn mươi khách đi ba ngày. Thông tin nằm khắp nơi: nhà xe nhắn trên Zalo, khách sạn gửi email, danh sách khách nằm trong bảng tính, còn chuyện đổi giờ ăn thì ai đó nói miệng.

Vận hành không cần ý tưởng lớn. Nó cần mọi người biết rõ: việc gì đã xong, việc gì còn treo, ai đang giữ. ChatGPT giúp ở đúng khâu gom và viết lại ấy.

## Ba việc đáng giao nhất

**Gom mảnh vụn thành một bức tranh.** Dán vào tất cả tin nhắn, ghi chú, bảng theo dõi. Yêu cầu AI xếp thành bốn ô:

- Điều đã chắc chắn.
- Điều chưa rõ.
- Điều cần ai đó quyết.
- Ai chịu trách nhiệm từng việc.

Ô thứ hai và thứ ba là nơi rắc rối hay nấp.

```ui chatgpt-chat
ask: Xếp các tin nhắn này thành 4 ô: đã chắc, chưa rõ, cần quyết, ai phụ trách. Chỉ dùng thông tin mình dán.
answer: Đã chắc: khách sạn giữ 20 phòng cho đoàn 40 khách. Chưa rõ: nhà xe chưa xác nhận giờ đón ngày 2. Cần quyết: bữa trưa ngày 3 lúc 11h30 hay 12h30. Phụ trách: Lan gọi nhà xe, Tú chốt nhà hàng.
caption: Dán nguyên tin nhắn gốc, đừng kể lại theo trí nhớ
```

**Viết cập nhật để khỏi bị hỏi lại.** Một bản cập nhật tốt trả lời trước ba câu: ai làm, khi nào xong, bước tiếp là gì. Nhờ AI viết lại tin nhắn của bạn theo khuôn đó trước khi gửi vào nhóm.

**Làm khuôn cho việc lặp lại.** Báo cáo tuần, bàn giao ca, báo sự cố, quy trình từng bước (tiếng Anh gọi là SOP, tức bản hướng dẫn làm một việc theo đúng trình tự). Kể cho AI nghe bạn đang làm việc đó thế nào, nó viết thành bản hướng dẫn mà nhân viên mới đọc là làm được.

Ngoài ra còn các việc như so sánh nhà cung cấp, tính xem tháng cao điểm cần bao nhiêu người, kiểm tra số liệu vận hành có khớp không.

## Đưa cho AI đủ thông tin gốc

Kết quả tốt hay dở tùy vào những gì bạn đưa. Mỗi lần nhờ, nói đủ năm thứ: mục tiêu, những ai liên quan, mốc thời gian, giới hạn, và tài liệu gốc.

Chú ý chữ "gốc". Hãy đưa nguyên tin nhắn, nguyên bảng theo dõi. Đừng chỉ kể lại theo trí nhớ, vì khi kể lại bạn đã vô tình bỏ mất đúng chi tiết gây ra sự cố.

## Tính năng dùng đến

**Projects.** Một ngăn cho việc kéo dài, như chuẩn bị một đợt khai trương hay nhịp báo cáo hằng tuần.

**Skills.** Chỉ dẫn soạn sẵn, để bản cập nhật tuần nào cũng ra cùng một khuôn.

**Data analysis (Phân tích dữ liệu).** Đọc bảng số liệu để thấy khâu nào đang nghẽn, lúc nào thiếu người.

**Deep research (Nghiên cứu sâu).** Dùng cho câu hỏi cần tổng hợp nhiều nguồn, như so sánh các phần mềm hay nhà cung cấp.

**Image generation (Tạo ảnh).** Vẽ sơ đồ quy trình, hình minh họa cho tài liệu hướng dẫn.

## AI viết quy trình, bạn thử quy trình

Một bản quy trình đọc trơn tru chưa chắc chạy được. Hãy đưa cho một nhân viên làm theo đúng từng dòng, không hỏi thêm ai. Chỗ nào họ khựng lại là chỗ cần sửa.

Và nhìn vào kết quả thật: việc lặp lại có tốn ít giờ hơn không, bàn giao có trơn hơn không, việc đã hứa có được làm đến nơi không.

## Thử ngay

Chọn một việc đang rối trong tuần này. Sao chép các tin nhắn và ghi chú liên quan, rồi gửi mẫu sau.

```prompt
Mình đang lo việc: [tên việc], cần xong trước [thời hạn].
Những người liên quan: [vai trò từng người].
Đây là toàn bộ tin nhắn và ghi chú mình có: [dán vào].
Hãy xếp lại thành 4 phần: đã chắc chắn, chưa rõ, cần quyết định, ai phụ trách việc gì.
Sau đó viết một tin cập nhật tối đa 100 chữ để mình gửi vào nhóm.
Chỉ dùng thông tin mình dán. Đừng tự điền chỗ trống.
```
