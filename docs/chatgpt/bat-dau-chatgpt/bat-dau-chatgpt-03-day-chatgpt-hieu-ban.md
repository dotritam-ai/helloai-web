---
title: Dạy ChatGPT hiểu bạn một lần, dùng mãi
bai: 3
academy: chatgpt
khoa: bat-dau-chatgpt
desc: Bạn cài được lời dặn cố định và biết bảo ChatGPT nhớ hay quên điều gì, để khỏi giới thiệu lại bản thân ở mỗi cuộc trò chuyện.
date: 2026-12-04
---

# Dạy ChatGPT hiểu bạn một lần, dùng mãi

## Vấn đề: ngày nào cũng phải giới thiệu lại

Bạn có một tiệm bánh ngọt ở Biên Hòa. Mỗi lần mở chat mới, bạn lại gõ: "mình bán bánh, khách chủ yếu là mẹ bỉm, viết ngắn thôi, đừng dùng từ sến". Hôm nào quên dặn, kết quả lại lệch.

ChatGPT có hai tính năng để bạn thôi lặp lại. Chúng làm hai việc khác nhau.

## Lời dặn cố định

**Custom instructions.** Lời dặn cố định, áp dụng cho mọi cuộc trò chuyện mới cho đến khi bạn sửa, tắt hoặc xóa. Bạn tìm nó trong phần cài đặt của ChatGPT, mục Personalization (cá nhân hóa).

Hãy coi đây là tờ giấy dán ở bàn làm việc cho nhân viên mới. Nên ghi bốn loại thông tin:

- **Bạn là ai.** *"Tôi là chủ tiệm bánh ngọt nhỏ, bán online và tại quầy."*
- **Giọng văn bạn thích.** *"Thân mật, xưng mình với bạn, không dùng từ hoa mỹ."*
- **Hình thức hay dùng.** *"Mặc định trả lời ngắn, gạch đầu dòng khi liệt kê."*
- **Điều cần giữ.** *"Khi yêu cầu của tôi chưa rõ, hãy hỏi lại trước khi làm."*

Viết ngắn thôi. Tờ giấy dài quá thì nhân viên nào cũng bỏ sót.

## Trí nhớ

**Memory.** Trí nhớ của ChatGPT. Nó giữ lại những chi tiết bạn chọn chia sẻ để các câu trả lời sau hợp với bạn hơn.

Khác với lời dặn cố định, Memory lớn dần theo thời gian và bạn điều khiển nó bằng lời nói thường:

- Muốn nó nhớ: *"Hãy nhớ rằng tiệm mình nghỉ thứ Hai hằng tuần."*
- Muốn biết nó đang nhớ gì: *"Bạn đang nhớ những gì về mình?"*
- Muốn nó quên: *"Quên chuyện mình định mở chi nhánh hai đi."*

Bạn cũng xem và quản lý các điều đã lưu trong cài đặt, mục Personalization rồi Memory.

```ui chatgpt-chat
ask: Hãy nhớ rằng tiệm mình nghỉ thứ Hai hằng tuần.
answer: Mình đã ghi nhớ: tiệm bánh của bạn nghỉ thứ Hai hằng tuần. Lần sau soạn thông báo hay lịch đăng bài, mình sẽ tính tới ngày nghỉ này.
caption: Lưu xong, ChatGPT hiện dòng nhỏ Memory updated phía trên câu trả lời
```

## Nên để gì vào đâu

| Loại thông tin | Để ở đâu |
|---|---|
| Thứ đúng với mọi việc: nghề của bạn, giọng văn, cách trình bày | Custom instructions |
| Chi tiết phát sinh dần: lịch nghỉ, tên sản phẩm mới, sở thích vừa nhận ra | Memory |
| Thứ chỉ đúng cho một việc: nội dung một đơn hàng, một lời phàn nàn | Gõ thẳng vào cuộc trò chuyện đó |

Một lưu ý về an toàn: đừng bảo ChatGPT nhớ thông tin nhạy cảm như mật khẩu, số tài khoản hay dữ liệu riêng của khách. Thỉnh thoảng hỏi lại nó đang nhớ gì, thấy điều nào cũ hoặc không muốn giữ thì bảo quên.

## Việc lặp lại thì có Skills

Lời dặn cố định trả lời câu hỏi "tôi là ai, tôi thích gì". Còn câu hỏi "việc này làm theo các bước nào" thì thuộc về một công cụ khác.

**Skills.** Quy trình lưu sẵn cho việc lặp đi lặp lại, để ChatGPT lần nào cũng làm theo cùng một cách và cùng một khuôn. Ví dụ quy trình soạn bài đăng giới thiệu bánh mới mỗi tuần. Bạn chưa cần dùng ngay. Bài 8 của khóa này nói kỹ.

## Thử ngay

Viết lời dặn cố định đầu tiên của bạn. Nhờ chính AI phỏng vấn để khỏi bí.

```prompt
Mình muốn viết phần lời dặn cố định (custom instructions) cho trợ lý AI của mình.
Hãy hỏi mình lần lượt 5 câu ngắn về: công việc, khách hàng, giọng văn mình thích,
cách trình bày mình muốn, và điều mình không muốn AI làm.
Hỏi từng câu một. Sau khi mình trả lời hết, viết thành một đoạn dưới 120 chữ
để mình dán vào phần cài đặt.
```

Dán đoạn đó vào mục Custom instructions, mở một chat mới và thử một yêu cầu quen thuộc. Xem câu trả lời có giống "người nhà" hơn không.
