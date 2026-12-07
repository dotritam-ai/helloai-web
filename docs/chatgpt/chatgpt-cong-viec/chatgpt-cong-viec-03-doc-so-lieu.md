---
title: Đọc số liệu cửa hàng cùng ChatGPT
bai: 3
academy: chatgpt
khoa: chatgpt-cong-viec
desc: Bạn biết cách đưa một bảng số liệu cho ChatGPT, hỏi đúng câu để ra điều cần biết, và kiểm tra lại con số trước khi quyết định.
date: 2026-12-04
---

# Đọc số liệu cửa hàng cùng ChatGPT

## Bạn có số liệu, chỉ là chưa ai đọc

Phần mềm bán hàng nào cũng cho xuất ra một bảng: ngày, món, số lượng, tiền. Phần lớn chủ shop tải về một lần rồi để đó, vì nhìn vào chỉ thấy hàng nghìn dòng.

ChatGPT hữu ích nhất ở chặng đầu của việc đọc số: xem trong bảng có gì, chỗ nào bất thường, nên đào sâu vào đâu. Nó cũng dọn bảng, vẽ biểu đồ đơn giản và viết tóm tắt để bạn gửi cho người khác.

## Hai nơi để làm việc với số

**Phân tích dữ liệu trong ChatGPT.** Bạn tải lên một file bảng tính (Excel, hoặc CSV, loại file bảng đơn giản mà phần mềm nào cũng xuất được), hoặc dán thẳng bảng vào ô chat. ChatGPT đọc, tính và trả lại bảng, biểu đồ cùng lời giải thích.

**ChatGPT trong Excel và Google Sheets.** Một khung chat nằm ngay bên cạnh bảng tính. Bạn nhờ bằng lời thường, nó sửa trong bảng và bạn xem kết quả tại chỗ. Tính năng này phải được bật trên bảng tính đó và còn tùy vào thiết lập tài khoản của bạn.

Khi làm ngay trong bảng tính, hãy nói rõ: dùng trang tính nào, trang nào không được đụng vào, và bạn muốn xem kế hoạch trước khi nó sửa.

## Hỏi sao cho ra điều cần biết

**Bắt đầu từ quyết định.** "Phân tích file này giúp tôi" quá rộng. Hãy nói điều bạn đang phân vân: "Mình đang tính bỏ ca tối thứ Hai và thứ Ba. Số liệu có ủng hộ không?"

**Giải thích bảng của bạn.** Số liệu của tháng nào. Mỗi cột nghĩa là gì. Cột "tiền" là trước hay sau giảm giá. Đơn hủy có nằm trong bảng không. AI không đoán được những điều này.

**Xin cách làm trước, kết luận sau.** Bảo nó xem qua bảng, nói nó thấy gì, và định kiểm tra những giả thuyết nào. Bạn duyệt rồi mới cho chạy. Cách này bắt được hiểu lầm từ sớm.

```ui chatgpt-chat
ask: Mình đang tính bỏ ca tối thứ Hai và thứ Ba. Trước hết cho biết bảng có gì, chỗ nào thiếu hoặc bất thường. Chưa cần kết luận.
answer: Bảng có 30 ngày, 4 cột: ngày, ca, số đơn, tiền. Ngày 14 thiếu dữ liệu ca tối. Mình định so số đơn và tiền ca tối thứ Hai, thứ Ba với các tối khác. Bạn duyệt thì mình chạy.
file: doanh-thu-30-ngay.csv
caption: Xin AI nói nó thấy gì và định kiểm gì, bạn duyệt rồi mới cho kết luận
```

**Nói rõ biểu đồ.** Vẽ cái gì, chia theo ngày trong tuần hay theo món, ghi nhãn ra sao.

**Xin thứ dùng lại được.** Một bảng sạch cuối cùng, hoặc năm dòng tóm tắt để dán vào nhóm Zalo.

## Đừng tin con số chưa kiểm

Đây là phần quan trọng nhất của bài.

- **Hỏi nó đã tính thế nào.** Công thức gì, giả định gì, có dòng nào bị thiếu hay tăng vọt bất thường không.
- **Tự kiểm vài con số chính.** Lấy một ngày bất kỳ, cộng tay, so với kết quả của AI. Lệch thì dừng lại hỏi.
- **Hai thứ đi cùng nhau chưa chắc cái này gây ra cái kia.** Tuần bạn đăng bài nhiều và doanh thu tăng, có thể vì bài đăng, cũng có thể vì tuần đó có lương.
- **Bảo AI nói ra chỗ yếu của dữ liệu.** Một tháng số liệu thì chưa nói được gì về cả năm.

Một chuyện nữa, không liên quan tới tính toán: trước khi tải file lên, hãy xóa những cột không cần cho câu hỏi, như tên và số điện thoại khách.

## Thử ngay

Xuất doanh thu 30 ngày gần nhất từ phần mềm bán hàng. Xóa cột thông tin khách. Tải lên và gửi mẫu dưới đây.

```prompt
Đây là doanh thu [khoảng thời gian] của [loại cửa hàng].
Ý nghĩa các cột: [tên cột, nghĩa là gì].
Mình cần quyết định: [điều đang phân vân].
Trước hết hãy xem qua bảng và cho mình biết: bảng có gì, chỗ nào thiếu hoặc bất thường, và bạn định kiểm tra những gì. Chưa cần kết luận.
```
