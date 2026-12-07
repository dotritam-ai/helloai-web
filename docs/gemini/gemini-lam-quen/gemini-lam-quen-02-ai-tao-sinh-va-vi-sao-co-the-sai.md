---
title: Vì sao AI nói trôi chảy mà vẫn sai
bai: 2
academy: gemini
khoa: gemini-lam-quen
desc: Bạn hiểu bằng lời thường cách Gemini tạo ra câu trả lời, vì sao nó có lúc bịa, và biết kiểm tra gì trước khi dùng.
date: 2026-12-05
---

# Vì sao AI nói trôi chảy mà vẫn sai

Bạn hỏi Gemini một câu. Nó trả lời rất trôi chảy, rất tự tin. Rồi bạn phát hiện một con số sai. Vì sao lại thế? Hiểu cách nó tạo ra câu trả lời, bạn sẽ biết lúc nào cần kiểm lại.

## Máy học bằng cách xem thật nhiều ví dụ

Gemini thuộc loại AI tạo ra nội dung mới như chữ, hình, nhạc, thay vì chỉ tìm lại thứ có sẵn. Người ta gọi loại này là **AI tạo sinh** (generative AI).

Nó không suy nghĩ như người và không có cảm xúc. Nó giỏi một việc: nhận ra khuôn mẫu.

Hãy nghĩ đến một cô bé phụ mẹ bán phở từ nhỏ. Không ai dạy cô công thức. Cô chỉ nhìn hàng nghìn tô phở được làm ra. Lâu dần cô biết: bánh trước, thịt sau, hành rắc cuối cùng. Máy cũng "học" kiểu đó, gọi là **huấn luyện**: xem một lượng ví dụ khổng lồ rồi rút ra cái gì thường đi với cái gì.

## Nó đoán chữ tiếp theo

**Mô hình ngôn ngữ lớn** (LLM). Loại AI học chủ yếu từ chữ. Đây là "bộ máy" bên trong Gemini.

Cách nó viết khá đơn giản: nhìn câu hỏi của bạn và phần đã viết, rồi đoán chữ nào hợp lý để đi tiếp. Xong chữ đó, lại đoán chữ sau.

Bạn thử nhé. "Cà phê sữa ..." Bạn nghĩ ngay đến "đá". Cũng có thể là "nóng". Máy cũng vậy: có vài lựa chọn hợp lý và nó chọn một. Vì thế cùng một câu hỏi, hai lần hỏi có thể ra hai câu trả lời khác nhau. Đó cũng là lý do nó viết được những thứ mới.

## Vì sao có lúc nó bịa

Điều quan trọng nhất của bài này: Gemini **đoán chữ**, nó không tra sổ. Một câu nghe trôi chảy chưa chắc là câu đúng.

Có hai kiểu sai hay gặp.

**Bịa** (tiếng Anh gọi là hallucination, nghĩa là ảo giác). AI đưa ra thông tin không có thật nhưng viết rất tự tin. Chủ một xưởng in hỏi "quy định mới nhất về in bao bì thực phẩm". Gemini có thể kể ra một văn bản kèm số hiệu nghe rất thật, mà thật ra không tồn tại.

```ui gemini-chat
ask: Quy định mới nhất về in bao bì thực phẩm là gì?
answer: Theo Thông tư 00/2099/TT-MẪU về ghi nhãn thực phẩm, bao bì phải ghi rõ tên sản phẩm, thành phần, hạn sử dụng và mã truy xuất nguồn gốc in nổi trên mặt trước.
caption: Ví dụ câu bịa: số hiệu văn bản nghe rất thật nhưng có thể không tồn tại
```

**Hiểu nhầm ý.** Anh chủ quán hỏi "cách bảo quản đá". Anh muốn nói đá viên pha chế. AI lại trả lời về đá ốp lát. Lỗi này dễ thấy hơn, và sửa bằng cách nói rõ thêm.

```ui gemini-chat
ask: Cách bảo quản đá?
answer: Để giữ đá luôn bền đẹp, bạn nên lau bằng khăn mềm, tránh chất tẩy có axit và phủ lớp chống thấm định kỳ 1 đến 2 năm một lần.
caption: Gemini hiểu nhầm sang đá ốp lát, hãy nói rõ: đá viên dùng pha chế
```

## Dùng thế nào cho đúng

Xem Gemini là người giúp bạn khởi động, không phải người làm thay toàn bộ.

- Giao nó việc nghĩ ý tưởng, viết nháp, giải thích.
- Việc quyết định và chịu trách nhiệm vẫn là của bạn.
- Con số, tên riêng, ngày tháng, điều luật, giá cả: luôn kiểm tra lại ở nguồn gốc, như trang của cơ quan nhà nước, hợp đồng, hay người có chuyên môn.
- Thấy câu trả lời sai, bạn có thể bấm nút không thích dưới câu trả lời để báo. Phản hồi đó giúp sản phẩm tốt lên.

Mẹo nhỏ: thông tin càng cụ thể và càng quan trọng thì càng phải kiểm.

## Thử ngay

Hỏi Gemini một điều bạn biết rất rõ về chính nghề của mình, rồi chấm điểm câu trả lời.

```prompt
Hãy liệt kê 5 điều một người mới mở [loại hình kinh doanh của bạn] ở Việt Nam cần biết.
Mỗi điều viết 1 câu. Điều nào bạn không chắc thì ghi rõ "chưa chắc".
```

Đánh dấu ý nào đúng, ý nào sai, ý nào nghe hay nhưng chung chung. Từ nay, bạn sẽ đọc câu trả lời của AI bằng con mắt đó.

*Bài có tham khảo trang "Learn about generative AI" trong Trung tâm trợ giúp Gemini của Google. Lời giải thích và ví dụ là của Hello AI.*
