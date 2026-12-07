---
title: AI viết ra câu trả lời bằng cách nào
bai: 4
academy: claude
khoa: ai-fluency
desc: Bạn hiểu AI viết ra câu trả lời từ đâu, để biết vì sao phải đưa thông tin cho nó và vì sao phải kiểm tra lại.
date: 2026-12-04
---

# AI viết ra câu trả lời bằng cách nào

Bạn hỏi AI một câu, vài giây sau nó trả về cả đoạn văn trôi chảy. Nó lấy những chữ đó ở đâu ra? Bài này giải thích bằng hình ảnh một người thợ may. Hiểu rồi, bạn sẽ biết vì sao phải đưa thông tin cho AI và vì sao phải kiểm tra lại.

## Khác gì AI kiểu cũ

AI đã có trong đời sống từ lâu. Bộ lọc thư rác xếp thư vào hai ô: rác hoặc không rác. Hệ thống kiểu đó phân loại và phân tích thứ đã có sẵn.

**AI tạo sinh (generative AI).** Loại AI làm ra nội dung mới: một đoạn văn, một bức hình, một bảng kế hoạch chưa từng tồn tại trước khi bạn hỏi.

**Mô hình ngôn ngữ lớn (large language model, viết tắt LLM).** Bộ máy đứng sau các công cụ chat AI. Nó được luyện trên một lượng văn bản khổng lồ để viết tiếp chữ sao cho hợp lý.

## Bộ máy được làm ra qua ba bước

Hãy hình dung việc đào tạo một người thợ may.

**Transformer.** Tên của kiểu thiết kế bên trong mô hình. Điểm mạnh của nó là nhìn được cả câu, cả đoạn cùng lúc, và hiểu chữ nào liên quan đến chữ nào. Giống người thợ có con mắt nhìn tổng thể bộ đồ, không chỉ nhìn từng đường kim.

**Pre-training, luyện nền.** Mô hình đọc rất nhiều văn bản và tập đoán phần chữ tiếp theo. Qua đó nó thấm ngữ pháp, kiến thức phổ thông, cách lập luận. Giống người thợ học nghề nhiều năm, xem qua hàng nghìn mẫu áo.

**Fine-tuning, tinh chỉnh.** Sau khi có nền, mô hình được luyện thêm để biết làm theo yêu cầu, trả lời có ích và cư xử đúng mực. Giống người thợ lành nghề được dạy thêm cách tiếp khách và nhận đơn.

## Bàn làm việc của AI

**Context window, cửa sổ ngữ cảnh.** Lượng chữ AI nhìn thấy được trong một lần làm việc, gồm lời bạn dặn, tài liệu bạn dán vào và các câu trả lời trước đó.

Hãy coi nó như mặt bàn cắt vải. Bàn rộng nhưng có giới hạn. Cuộc trò chuyện quá dài hoặc tài liệu quá lớn thì phần đầu có thể rơi khỏi bàn, và AI không còn nhìn thấy nữa. Thứ gì không nằm trên bàn thì AI không biết, kể cả chuyện bạn đã nói trong một cuộc trò chuyện khác.

## Những khả năng không ai dạy riêng

**Emergent capabilities, khả năng tự nảy sinh.** Những việc mô hình làm được dù không ai luyện riêng cho việc đó.

Mô hình chỉ tập đoán chữ tiếp theo. Nhưng khi đủ lớn, nó lại tóm tắt được, dịch được, viết được thơ, giải thích được bảng số liệu. Điều này có hai mặt: AI làm được nhiều việc hơn bạn tưởng, và cũng khó đoán trước hơn một phần mềm thông thường.

## Điều cần mang theo

AI viết ra câu trả lời nghe hợp lý dựa trên những gì nó đã học và những gì đang nằm trong cửa sổ ngữ cảnh. Nó không tra sổ sách của tiệm bạn, trừ khi bạn đưa vào. Hiểu điều này, bạn sẽ biết vì sao phải cung cấp thông tin và vì sao phải kiểm tra lại.

## Thử ngay

Gửi câu sau cho một công cụ chat AI và đọc xem nó tự giải thích về mình ra sao:

```prompt
Hãy giải thích cho một chủ [loại hình kinh doanh] chưa biết gì về công nghệ: bạn tạo ra câu trả lời bằng cách nào? Dùng một ví dụ đời thường, tối đa 120 chữ.
```

Sau đó hỏi thêm: "Hôm qua tiệm mình bán được bao nhiêu đơn?" Bạn sẽ thấy AI chỉ biết thứ bạn đã đưa cho nó.

```ui claude-chat
ask: Hôm qua tiệm mình bán được bao nhiêu đơn?
answer: Mình không xem được sổ bán hàng hay phần mềm thu ngân của tiệm, nên không biết con số này. Bạn dán số liệu hôm qua vào đây, mình cộng và tóm tắt giúp ngay.
caption: AI chỉ biết thứ nằm trên bàn làm việc của nó, tức là thứ bạn đưa vào.
```
