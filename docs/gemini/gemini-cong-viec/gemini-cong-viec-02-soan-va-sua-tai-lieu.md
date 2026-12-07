---
title: Soạn và sửa tài liệu trong Google Docs
bai: 2
academy: gemini
khoa: gemini-cong-viec
desc: Bạn biết nhờ Gemini viết bản nháp đầu cho báo giá, nội quy, tin tuyển dụng, rồi sửa từng đoạn cho gọn và đúng giọng.
date: 2026-12-05
---

# Soạn và sửa tài liệu trong Google Docs

## Trang trắng là phần khó nhất

Chị Vy mở spa đã ba năm. Chị cần ba tài liệu: bảng báo giá gói chăm sóc da cho khách công ty, nội quy cho nhân viên mới, và một tin tuyển lễ tân. Việc nào chị cũng nắm rõ trong đầu. Nhưng cứ mở trang trắng ra là để đó.

Gemini giúp bạn qua đúng đoạn này. Nó đưa ra một bản nháp để bạn có cái mà sửa. Sửa một bản có sẵn luôn nhanh hơn viết từ đầu.

## Viết bản nháp đầu

**Help me write trong Google Docs.** Google Docs là công cụ soạn văn bản của Google. Help me write là nút "giúp tôi viết" nằm bên lề trái trang tài liệu. Bạn bấm vào chỗ muốn viết, bấm nút này, gõ yêu cầu, rồi bấm Create (tạo). Gemini hiện ra một bản nháp để bạn xem trước. Ưng thì bấm Insert (chèn) để đưa vào trang. Chưa ưng thì bấm Refine (tinh chỉnh) để chọn cách sửa.

Yêu cầu càng cụ thể, bản nháp càng gần thứ bạn cần. So sánh hai câu:

- "Viết tin tuyển lễ tân."
- "Viết tin tuyển lễ tân cho spa nhỏ ở Đà Nẵng. Làm ca chiều và tối. Cần người nói chuyện nhẹ nhàng, dùng được máy tính cơ bản. Tin đăng Facebook nên ngắn, có mục quyền lợi và cách ứng tuyển."

Câu thứ hai cho Gemini biết ai đọc, đăng ở đâu, cần những mục nào.

```ui gemini-chat
ask: Viết tin tuyển lễ tân cho spa nhỏ ở Đà Nẵng, ca chiều và tối, đăng Facebook, ngắn, có mục quyền lợi và cách ứng tuyển.
answer: Spa tại Đà Nẵng tuyển lễ tân ca chiều và tối. Yêu cầu: nói chuyện nhẹ nhàng, dùng máy tính cơ bản. Quyền lợi: lương [mức lương], môi trường thân thiện. Ứng tuyển: nhắn tin fanpage hoặc gọi [số điện thoại].
caption: Không có Help me write trong Docs thì gửi yêu cầu này trong ứng dụng Gemini
```

## Sửa một đoạn đã có

Bạn không cần nhờ viết lại cả trang. Hãy bôi đen đúng đoạn muốn sửa, bấm Help me write, rồi chọn một gợi ý có sẵn hoặc gõ yêu cầu riêng. Gemini làm được những việc như rút ngắn, viết kỹ hơn, đổi giọng văn, hoặc chuyển đoạn văn sang một dạng khác.

Khi có kết quả, bạn có hai lựa chọn. Insert đặt đoạn mới bên dưới đoạn cũ, để bạn so hai bản. Replace (thay thế) bỏ đoạn cũ và giữ đoạn mới.

Vài yêu cầu chị Vy hay dùng:

- "Viết lại đoạn nội quy này cho dễ nghe hơn, bớt giọng ra lệnh."
- "Rút phần giới thiệu spa còn ba câu."
- "Chuyển các quyền lợi thành gạch đầu dòng."

Tính năng này có hay không là tuỳ gói tài khoản Google của bạn. Không thấy nút thì mở ứng dụng Gemini, dán đoạn văn vào, nhờ sửa, rồi chép kết quả về Docs.

```ui gemini-chat
ask: Viết lại đoạn nội quy này cho dễ nghe hơn, bớt giọng ra lệnh: Cấm dùng điện thoại trong giờ làm.
answer: Trong giờ làm, mình cùng cất điện thoại để tập trung chăm sóc khách nhé. Có việc gấp, bạn báo quản lý rồi nghe máy ở phòng nghỉ.
caption: Dán đúng đoạn cần sửa, nhờ sửa, rồi chép kết quả về Docs
```

## Phần Gemini không viết thay bạn được

**Giá và điều khoản.** Gemini không biết giá gói của bạn, thời hạn báo giá, chính sách hoàn tiền. Nếu bạn không đưa, nó có thể tự điền cho đủ câu. Hãy ghi các con số vào yêu cầu, hoặc bảo nó để trống trong ngoặc vuông.

**Nội quy và hợp đồng.** Lời khuyên của Gemini không thay cho tư vấn pháp lý. Những điều liên quan tới lương, phạt, nghỉ việc nên được người hiểu luật lao động xem lại.

**Giọng của tiệm.** Đọc lại và sửa vài chỗ theo cách bạn vẫn nói với khách và nhân viên.

## Thử ngay

Chọn một tài liệu bạn đã định viết từ lâu. Gửi mẫu dưới đây trong Help me write hoặc trong ứng dụng Gemini.

```prompt
Viết bản nháp [báo giá / nội quy / tin tuyển dụng] cho [loại hình kinh doanh, ở đâu].
Người đọc: [khách công ty / nhân viên mới / ứng viên].
Các ý bắt buộc có: [ý 1], [ý 2], [ý 3].
Độ dài: [khoảng bao nhiêu]. Giọng văn: [thân thiện, rõ ràng...].
Chỗ nào cần số liệu mà mình chưa đưa, hãy để [trong ngoặc vuông] cho mình tự điền.
```
