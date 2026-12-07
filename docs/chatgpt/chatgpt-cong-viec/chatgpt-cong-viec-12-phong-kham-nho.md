---
title: Ở phòng khám, AI lo giấy tờ, bác sĩ quyết định
bai: 12
academy: chatgpt
khoa: chatgpt-cong-viec
desc: Bạn biết những việc trong phòng khám mà ChatGPT có thể hỗ trợ, cách đặt yêu cầu cho rõ, và ranh giới không được vượt khi liên quan đến người bệnh.
date: 2026-12-04
---

# Ở phòng khám, AI lo giấy tờ, bác sĩ quyết định

## Thời gian của bác sĩ đi đâu

Ở một phòng khám nha khoa ba ghế, bác sĩ cũng là chủ. Ngoài giờ khám, chị còn ghi hồ sơ, viết dặn dò sau nhổ răng, tra lại phác đồ (trình tự điều trị chuẩn cho một bệnh), và giải thích cho người nhà bệnh nhân.

Tài liệu của OpenAI cho ngành y viết cho người hành nghề, không phải cho người bệnh tự chữa. Ý chính: AI giúp bớt thời gian tìm bằng chứng, đối chiếu hướng dẫn và ghi chép. Người khám và quyết định vẫn là bác sĩ.

**ChatGPT for Healthcare.** Một không gian làm việc riêng mà OpenAI giới thiệu cho cơ sở y tế, được thiết kế theo yêu cầu bảo mật dữ liệu y tế của Mỹ (gọi là HIPAA) và trả lời kèm trích dẫn từ nguồn y khoa.

## Những chặng AI có thể hỗ trợ

Có ba nhóm việc, đi dọc theo một ca khám.

**Hỗ trợ suy nghĩ.** Gợi ý xét nghiệm nên cân nhắc, liệt kê các chẩn đoán có thể và điểm khác nhau giữa chúng, phác thảo kế hoạch điều trị để bác sĩ xem lại.

**Giấy tờ và giao tiếp.** Viết ghi chép ca khám theo mẫu hồ sơ, soạn lời dặn bệnh nhân bằng ngôn ngữ dễ hiểu, viết bản bàn giao khi chuyển bệnh nhân cho nơi khác.

**Tra cứu.** Đối chiếu một quyết định với bằng chứng và hướng dẫn chuyên môn, tìm lại tài liệu tham khảo, áp dụng quy trình nội bộ của chính phòng khám.

## Đặt yêu cầu cho rõ

Một yêu cầu tốt trong ngành y cần bốn thứ:

- **Vai trò của bạn.** Bác sĩ răng hàm mặt, điều dưỡng, lễ tân.
- **Bối cảnh.** Phòng khám tư, khám ngoại trú, trang thiết bị có gì.
- **Thông tin ca bệnh ở mức cần thiết.** Tuổi, tình trạng, điều đang nghi ngờ.
- **Kết quả muốn nhận.** Danh sách xếp theo ưu tiên, ghi chép theo mẫu, hay tờ dặn dò.

Hai mẹo đáng dùng. Khi nhờ gợi ý xét nghiệm, hỏi thêm kết quả đó sẽ làm thay đổi cách xử trí ra sao. Khi viết cho bệnh nhân, nói rõ người đọc là ai, ví dụ người lớn tuổi, ít quen thuật ngữ, để lời văn vừa tầm.

```ui chatgpt-chat
ask: Viết tờ dặn dò sau nhổ răng khôn cho bệnh nhân lớn tuổi, tối đa 150 chữ, chia Nên làm, Tránh làm, Khi nào cần gọi phòng khám.
answer: Nên làm: cắn chặt gạc 30 phút, chườm lạnh bên má, ăn cháo nguội. Tránh làm: súc miệng mạnh, dùng ống hút, hút thuốc trong 24 giờ. Gọi phòng khám khi: máu chảy không ngừng sau 2 giờ, sưng tăng sau ngày 3, hoặc sốt.
caption: Nói rõ người đọc là ai, rồi bác sĩ soát từng dòng trước khi in
```

## Ranh giới không được vượt

- **AI không khám bệnh.** Mọi gợi ý về chẩn đoán và điều trị phải được người có chứng chỉ hành nghề kiểm lại. Trách nhiệm chuyên môn không chuyển sang máy được.
- **Bảo vệ danh tính người bệnh.** Không dán họ tên, số điện thoại, số căn cước, ảnh chụp có mặt bệnh nhân vào ô chat. Mô tả ca bệnh không kèm thông tin nhận dạng.
- **Kiểm nguồn.** Câu trả lời có trích dẫn vẫn phải mở nguồn ra xem. Hướng dẫn nước ngoài chưa chắc khớp với quy định và thuốc đang lưu hành ở Việt Nam.
- **Tờ dặn dò phải được đọc lại.** Liều thuốc, thời gian kiêng, dấu hiệu cần quay lại khám: sai một chữ là có hậu quả.

## Thử ngay

Chọn một thủ thuật phòng khám bạn làm thường xuyên. Nhờ AI viết tờ dặn dò, rồi tự soát từng dòng trước khi in.

```prompt
Mình là [vai trò] tại một [loại phòng khám].
Hãy viết tờ dặn dò sau [tên thủ thuật] cho bệnh nhân là [mô tả người đọc, ví dụ người lớn tuổi].
Yêu cầu: tối đa 150 chữ, câu ngắn, không dùng thuật ngữ, chia thành "Nên làm", "Tránh làm", "Khi nào cần gọi phòng khám".
Không ghi tên thuốc hay liều lượng. Để trống chỗ đó cho bác sĩ điền.
Đánh dấu những câu bạn không chắc để mình kiểm lại.
```

## Chương cuối: mở khoá sức mạnh thật sự của AI

Bạn đã dùng AI trong khung chat. Những màn AI tự làm web, tự sửa hàng trăm tệp bạn thấy trên mạng đều chạy trong terminal. Chương cuối chỉ bạn cài Claude Code, Codex hoặc Antigravity chỉ bằng một dòng lệnh: [bắt đầu chương cuối](#/doc/terminal-01-terminal-la-gi).
