---
title: Kiểm tra câu trả lời của AI trước khi dùng
bai: 10
academy: claude
khoa: ai-fluency
desc: Bạn biết soi kết quả của AI qua ba lớp là nội dung, cách lập luận và cách trao đổi trước khi quyết định dùng.
date: 2026-12-04
---

# Kiểm tra câu trả lời của AI trước khi dùng

## Nghe trôi chảy chưa chắc đã đúng

AI viết rất mượt. Câu cú gọn gàng, giọng tự tin. Chính vì vậy mà dễ tin. Vậy tin đến đâu là vừa? Người chủ quán ăn nếm món trước khi bưng ra cho khách, dù đầu bếp nấu đã quen tay. Bài này chỉ bạn cách nếm câu trả lời của AI qua ba lớp.

**Discernment, thẩm định.** Tên của bước nếm đó. Đây là kỹ năng thứ ba trong bốn kỹ năng dùng AI (khung 4D của Rick Dakan và Joseph Feller): xem xét kỹ thứ AI trả về có thật sự đáp ứng điều bạn cần không.

Thẩm định là tấm gương của mô tả, tức việc nói rõ ý với AI. Ở bài 8, bạn nói rõ ba điều: muốn gì, làm cách nào, cư xử ra sao. Giờ bạn soi lại đúng ba điều ấy.

## Lớp 1: nội dung có dùng được không

**Product Discernment, thẩm định sản phẩm.** Xem chất lượng của thứ AI đưa ra.

Anh Long chủ homestay ở Hội An nhờ AI viết phần giới thiệu phòng. Anh tự hỏi:

- Có đúng sự thật không? AI viết "cách phố cổ 5 phút đi bộ" trong khi thực tế phải đi xe.
- Có đúng yêu cầu không? Anh cần đoạn ngắn, AI đưa nửa trang.
- Có hợp với khách của mình không? Giọng văn quá bóng bẩy so với một homestay gia đình.

```ui claude-chat
ask: Viết đoạn giới thiệu ngắn cho phòng homestay gia đình của mình ở Hội An.
answer: Phòng đôi rộng rãi, cửa sổ nhìn ra vườn chuối xanh mát, chỉ cách phố cổ 5 phút đi bộ. Buổi sáng có bánh mì và cà phê phin do chủ nhà tự pha.
caption: AI viết “5 phút đi bộ”, thực tế phải đi xe. Đây là lỗi nội dung cần bắt.
```

## Lớp 2: lập luận có vững không

**Process Discernment, thẩm định cách làm.** Xem AI đã đi tới kết quả bằng đường nào.

Anh Long nhờ AI gợi ý giá phòng mùa thấp điểm. AI đưa ra một con số. Con số nghe hợp lý, nhưng anh hỏi lại: "Bạn dựa vào đâu?" Hóa ra AI giả định quanh đó không có đối thủ, một điều sai hoàn toàn. Kết luận đẹp mà đứng trên giả định sai thì không dùng được. Hãy tập thói quen yêu cầu AI trình bày từng bước suy nghĩ.

```ui claude-chat
ask: Bạn dựa vào đâu để gợi ý giá 450.000đ một đêm cho mùa thấp điểm?
answer: Mình giả định quanh homestay của bạn ít chỗ lưu trú cạnh tranh. Nếu khu đó có nhiều homestay cùng hạng, giá mùa thấp điểm nên thấp hơn, khoảng 300.000–350.000đ.
caption: Hỏi lại “dựa vào đâu” để lộ ra giả định sai sau một con số đẹp.
```

## Lớp 3: cách trao đổi có giúp bạn không

**Performance Discernment, thẩm định cách thể hiện.** Xem cách AI làm việc với bạn trong cuộc trò chuyện.

Nó có khen mọi ý của bạn không? Có hỏi lại khi thiếu thông tin, hay cứ đoán? Có giải thích ở mức bạn hiểu được không? Nếu AI chỉ biết đồng tình, bạn đang mất đi một người góp ý. Khi đó hãy quay lại phần mô tả và dặn nó thẳng thắn hơn.

## Bạn bắt lỗi giỏi nhất trong nghề của mình

Thẩm định dựa trên hiểu biết của chính bạn. Bạn rành nghề mình, rành khách mình, nên bạn bắt lỗi ở đó nhanh nhất. Với lĩnh vực bạn không rành, như pháp lý hay sức khỏe, hãy thận trọng gấp đôi: kiểm tra ở nguồn chính thức hoặc hỏi người có chuyên môn.

## Thử ngay

Chọn một chủ đề bạn hiểu rất rõ, ví dụ cách chọn nguyên liệu trong nghề của bạn. Gửi cho AI:

```prompt
Hãy giải thích [chủ đề bạn rành] theo 3 cách khác nhau:
1. Cho một học sinh lớp 5.
2. Cho một người mới vào nghề.
3. Cho một người làm nghề lâu năm.
Mỗi cách tối đa 80 chữ.
```

Chấm từng bản theo ba lớp: nội dung có đúng không, lập luận có hợp lý không, giọng có hợp với người nghe không. Ghi lại lỗi bạn bắt được.
