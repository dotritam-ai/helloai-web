---
title: Tạo ảnh bằng lời tả với ChatGPT
bai: 6
academy: chatgpt
khoa: bat-dau-chatgpt
desc: Bạn tả được một tấm ảnh đủ ý để ChatGPT vẽ, biết sửa từng chút một và tránh rắc rối về hình người thật hay thương hiệu.
date: 2026-12-04
---

# Tạo ảnh bằng lời tả với ChatGPT

## Tả như dặn thợ chụp ảnh

Tiệm sắp đăng bài dịp lễ mà chưa có tấm ảnh nào ưng. Thuê người thiết kế thì không kịp. Học xong bài này, bạn tự tả để ChatGPT vẽ ra tấm ảnh dùng được.

ChatGPT tạo được hình ảnh từ lời mô tả. Bạn không cần biết thiết kế. Bạn cần biết tả.

Hãy nghĩ tới lúc bạn thuê thợ chụp ảnh cho tiệm. Bạn không nói "chụp cái gì đẹp đẹp". Bạn nói chụp gì, ở đâu, để làm gì. Với AI cũng vậy, một đến ba câu rõ ràng là đủ, miễn là có năm ý sau.

| Ý cần có | Ví dụ của một tiệm hoa |
|---|---|
| **Dùng để làm gì** | Ảnh bìa trang Facebook dịp 20 tháng 10 |
| **Vẽ cái gì** | Một bó hoa cúc họa mi gói giấy kraft |
| **Ở đâu, ánh sáng nào** | Trên bàn gỗ cạnh cửa sổ, nắng sớm |
| **Phong cách** | Ảnh chụp thật, tông ấm, nền mờ |
| **Điều không muốn** | Không có người, không có chữ |

Ghép lại: *"Ảnh bìa Facebook, khổ ngang. Một bó cúc họa mi gói giấy kraft đặt trên bàn gỗ cạnh cửa sổ, nắng sớm, kiểu ảnh chụp thật tông ấm, nền mờ. Không có người, không có chữ."*

```ui chatgpt-chat
ask: Ảnh bìa Facebook, khổ ngang. Một bó cúc họa mi gói giấy kraft trên bàn gỗ, nắng sớm, ảnh chụp thật tông ấm. Không người, không chữ.
answer: Đây là ảnh bìa khổ ngang: bó cúc họa mi gói giấy kraft trên bàn gỗ, nắng sớm chiếu xiên, nền mờ tông ấm. Bạn muốn chỉnh gì, cứ nói từng điểm một.
caption: Ảnh hiện ngay trong khung chat, bấm vào ảnh để xem lớn và tải về
```

## Sửa mỗi lần một thứ

Ảnh đầu tiên hiếm khi đúng hết. Đừng viết lại toàn bộ lời tả. Giữ nguyên, chỉ đổi một điểm:

- *"Giữ nguyên tất cả, đổi giấy gói sang màu xanh rêu."*
- *"Góc chụp từ trên xuống."*

Đổi ba thứ cùng lúc thì khi ảnh xấu đi, bạn không biết lỗi do thứ nào.

```ui chatgpt-chat
ask: Giữ nguyên tất cả, đổi giấy gói sang màu xanh rêu.
answer: Đã đổi giấy gói sang màu xanh rêu. Bó hoa, bàn gỗ, ánh nắng sớm và bố cục vẫn giữ như ảnh trước.
caption: Mỗi lượt chỉ đổi một điểm để biết thay đổi nào làm ảnh đẹp lên hay xấu đi
```

## Khi bạn có sẵn ảnh

Bạn có thể tải ảnh của mình lên để làm mẫu. Nếu tải nhiều ảnh, hãy gọi rõ từng ảnh và vai trò của nó: *"Ảnh 1 là bó hoa của tiệm. Ảnh 2 là góc quán. Đặt bó hoa ở ảnh 1 lên chiếc bàn trong ảnh 2."* Không nói rõ, AI sẽ tự đoán ảnh nào dùng vào việc gì.

## Chữ trong ảnh và ảnh nhiều thông tin

Chữ là phần AI dễ vẽ sai nhất, nhất là chữ có dấu. Vài cách giúp chữ ra đúng hơn:

- Đặt đúng câu chữ cần hiện trong ngoặc kép: *tiêu đề ghi "Tặng mẹ một ngày thật hiền"*.
- Nói vị trí và kiểu chữ: ở trên cùng, chữ đậm, màu trắng.
- Giữ chữ thật ngắn. Càng nhiều chữ càng dễ lỗi.
- Soát từng chữ trước khi đăng.

ChatGPT cũng làm được ảnh dạng **infographic** (hình tóm tắt thông tin, kiểu bảng "3 bước chăm hoa tươi lâu"). Với loại này, hãy liệt kê sẵn từng mục và câu chữ của từng mục. Đừng để AI tự nghĩ nội dung rồi tự vẽ cùng lúc.

## Những điều cần tránh

- **Hình người thật.** Muốn tạo ảnh có gương mặt một người có thật, kể cả nhân viên hay khách quen, cần được chính người đó đồng ý.
- **Thương hiệu của người khác.** Không nhờ vẽ ảnh nhái logo, bao bì hay phong cách đặc trưng của một hãng khác. Rắc rối pháp lý không đáng.
- **Ảnh sản phẩm.** Ảnh AI vẽ là ảnh minh họa. Nếu dùng để bán hàng, đừng để khách hiểu nhầm đó là ảnh chụp món hàng thật họ sẽ nhận.

## Thử ngay

Chọn một dịp sắp tới mà cửa hàng bạn cần một tấm ảnh. Điền mẫu dưới đây và gửi cho một chat AI có tạo ảnh.

```prompt
Tạo một ảnh dùng cho [mục đích, ví dụ: bài đăng Facebook báo lịch nghỉ lễ], khổ [vuông / ngang / dọc].
Nội dung chính: [vật hoặc cảnh cần vẽ].
Bối cảnh: [ở đâu, thời điểm, ánh sáng].
Phong cách: [ảnh chụp thật / tranh vẽ màu nước / hình phẳng đơn giản], tông màu [màu chủ đạo].
Không có: [điều không muốn xuất hiện].
```

Nhận ảnh xong, nhắn thêm đúng một yêu cầu chỉnh. Rồi một yêu cầu nữa. Để ý xem ảnh thay đổi thế nào qua từng lượt.
