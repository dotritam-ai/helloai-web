---
title: Ba kiểu làm việc với Claude trên máy tính
bai: 4
academy: claude
khoa: claude-101
desc: Bạn phân biệt được trò chuyện qua lại, giao trọn một việc và viết phần mềm, rồi chọn đúng kiểu trước khi bắt đầu.
date: 2026-12-04
---

# Ba kiểu làm việc với Claude trên máy tính

## Hỏi mình trước: việc này thuộc kiểu nào

Có việc bạn muốn bàn qua lại từng câu. Có việc bạn chỉ muốn tả một lần rồi nhận kết quả. Dùng nhầm kiểu thì tốn công.

Ứng dụng Claude trên máy tính gom ba kiểu làm việc vào một chỗ. Kỹ năng của bài này chỉ có một: nhìn việc trước mặt và nhận ra nó thuộc kiểu nào. Chọn đúng kiểu thì đỡ tốn công.

## Kiểu 1: trò chuyện qua lại

**Chat.** Bạn hỏi, Claude trả lời, bạn chỉnh, nó sửa. Giá trị nằm trong chính cuộc trao đổi.

Dùng khi:

- Câu trả lời này quyết định câu hỏi tiếp theo. Ví dụ đang nghĩ tên cho dòng trà mới của quán.
- Bạn muốn tự cân nhắc ở từng bước, như khi sửa một bài đăng.
- Việc nhỏ và nhanh: một câu hỏi, một đoạn cần viết lại, một ảnh chụp màn hình báo cáo quảng cáo mà bạn chưa hiểu.

```ui claude-chat
ask: Quán mình sắp ra dòng trà trái cây mùa hè. Gợi ý 5 tên ngắn, dễ nhớ, hợp khách sinh viên.
answer: 1. Trà Nắng. 2. Mát Hè. 3. Trà Ơi. 4. Hè Chill. 5. Trái Mọng. Bạn thích hướng vui nhộn hay nhẹ nhàng? Mình đi sâu theo hướng đó.
caption: Kiểu trò chuyện: câu trả lời này quyết định câu bạn hỏi tiếp theo.
```

## Kiểu 2: giao trọn một việc

**Cowork.** Bạn tả kết quả mong muốn, Claude tự lên kế hoạch, tự làm các bước rồi mang thành phẩm về. Bạn duyệt kế hoạch và duyệt kết quả, không phải tự nối từng bước.

Dùng khi:

- Việc gồm nhiều bước nối nhau. Chủ shop quần áo online muốn: mở thư mục hoá đơn tháng, cộng theo nhà cung cấp, lập bảng tổng hợp, lưu lại đúng thư mục đó.
- Thành phẩm là tệp nằm sẵn trên máy bạn. Cowork có thể được trỏ vào một thư mục, đọc những gì trong đó và lưu kết quả về lại chỗ cũ. Chat thì chỉ đọc tệp bạn tải lên và trả tệp về dạng tải xuống.
- Việc lặp lại theo lịch. Bạn đặt một lần, ví dụ bản tổng hợp sáng thứ Hai, và Claude tự chạy đúng hẹn.

Giao việc không có nghĩa là buông tay. Trước khi làm, Claude có thể hỏi lại vài câu và cho bạn xem kế hoạch. Trong lúc làm, bạn theo dõi và chỉnh hướng được. Khi được đặt ở chế độ hỏi trước khi hành động, nó dừng lại xin phép ở những bước quan trọng như gửi email hay chia sẻ tệp.

```ui claude-chat
ask: Mở thư mục Hoá đơn tháng 11, cộng tiền theo nhà cung cấp, lưu bảng tổng hợp vào chính thư mục đó.
answer: Kế hoạch của mình: 1. Đọc 23 tệp hoá đơn trong thư mục. 2. Cộng tiền theo từng nhà cung cấp. 3. Lưu tong-hop-thang-11.xlsx vào thư mục đó. Bạn duyệt để mình bắt đầu nhé?
caption: Claude cho xem kế hoạch trước. Bạn duyệt rồi nó mới làm.
```

Lưu ý: giao việc kiểu này cần gói trả phí. Với công ty dùng gói Team hoặc Enterprise, người quản trị quyết định có bật hay không.

## Kiểu 3: viết phần mềm

**Tab Code.** Nơi Claude làm việc trực tiếp với mã nguồn: đọc, viết, chạy thử. Phần này dành cho lập trình viên. Nếu bạn không viết phần mềm, chỉ cần biết nó có ở đó để nói chuyện với đội kỹ thuật.

## Tìm chúng ở đâu trong ứng dụng

Mở một cuộc trò chuyện mới và nhìn ô nhập tin nhắn. Nếu thấy hai lựa chọn Chat và Cowork, mỗi kiểu ở một chỗ riêng. Nếu không thấy, bạn đang ở giao diện mới: hai kiểu gộp chung trong một cuộc trò chuyện, muốn giao việc thì cứ tả việc ra. Khi đó, hãy hiểu Chat và Cowork là hai kiểu làm việc, không phải hai căn phòng.

## Thử ngay

Viết ra năm việc bạn làm trong tuần. Cạnh mỗi việc, ghi "trò chuyện" hoặc "giao trọn". Chưa chắc thì nhờ AI phân loại cùng:

```prompt
Đây là 5 việc mình làm mỗi tuần ở [loại hình kinh doanh]:
[liệt kê 5 việc]
Với từng việc, cho mình biết nên trò chuyện qua lại với AI hay giao trọn cả việc, kèm một câu lý do.
```
