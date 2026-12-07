---
title: Đọc số bán hàng trong Google Sheets
bai: 4
academy: gemini
khoa: gemini-cong-viec
desc: Bạn biết nhờ Gemini dựng bảng theo dõi, viết công thức, vẽ biểu đồ từ số bán hàng đơn giản và tự kiểm lại con số.
date: 2026-12-05
---

# Đọc số bán hàng trong Google Sheets

## Bảng tính không cần giỏi công thức nữa

Chị Trâm bán quần áo online. Đơn hàng mỗi ngày chị ghi vào Google Sheets, công cụ bảng tính của Google: ngày, mẫu, cỡ, số lượng, tiền, kênh bán. Chị muốn biết mẫu nào bán chạy, kênh nào đem về nhiều tiền. Nhưng chị không rành công thức, nên bảng cứ dài ra mà chưa ai đọc.

Với Gemini, bạn hỏi bảng tính bằng lời thường. Việc của bạn là hỏi cho đúng và kiểm lại câu trả lời.

## Mở Gemini trong bảng tính

**Ask Gemini trong Google Sheets.** Đây là nút "hỏi Gemini" ở phía trên bên phải bảng tính. Bấm vào, một khung trò chuyện mở ra bên cạnh bảng. Bạn gõ yêu cầu ở đó.

Tính năng này cần một gói Google Workspace hoặc Google AI phù hợp, tức là tuỳ gói tài khoản Google của bạn. Không có thì bạn tải bảng về, đính kèm vào ứng dụng Gemini và hỏi y như vậy.

Một lưu ý nhỏ: Gemini làm việc tốt nhất với bảng Google Sheets gốc. File Excel thì nên lưu thành Google Sheets trước.

## Ba việc nên nhờ

**Dựng bảng mới.** Bạn chưa có bảng theo dõi? Hãy tả thứ bạn cần: "Tạo bảng theo dõi đơn hàng cho shop quần áo online, có cột ngày, mẫu, cỡ, số lượng, thành tiền, kênh bán, trạng thái giao." Gemini đưa ra một bảng mẫu. Bấm Insert (chèn) để đưa vào trang tính, hoặc Retry (thử lại) để xem bản khác.

**Viết công thức và dọn bảng.** Thay vì nhớ tên hàm, bạn nói điều mình muốn: "Tính tổng tiền theo từng kênh bán." Gemini cũng làm được các thao tác như sắp xếp, lọc, thêm ô chọn sẵn, tô màu những ô thoả một điều kiện, hoặc tạo bảng tổng hợp. Ô công thức báo lỗi thì rê chuột vào và bấm Fix (sửa).

**Đọc số và vẽ biểu đồ.** Hỏi câu gắn với một quyết định: "Tháng này mẫu nào bán chậm nhất? Mình đang tính xả hàng." Bạn cũng có thể nhờ vẽ biểu đồ doanh thu theo tuần. Biểu đồ được chèn vào một trang tính mới.

```ui gemini-chat
ask: Tháng này mẫu nào bán chậm nhất? Mình đang tính xả hàng.
answer: Mẫu bán chậm nhất tháng này là váy suông kẻ caro: 6 chiếc, phần lớn cỡ L. Trước khi xả hàng, bạn có thể thử giảm giá riêng cỡ L trên kênh bán chạy nhất.
file: don-hang.xlsx
caption: Không có Gemini trong Sheets thì tải bảng về và đính kèm vào ứng dụng Gemini
```

## Hai điều dễ bị bất ngờ

**Biểu đồ không tự cập nhật.** Biểu đồ Gemini tạo từ số liệu trong bảng sẽ đứng yên khi bạn thêm đơn mới. Tuần sau muốn xem thì nhờ vẽ lại.

**Cuộc trò chuyện không được giữ.** Tải lại trang hoặc đóng bảng tính là phần trao đổi trong khung bên mất. Thứ gì đáng giữ thì bấm Insert để chèn vào bảng ngay.

## Kiểm con số trước khi quyết

Gemini có thể hiểu sai một cột, ví dụ tính cả đơn đã huỷ. Trước khi dựa vào kết quả, hãy:

- **Xem nó đã tính thế nào.** Mở phần Analysis steps (các bước phân tích) nếu có, hoặc hỏi thẳng: "Bạn đã dùng cột nào, bỏ dòng nào?"
- **Cộng tay một mẫu nhỏ.** Chọn một ngày, tự cộng, so với số của Gemini.
- **Nói rõ nghĩa của cột.** "Thành tiền là sau giảm giá. Trạng thái Huỷ thì không tính."

```ui gemini-chat
ask: Bạn đã dùng cột nào, bỏ dòng nào?
answer: Mình cộng cột Thành tiền và bỏ 14 dòng có trạng thái Huỷ. Nếu Thành tiền là giá trước giảm giá, bạn báo mình để tính lại nhé.
caption: Hỏi thẳng cách tính để chắc Gemini không cộng cả đơn đã huỷ
```

Trước khi đính kèm bảng vào ứng dụng Gemini, hãy xoá cột tên và số điện thoại khách. Câu hỏi về doanh thu không cần những thứ đó.

## Thử ngay

Mở bảng bán hàng của bạn, hoặc gõ nhanh mười dòng đơn hàng vào một bảng mới. Hỏi Gemini theo mẫu sau.

```prompt
Đây là bảng bán hàng [khoảng thời gian] của [loại cửa hàng].
Nghĩa các cột: [tên cột, nghĩa là gì]. Dòng có [điều kiện, ví dụ trạng thái Huỷ] thì không tính.
Mình cần quyết định: [điều đang phân vân].
Hãy cho mình: tổng tiền theo [mẫu / kênh / tuần], ba điều đáng chú ý nhất, và nói rõ bạn đã tính thế nào.
```
