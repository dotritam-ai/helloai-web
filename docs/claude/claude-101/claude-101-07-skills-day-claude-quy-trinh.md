---
title: Dạy Claude làm đúng cách của bạn với Skills
bai: 7
academy: claude
khoa: claude-101
desc: Bạn biết dạy Claude một cách làm để dùng lại nhiều lần, phân biệt skill có sẵn với skill tự tạo, và biết khi nào dùng skill thay vì project.
date: 2026-12-04
---

# Dạy Claude làm đúng cách của bạn với Skills

## Một lần dạy, nhiều lần dùng

Bạn nhờ AI soạn báo giá, mỗi lần ra một kiểu. Lần nào cũng phải dặn lại từ đầu. Bài này chỉ cách dạy Claude một lần để lần sau nó làm y như vậy.

Nhân viên mới ở tiệm bánh được phát một tờ quy trình đóng hộp: lót giấy, đặt bánh, dán tem, buộc nơ. Ai làm cũng ra giống nhau.

**Skills.** Các gói hướng dẫn kèm tài nguyên mà Claude nạp vào khi cần, để làm một việc chuyên biệt theo cùng một cách mỗi lần. Chữ skill nghĩa là kỹ năng. Bạn có thể hiểu nó là tờ quy trình dành cho AI.

## Hai loại skill

**Skill của Anthropic.** Do Anthropic làm và bảo trì. Nhờ chúng mà Claude tạo được tệp Excel, Word, PowerPoint và PDF. Claude tự gọi khi phù hợp, bạn không cần cài hay bật gì riêng. Ví dụ bạn nhờ: "Lập bảng Excel theo dõi chi phí tháng, có công thức tính tổng". Kết quả là một tệp tải về được.

```ui claude-chat
ask: Lập bảng Excel theo dõi chi phí tháng, có công thức tính tổng.
answer: Mình đã tạo tệp chi-phi-thang-12.xlsx gồm các cột Ngày, Khoản chi, Nhóm, Số tiền. Dòng cuối có công thức tự cộng tổng, thêm dòng mới là tổng tự cập nhật. Bấm vào tệp để tải về.
caption: Claude dùng skill Excel có sẵn và trả về một tệp tải được.
```

**Skill tự tạo.** Do bạn hoặc công ty bạn soạn cho việc riêng. Chẳng hạn:

- Cách xưởng in soạn báo giá: thứ tự các mục, cách ghi điều khoản thanh toán.
- Mẫu biên bản họp giao ban của công ty du lịch.
- Bộ quy tắc thương hiệu áp vào mọi bộ trình chiếu.

Skills có ở mọi gói. Chúng cần môi trường để Claude tạo và sửa tệp, nên trong phần cài đặt, mục khả năng, bạn phải bật **Create and edit files** (tạo và sửa tệp). Ở gói tổ chức, người chủ tài khoản công ty quản lý việc này.

Bạn thường không phải nghĩ tới việc chọn skill. Claude tự chọn theo yêu cầu, và khi dùng skill nào, tên skill đó hiện ra trong phần diễn giải các bước nó làm.

## Tự tạo skill bằng cách trò chuyện

Bạn không cần biết lập trình. Cứ tả quy trình cho Claude như dạy một nhân viên mới: việc này làm khi nào, gồm những bước gì, thành phẩm trông ra sao, lỗi nào hay gặp. Claude giúp bạn đóng gói thành skill.

Mẹo để skill tốt: đưa một ví dụ đã làm đúng. Một báo giá mẫu nói được nhiều hơn mười dòng mô tả.

```ui claude-chat
ask: Giúp mình tạo skill soạn báo giá của xưởng in. Đây là một báo giá mẫu đã làm đúng.
file: bao-gia-mau.pdf
answer: Báo giá mẫu có 4 phần: thông tin khách, bảng hạng mục, thời gian giao, điều khoản thanh toán. Trước khi đóng gói thành skill, cho mình hỏi: xưởng thường lấy cọc bao nhiêu phần trăm?
caption: Đưa một báo giá mẫu, Claude dựa vào đó để hỏi thêm rồi đóng gói quy trình.
```

## Cẩn thận với skill lấy từ bên ngoài

Skill có thể chứa mã chạy được. Vì vậy:

- Chỉ cài skill từ nguồn bạn tin.
- Lấy từ người lạ thì mở ra xem nó làm gì trước khi dùng.
- Skill bạn tự tải lên chỉ mình bạn thấy cho tới khi bạn chia sẻ.

## Project hay skill

Project là góc làm việc riêng đã học ở bài 5. Nó dễ lẫn với skill. Cách nhớ:

| | Project | Skill |
|---|---|---|
| Chứa gì | Kiến thức: tài liệu, bối cảnh | Cách làm: các bước, tiêu chuẩn |
| Ví dụ | Hồ sơ khách sỉ của xưởng in | Quy trình soạn báo giá |
| Dùng ở đâu | Trong góc làm việc đó | Bất cứ khi nào việc đó xuất hiện |

Project trả lời câu "cần biết gì". Skill trả lời câu "làm thế nào". Hai thứ dùng chung với nhau rất hợp.

## Thử ngay

Chọn một việc bạn làm lặp lại và luôn theo cùng thứ tự. Viết nó ra thành tờ quy trình, bước đầu tiên để sau này thành skill.

```prompt
Mình hay làm việc này: [tên việc] ở [loại hình kinh doanh].
Hãy phỏng vấn mình từng câu một để ghi lại quy trình: khi nào làm, các bước, thành phẩm đạt chuẩn trông thế nào, lỗi hay gặp.
Cuối cùng viết lại thành một tờ hướng dẫn gọn mà người mới đọc là làm được.
```
