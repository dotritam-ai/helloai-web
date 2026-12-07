---
title: Hỏi một câu, tìm khắp công ty
bai: 9
academy: claude
khoa: claude-101
desc: Bạn hiểu Enterprise Search dùng để làm gì, ai cài đặt, ai đăng nhập và vì sao mỗi người chỉ thấy đúng phần mình được phép xem.
date: 2026-12-04
---

# Hỏi một câu, tìm khắp công ty

## Khi thông tin nằm mỗi nơi một ít

Công ty mười người đã đủ để thông tin tản mát. Chính sách nghỉ phép nằm trong một tệp nào đó. Quyết định đổi nhà cung cấp nằm trong nhóm chat. Bảng giá mới nằm trong email của kế toán. Nhân viên mới hỏi, ai cũng trả lời "để chị tìm lại". Bài này giới thiệu một cách hỏi một câu mà tìm được ở mọi nơi đó.

**Enterprise Search.** Tính năng tìm kiếm xuyên suốt các công cụ làm việc của cả công ty. Nó chỉ có ở gói Team và Enterprise, và phải được người chủ tài khoản công ty cài đặt trước. Nếu bạn dùng gói cá nhân, cứ đọc lướt để biết.

## Nó làm việc ra sao

Enterprise Search thêm vào cột bên trái một mục riêng mang tên công ty bạn, kiểu "Hỏi [tên công ty]". Bạn có thể coi nó là một project (góc làm việc riêng, bài 5) dựng sẵn cho cả tổ chức. Bạn hỏi một câu, Claude tìm qua các công cụ đã nối, gom lại thành một câu trả lời và ghi rõ lấy từ nguồn nào để bạn mở ra kiểm tra.

```ui claude-chat
ask: Muốn tạm ứng thì làm theo các bước nào?
answer: Theo tài liệu Quy trình tài chính 2026 trong Drive: điền mẫu tạm ứng, quản lý trực tiếp duyệt, kế toán chuyển tiền trong 2 ngày làm việc. Trên Slack, kế toán có nhắc mẫu mới áp dụng từ tháng 11.
caption: Câu trả lời gom từ nhiều nơi và ghi rõ nguồn để bạn mở ra kiểm tra.
```

## Những câu hỏi hợp với nó

Nó mạnh nhất khi câu trả lời nằm rải ở nhiều nơi:

- **Bắt kịp việc.** "Ba ngày mình nghỉ, có gì thay đổi ở đơn hàng của khách sỉ?"
- **Quy định, quy trình.** "Muốn tạm ứng thì làm theo các bước nào?"
- **Người mới.** "Ai phụ trách bảo hành, và hồ sơ bảo hành để ở đâu?"
- **Nhìn lại quyết định.** "Tuần trước ban quản lý chốt gì về giá tour mùa hè?"

## Cài đặt theo hai tầng

**Tầng công ty.** Người chủ tài khoản mở mục tìm kiếm, bấm cài đặt cho tổ chức và nối các công cụ chung. Bắt buộc có một nơi chứa tài liệu và một kênh nhắn tin nội bộ. Email thì nên có nhưng không bắt buộc. Sau đó đặt tên cho mục này.

**Tầng cá nhân.** Mỗi người mở mục đó, làm theo hướng dẫn và đăng nhập bằng tài khoản của chính mình ở từng dịch vụ. Nối càng nhiều nguồn, câu trả lời càng đầy đủ.

## Có an toàn không

Đây là câu chủ doanh nghiệp nào cũng hỏi, và hỏi là đúng. Nguyên tắc ở đây giống bài trước: mỗi người chỉ nhận được thứ họ vốn có quyền xem trong công cụ gốc. Vì ai cũng đăng nhập bằng tài khoản riêng, nhân viên bán hàng hỏi về lương sẽ không thấy tệp lương mà họ không được mở.

Điều này dẫn tới một việc nên làm trước khi bật: rà lại quyền chia sẻ trong kho tài liệu của công ty. Tệp nào đang để "ai có link cũng xem được" thì công cụ tìm kiếm cũng sẽ tìm ra. Phân quyền gọn thì tìm kiếm mới an toàn.

## Thử ngay

Dù công ty bạn có tính năng này hay chưa, bài tập sau vẫn có ích. Viết ra năm câu nhân viên hay hỏi bạn nhất, rồi ghi cạnh mỗi câu nơi đang chứa câu trả lời.

```prompt
Mình là chủ [loại hình kinh doanh] có [số] nhân viên.
Đây là 5 câu nhân viên hay hỏi mình: [liệt kê].
Với mỗi câu, hỏi mình xem câu trả lời hiện nằm ở đâu.
Sau đó gợi ý cách gom chúng thành một tài liệu hỏi đáp nội bộ dễ tìm.
```

Câu nào bạn không biết câu trả lời nằm ở đâu, đó là chỗ cần dọn trước.
