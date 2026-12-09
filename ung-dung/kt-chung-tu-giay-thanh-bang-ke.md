---
title: Chứng từ giấy thành bảng kê chi phí
nganh: Kế toán
bai: 2
gain: Nhập tay từng hoá đơn giấy → AI đọc ảnh, lập bảng kê chi phí
desc: Chụp ảnh hoá đơn bán lẻ, biên lai, phiếu chi viết tay; AI đọc và lập bảng kê chi phí có cộng tổng, đánh dấu chứng từ trùng.
kieu: tach
date: 2026-12-09
---

# Chứng từ giấy thành bảng kê chi phí

## Cái gì

Cuối tháng, các phòng nộp về một xấp chứng từ giấy: hoá đơn bán lẻ, biên lai gửi xe, vé taxi, phiếu chi viết tay. Kế toán phải gõ lại từng tờ vào bảng kê. Bây giờ bạn chụp ảnh, AI đọc ngày, đơn vị bán, nội dung, số tiền, rồi lập bảng kê có cộng tổng.

Đọc dữ liệu từ hoá đơn là một trong những việc lặp lại mà Google Workspace nêu là nên giao cho AI. Các phần mềm kế toán trong nước như MISA AMIS cũng đã đưa trợ lý AI vào khâu nhập chứng từ.

```ui ung-tach
anh: hoa-don-van-phong-pham.jpg
dau: HOÁ ĐƠN BÁN LẺ
truong: Ngày=18/11/2026 | Đơn vị bán=VPP Minh Phát | Nội dung=Giấy A4, bút bi, kẹp file | Số tiền=1.245.000 đ | Phòng=Kinh doanh
bang: bang-ke-chi-phi-thang-11.xlsx
xong: Đã thêm vào bảng kê, tổng tự cộng
caption: AI đọc từng tờ chứng từ và điền vào bảng kê chi phí.
```

## Giúp được gì

- Không phải gõ lại từng tờ chứng từ giấy.
- Phát hiện chứng từ nộp trùng (cùng ngày, cùng số tiền, cùng nơi bán).
- Bảng kê có cấu trúc thống nhất, dễ nhập vào phần mềm kế toán.

## Cách thực hiện

1. Chụp mỗi chứng từ một ảnh, rõ số tiền.
2. Đưa 10 đến 15 ảnh một lượt vào AI, dán câu lệnh bên dưới.
3. Chép bảng sang Excel, so tổng với máy tính. Giữ chứng từ gốc.

```ui ung-bam
app: tep
tep: hd-1811-01.jpg | hd-1811-02.jpg | bl-1911-03.jpg | hd-2011-04.jpg | hd-2211-05.jpg | bl-2511-06.jpg
lenh: Lập bảng kê chi phí tháng 11 từ các ảnh này…
xong: Gemini trả bảng kê có tổng, chép sang Excel
caption: Đưa ảnh chứng từ vào Gemini: bấm dấu cộng, tải ảnh lên, dán câu lệnh rồi gửi.
```

```
Đây là ảnh các chứng từ chi tiêu tháng [tháng] của phòng [tên phòng]. Lập bảng kê:
STT | Ngày | Đơn vị bán | Nội dung | Số tiền | Loại chứng từ (hoá đơn GTGT / hoá đơn bán lẻ / biên lai / viết tay).
Cuối bảng cộng tổng số tiền.
Số nào mờ, bị tẩy xoá hoặc viết tay khó đọc: ghi [cần kiểm], không đoán.
Cuối cùng liệt kê các chứng từ có thể bị trùng (cùng ngày, cùng số tiền, cùng nơi bán).
```

## Tips

- **Hoá đơn điện tử thì đừng chụp.** Dữ liệu đã có sẵn: tra và tải danh sách trên cổng hoá đơn điện tử của cơ quan thuế (hoadondientu.gdt.gov.vn) hoặc lấy tệp XML nhà cung cấp gửi. AI dành cho phần chứng từ giấy còn lại.
- AI hay nhầm số 1 với 7, dấu chấm với dấu phẩy ở hàng nghìn. Luôn so tổng.
- Thống nhất cách đặt tên ảnh theo phòng và tháng, ví dụ `KD-11-001.jpg`, để đối chiếu nhanh.
- Bảng kê có tên nhân viên đi công tác là dữ liệu cá nhân: dùng tài khoản AI của công ty.

## Nguồn tham khảo

- [AI trong kế toán](https://workspace.google.com/intl/vi/resources/ai-in-accounting), Google Workspace.
- [Bộ giải pháp tài chính kế toán MISA AMIS ứng dụng AI](https://amis.misa.vn/giai-phap-tai-chinh-ke-toan-toan-dien/), trang giới thiệu của MISA.
