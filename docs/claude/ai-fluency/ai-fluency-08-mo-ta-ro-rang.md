---
title: Nói sao cho AI hiểu đúng ý bạn
bai: 8
academy: claude
khoa: ai-fluency
desc: Bạn biết ba điều cần nói rõ với AI là muốn gì, làm theo cách nào, cư xử ra sao và sửa được một yêu cầu sơ sài.
date: 2026-12-04
---

# Nói sao cho AI hiểu đúng ý bạn

## Vì sao AI hay làm lệch ý

Bạn nhờ AI một việc, nó trả về thứ không giống điều bạn nghĩ trong đầu. Lỗi thường nằm ở lời dặn. Giống dặn thợ sửa nhà: bạn không nói "sửa cho đẹp" rồi đi vắng. Bạn nói muốn căn phòng ra sao, làm theo trình tự nào, và trong lúc làm thì báo cho bạn thế nào.

**Description, mô tả.** Tên của kỹ năng này, kỹ năng thứ hai trong bốn kỹ năng dùng AI (khung 4D của Rick Dakan và Joseph Feller): truyền đạt cho AI đủ rõ để nó làm đúng điều bạn cần. Nhiều người nghĩ đây là chuyện tìm ra câu lệnh hay. Thật ra nó rộng hơn, gồm ba phần như lúc dặn thợ.

## Phần 1: bạn muốn nhận về cái gì

**Product Description, mô tả sản phẩm.** Nói rõ thứ bạn muốn cầm trên tay: loại nội dung, cho ai đọc, dài bao nhiêu, trình bày thế nào.

Chủ tiệm trà sữa viết "viết bài quảng cáo" thì AI phải đoán. Viết "bài đăng Facebook khoảng 80 chữ, giới thiệu trà đào mới, cho sinh viên quanh trường, cuối bài có giờ mở cửa" thì AI có đích để nhắm.

## Phần 2: nên làm theo cách nào

**Process Description, mô tả cách làm.** Nói cho AI biết trình tự hoặc phương pháp bạn muốn.

Ví dụ: "Trước tiên đọc ba bài đăng cũ mình dán bên dưới để bắt giọng. Sau đó đưa ra ba ý tưởng. Chờ mình chọn một ý rồi mới viết bài hoàn chỉnh." Cùng một sản phẩm, cách đi khác nhau cho kết quả khác nhau.

## Phần 3: AI nên cư xử ra sao

**Performance Description, mô tả cách thể hiện.** Nói cho AI biết nên trò chuyện với bạn thế nào: giọng điệu, mức chi tiết, thẳng thắn hay nhẹ nhàng.

Ví dụ: "Trả lời ngắn gọn. Nếu ý tưởng của mình dở, cứ nói thẳng và giải thích vì sao. Thiếu thông tin thì hỏi lại, đừng tự đoán." Phần này hay bị bỏ quên nhất, và nó quyết định bạn có một cộng sự biết góp ý hay chỉ có một người gật đầu.

```ui claude-chat
ask: Nếu ý tưởng của mình dở, cứ nói thẳng. Mình định đặt tên món trà đào mới là “Đào Tiên”.
answer: Nói thẳng nhé: “Đào Tiên” dễ nhớ nhưng nhiều quán đã dùng, khách khó nhận ra là của tiệm bạn. Mình gợi ý hai tên riêng hơn: “Đào Sân Trường” và “Đào Chiều Thứ Sáu”.
caption: Dặn AI cách cư xử, bạn có người góp ý thật thay vì người chỉ gật đầu.
```

## Trước và sau

| Sơ sài | Rõ ràng |
|---|---|
| Viết tin nhắn cho khách | Viết tin nhắn Zalo dưới 50 chữ nhắc khách lịch hẹn ngày mai, giọng lịch sự, xưng "em", có số điện thoại để đổi lịch |
| Góp ý bảng giá giúp mình | Đọc bảng giá bên dưới như một khách lần đầu ghé tiệm. Chỉ ra 3 chỗ khó hiểu nhất, xếp từ nặng đến nhẹ. Chưa cần viết lại |

Dòng thứ hai trong bảng có đủ cả ba phần: sản phẩm là ba chỗ khó hiểu, cách làm là đọc bằng con mắt khách mới, cách thể hiện là chỉ góp ý chứ chưa sửa.

```ui claude-chat
ask: Đọc bảng giá bên dưới như một khách lần đầu ghé tiệm. Chỉ ra 3 chỗ khó hiểu nhất, xếp từ nặng đến nhẹ. Chưa cần viết lại.
file: bang-gia-tra-sua.pdf
answer: 1. Combo A và Combo B không ghi gồm những món gì. 2. Giá size L không rõ đã gồm topping hay chưa. 3. Chữ “Best seller” gắn ở 6 món, khách không biết món nào thật sự nổi bật.
caption: Đủ ba phần: sản phẩm, cách làm, cách thể hiện. AI chỉ góp ý, chưa sửa.
```

## Thử ngay

Tìm lại một câu bạn từng gửi cho AI mà kết quả không vừa ý. Nếu không có, dùng câu "Viết bài giới thiệu tiệm của mình". Viết lại câu đó theo khung dưới đây rồi gửi, và so hai kết quả:

```prompt
Thứ mình cần: [loại nội dung, cho ai, độ dài, hình thức].
Cách làm: [các bước theo thứ tự, tài liệu cần đọc trước].
Cách trao đổi với mình: [giọng điệu, mức chi tiết, có hỏi lại khi thiếu thông tin không].
Bối cảnh: mình là chủ [loại hình kinh doanh], khách của mình là [mô tả khách].
```
