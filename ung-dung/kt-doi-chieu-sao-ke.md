---
title: Đối chiếu sao kê ngân hàng với sổ sách
nganh: Kế toán
bai: 1
gain: Dò sao kê từng dòng bằng mắt → AI đối chiếu, chỉ ra dòng lệch
desc: Đưa sao kê ngân hàng và sổ tiền gửi cùng kỳ, AI ghép từng giao dịch, chỉ ra khoản lệch, khoản thiếu và giải thích chênh lệch số dư.
kieu: doi-chieu
date: 2026-12-09
---

# Đối chiếu sao kê ngân hàng với sổ sách

## Cái gì

Cuối tháng, kế toán phải so sao kê ngân hàng với sổ tiền gửi (tài khoản 112) xem có khớp không. Hàng trăm giao dịch, dò từng dòng mất cả buổi. AI làm phần dò: ghép từng giao dịch theo ngày, số tiền, nội dung, rồi chia ra ba nhóm: khớp, có ở ngân hàng mà sổ chưa ghi, và lệch số tiền.

Anthropic công bố bộ kỹ năng **Finance** cho Claude trong kho mã [knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins). Trong đó có kỹ năng **reconciliation** (đối chiếu) làm đúng việc này: so số dư sổ cái với sao kê ngân hàng, phân loại từng khoản chênh và xem khoản chênh đã tồn bao lâu. Chính kỹ năng này ghi rõ: kết quả phải được kế toán có chuyên môn duyệt trước khi chốt.

```ui ung-doi-chieu
title: Đối chiếu tháng 11
trai: Sao kê ngân hàng
phai: Sổ TK 112
dong: 02/11 · Thu khách A 25.000.000;02/11 · Thu khách A 25.000.000;ok | 05/11 · Chi NCC B 8.400.000;05/11 · Chi NCC B 8.400.000;ok | 10/11 · Phí SMS 11.000;-;thieu | 15/11 · Thu khách C 12.500.000;15/11 · Thu khách C 15.200.000;lech | 28/11 · Chi lương 96.000.000;28/11 · Chi lương 96.000.000;ok
ket: 3 dòng khớp · 1 dòng lệch 2.700.000 · 1 khoản phí chưa ghi sổ
caption: AI ghép từng dòng hai bên: khớp thì tích xanh, lệch thì báo đỏ, thiếu thì báo cam.
```

## Giúp được gì

- Phần dò từng dòng giảm từ vài giờ xuống vài phút. Bạn chỉ xem những dòng được đánh dấu.
- Bắt được lỗi gõ nhầm số (15.200.000 thay vì 12.500.000) mà mắt người dễ bỏ qua.
- Có sẵn bảng giải thích chênh lệch số dư để đưa vào hồ sơ khoá sổ.

## Cách thực hiện

1. Xuất sao kê ngân hàng và sổ TK 112 cùng tháng ra Excel.
2. Đưa cả hai tệp vào AI, dán câu lệnh bên dưới.
3. Kiểm từng dòng lệch AI chỉ ra, tìm chứng từ rồi sửa sổ.

```ui ung-bam
app: tep
tep: sao-ke-t11.xlsx | so-tk112-t11.xlsx
lenh: Đối chiếu sao kê với sổ TK 112 tháng 11…
xong: Gemini trả 3 bảng: khớp, thiếu, lệch
caption: Đưa hai tệp Excel vào Gemini cùng một lần, dán câu lệnh rồi gửi.
```

```
Tôi gửi 2 tệp: (1) sao kê ngân hàng tháng [tháng], (2) sổ chi tiết TK 112 cùng tháng.
Hãy đối chiếu từng giao dịch theo ngày, số tiền và nội dung. Trả về 3 bảng:
A. Các dòng khớp nhau.
B. Có trên sao kê nhưng sổ chưa ghi (ví dụ phí ngân hàng, lãi tiền gửi).
C. Có trong sổ nhưng sao kê không có, hoặc hai bên lệch số tiền.
Cuối cùng: số dư cuối kỳ hai bên, chênh lệch, và giải thích chênh lệch bằng các dòng ở bảng B và C.
Không tự sửa số liệu. Dòng nào không chắc, đánh dấu "cần kiểm".
```

## Tips

- Bắt AI cộng lại: "tổng bảng A + B + C phải bằng tổng số dòng sao kê". Nếu không bằng, nó đã bỏ sót dòng.
- Giao dịch gộp (một lần chuyển khoản trả nhiều hoá đơn) thì AI hay báo lệch. Đó là chỗ bạn kiểm tay.
- Làm hằng tháng thì lưu câu lệnh vào một Project hoặc Gem, đính kèm luôn danh sách khách hàng và nhà cung cấp để AI ghép tên chính xác hơn.
- AI không thay chữ ký của kế toán trưởng. Kết quả của AI là bản nháp làm việc, không phải hồ sơ cuối.
- Che số tài khoản đầy đủ và tên cá nhân trong nội dung chuyển khoản trước khi đưa tệp lên AI.
- Dùng Claude có cài bộ Finance thì gõ thêm "dùng kỹ năng reconciliation".

## Nguồn tham khảo

- [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins), bộ Finance, kỹ năng reconciliation. Mô tả kỹ năng cũng xem được tại [skills.sh](https://www.skills.sh/anthropics/knowledge-work-plugins/reconciliation).
- [AI trong kế toán](https://workspace.google.com/intl/vi/resources/ai-in-accounting), Google Workspace: đối chiếu sao kê là một trong các việc lặp lại nên tự động hoá.
