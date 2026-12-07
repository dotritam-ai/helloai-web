---
title: Tạo tài liệu để giữ và gửi đi với Artifacts
bai: 6
academy: claude
khoa: claude-101
desc: Bạn biết nhờ Claude tạo tài liệu, bộ trình chiếu, bản thiết kế để giữ lại, sửa theo ba cách và chia sẻ cho người khác.
date: 2026-12-04
---

# Tạo tài liệu để giữ và gửi đi với Artifacts

## Thành phẩm khác câu trả lời ở chỗ nào

Có thứ bạn chỉ cần đọc một lần rồi thôi, như lời giải thích một thuật ngữ. Có thứ bạn muốn giữ, sửa và gửi cho người khác, như tờ thực đơn hay bản kế hoạch khai trương.

**Artifacts.** Những thành phẩm đứng riêng mà Claude tạo ra: tài liệu, bộ trình chiếu, bản thiết kế, biểu đồ, công cụ nhỏ bấm được. Chúng mở trong một khung cạnh cuộc trò chuyện, bạn thấy thành phẩm thật hiện dần, không phải một khối chữ dài trôi trong khung chat.

```ui claude-chat
ask: Biến ghi chú này thành kế hoạch khuyến mãi tháng 12 một trang, gồm mục tiêu, việc cần làm, ai phụ trách, hạn chót.
answer: Mình đã tạo tài liệu một trang ở khung bên phải, gồm đủ 4 mục. Hạn chót của phần in tờ rơi mình để trống vì ghi chú chưa có ngày, bạn điền giúp nhé.
artifact: Kế hoạch khuyến mãi tháng 12
caption: Thành phẩm mở ở khung bên phải, tách khỏi dòng chat để bạn giữ và sửa tiếp.
```

Claude tự tạo artifact khi thấy thứ bạn xin đáng để giữ. Muốn chắc chắn, cứ nói: "tạo dưới dạng artifact".

## Ba công cụ cho ba loại việc thường gặp

- **Claude Design.** Làm thứ để nhìn: trang giới thiệu, tờ rơi một trang, bản mẫu giao diện. Bạn kéo, thả, đổi kích cỡ ngay trên bản vẽ.
- **Claude Slides.** Làm bộ trình chiếu. Đưa ghi chú hay báo cáo sẵn có, Claude dựng dàn ý, viết và trình bày từng trang. Xong thì xuất sang PowerPoint, Google Slides hoặc PDF.
- **Claude Docs.** Làm tài liệu sống: trang văn bản mà bạn, đồng nghiệp và Claude cùng viết, sửa tới đâu lưu tới đó. Xuất được sang Google Docs hoặc tệp .docx.

Ba thứ này có ở mọi gói, kể cả miễn phí. Ở gói tổ chức, người quản trị có thể tắt. Bạn cũng có thể chuyển qua lại: "biến tài liệu này thành bộ trình chiếu".

Ngoài ba công cụ trên, biểu đồ, sơ đồ quy trình hay một trang tương tác nhỏ cũng được tạo thành artifact ngay trong cuộc trò chuyện.

Một điểm dễ lẫn: artifact mở và sửa ngay trong Claude, chia sẻ bằng đường link. Còn khi Claude tạo tệp Word, Excel, PowerPoint, PDF thì bạn nhận một tệp để tải về và mở bằng phần mềm khác.

## Ba cách sửa một artifact

1. **Sửa thẳng tay.** Gõ vào tài liệu, sửa chữ trên trang trình chiếu, kéo một khối trên bản thiết kế.
2. **Ghi nhận xét.** Đặt nhận xét đúng vào câu, trang hay chi tiết cần đổi. Claude sửa đúng chỗ đó.
3. **Nhờ trong cuộc trò chuyện.** "Đổi tông màu sang xanh lá, rút phần giới thiệu còn hai câu."

Ba cách dùng xen kẽ được. Chỗ nhỏ thì tự sửa cho nhanh, chỗ lớn thì nhờ.

```ui claude-chat
ask: Đổi tông màu sang xanh lá, rút phần giới thiệu còn hai câu.
answer: Đã sửa: màu chủ đạo chuyển sang xanh lá, phần giới thiệu còn hai câu. Các mục khác giữ nguyên, bạn xem bản mới ở khung bên phải nhé.
artifact: Kế hoạch khuyến mãi tháng 12
caption: Nhờ trong cuộc trò chuyện là cách sửa hợp với những chỗ cần đổi lớn.
```

## Cất ở đâu, đưa cho ai

Artifact không dính chặt vào cuộc trò chuyện đã sinh ra nó. Mọi thứ bạn làm được lưu trong **tab Artifacts**, nơi bạn quay lại sửa tiếp bất cứ lúc nào. Cuộc trò chuyện là chỗ làm, tab Artifacts là chỗ cất.

Khi chia sẻ, bạn chọn ai được xem và ai được sửa. Trước khi gửi link, đọc lại một lượt: thành phẩm mang tên bạn, không mang tên AI.

## Thử ngay

Lấy một ghi chú lộn xộn bạn đang có, ví dụ ý tưởng khuyến mãi tháng tới, và xin một thành phẩm gọn gàng.

```prompt
Đây là ghi chú của mình: [dán ghi chú].
Hãy biến nó thành một tài liệu một trang để gửi cho [người nhận], gồm mục tiêu, việc cần làm, ai phụ trách, hạn chót.
Tạo dưới dạng artifact để mình sửa tiếp.
```

Sau đó thử sửa một chỗ bằng cách nhắn tiếp.
