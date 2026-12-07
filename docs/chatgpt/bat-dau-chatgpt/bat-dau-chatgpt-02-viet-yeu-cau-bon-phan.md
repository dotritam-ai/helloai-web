---
title: Viết yêu cầu để ChatGPT làm đúng ý
bai: 2
academy: chatgpt
khoa: bat-dau-chatgpt
desc: Bạn viết được một yêu cầu đủ bốn phần gồm đích đến, bối cảnh, hình thức và giới hạn, rồi biết chỉnh kết quả bằng tin nhắn tiếp theo.
date: 2026-12-04
---

# Viết yêu cầu để ChatGPT làm đúng ý

Bạn nhờ ChatGPT viết tin nhắn cho khách. Nó viết trôi chảy nhưng không dùng được. Thường là vì lời nhờ còn thiếu ý. Học xong bài này, bạn biết cần nói thêm gì để nó làm đúng ý.

## Việc nhỏ thì nói ngắn

Không phải lúc nào cũng cần viết dài. "Dịch câu này sang tiếng Anh" hay "sửa lỗi chính tả đoạn sau" là đủ. Yêu cầu ngắn cho việc nhỏ là chuyện bình thường.

Việc lớn hơn thì khác. Khi kết quả sẽ đến tay khách hoặc nhân viên, bạn nên nói rõ hơn. Có bốn phần đáng nhớ.

## Bốn phần của một yêu cầu tốt

Lấy ví dụ một phòng khám nha khoa muốn nhắc khách cũ quay lại lấy cao răng.

**1. Đích đến.** Bạn muốn có gì trong tay, và cho ai đọc. Đừng tả từng bước phải làm, hãy tả kết quả. *"Mình cần một tin nhắn Zalo nhắc khách đã quá 6 tháng chưa tái khám. Người đọc là khách từ 30 đến 50 tuổi."*

**2. Bối cảnh.** Những điều AI không thể tự biết. Chỉ đưa thứ làm thay đổi câu trả lời, và nói rõ dùng nó thế nào. *"Phòng khám ở Đà Nẵng, mở cả Chủ nhật. Dưới đây là tin nhắn cũ bị khách chê là giống quảng cáo, đừng viết giống vậy."*

**3. Hình thức.** Kết quả trông ra sao và sẽ dùng ở đâu. *"Tối đa 4 dòng để đọc được trên màn hình khóa. Cho mình 2 bản để chọn."*

**4. Giới hạn.** Vài điều không được làm, chọn những điều thật sự gây rắc rối nếu sai. *"Không hứa giảm giá. Không nhắc đến tình trạng răng của khách."*

Không cần nhiều giới hạn. Hai ba cái đúng chỗ tốt hơn mười cái chung chung.

```ui chatgpt-chat
ask: Viết tin Zalo nhắc khách quá 6 tháng chưa tái khám. Phòng khám ở Đà Nẵng, mở cả Chủ nhật. Tối đa 4 dòng, 2 bản, không hứa giảm giá.
answer: Bản 1: Chào anh chị, đã hơn 6 tháng mình chưa gặp lại. Phòng khám mở cả Chủ nhật, anh chị ghé lấy cao răng nhé. Bản 2: Anh chị dạo này khỏe không ạ? Cuối tuần phòng khám vẫn mở, hẹn gặp anh chị.
caption: Một tin nhắn đủ bốn phần: đích đến, bối cảnh, hình thức, giới hạn
```

## Sửa bằng tin nhắn, đừng làm lại từ đầu

Kết quả chưa ưng thì đừng xóa cuộc trò chuyện. Nói cụ thể chỗ cần đổi.

| Nhắn mơ hồ | Nhắn cụ thể |
|---|---|
| Chưa hay lắm | Câu mở đầu hơi lạnh. Thêm lời hỏi thăm trước khi nhắc lịch |
| Viết lại đi | Giữ bản 2, bỏ dòng cuối, đổi "quý khách" thành "anh chị" |

Nhắn càng cụ thể, lượt sau càng gần đích.

## Khi ChatGPT được chạm vào công cụ khác

ChatGPT có thể được nối với nguồn dữ liệu bên ngoài như hộp thư hay kho tài liệu của bạn. Lúc đó phần giới hạn trở nên quan trọng hơn hẳn. Một câu như *"chỉ soạn nháp, không gửi đi"* ngăn được chuyện đáng tiếc. Hãy tập thói quen này ngay từ bây giờ.

Bạn cũng có thể lưu sẵn sở thích của mình để khỏi nhắc lại mỗi lần. Bài sau nói về việc đó.

## Ghép lại thành một mẫu

Bốn phần trên không cần đúng thứ tự, cũng không cần ghi tên từng phần. Viết như đang dặn một người mới vào làm là được.

```prompt
Mình cần [kết quả muốn có] để gửi cho [ai sẽ đọc].
Bối cảnh: [2 đến 3 điều AI cần biết về cửa hàng, khách, tình huống].
Tài liệu kèm theo (nếu có): [dán vào đây] và hãy dùng nó để [mục đích].
Hình thức: [độ dài, số bản, nơi sẽ dùng].
Lưu ý: không [điều 1], không [điều 2].
Nếu thiếu thông tin quan trọng, hỏi lại mình trước khi viết.
```

## Thử ngay

Tìm một yêu cầu bạn từng gửi cho AI mà kết quả làm bạn thất vọng. Viết lại nó theo mẫu trên, điền đủ bốn phần, rồi gửi. Đặt hai kết quả cạnh nhau và tự hỏi: phần nào trong bốn phần đã tạo ra khác biệt lớn nhất? Lần sau bạn sẽ biết nên đầu tư chữ vào đâu.
