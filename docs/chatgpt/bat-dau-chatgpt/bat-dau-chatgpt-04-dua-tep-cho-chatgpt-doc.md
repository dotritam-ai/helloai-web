---
title: Đưa tệp cho ChatGPT đọc và xử lý
bai: 4
academy: chatgpt
khoa: bat-dau-chatgpt
desc: Bạn tải được bảng tính, tài liệu hay ảnh lên ChatGPT, biết nên hỏi gì về tệp đó và hiểu Apps dùng để nối dữ liệu bên ngoài.
date: 2026-12-04
---

# Đưa tệp cho ChatGPT đọc và xử lý

## Thôi chép tay, đưa cả tệp

Nhiều người mới dùng AI vẫn bôi đen từng đoạn rồi dán vào ô chat. Với tài liệu dài hay bảng số liệu, cách đó vừa mệt vừa dễ sót.

ChatGPT nhận được nguyên tệp. Trong một cuộc trò chuyện, bạn mở menu công cụ cạnh ô nhập và chọn mục thêm ảnh hoặc tệp (Add photos or files). Các loại quen thuộc đều dùng được: bảng tính Excel và CSV (loại tệp bảng đơn giản mà phần mềm bán hàng nào cũng xuất được), tệp PDF, tệp Word, tệp chữ thuần, ảnh JPEG và PNG.

## Tệp vào rồi thì hỏi gì

Tải tệp lên mà chỉ gõ "xem giúp" thì kết quả sẽ chung chung. Hãy nói rõ bạn cần lấy gì ra. Có bốn kiểu việc hay dùng. Ví dụ dưới đây là của một shop quần áo online.

- **Rút ý.** Tải hợp đồng với đơn vị giao hàng: *"Tóm tắt trong 5 dòng. Chỉ ra điều khoản nào bất lợi cho shop và điều gì còn chưa rõ."*
- **Xem số.** Tải bảng đơn hàng ba tháng: *"Vẽ biểu đồ doanh thu theo tuần. Mặt hàng nào đang bán chậm dần?"*
- **Viết lại.** Tải bản chính sách đổi trả: *"Viết lại cho ngắn và dễ hiểu hơn, giữ nguyên các điều kiện."*
- **Nhặt dữ liệu.** Tải ảnh chụp hóa đơn nhập hàng: *"Lập bảng gồm tên hàng, số lượng, đơn giá."*

Bạn cũng có thể yêu cầu cách trình bày: dạng bảng, dạng biểu đồ, hay gạch đầu dòng.

```ui chatgpt-chat
ask: Tóm tắt trong 5 dòng. Chỉ ra điều khoản nào bất lợi cho shop và điều gì còn chưa rõ.
answer: Tóm tắt: hợp đồng 12 tháng, phí giao tính theo cân nặng, đối soát mỗi thứ Sáu. Bất lợi nhất: Điều 6 cho bên giao hàng tăng phí, chỉ cần báo trước 3 ngày. Chưa rõ: ai chịu tiền khi hàng hỏng.
file: hop-dong-giao-hang.pdf
caption: Bấm dấu + cạnh ô nhập, chọn Add photos or files, tệp hiện thành thẻ trên tin nhắn
```

## Lấy kết quả về

ChatGPT không chỉ trả lời bằng chữ. Nó có thể tạo ra tệp mới để bạn tải về, ví dụ một bảng tính đã cập nhật hay một tệp PDF. Hãy nói trước bạn muốn nhận dạng nào: *"Xuất kết quả thành tệp Excel, mỗi tháng một trang tính."*

```ui chatgpt-chat
ask: Xuất kết quả thành tệp Excel, mỗi tháng một trang tính.
answer: Mình đã tạo tệp doanh-thu-theo-thang.xlsx gồm 3 trang tính cho 3 tháng. Mỗi trang có doanh thu theo tuần và dòng tổng ở cuối. Bấm vào tên tệp để tải về.
file: don-hang-3-thang.xlsx
caption: Tệp ChatGPT tạo ra hiện thành đường dẫn trong câu trả lời, bấm vào để tải về
```

Ba thói quen nên có khi làm việc với tệp:

1. **Kiểm vài dòng bất kỳ.** Chọn ba con số trong kết quả rồi so với tệp gốc. Đúng cả ba thì yên tâm hơn nhiều.
2. **Hỏi nó đã làm thế nào.** *"Bạn tính doanh thu từ cột nào?"* Câu này lộ ra ngay nếu nó hiểu nhầm bảng của bạn.
3. **Xóa thứ không cần trước khi tải lên.** Bảng có số điện thoại khách mà việc bạn nhờ không cần tới, hãy bỏ cột đó đi.

## Apps: khi dữ liệu nằm ở chỗ khác

Có những thứ không nằm sẵn thành tệp trên máy bạn, mà nằm trong một công cụ khác bạn dùng hằng ngày.

**Apps.** Các kết nối cho phép ChatGPT lấy thông tin từ công cụ của bên thứ ba vào cuộc trò chuyện. Tính năng này có ở một số phiên bản ChatGPT.

Cách dùng gồm hai bước. Bước một, vào Settings (cài đặt), mục Apps, kết nối và cấp quyền cho công cụ bạn muốn. Bước hai, trong lúc chat, gọi app đó từ menu Tools, hoặc gõ ký tự @ hay / để chọn.

Nếu bạn dùng tài khoản do công ty cấp, người quản trị là người quyết định app nào được phép. Không thấy chỗ kết nối thì hỏi họ.

Người mới chưa cần Apps. Tải tệp lên đã giải quyết phần lớn nhu cầu.

## Thử ngay

Tìm một bảng tính bạn đang có: bảng đơn hàng, bảng chi phí, danh sách khách. Tải lên một chat AI nhận được tệp và gửi:

```prompt
Đây là [mô tả bảng, ví dụ: bảng đơn hàng tháng 11 của shop mình].
Trước tiên, cho mình biết bạn hiểu mỗi cột trong bảng là gì.
Sau đó chỉ ra 3 điều đáng chú ý nhất mà một người chủ nên biết,
mỗi điều kèm con số cụ thể lấy từ bảng.
Cuối cùng, nêu 1 chỗ dữ liệu có vẻ thiếu hoặc bất thường.
```

Đối chiếu một con số nó đưa ra với bảng gốc trước khi tin phần còn lại.
