---
title: Tạo và sửa ảnh cho bài đăng, thực đơn
bai: 6
academy: gemini
khoa: gemini-cong-viec
desc: Bạn biết tả một tấm ảnh để Gemini tạo ra, sửa ảnh có sẵn bằng lời, và biết lúc nào không nên dùng ảnh do AI tạo.
date: 2026-12-05
---

# Tạo và sửa ảnh cho bài đăng, thực đơn

## Không có thợ ảnh vẫn có hình để đăng

Anh Tùng có một quán cà phê nhỏ. Tuần nào anh cũng cần hình: bài đăng báo món mới, tấm nền cho thực đơn in, thiệp chúc mừng khách dịp lễ. Thuê người chụp và thiết kế mỗi lần thì không đáng.

Ứng dụng Gemini tạo được ảnh từ lời tả, và sửa được ảnh bạn đưa lên. Bài này nói về cách dùng cho đúng việc.

## Tạo một tấm ảnh từ lời tả

**Images trong ứng dụng Gemini.** Đây là mục tạo ảnh. Trên máy tính, bạn vào gemini.google.com, mở thanh bên, chọn Images. Bạn chọn một mẫu có sẵn hoặc gõ lời tả. Bạn cần đăng nhập tài khoản Google để dùng.

Một lời tả tốt có bốn phần:

- **Vật chính.** Một ly cà phê muối, có lớp kem dày.
- **Bối cảnh.** Trên bàn gỗ cạnh cửa sổ, nắng sáng.
- **Góc nhìn.** Chụp từ trên xuống, hay ngang tầm mắt.
- **Phong cách.** Như ảnh chụp thật, tranh màu nước, hay hoạt hình. Gemini làm được nhiều phong cách.

Bạn cũng có thể tải lên một tấm ảnh tham khảo để Gemini hiểu bạn muốn không khí thế nào.

Chưa đúng ý thì nói tiếp như đang trò chuyện: "Đổi nền sang màu be. Bỏ cái thìa." Không cần viết lại từ đầu.

## Sửa ảnh bạn đã có

Bạn có thể tải ảnh của mình lên và nhờ đổi. Ví dụ, anh Tùng chụp ly trà đào bằng điện thoại, nền phía sau là quầy pha chế bừa bộn. Anh nhờ: "Giữ nguyên ly trà, đổi nền thành mặt bàn gỗ sáng màu."

```ui gemini-chat
ask: Giữ nguyên ly trà, đổi nền thành mặt bàn gỗ sáng màu.
answer: Đây là ảnh đã đổi nền: ly trà đào giữ nguyên, phía sau là mặt bàn gỗ sáng màu. Bạn muốn nền sáng hơn hay thêm chút nắng không?
file: tra-dao.jpg
caption: Tải ảnh lên trong ô nhập, nói rõ phần giữ nguyên và phần cần đổi
```

Gemini cũng nhận nhiều ảnh cùng lúc để ghép thành một ảnh mới, ví dụ đặt ba món vào chung một khung hình. Khả năng này tuỳ vào mẫu AI bạn đang chọn trong ứng dụng.

Ảnh đã tạo nằm trong mục Library (thư viện) ở thanh bên. Muốn lấy về máy, rê chuột lên ảnh và chọn tải bản đủ cỡ.

Theo trang trợ giúp của Google, phần sửa ảnh không dành cho người dưới mười tám tuổi. Một số mẫu tạo ảnh cao hơn cần gói Google AI, và số ảnh tạo được mỗi ngày có giới hạn, tuỳ gói tài khoản Google của bạn.

## Ba điều cần giữ

**Món thật thì dùng ảnh thật.** Khách gọi món theo hình. Nếu ảnh trên thực đơn do AI vẽ và đẹp hơn ly nước mang ra, khách thấy bị lừa. Ảnh AI hợp với hình nền, hình trang trí, thiệp, bài đăng thông báo. Còn ảnh món ăn nên là ảnh chụp thật, AI chỉ giúp dọn nền.

**Soát chữ trong ảnh.** Nếu bạn nhờ đưa tên món hay giá vào ảnh, hãy đọc kỹ từng chữ, nhất là dấu tiếng Việt. Cách chắc hơn: tạo ảnh không chữ, rồi tự thêm chữ bằng công cụ bạn quen.

**Không mượn mặt, mượn thương hiệu.** Đừng nhờ tạo ảnh có người nổi tiếng, nhân vật hoạt hình hay logo của hãng khác. Google yêu cầu người dùng không xâm phạm bản quyền và quyền riêng tư của người khác, và ảnh vi phạm chính sách có thể bị gỡ. Luôn xem kỹ ảnh trước khi đăng.

## Thử ngay

Nghĩ tới một bài đăng bạn sắp cần hình. Mở ứng dụng Gemini và gửi mẫu sau.

```prompt
Tạo một ảnh cho bài đăng của [loại quán, cửa hàng].
Vật chính: [món hoặc đồ vật, tả vài chi tiết].
Bối cảnh: [ở đâu, ánh sáng thế nào].
Góc nhìn: [từ trên xuống / ngang tầm mắt / cận cảnh].
Phong cách: [ảnh chụp thật / màu nước / hoạt hình]. Không có chữ trong ảnh.
```
