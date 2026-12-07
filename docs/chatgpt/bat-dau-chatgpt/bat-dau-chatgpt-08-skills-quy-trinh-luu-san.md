---
title: Việc lặp lại, dạy một lần với Skills
bai: 8
academy: chatgpt
khoa: bat-dau-chatgpt
desc: Bạn hiểu skill là gì, chọn được một việc lặp lại đáng biến thành skill và viết được bản mô tả các bước cho nó.
date: 2026-12-04
---

# Việc lặp lại, dạy một lần với Skills

## Tờ quy trình dán cạnh quầy

Ở nhiều quán, cạnh quầy pha chế có một tờ giấy ép nhựa: các bước đóng ca. Kiểm két, lau máy, tắt đèn bảng hiệu, khóa tủ. Nhân viên nào đóng ca cũng làm đúng như nhau, chủ quán không phải dặn lại mỗi tối.

Với ChatGPT thì sao? Việc quen nào bạn cũng đang phải dặn lại từ đầu.

**Skills.** Một skill là tờ quy trình như vậy, viết cho ChatGPT. Nó chỉ cho ChatGPT cách làm một việc cụ thể, để bạn định nghĩa cách làm một lần thay vì giải thích lại từ đầu mỗi lần. Skill có thể dùng lại và chia sẻ cho người khác.

## Bên trong một skill có gì

Một skill thường gồm ba thứ:

- **Tên và mô tả ngắn.** Để ChatGPT biết lúc nào nên dùng skill này.
- **Các bước làm.** Viết tuần tự, rõ ràng.
- **Tài liệu đi kèm.** Mẫu có sẵn, ví dụ đã làm tốt.

Phần các bước nằm trong một tệp tên **SKILL.md.** Đây là một tệp chữ thuần, giống tờ hướng dẫn công việc. Nó ghi skill làm gì, cần đầu vào nào, làm theo bước nào, kết quả trình bày ra sao, và cần soát những gì trước khi coi là xong. Đuôi ".md" chỉ là một kiểu tệp chữ đơn giản, mở bằng trình soạn thảo nào cũng đọc được.

## Từ ý tưởng đến skill dùng hằng ngày

Lấy ví dụ một trung tâm tiếng Anh cho thiếu nhi. Cuối mỗi tháng, cô quản lý viết nhận xét cho phụ huynh từng lớp. Việc này lặp lại, và cần giọng văn đồng đều.

1. **Chọn việc.** Việc phải lặp lại và cần nhất quán. Xác định trước: đầu vào là gì (bảng điểm, ghi chú của giáo viên), kết quả là gì (thư nhận xét), điều gì cần giữ (không so sánh bé này với bé khác).
2. **Viết hướng dẫn.** Mở một chat mới và nhờ ChatGPT dựng skill, kèm mô tả việc bạn muốn. Bạn cũng có thể soạn skill ở ngoài rồi tải lên.
3. **Xem lại và cài.** ChatGPT đưa ra bản nháp. Đọc kỹ, chỉnh chỗ chưa đúng, rồi chọn Install để thêm skill vào không gian làm việc.
4. **Dùng.** ChatGPT có thể tự áp dụng skill khi thấy phù hợp. Bạn cũng có thể gọi đích danh bằng cách gõ @ rồi tên skill.
5. **Chia sẻ hoặc giữ riêng.** Nếu thiết lập của không gian làm việc cho phép, bạn chia sẻ skill cho đồng nghiệp. Chủ không gian làm việc quyết định ai được chia sẻ và cài skill.

```ui chatgpt-chat
ask: Giúp mình tạo skill viết thư nhận xét cuối tháng cho phụ huynh. Đầu vào: bảng điểm và ghi chú giáo viên. Không so sánh các bé với nhau.
answer: Đây là bản nháp skill Thư nhận xét tháng: đọc bảng điểm và ghi chú, viết mỗi bé một thư khoảng 120 chữ, khen trước góp ý sau, không so sánh với bạn khác. Bạn xem lại các bước rồi chọn Install.
caption: Đọc kỹ bản nháp, chỉnh chỗ chưa đúng rồi mới chọn Install để cài skill
```

## Skill, GPT và project khác nhau thế nào

Ba thứ này dễ lẫn. Mỗi thứ trả lời một câu hỏi riêng.

| Tên | Trả lời câu hỏi | Ví dụ |
|---|---|---|
| **Skill** | Việc này làm theo cách nào? | Quy trình viết thư nhận xét cuối tháng |
| **GPT** (bản ChatGPT tùy chỉnh) | Trợ lý này sinh ra để phục vụ mục tiêu gì? | Một trợ lý chuyên tư vấn chọn lớp cho phụ huynh |
| **Project** | Việc này cần tài liệu và bối cảnh nào? | Toàn bộ hồ sơ của khóa hè năm nay |

Chúng dùng chung được với nhau: trong project khóa hè, bạn gọi skill viết thư nhận xét.

## Việc nào đáng làm thành skill

Dấu hiệu nhận biết: bạn đã dán cùng một đoạn hướng dẫn dài vào chat từ ba lần trở lên. Vài ví dụ theo từng bộ phận:

- **Bán hàng.** Soạn báo giá theo đúng khuôn của công ty.
- **Chăm sóc khách.** Trả lời đánh giá một sao theo bốn bước cố định.
- **Kế toán.** Rà bảng chi tiêu tuần và đánh dấu khoản bất thường.
- **Nhân sự.** Viết tin tuyển dụng theo mẫu chung.

## Thử ngay

Dù bạn chưa dùng Skills, viết ra các bước của một việc lặp lại đã là nửa chặng đường. Gửi cho một chat AI bất kỳ:

```prompt
Mình thường xuyên phải làm việc này: [mô tả việc lặp lại, ví dụ: trả lời đánh giá xấu trên Google Maps].
Hãy phỏng vấn mình 4 câu ngắn để hiểu cách mình đang làm.
Sau đó viết thành một tờ quy trình gồm: việc này để làm gì, cần đầu vào nào,
các bước theo thứ tự, kết quả trình bày ra sao, và 3 điều cần soát trước khi xong.
```

Lưu tờ quy trình đó lại. Lần sau gặp việc này, dán nó vào đầu cuộc trò chuyện và xem kết quả có đều tay hơn không.
