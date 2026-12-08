---
title: Đưa tài liệu cho AI đọc
bai: 9
khoa: dung-vao-viec
desc: Bạn gửi được tệp PDF, Word, Excel hay ảnh chụp cho AI, nhờ tóm tắt và hỏi đáp có ghi rõ số trang.
date: 2026-12-08
---

# Đưa tài liệu cho AI đọc

## Là gì?
Bạn nhận một hợp đồng 30 trang hay một báo cáo dài, nhưng không có thời gian đọc hết. Bạn có thể đưa tệp đó cho AI đọc trước. Giống như nhờ một đồng nghiệp chăm chỉ đọc giúp, rồi kể lại ý chính và trả lời câu hỏi của bạn.

## Khái niệm chính
**Đính kèm tệp.** Bạn gửi tệp vào khung chat để AI đọc được nội dung bên trong. *Ví dụ:* gửi tệp PDF báo giá, tệp Word biên bản họp, tệp Excel doanh số hoặc ảnh chụp hóa đơn.

**Tóm tắt.** AI rút tài liệu dài thành vài ý ngắn để bạn nắm nhanh. *Ví dụ:* báo cáo 20 trang còn 5 gạch đầu dòng.

**Hỏi đáp trên tài liệu.** Bạn hỏi câu cụ thể, AI tìm câu trả lời ngay trong tệp. *Ví dụ:* "Hợp đồng này hết hạn ngày nào?"

## Làm thế nào?
1. Trong khung chat, bấm nút **+**, chọn tệp từ máy tính hoặc điện thoại. Chờ tệp tải lên xong.
2. Nhờ AI tóm tắt:

```prompt
Tóm tắt tài liệu này thành 5 ý chính, mỗi ý một câu ngắn.
Viết cho người chưa đọc tài liệu, dễ hiểu.
```

3. Hỏi câu cụ thể và yêu cầu ghi số trang để bạn tự đối chiếu:

```prompt
Theo tài liệu này, [câu hỏi của bạn]?
Trả lời ngắn và ghi rõ thông tin nằm ở trang nào.
Nếu tài liệu không nói, hãy trả lời "không thấy trong tài liệu".
```

```ui claude-chat
ask: Hợp đồng này hết hạn ngày nào, và muốn chấm dứt sớm thì phải báo trước bao lâu? Ghi rõ trang.
answer: Hợp đồng hết hạn ngày 31/12/2027 (trang 2, Điều 3). Nếu muốn chấm dứt sớm, bên thuê phải báo trước 60 ngày bằng văn bản (trang 7, Điều 11).
file: hop-dong-thue-van-phong.pdf
caption: Hỏi kèm "ghi rõ trang" để bạn mở đúng chỗ mà kiểm tra lại.
```

4. Thử ngay: chọn một tài liệu không bí mật, ví dụ thông báo nghỉ lễ hay hướng dẫn sử dụng máy in. Bấm **+**, gửi lên, nhờ tóm tắt 5 ý rồi hỏi thêm một câu.

## Mẹo nhỏ
- **Không đưa tài liệu có thông tin cá nhân** như số căn cước, lương, số tài khoản, hay **bí mật công ty**. Nếu cần, hãy xóa hoặc che phần đó trước.
- Luôn hỏi "**ghi ở trang nào**" rồi tự mở ra đối chiếu. AI đôi khi đọc nhầm hoặc tự bịa thêm.
- Ảnh chụp tài liệu nên rõ nét, đủ sáng, không bị nghiêng thì AI đọc chính xác hơn.
