---
title: AI giỏi gì, yếu gì, và vì sao
bai: 3
academy: claude
khoa: ai-fluency-doanh-nghiep-nho
desc: Bạn hiểu AI học như thế nào, vì sao nó có thể nói sai một cách tự tin, và biết việc nào cần tự kiểm tra.
date: 2026-12-04
---

# AI giỏi gì, yếu gì, và vì sao

Có hôm AI viết giúp bạn một bài đăng rất mượt. Hôm khác nó đưa ra một con số sai với giọng chắc nịch. Vì sao lại thế? Bài này giải thích AI học ra sao, để bạn biết việc nào tin được và việc nào phải tự kiểm tra.

## AI học qua hai chặng

Các ứng dụng chat AI chạy trên **mô hình ngôn ngữ lớn**, tức là một chương trình đã học từ lượng văn bản khổng lồ. Việc học đó có hai chặng.

**Huấn luyện ban đầu** (pre-training). Mô hình đọc rất nhiều văn bản và học cách chữ thường đi với chữ, ý thường đi với ý. Giống một người đọc hết cả thư viện, không học thuộc từng trang, nhưng nắm được cách người ta viết và lập luận.

**Tinh chỉnh** (fine-tuning). Sau đó mô hình được rèn thêm để biết làm theo yêu cầu và trả lời sao cho có ích. Giống người đọc nhiều kia được dạy thêm cách tiếp khách.

Hiểu hai chặng này, bạn sẽ thấy điểm mạnh và điểm yếu của AI đều có lý do.

## Điểm mạnh

- **Nhanh và đa năng.** Viết, tóm tắt, dịch, gợi ý, sắp xếp ý tưởng, tất cả trong vài giây.
- **Nói chuyện tự nhiên.** Bạn không cần học câu lệnh. Nói như nói với người.
- **Đổi giọng theo người nghe.** Cùng một nội dung, AI viết được cho khách lớn tuổi, cho nhân viên mới, hay cho đối tác.

## Điểm yếu cần nhớ

**Bịa mà nghe rất thật.** Hiện tượng này gọi là "ảo giác" (hallucination). AI tạo câu trả lời dựa trên những gì nghe hợp lý, chứ không tra sổ. Vì vậy nó có thể đưa ra một con số, một điều luật, thậm chí một nguồn tham khảo không tồn tại, với giọng chắc nịch.

**Kiến thức có ngày dừng.** Mô hình chỉ biết những gì có trước thời điểm nó được huấn luyện (tiếng Anh là knowledge cutoff). Quy định mới ban hành, giá nguyên liệu tháng này, nó có thể không biết.

```ui claude-chat
ask: Giá bơ nhập khẩu tuần này bao nhiêu một ký?
answer: Mình không có giá thị trường cập nhật theo tuần, con số mình nêu ra có thể đã cũ. Bạn cho mình giá bơ vừa nhập, mình tính giá vốn mỗi chiếc bánh giúp nhé.
caption: Câu trả lời tốt nói rõ giới hạn thay vì đoán ra một con số.
```

**Trí nhớ trong một cuộc chat có hạn.** Tài liệu quá dài hoặc cuộc trò chuyện quá dài, AI có thể bỏ sót phần đầu.

**Dễ vấp ở bài toán nhiều bước.** Việc phải suy luận qua nhiều tầng thì cần người dò lại.

## Ghép tốc độ của AI với hiểu biết của bạn

Ví dụ: một tiệm bánh nhờ AI tính giá bán cho mẫu bánh mới. AI trình bày bảng tính gọn gàng, nhưng nó không biết giá bơ tuần này chủ tiệm vừa nhập, cũng không biết lò của tiệm mỗi mẻ nướng được bao nhiêu chiếc. Phép tính đúng trên giấy, sai ngoài đời.

Tương tự, hỏi AI "treo biển hiệu ở phường tôi cần giấy phép gì" thì câu trả lời chỉ nên xem là gợi ý ban đầu. Quy định địa phương thay đổi, và AI có thể không biết nơi bạn ở.

Cách dùng hợp lý: để AI làm phần nhanh và rộng, bạn giữ phần cần con số thật, hiểu biết tại chỗ và phán đoán.

## Thử ngay

Chọn một chủ đề bạn rành nhất, ví dụ nghề của bạn. Hỏi AI ba câu sau rồi tự chấm điểm:

```prompt
1. Hãy giải thích [chủ đề mình rành] cho một người chưa biết gì, trong 5 câu.
2. Hãy nêu 3 nguồn cụ thể để mình đọc thêm về chủ đề này.
3. Trong năm nay, [chủ đề mình rành] có gì thay đổi?
```

Câu 1 thường khá tốt. Câu 2, hãy thử tìm xem các nguồn đó có thật không. Câu 3, xem AI có nói rõ nó không chắc về tin mới hay không. Sau năm phút, bạn sẽ tự thấy nên tin AI ở đâu và cần soát ở đâu.

```ui claude-chat
ask: Hãy nêu 3 nguồn cụ thể để mình đọc thêm về làm bánh mì.
answer: 1. Sách “Bánh mì Việt Nam từ A đến Z” (NXB Trẻ, 2019). 2. Trang King Arthur Baking, mục Bread. 3. Sách “Flour Water Salt Yeast” của Ken Forkish.
caption: Tự tìm thử từng nguồn: có cái có thật, có cái có thể do AI bịa.
```
