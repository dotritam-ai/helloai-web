---
title: AI hay sai gì nhất, và vì sao?
bai: 2
khoa: hieu-ai
desc: Nhận ra 4 chỗ AI hay sai nhất và biết cách kiểm tra trước khi dùng kết quả cho việc quan trọng.
date: 2026-12-08
---

# AI hay sai gì nhất, và vì sao?

## Là gì?

AI đôi khi **bịa**, nghĩa là đưa ra thông tin không có thật nhưng giọng rất chắc chắn. Nó giống một nhân viên mới không muốn nói "em không biết", nên trả lời trôi chảy cho xong. Lý do: AI đoán những chữ nghe hợp lý nhất, nó không tra lại xem điều đó có thật hay không. Thiếu thông tin thì nó lấp chỗ trống rất trơn tru, nên câu văn nghe hay chưa chắc nội dung đã đúng.

## Khái niệm chính

**Số liệu và giá cả.** Đây là chỗ AI sai nhiều nhất, vì con số "nghe hợp lý" rất dễ đoán ra. *Ví dụ:* nó báo giá thép hay tỷ giá đô la, nhưng đó là con số cũ hoặc tự đặt ra.

**Ngày tháng và tin mới.** AI chỉ biết đến lúc nó học xong, chuyện sau đó nó không biết nếu chưa bật tìm kiếm web. *Ví dụ:* hỏi lịch nghỉ Tết năm nay, nó có thể trả lời theo lịch năm cũ.

**Tên văn bản, luật và nguồn trích dẫn.** AI có thể bịa ra số hiệu văn bản hay tên bài báo nghe rất chuẩn. *Ví dụ:* nó dẫn "Thông tư 00/2099" về chế độ công tác phí, một văn bản không hề tồn tại.

**Phép tính dài.** AI làm phép tính đơn giản khá ổn, nhưng cộng dồn nhiều dòng thì dễ lệch. *Ví dụ:* tổng một bảng chi phí 30 dòng bị sai vài trăm nghìn.

## Làm thế nào?

1. Khi AI đưa số liệu hay văn bản, hỏi lại: "Nguồn ở đâu? Cho tôi đường dẫn."

```ui claude-chat
ask: Văn bản nào quy định mức công tác phí cho nhân viên công ty tư nhân? Cho tôi nguồn.
answer: Tôi không chắc chắn về số hiệu văn bản mới nhất. Công ty tư nhân thường tự quy định trong quy chế nội bộ. Bạn nên kiểm tra trên trang chính thức của cơ quan nhà nước hoặc hỏi kế toán.
caption: Khi bị hỏi nguồn, AI tốt sẽ nói rõ chỗ nó không chắc.
```

2. Cần tin mới như giá cả, lịch, quy định, hãy bật chức năng **tìm kiếm web** trước khi hỏi.
3. Tự kiểm tra con số quan trọng bằng máy tính hoặc bảng tính, đừng chép thẳng vào báo giá.
4. Thử ngay: dán câu sau vào cuối câu hỏi của bạn.

```prompt
Nếu bạn không chắc chắn điều gì, hãy nói rõ là không chắc. Đừng tự đặt ra số liệu, tên văn bản hay nguồn.
```

## Mẹo nhỏ

- AI nghe càng chắc chắn, bạn càng cần kiểm tra khi dùng cho việc quan trọng.
- Dùng AI để viết nháp và gợi ý; số tiền, ngày giờ, tên luật thì bạn tự xác nhận.
- Mở đường dẫn AI đưa ra để xem tận mắt, vì đường dẫn cũng có thể bị bịa.
