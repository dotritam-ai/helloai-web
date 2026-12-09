---
title: Tủ hồ sơ giấy thành danh mục tra được
nganh: Hành chính
bai: 3
gain: Lục tủ tìm từng văn bản giấy → AI lập danh mục hồ sơ tra được
desc: Chụp ảnh văn bản cũ, AI đọc số, ngày, trích yếu, người ký và xếp thành một bảng danh mục để tìm trong vài giây.
kieu: tach
date: 2026-12-09
---

# Tủ hồ sơ giấy thành danh mục tra được

## Cái gì

Tủ hồ sơ có hàng trăm quyết định, hợp đồng, công văn giấy. Muốn tìm một văn bản thì phải lật từng tập. Bạn chụp ảnh từng văn bản, AI đọc chữ trên ảnh và lấy ra những thông tin cần cho danh mục: số văn bản, ngày, loại, trích yếu, người ký. Kết quả là một bảng tính, gõ một chữ là tìm ra.

Gemini, ChatGPT và Claude đều đọc được chữ trên ảnh chụp. Google Drive cũng có sẵn cách đổi ảnh hoặc PDF scan thành văn bản sửa được: bấm chuột phải vào tệp, chọn **Mở bằng → Google Tài liệu**.

```ui ung-tach
anh: quyet-dinh-2019.jpg
dau: QUYẾT ĐỊNH
truong: Số=125/QĐ-CT | Ngày=12/03/2019 | Loại=Quyết định | Trích yếu=Bổ nhiệm trưởng phòng Kinh doanh | Người ký=Giám đốc Trần Văn Bình
bang: danh-muc-ho-so.xlsx
xong: Đã thêm 1 dòng vào danh mục
caption: AI khoanh từng thông tin trên ảnh chụp rồi điền vào bảng danh mục.
```

## Giúp được gì

- Tìm văn bản cũ trong vài giây bằng ô tìm kiếm của bảng tính.
- Làm danh mục lưu trữ nhanh hơn nhiều so với gõ tay từng dòng.
- Có bản chữ để dán, trích dẫn, không phải gõ lại văn bản cũ.

## Cách thực hiện

1. Chụp thẳng từng trang văn bản, đủ sáng.
2. Đưa khoảng 10 ảnh một lượt vào AI, dán câu lệnh bên dưới.
3. Chép bảng sang Excel, dò vài dòng với bản gốc.

```ui ung-bam
app: tep
tep: qd-2019-01.jpg | qd-2019-02.jpg | cv-2019-03.jpg | tb-2019-04.jpg | qd-2019-05.jpg | cv-2019-06.jpg | qd-2019-07.jpg
lenh: Lấy số, ngày, loại, trích yếu, người ký của từng văn bản…
xong: Gemini trả bảng danh mục, chép sang Excel
caption: Đưa ảnh vào Gemini: bấm dấu cộng, tải ảnh lên, dán câu lệnh rồi gửi.
```

```
Đây là ảnh chụp các văn bản cũ của công ty. Với mỗi văn bản, hãy lấy ra:
Số văn bản | Ngày ban hành | Loại văn bản | Trích yếu | Người ký.
Trả về một bảng, mỗi văn bản một dòng, theo thứ tự ảnh.
Chữ nào mờ hoặc bị che, ghi [mờ], đừng đoán.
```

## Tips

- Thêm cột "Vị trí lưu" (tủ số mấy, tập số mấy) do bạn tự điền. Lúc cần là biết lấy bản gốc ở đâu.
- Đặt tên ảnh theo số tập, ví dụ `tap-03-trang-01.jpg`. Sau này dễ đối chiếu.
- Hợp đồng có thông tin cá nhân hoặc giá trị lớn: dùng tài khoản AI của công ty, không dùng tài khoản cá nhân miễn phí.
- Chữ viết tay, con dấu đè lên chữ là chỗ AI hay đọc sai. Những dòng đó nên kiểm lại bằng mắt.

## Nguồn tham khảo

- [Chuyển tệp PDF và ảnh thành văn bản](https://support.google.com/drive/answer/176692), trang hỗ trợ Google Drive.
- [microsoft/markitdown](https://github.com/microsoft/markitdown): công cụ mã nguồn mở đổi hàng loạt PDF, Word, Excel thành chữ, hợp với tệp đã có sẵn chữ. Hướng dẫn cài trong [Kho AI](/doc/repo-07-markitdown/).
