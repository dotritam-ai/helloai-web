---
title: Hỏi AI sao cho đúng ý
bai: 5
khoa: lam-viec
desc: Bạn viết được câu hỏi đủ 3 điều để AI làm đúng ý ngay từ lần đầu, rồi nhắn tiếp để sửa cho vừa.
date: 2026-12-08
---

# Hỏi AI sao cho đúng ý

## Là gì?

Câu bạn gõ gửi cho AI gọi là **prompt**. Prompt càng rõ, AI làm càng đúng ý. Giống nhờ đồng nghiệp mới: nói "Soạn cái thông báo đi" thì họ đoán mò. Nói "Soạn thông báo nghỉ lễ 2/9 gửi khách, ngắn, lịch sự, có ngày làm lại" thì họ làm đúng ngay.

## Khái niệm chính

**Bạn là ai.** Cho AI biết bạn làm gì, đang ở hoàn cảnh nào. *Ví dụ:* "Mình là chủ một tiệm in ấn nhỏ ở Đà Nẵng."

**Cần gì.** Nói rõ một việc cụ thể. *Ví dụ:* "Soạn tin nhắn báo khách tiệm nghỉ lễ từ 1/9 đến 3/9."

**Kết quả trông thế nào.** Nói độ dài, giọng văn, hình thức bạn muốn. *Ví dụ:* "Dưới 80 chữ, giọng thân thiện, có ngày làm lại."

**Nhắn tiếp để sửa.** Kết quả chưa vừa thì không cần làm lại từ đầu, cứ nhắn thêm điều muốn đổi. *Ví dụ:* "Ngắn hơn chút", "Lịch sự hơn, gửi cho sếp."

## Làm thế nào?

1. So câu thiếu và câu đủ. Câu thiếu: "Viết email xin nghỉ phép." Câu đủ: "Mình là nhân viên kế toán. Viết email xin sếp Hà cho nghỉ phép thứ Sáu này vì đưa con đi khám. Ngắn, lịch sự, có nói ai làm thay việc của mình."

```ui chatgpt-chat
ask: Mình là chủ tiệm in nhỏ. Soạn tin báo khách tiệm nghỉ lễ 1/9 đến 3/9. Dưới 80 chữ, thân thiện, có ngày làm lại.
answer: Kính chào quý khách! Tiệm in Minh Phát xin nghỉ lễ Quốc khánh từ 1/9 đến hết 3/9. Tiệm mở cửa lại sáng 4/9. Đơn gấp xin nhắn trước 31/8 để tiệm kịp làm. Chúc quý khách kỳ nghỉ vui vẻ!
caption: Đủ 3 điều nên AI viết đúng ý ngay lần đầu
```

2. Đọc kết quả, chỗ nào chưa vừa thì nhắn tiếp một câu ngắn: "ngắn hơn", "lịch sự hơn", "bỏ phần chúc", "viết thành 3 gạch đầu dòng".

3. Thử ngay: chép mẫu dưới đây, thay chữ trong [ngoặc vuông] rồi bấm gửi.

```prompt
Mình là [bạn là ai, làm gì].
Hãy giúp mình [việc cần làm, cho ai].
Kết quả cần: [độ dài, giọng văn, hình thức].
Nếu thiếu thông tin, hãy hỏi lại mình trước.
```

## Mẹo nhỏ

- Luôn thêm câu cuối "hãy hỏi lại mình trước" để AI không đoán bừa.
- Không biết bắt đầu hỏi gì? Bảo AI **hỏi lại bạn** trước. Bài sau sẽ chỉ cách làm.
- Lưu lại những câu dùng tốt, lần sau chỉ cần thay vài chữ.
