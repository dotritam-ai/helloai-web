---
title: Nói chuyện với AI sao cho đúng ý
bai: 2
desc: Câu bạn gửi cho AI gọi là prompt. Nói rõ 3 điều: bạn là ai, bạn cần gì, bạn muốn kết quả trông thế nào.
date: 2026-11-29
---

# Nói chuyện với AI sao cho đúng ý

## Là gì?

Câu bạn gõ gửi cho AI gọi là **prompt** (đọc là "prôm"). Prompt càng rõ, AI trả lời càng đúng ý. Giống nhờ người giúp việc mới: nói *"Nấu cơm đi"* thì họ nấu theo cách của họ, còn nói *"Nấu cơm cho 4 người, cơm hơi mềm, xong trước 6 giờ"* thì họ làm đúng ý bạn.

## Khái niệm chính

**Bạn là ai.** Cho AI biết bạn đang làm gì để AI hiểu hoàn cảnh. *Ví dụ:* "Mình đang làm kênh TikTok về nấu ăn."

**Bạn cần gì.** Nói rõ một việc cụ thể cần làm. *Ví dụ:* "Viết lời cho video 30 giây về món trứng chiên."

**Kết quả trông thế nào.** Nói độ dài, giọng văn, hình thức bạn muốn. *Ví dụ:* "Câu ngắn, vui vẻ, có 3 bước."

## Làm thế nào?

1. Viết câu có đủ 3 điều: bạn là ai, bạn cần gì, kết quả trông thế nào.

```ui chatgpt-chat
ask: Mình đang làm kênh TikTok về nấu ăn. Viết lời cho video 30 giây về món trứng chiên. Câu ngắn, vui vẻ, có 3 bước.
answer: Trứng chiên cũng có bí quyết nè! Bước 1: đánh trứng với chút nước mắm. Bước 2: làm nóng chảo, ít dầu thôi. Bước 3: lửa vừa, lật một lần là vàng đều. Thử ngay tối nay nha!
caption: Đủ 3 điều: bạn là ai, bạn cần gì, kết quả trông thế nào
```

2. Soát lại câu của bạn, đổi chỗ chung chung thành chỗ cụ thể.

| Chưa rõ | Rõ ràng |
|---|---|
| Viết bài về AI | Viết bài Facebook 100 chữ giải thích AI cho người lớn tuổi, giọng thân thiện |
| Cho tôi ý tưởng video | Cho tôi 10 ý tưởng video 30 giây về mẹo học tiếng Anh cho học sinh |

3. Thử ngay: chép mẫu dưới đây, thay chữ trong [ngoặc vuông] rồi bấm gửi.

```
Mình là [bạn là ai].
Hãy giúp mình [việc cần làm].
Kết quả cần: [độ dài, giọng văn, hình thức].
Nếu thiếu thông tin, hãy hỏi lại mình trước.
```

```ui claude-chat
ask: Mình là nhân viên văn phòng. Hãy giúp mình viết email xin nghỉ phép thứ Sáu, ngắn, lịch sự. Nếu thiếu thông tin, hãy hỏi lại mình trước.
answer: Trước khi viết, mình cần thêm hai thông tin: tên người quản lý của bạn và lý do nghỉ (việc riêng, đi khám bệnh...). Bạn gửi mình nhé, mình sẽ viết email ngắn gọn, lịch sự.
caption: Nhờ câu cuối, AI hỏi lại thông tin còn thiếu thay vì đoán bừa
```

## Mẹo nhỏ

- Luôn thêm câu cuối "hãy hỏi lại mình trước" để AI không đoán bừa.
- Câu trả lời còn chung chung thì đừng xóa đi làm lại, cứ nói thêm điều bạn muốn sửa.
- Lưu lại những prompt dùng tốt để lần sau chỉ cần thay vài chữ.
