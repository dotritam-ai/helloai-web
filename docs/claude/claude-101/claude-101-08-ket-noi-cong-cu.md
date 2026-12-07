---
title: Kết nối Claude với công cụ bạn đang dùng
bai: 8
academy: claude
khoa: claude-101
desc: Bạn biết cách cho Claude đọc hộp thư và thư mục của mình, các bước cấp quyền, và ba điều an toàn khi cho AI chạm vào dữ liệu thật.
date: 2026-12-04
---

# Kết nối Claude với công cụ bạn đang dùng

## Hết cảnh chép qua chép lại

Công việc thật của bạn không nằm trong khung chat. Nó nằm trong hộp thư, trong thư mục trên mạng, trong bảng theo dõi đơn hàng. Muốn hỏi AI về chúng, bạn phải chép ra rồi dán vào.

**Connectors.** Các đầu nối cho phép Claude với tới ứng dụng đang giữ công việc của bạn. Nối xong, Claude có thể tìm, đọc, và ở những chỗ được phép thì làm thay bạn một số thao tác ngay trong ứng dụng đó.

Chủ quán cà phê có thể hỏi: "Tìm email nhà cung cấp hạt báo giá tháng này, so với bảng giá cũ trong thư mục chung." Không phải mở từng nơi.

```ui claude-chat
ask: Tìm email nhà cung cấp hạt báo giá tháng này, so với bảng giá cũ trong thư mục chung.
answer: Email ngày 3/12 của nhà cung cấp Cầu Đất báo giá Arabica 285.000đ/kg, tăng 15.000đ so với tệp bang-gia-hat.xlsx trong Drive. Robusta giữ nguyên 165.000đ/kg.
caption: Nối Gmail và Google Drive rồi, Claude tự tìm và so, bạn khỏi chép qua lại.
```

## Hai loại đầu nối

- **Web connectors.** Nối tới dịch vụ chạy trên mạng như Google Drive, Gmail, Slack, Notion.
- **Desktop extensions.** Phần mở rộng chạy ngay trên máy tính của bạn qua ứng dụng Claude cho máy tính, để Claude làm việc với tệp và phần mềm cài trên máy.

Cách chọn: việc nằm trên mạng thì dùng loại đầu, việc nằm trong máy thì dùng loại sau.

## Nối một dịch vụ trên mạng

Anthropic có một danh mục connector để bạn tìm theo tên hoặc theo nhóm. Bạn cũng mở được từ nút **+** trong cuộc trò chuyện. Các bước thường là:

1. Tìm connector của dịch vụ bạn dùng.
2. Bấm kết nối. Bạn được đưa sang trang đăng nhập của chính dịch vụ đó.
3. Đăng nhập bằng tài khoản sẵn có của bạn.
4. Đọc kỹ danh sách quyền Claude xin, rồi mới đồng ý.
5. Quay lại Claude, thử một câu đơn giản để xem đã thông chưa.

```ui claude-chat
ask: Trong Google Drive của mình có thư mục nào tên Bảng giá không?
answer: Có. Mình thấy thư mục Bảng giá gồm 4 tệp, mới nhất là bang-gia-hat.xlsx sửa ngày 28/11. Bạn muốn mình mở tệp nào?
caption: Bước 5: hỏi một câu đơn giản để biết kết nối đã thông.
```

Ở gói tổ chức, người chủ tài khoản công ty phải thêm connector cho cả công ty trước. Bạn ngắt kết nối được bất cứ lúc nào.

## Ba điều cần nhớ về an toàn

**Claude chỉ thấy thứ bạn vốn được thấy.** Kết nối không mở thêm cánh cửa nào. Nhân viên không có quyền xem bảng lương thì Claude của người đó cũng không xem được.

**Đọc và làm là hai mức khác nhau.** Có connector chỉ cho đọc. Có connector cho tạo mới hay sửa. Ở bước cấp quyền, hãy xem nó xin mức nào và chỉ cho mức bạn cần.

**Bắt đầu từ chỗ ít rủi ro.** Nối thư mục tài liệu chung trước. Hộp thư và công cụ thanh toán để sau, khi bạn đã quen.

## Vì sao danh mục ngày càng dài

Các connector chạy trên một chuẩn mở tên là **Model Context Protocol**, viết tắt MCP. Hãy nghĩ tới cổng sạc dùng chung: một kiểu cổng, cắm được nhiều thiết bị. Nhờ chuẩn này, ai cũng có thể làm connector cho công cụ của họ. Bạn không cần hiểu kỹ thuật, chỉ cần biết vì sao danh mục ngày càng dài.

## Thử ngay

Chưa cần nối gì. Hãy lập bản đồ trước: việc của bạn đang nằm ở những đâu, và nơi nào đáng nối đầu tiên.

```prompt
Mình điều hành [loại hình kinh doanh]. Mình đang dùng các công cụ sau: [liệt kê, ví dụ Gmail, Google Drive, Zalo, phần mềm bán hàng].
Với từng công cụ, hãy hỏi mình ở đó chứa loại thông tin gì.
Rồi xếp hạng xem nơi nào nên cho AI truy cập trước, nơi nào nên để sau vì nhạy cảm, kèm lý do ngắn.
```

Giữ bảng xếp hạng này. Khi sẵn sàng, bạn nối đúng theo thứ tự đó.
