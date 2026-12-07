---
title: Gom một mảng việc về một chỗ với Projects
bai: 7
academy: chatgpt
khoa: bat-dau-chatgpt
desc: Bạn biết lúc nào nên lập một project, cần bỏ gì vào đó và cách giữ cho việc này không lẫn sang việc khác.
date: 2026-12-04
---

# Gom một mảng việc về một chỗ với Projects

## Khi các cuộc trò chuyện bắt đầu rối

Một studio chụp ảnh cưới ở Huế chuẩn bị ra gói chụp mới. Trong ba tuần, chị chủ mở chừng mười lăm cuộc trò chuyện: đặt tên gói, tính giá, viết bài đăng, soạn hợp đồng mẫu. Lần nào cũng phải dán lại bảng giá cũ và kể lại studio mình là ai. Cần tìm lại bản hợp đồng đã soạn thì lục mãi không ra.

Đó là lúc cần một ngăn kéo riêng.

## Project là gì

**Projects.** Mỗi project là một không gian riêng cho một mảng việc. Bên trong chứa các cuộc trò chuyện, các tệp và lời hướng dẫn liên quan. Nhờ vậy bạn không phải kể lại bối cảnh mỗi lần mở chat mới.

Hình dung một bìa hồ sơ có ba ngăn:

- **Ngăn tệp.** Bảng giá, ảnh mẫu, hợp đồng cũ. Bỏ vào một lần, cuộc trò chuyện nào trong project cũng dùng được.
- **Ngăn lời dặn.** Hướng dẫn riêng cho mảng việc này. Ví dụ: *"Khách của gói này là cặp đôi 25 đến 32 tuổi ở Huế và Đà Nẵng. Giọng văn nhẹ nhàng, không dùng tiếng Anh."*
- **Ngăn trò chuyện.** Mọi cuộc chat về gói chụp mới nằm cùng một nơi, dễ tìm lại.

Cách lập gồm ba bước:

1. Mở mục Projects ở menu bên trái.
2. Tạo project mới và đặt một cái tên dễ nhận ra, ví dụ "Gói chụp mùa thu".
3. Thêm tệp, viết lời dặn của project. Cuộc trò chuyện cũ có liên quan cũng chuyển vào được.

Xong. Từ giờ, mỗi lần làm việc gì về gói chụp này, bạn mở project rồi chat trong đó.

```ui chatgpt-chat
ask: Viết bài giới thiệu gói chụp mùa thu, khoảng 80 chữ, để đăng Facebook.
answer: Theo bảng giá trong project, đây là bản nháp: Thu Huế dịu dàng nhất khi có hai người. Gói chụp Mùa Thu gồm 2 buổi chụp, 40 ảnh chỉnh màu, giá 8,5 triệu. Đặt lịch sớm để chọn ngày đẹp nhé.
caption: Chat trong project: ChatGPT tự dùng bảng giá và lời dặn đã lưu, bạn không phải kể lại
```

## Việc nào đáng lập project

Không phải việc gì cũng cần. Hỏi mình một câu: tuần sau mình có quay lại việc này không?

| Chat thường là đủ | Nên lập project |
|---|---|
| Dịch một tin nhắn của khách nước ngoài | Chuẩn bị một đợt ra mắt kéo dài nhiều tuần |
| Nghĩ lời chúc sinh nhật nhân viên | Viết đi viết lại một bộ tài liệu qua nhiều bản nháp |
| Hỏi một khái niệm | Việc định kỳ, như kế hoạch nội dung hằng tháng |

Việc xong trong một lần ngồi thì cứ chat thường. Việc kéo dài nhiều ngày, có tài liệu nền, thì cho vào project.

## Giữ riêng hoặc làm chung

Khi tạo project, bạn có thể thấy một lựa chọn tên là **project-only memory.** Trí nhớ chỉ trong project. Bật lên thì các cuộc trò chuyện trong project chỉ tham chiếu lẫn nhau, không kéo thông tin từ những cuộc trò chuyện bên ngoài vào.

Lựa chọn này có ích khi bạn làm cho nhiều khách hoặc nhiều mảng tách bạch, và không muốn chi tiết của bên này lọt sang bên kia.

Ở những gói có hỗ trợ, project có thể được chia sẻ. Người được mời cùng dùng chung tệp, lời dặn và lịch sử trò chuyện, nên không ai phải giữ một bản sao riêng rồi lệch nhau. Với tài khoản doanh nghiệp, người quản trị có thể quản lý việc chia sẻ này.

Trước khi mời ai vào, xem lại trong project có tệp nào người đó không nên thấy.

## Thử ngay

Chọn một mảng việc bạn đã chat với AI từ ba lần trở lên. Trước khi lập project, soạn sẵn lời dặn cho nó bằng mẫu này:

```prompt
Mình sắp lập một không gian làm việc riêng với AI cho mảng việc: [tên mảng việc].
Hãy giúp mình viết phần lời dặn chung, dưới 100 chữ, gồm:
mục tiêu của mảng việc, khách hàng hướng tới, giọng văn, và 2 điều không được làm.
Thông tin của mình: [kể 3 đến 4 câu về việc này].
Sau đó gợi ý 3 loại tệp mình nên bỏ sẵn vào để bạn làm việc tốt hơn.
```

Nếu đang dùng ChatGPT, lập project, dán lời dặn vào và thêm một tệp đầu tiên. Lần chat kế tiếp, để ý xem bạn bớt phải giải thích bao nhiêu.
