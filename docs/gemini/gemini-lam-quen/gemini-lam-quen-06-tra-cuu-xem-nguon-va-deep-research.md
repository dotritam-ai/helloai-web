---
title: Nhờ Gemini tra cứu và tự kiểm nguồn
bai: 6
academy: gemini
khoa: gemini-lam-quen
desc: Bạn biết mở phần nguồn của câu trả lời để kiểm chứng và biết dùng Deep Research khi cần một bản tìm hiểu dài hơn.
date: 2026-12-05
---

# Nhờ Gemini tra cứu và tự kiểm nguồn

## Hỏi thì nhanh, nhưng tin thì phải có nguồn

Bài 2 đã nói: Gemini đoán chữ, nên có lúc nó viết sai mà vẫn tự tin. Khi bạn dùng Gemini để tra cứu, câu hỏi cần đặt ra là: thông tin này từ đâu ra?

Bài này có hai công cụ. Một cái để xem nguồn của câu trả lời thường. Một cái để nhờ Gemini tìm hiểu sâu một chủ đề.

## Xem nguồn của một câu trả lời

**Sources.** Nút "nguồn". Với một số câu trả lời, Gemini kèm theo đường dẫn tới nơi nó lấy thông tin. Nút này nằm ở cuối câu trả lời hoặc xen ngay trong các đoạn văn. Bấm vào, một bảng mở ra bên phải với danh sách đường dẫn.

Nguồn có thể là trang web công khai, hoặc chính tệp bạn đã gửi lên.

Hai điều cần nhớ:

- **Không phải câu trả lời nào cũng có nguồn.** Không thấy nút Sources nghĩa là lần này Gemini không đưa đường dẫn. Khi đó bạn càng phải tự kiểm.
- **Có nguồn chưa phải là đúng.** Hãy bấm vào và đọc. Trang đó của ai? Viết khi nào? Có thật sự nói điều Gemini vừa nói không?

Anh chủ một phòng khám nha khoa hỏi về xu hướng niềng răng trong suốt. Gemini trả lời kèm vài đường dẫn. Anh mở ra và thấy một trong số đó là bài quảng cáo của một hãng. Anh bỏ ý đó, giữ lại các ý có nguồn đáng tin hơn.

```ui gemini-chat
ask: Xu hướng niềng răng trong suốt ở Việt Nam gần đây thế nào?
answer: Niềng răng trong suốt ngày càng được người trẻ đi làm quan tâm vì ít lộ, dễ tháo khi ăn. Nhiều phòng khám đã có gói trả góp. Xem các đường dẫn ở phần Sources bên dưới để kiểm từng ý.
caption: Bấm Sources để mở danh sách nguồn, rồi đọc xem trang nào đáng tin
```

## Tìm hiểu sâu một chủ đề với Deep Research

**Deep Research.** Chế độ nghiên cứu sâu. Thay vì trả lời ngay, Gemini đọc nhiều nguồn rồi viết cho bạn một bản báo cáo. Mặc định nó tìm trên Google Search.

Dùng khi câu hỏi lớn hơn một lần tra cứu. Ví dụ: *"Thị trường cà phê đặc sản ở Việt Nam: khách là ai, các thương hiệu lớn bán gì, giá ra sao?"*

Các bước trên máy tính, theo trang trợ giúp của Google:

1. Trong ô nhập, bấm **Add Files** rồi chọn **Deep Research**.
2. Gõ điều bạn muốn tìm hiểu và gửi.
3. Gemini đưa ra một **kế hoạch nghiên cứu**: nó định tìm những gì. Đọc kỹ. Chưa đúng hướng thì bấm **Edit plan** để sửa.
4. Bấm **Start research**.
5. Chờ. Một bản báo cáo thường mất vài phút hoặc lâu hơn vì Gemini phải đọc nhiều nguồn. Bạn có thể rời đi làm việc khác, khi xong sẽ có thông báo.
6. Mở báo cáo. Bạn có thể xuất nó sang Google Docs để sửa và lưu.

Lưu ý: tính năng này dành cho người từ 18 tuổi trở lên và cần đăng nhập. Số lần nghiên cứu mỗi ngày có giới hạn.

```ui gemini-chat
ask: Thị trường cà phê đặc sản ở Việt Nam: khách là ai, các thương hiệu lớn bán gì, giá ra sao?
answer: Đây là kế hoạch nghiên cứu: 1. Tìm nhóm khách chính của cà phê đặc sản. 2. Liệt kê các thương hiệu lớn và sản phẩm chủ lực. 3. So sánh mức giá. Bấm Edit plan để sửa, hoặc Start research để bắt đầu.
caption: Đọc kỹ kế hoạch trước khi bấm Start research, chưa đúng hướng thì bấm Edit plan
```

## Đọc một bản báo cáo như thế nào

Báo cáo dài và trình bày đẹp dễ khiến ta tin ngay. Đừng vội.

- Đọc phần kết luận trước, rồi tìm xem mỗi kết luận dựa vào nguồn nào.
- Con số nào bạn định dùng để quyết định thì mở nguồn ra kiểm.
- Để ý ngày tháng. Giá cả và quy định thay đổi nhanh.
- Việc về y tế, pháp lý, tài chính: coi báo cáo là tài liệu đọc trước, rồi hỏi người có chuyên môn.

Bước sửa kế hoạch ở trên rất đáng làm. Hai phút chỉnh hướng tiết kiệm cho bạn một bản báo cáo lạc đề.

## Thử ngay

Hỏi Gemini một câu về ngành của bạn mà cần thông tin từ bên ngoài, rồi kiểm nguồn.

```prompt
Hãy cho mình biết 3 xu hướng gần đây của ngành [ngành của bạn] tại Việt Nam.
Mỗi xu hướng viết 2 câu và ghi rõ thông tin lấy từ nguồn nào.
Ý nào bạn không tìm được nguồn thì nói thẳng là không có nguồn.
```

Bấm nút Sources nếu có. Mở ít nhất một đường dẫn và tự hỏi: trang này có nói đúng điều Gemini viết không?

*Thông tin tính năng theo các trang "View related sources from Gemini Apps" và "Use Deep Research in Gemini Apps" của Trung tâm trợ giúp Gemini, xem ngày 05/12/2026. Tính năng có thể thay đổi.*
