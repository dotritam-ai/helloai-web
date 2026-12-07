---
title: Việc nào để AI lo, việc nào bạn giữ?
bai: 6
academy: claude
khoa: ai-fluency-doanh-nghiep-nho
desc: Bạn biết chia việc lặp lại thành ba rổ, và dựng được một quy trình dùng AI có hướng dẫn rõ, có thử nghiệm, có bước duyệt.
date: 2026-12-04
---

# Việc nào để AI lo, việc nào bạn giữ?

## Từ làm một lần sang làm đều đặn

Tuần nào bạn cũng trả lời những câu hỏi giống nhau của khách, soạn những tin nhắn giống nhau. Việc nào trong số đó nên để AI lo? Việc nào bạn phải giữ?

Các bài trước dạy từng năng lực riêng. Bài này ghép chúng lại thành một **quy trình**, tức là một chuỗi bước cố định mà bạn hoặc nhân viên lặp lại được mỗi ngày.

Điều quan trọng nhất của bài: việc AI làm được chưa chắc là việc AI nên làm.

## Ba rổ việc

Lấy mọi việc lặp đi lặp lại trong tiệm và chia vào ba rổ.

| Rổ | Loại việc | Ví dụ ở một công ty du lịch nhỏ |
|---|---|---|
| AI lo | Việc có câu trả lời chuẩn, sai cũng dễ sửa | Trả lời giờ khởi hành, hành lý được mang, điểm đón |
| AI nháp, người quyết | Việc cần phán đoán nhưng có phần soạn thảo nặng | Soạn lịch trình theo yêu cầu riêng, soạn báo giá đoàn |
| Người lo | Việc cần cảm thông hoặc có hệ quả lớn | Khách khiếu nại, hoàn tiền, đổi lịch vì việc gia đình |

Một khách đang bực vì chuyến đi bị huỷ không cần câu trả lời nhanh nhất. Họ cần một người thật lắng nghe. Giao việc đó cho máy là tiết kiệm nhầm chỗ.

## Ba điều làm nên một quy trình chạy được

Chọn xong việc cho rổ "AI lo", bạn cần thêm ba thứ.

**Hướng dẫn chính xác.** Viết cho AI như viết cho nhân viên ngày đầu đi làm: được trả lời gì, lấy thông tin từ đâu, giọng văn ra sao, gặp trường hợp nào thì dừng lại và chuyển cho người.

**Thử với tình huống thật.** Lấy mười câu hỏi khách đã từng gửi, cho AI trả lời thử. Câu nào sai, sửa hướng dẫn rồi thử lại. Đừng đưa vào dùng khi chưa thử.

```ui claude-chat
ask: Khách hỏi: tour Huế mấy giờ đón ở khách sạn?
answer: Dạ, xe đón lúc 7h15 tại sảnh khách sạn ạ. Anh chị nhớ mang theo giấy tờ tuỳ thân và có mặt trước 5 phút nhé.
caption: Thử bằng câu khách từng hỏi. Câu nào sai thì sửa hướng dẫn rồi thử lại.
```

**Bước duyệt.** Luôn có một người xem lại. Lúc đầu xem mọi câu trả lời. Khi đã ổn định, xem ngẫu nhiên một phần mỗi tuần.

## Bốn năng lực nằm ở đâu

Nhìn lại, quy trình trên dùng đủ bốn năng lực của khung 4D:

- Chia ba rổ là **Giao việc** (Delegation).
- Viết hướng dẫn chính xác là **Mô tả** (Description).
- Thử với tình huống thật là **Thẩm định** (Discernment).
- Bước duyệt và người đứng tên là **Chịu trách nhiệm** (Diligence).

Khi một quy trình trục trặc, hãy hỏi xem trong bốn khâu này khâu nào đang yếu. Thường bạn sẽ tìm ra ngay.

## Thử ngay

Viết ra 5 đến 10 việc bạn lặp lại mỗi tuần. Tự chia vào ba rổ trước. Sau đó nhờ AI phản biện bằng câu sau:

```prompt
Mình là chủ [loại hình kinh doanh]. Đây là các việc lặp lại hằng tuần và rổ mình đã xếp cho từng việc:
[dán danh sách, mỗi việc ghi kèm: AI lo / AI nháp, người quyết / người lo]
Hãy chỉ ra việc nào mình xếp có thể chưa hợp lý và giải thích ngắn gọn vì sao.
Với mỗi việc ở rổ "AI lo", hãy nêu một rủi ro mình cần đề phòng.
```

```ui claude-chat
ask: Mình là chủ công ty du lịch nhỏ. Đây là 6 việc lặp lại và rổ mình đã xếp. Việc nào xếp chưa hợp?
answer: Việc “trả lời yêu cầu hoàn tiền” nên chuyển sang rổ Người lo, vì có hệ quả tiền bạc và cần cảm thông. Ở rổ AI lo, rủi ro lớn nhất là báo sai giờ đón khi lịch thay đổi.
caption: Đọc phản biện của AI, nhưng quyết định xếp rổ vẫn là của bạn.
```

Đọc phần phản biện, nhưng quyết định cuối vẫn là của bạn. Bạn hiểu khách của mình hơn AI. Giữ lại danh sách này, bài 7 sẽ dùng tiếp.
