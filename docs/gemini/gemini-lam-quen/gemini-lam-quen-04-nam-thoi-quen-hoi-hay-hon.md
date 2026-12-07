---
title: Năm thói quen giúp câu trả lời hay hơn
bai: 4
academy: gemini
khoa: gemini-lam-quen
desc: Bạn biết năm thói quen khi hỏi Gemini, từ nói tự nhiên, chỉnh dần, chia nhỏ việc lớn đến nhờ chính nó sửa lời yêu cầu.
date: 2026-12-05
---

# Năm thói quen giúp câu trả lời hay hơn

Bạn đã viết lời yêu cầu đủ bốn phần như bài trước, mà câu trả lời vẫn chưa ưng. Chuyện này rất thường gặp. Bài này cho bạn năm thói quen dùng hằng ngày để uốn dần câu trả lời về đúng ý. Không có gì phải học thuộc.

## 1. Nói như nói với người

Đừng gõ kiểu từ khóa như khi tìm trên Google: *"bài đăng khai trương quán trà sữa"*.

Hãy viết thành câu trọn vẹn: *"Quán trà sữa của mình khai trương thứ Bảy này ở gần trường cấp ba. Viết giúp mình một bài đăng mời các bạn học sinh ghé thử."*

Câu đầy đủ mang theo nhiều thông tin hơn. Gemini có thêm căn cứ để viết đúng ý.

## 2. Cụ thể, rồi chỉnh dần

Nói rõ bạn muốn gì: tóm tắt, viết mới, đổi giọng, hay rút ngắn. Thêm chi tiết thật: tên món, giá, ngày, đối tượng.

Nhưng cũng đừng nhồi nhét. Ngắn gọn mà rõ thì tốt hơn dài mà rối. Từ chuyên ngành chỉ người trong nghề hiểu thì nên giải thích thêm một câu.

Lần đầu chưa ưng là chuyện bình thường. Sửa lời yêu cầu rồi hỏi lại.

## 3. Giữ nó là một cuộc trò chuyện

Câu trả lời đầu là bản nháp. Nhắn tiếp để uốn:

- *"Giọng trẻ hơn, bớt trang trọng."*
- *"Giữ ý hai, bỏ ý ba."*
- *"Giải thích lại đoạn này cho người chưa biết gì."*

Bạn có thể đổi độ dài, đổi giọng, nhờ viết đơn giản hơn. Dưới câu trả lời mới nhất còn có nút **Regenerate** (tạo lại). Bấm vào để Gemini viết một bản khác cho cùng yêu cầu, rồi bạn chọn bản thích hơn.

```ui gemini-chat
ask: Giọng trẻ hơn, bớt trang trọng.
answer: Ê các bạn ơi, quán trà sữa ngay gần trường khai trương thứ Bảy này nè! Tan học ghé làm một ly, rủ cả hội đi cho vui nha!
caption: Nhắn tiếp để uốn giọng văn, không cần viết lại yêu cầu từ đầu
```

## 4. Chia việc lớn thành bước nhỏ

Anh Tuấn mở một công ty du lịch nhỏ ở Quy Nhơn. Anh gõ một câu: *"Lên toàn bộ kế hoạch ra mắt tour 3 ngày 2 đêm."* Anh nhận về một bản dài nhưng chỗ nào cũng hời hợt.

Anh làm lại, mỗi lần một bước:

1. Liệt kê các điểm nên có trong tour, kèm lý do.
2. Xếp các điểm đó thành lịch trình từng ngày.
3. Viết đoạn giới thiệu tour dựa trên lịch trình vừa chốt.
4. Soạn 5 câu khách hay hỏi và câu trả lời.

Mỗi bước anh đọc, sửa, rồi mới đi tiếp. Sai ở đâu thì chặn ngay ở đó, không kéo theo cả kế hoạch.

## 5. Nhờ Gemini sửa chính lời yêu cầu

Không biết viết prompt, tức lời yêu cầu, sao cho hay? Hãy hỏi luôn Gemini. Tài liệu Prompting guide 101 của Google gọi cách này là biến Gemini thành người biên tập prompt cho bạn.

Bạn dán lời yêu cầu còn vụng của mình vào và nhờ nó viết lại cho rõ hơn. Đọc bản mới, sửa chỗ chưa đúng ý, rồi gửi bản đó như một yêu cầu thật.

```ui gemini-chat
ask: Đây là lời yêu cầu mình định gửi cho AI: bài đăng khai trương quán trà sữa. Hãy viết lại cho rõ ràng và đầy đủ hơn.
answer: Bản rõ hơn: Quán trà sữa của mình khai trương thứ Bảy này gần trường cấp ba. Viết bài đăng mời học sinh ghé thử, dưới 80 chữ, giọng vui. Thông tin nên thêm: địa chỉ, giờ mở cửa, ưu đãi khai trương.
caption: Gemini viết lại lời yêu cầu và chỉ ra thông tin bạn còn thiếu
```

Cách này còn giúp bạn học nhanh: nhìn bản nó sửa, bạn thấy mình đã quên nói điều gì.

## Thử ngay

Lấy một câu bạn từng hỏi AI mà kết quả chưa tốt. Gửi prompt này:

```prompt
Đây là lời yêu cầu mình định gửi cho AI:
"[dán lời yêu cầu của bạn]"
Hãy viết lại cho rõ ràng và đầy đủ hơn.
Sau đó liệt kê những thông tin còn thiếu mà mình nên bổ sung.
```

Bổ sung thông tin còn thiếu, gửi bản mới, rồi so với kết quả lần trước.
