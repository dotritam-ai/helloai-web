---
title: Nhờ AI sắp xếp việc và lên kế hoạch
bai: 11
khoa: dung-vao-viec
desc: Bạn biến một mớ việc lộn xộn thành danh sách theo mức gấp, lịch từng ngày và bảng dán được vào Excel.
date: 2026-12-08
---

# Nhờ AI sắp xếp việc và lên kế hoạch

## Là gì?
Đầu tuần, việc nào cũng có vẻ gấp và bạn không biết bắt đầu từ đâu. AI có thể giúp bạn xếp lại cho gọn. Giống như đổ hết đồ trong túi xách ra bàn rồi chia thành từng ngăn: cái cần ngay, cái để sau.

## Khái niệm chính
**Danh sách việc.** Bạn kể hết các việc, AI chia thành nhóm **gấp** và **chờ được**. *Ví dụ:* nộp báo cáo thuế hạn thứ Tư là gấp, dọn lại thư mục chung là chờ được.

**Lịch tuần.** AI rải các việc ra từng ngày sao cho không ngày nào quá tải. *Ví dụ:* thứ Hai làm báo giá, thứ Ba gọi khách, thứ Tư nộp báo cáo.

**Bảng cho bảng tính.** AI kẻ bảng có cột rõ ràng để bạn chép thẳng sang Excel hoặc Google Sheets. *Ví dụ:* bảng gồm cột Việc, Hạn, Mức gấp, Người làm.

## Làm thế nào?
1. Liệt kê hết việc tuần này, không cần theo thứ tự, rồi nhờ AI xếp:

```prompt
Đây là các việc tuần này của tôi:
- [việc 1, hạn nếu có]
- [việc 2, hạn nếu có]
- ...
Hãy chia thành hai nhóm: Gấp và Chờ được.
Trong mỗi nhóm, xếp việc quan trọng nhất lên đầu và nói ngắn lý do.
```

2. Nhờ chia lịch từng ngày. Gõ tiếp: "Chia các việc trên vào thứ Hai đến thứ Sáu. Mỗi ngày tôi có khoảng 5 tiếng cho việc riêng, ngoài giờ họp."

```ui claude-chat
ask: Chia các việc trên vào thứ Hai đến thứ Sáu, mỗi ngày tôi có khoảng 5 tiếng ngoài giờ họp.
answer: Thứ Hai: hoàn thiện báo giá cho khách A (2 tiếng), gọi nhà cung cấp (1 tiếng). Thứ Ba: làm báo cáo thuế (4 tiếng). Thứ Tư: nộp báo cáo, trả lời email tồn. Thứ Năm, Sáu: các việc chờ được.
caption: Cho AI biết mỗi ngày bạn có bao nhiêu giờ để lịch sát thực tế hơn.
```

3. Nhờ kẻ bảng để chép sang bảng tính:

```prompt
Kẻ lịch trên thành bảng có các cột: Ngày, Việc, Thời gian dự kiến, Mức gấp, Ghi chú.
Chỉ trả về bảng, không giải thích thêm.
```

Bôi đen bảng, sao chép, rồi dán vào ô A1 trong Excel hoặc Google Sheets.

4. Thử ngay: viết ra 5 việc bạn đang phải làm, nhờ AI xếp theo mức gấp và kẻ thành bảng.

## Mẹo nhỏ
- Việc to quá, nhìn là ngại? Bảo AI "**chia nhỏ thành các bước 15 phút**". Bắt đầu một bước nhỏ dễ hơn nhiều.
- Ghi rõ **hạn chót** cho từng việc. AI không biết việc nào gấp nếu bạn không nói.
- Cuối ngày, dán lại danh sách và nói "việc A xong rồi, việc B chưa", rồi nhờ AI xếp lại cho ngày mai.
