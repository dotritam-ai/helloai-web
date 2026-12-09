---
title: Tập xử lý lời từ chối với một khách hàng ảo
nganh: Sales
bai: 3
gain: Gặp khách mới biết mình bí lời → AI đóng vai khách để tập trước
desc: Cho AI đóng vai khách khó tính, đưa ra đúng những lời từ chối bạn hay gặp; bạn trả lời, AI chấm và gợi ý cách nói tốt hơn.
kieu: dong-vai
date: 2026-12-09
---

# Tập xử lý lời từ chối với một khách hàng ảo

## Cái gì

"Giá bên em cao quá." "Để anh suy nghĩ thêm." "Bên anh đang dùng bên khác rồi." Người bán nào cũng gặp những câu này, và thường chỉ nghĩ ra câu trả lời hay khi đã cúp máy. AI đóng vai một khách hàng khó tính, nói đúng những câu từ chối bạn hay gặp. Bạn trả lời như đang gặp khách thật. Hết lượt, AI chấm và chỉ ra chỗ nói tốt, chỗ nên đổi.

Ý tưởng dựa trên kỹ năng **handle-objection** trong bộ **Sales** của Anthropic (kho [knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins)): tìm xem khách **thật sự** lo điều gì đằng sau câu từ chối, câu trả lời nào từng hiệu quả, và dùng bằng chứng nào. Bài này đem cách nghĩ đó vào phòng tập.

```ui ung-dong-vai
title: Phòng tập · Khách mua phần mềm bán hàng
khach: Giá bên em cao hơn bên kia 20%. | Nhưng bên kia cũng có báo cáo y vậy mà.
ban: Dạ, anh đang so với gói nào bên đó ạ? Gói bên em đã gồm cài đặt và đào tạo nhân viên. | Đúng ạ. Khác ở chỗ bên em đồng bộ kho theo thời gian thực, anh đỡ cảnh bán hàng đã hết.
cham: Tốt: hỏi lại trước khi giải thích giá. | Nên thêm: một con số thật, ví dụ khách cũ giảm bao nhiêu đơn bán lố. | Tránh nói "bên kia" nhiều lần, nói về lợi ích của anh ấy.
diem: 7/10
caption: AI đóng vai khách từ chối, bạn trả lời, cuối lượt AI nhận xét và chấm điểm.
```

## Giúp được gì

- Có sẵn câu trả lời cho những lời từ chối hay gặp nhất, không còn bí lời.
- Tập được bất cứ lúc nào, không phải nhờ đồng nghiệp đóng vai.
- Nhân viên mới tập trước khi gặp khách thật, bớt mất khách vì lúng túng.

## Cách thực hiện

1. Ghi 5 lời từ chối hay gặp và thông tin sản phẩm.
2. Dán câu lệnh bên dưới vào AI. Trên điện thoại, bật trò chuyện bằng giọng nói.
3. Trả lời như thật, đọc nhận xét, tập lại ở mức khó hơn.

```ui ung-bam
app: giong
lenh: Bạn đóng vai khách hàng là trưởng phòng mua hàng…
khach: Khách: Giá bên em cao hơn bên kia 20%.
ban: Bạn: Dạ, anh đang so với gói nào bên đó ạ?
caption: Trên điện thoại: dán câu lệnh, gửi, rồi bấm biểu tượng giọng nói để tập như gọi điện thật.
```

```
Bạn đóng vai khách hàng [mô tả: chức danh, công ty, đang dùng sản phẩm nào] trong một buổi gặp bán hàng.
Sản phẩm tôi bán: [tên, giá, 3 điểm mạnh]. Đối thủ chính: [tên].
Hãy đưa ra lần lượt các lời từ chối sau, mỗi lượt một câu, chờ tôi trả lời rồi mới nói tiếp: [liệt kê 3 đến 5 lời từ chối].
Phản ứng như khách thật: tôi trả lời tốt thì dịu lại, trả lời vòng vo thì hỏi vặn.
Sau lời từ chối cuối, thoát vai và nhận xét:
1. Điểm trên 10 cho từng câu trả lời của tôi, kèm lý do.
2. Khách thật sự lo điều gì đằng sau mỗi lời từ chối.
3. Một cách nói tốt hơn cho câu trả lời yếu nhất.
Mức độ khó: [dễ / vừa / khó].
```

## Tips

- Đưa AI lời từ chối **thật** bạn từng nghe, càng đúng nguyên văn càng tốt.
- Cả nhóm dùng chung một câu lệnh, cuối tuần so điểm và chia sẻ câu trả lời hay nhất.
- AI không biết sự thật về sản phẩm của bạn ngoài những gì bạn kể. Câu trả lời mẫu của nó phải được kiểm trước khi dùng với khách.
- Tập 10 phút mỗi sáng hiệu quả hơn một buổi dài mỗi tháng.

## Nguồn tham khảo

- [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins), bộ Sales, kỹ năng handle-objection.
