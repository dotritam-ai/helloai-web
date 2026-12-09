---
title: Sàng lọc CV theo tiêu chí, không bỏ sót
nganh: Nhân sự
bai: 2
gain: 80 CV sàng lọc thủ công → AI sàng lọc CV theo tiêu chí rõ ràng
desc: Đưa tiêu chí và các CV, AI chấm từng hồ sơ theo từng tiêu chí, ghi lý do và xếp hạng; người tuyển dụng ra quyết định cuối.
kieu: loc
date: 2026-12-09
---

# Sàng lọc CV theo tiêu chí, không bỏ sót

## Cái gì

Một tin tuyển dụng nhận 80 CV. Đọc kỹ từng bản thì mất hai ngày, đọc lướt thì dễ bỏ sót người tốt. AI đọc hết các CV và chấm từng hồ sơ theo đúng những tiêu chí bạn đặt ra, ghi lý do cho từng ô, rồi xếp hạng. Bạn đọc kỹ nhóm đầu thay vì đọc cả 80 bản.

Báo chí và các nền tảng tuyển dụng trong nước (MISA AMIS, VietnamWorks) đều mô tả cách làm này: tính điểm phù hợp theo trọng số kỹ năng, kinh nghiệm, học vấn rồi xếp hạng. Cũng chính các bài viết đó cảnh báo: sàng lọc máy móc có thể **loại nhầm** ứng viên đạt yêu cầu chỉ vì CV trình bày khác thường.

```ui ung-loc
title: Nhân viên kế toán tổng hợp · 4 hồ sơ
tieu-chi: 2 năm kế toán | Dùng MISA | Biết lập BCTC
ho-so: Nguyễn Thu Hà;110;3 năm, chưa lập BCTC | Trần Quốc Bảo;111;4 năm, MISA | Lê Minh Anh;011;Mới chuyển ngành | Phạm Gia Huy;101;Dùng Fast, lập BCTC
moi: 2
caption: AI chấm từng CV theo từng tiêu chí rồi xếp lại từ cao xuống thấp; người tuyển dụng chọn ai được mời phỏng vấn.
```

## Giúp được gì

- Đọc hết mọi CV với cùng một thước đo, không phụ thuộc người đọc mệt hay tỉnh.
- Mỗi điểm đều có lý do, dễ giải thích với trưởng phòng vì sao chọn người này.
- Thời gian dành cho nhóm ứng viên tốt nhất thay vì cho việc lọc.

## Cách thực hiện

1. Viết 3 đến 5 tiêu chí đo được, như "2 năm làm kế toán".
2. Đưa khoảng 10 CV một lượt vào AI, dán câu lệnh bên dưới.
3. Đọc kỹ nhóm điểm cao, lướt nhóm điểm thấp, rồi tự quyết định mời ai.

```ui ung-bam
app: tep
tep: CV01.pdf | CV02.pdf | CV03.pdf | CV04.pdf | CV05.pdf | CV06.pdf | CV07.pdf | CV08.pdf
lenh: Chấm từng CV theo 3 tiêu chí, xếp từ cao xuống thấp…
xong: Gemini trả bảng chấm, mỗi ô có lý do
caption: Đưa CV vào Gemini (tối đa 10 tệp mỗi lần), dán câu lệnh rồi gửi.
```

```
Vị trí: [chức danh]. Tiêu chí chấm (mỗi tiêu chí: Đạt / Chưa đạt / Không rõ):
1. [tiêu chí 1]
2. [tiêu chí 2]
3. [tiêu chí 3]
Với mỗi CV, trả về một dòng: Mã hồ sơ | kết quả từng tiêu chí kèm 1 câu lý do trích từ CV | Tổng số tiêu chí đạt.
Xếp bảng từ cao xuống thấp.
Quy tắc: chỉ chấm theo đúng các tiêu chí trên. Không dùng tuổi, giới tính, quê quán, ảnh, trường học để cộng trừ điểm.
CV nào thiếu thông tin cho một tiêu chí thì ghi "Không rõ", đừng suy đoán.
```

## Tips

- Dùng **mã hồ sơ** (CV01, CV02...) thay cho tên khi đưa vào AI. Vừa bảo vệ dữ liệu cá nhân, vừa giúp chấm khách quan hơn.
- CV là dữ liệu cá nhân của ứng viên. Hãy dùng tài khoản AI của công ty có cam kết không dùng dữ liệu để huấn luyện, và tuân thủ quy định về bảo vệ dữ liệu cá nhân.
- Thử trước với 5 CV bạn đã tự chấm. Nếu AI chấm khác bạn nhiều, sửa lại tiêu chí cho rõ hơn.
- Ứng viên ngày càng viết CV "cho máy đọc", nhồi từ khoá. Lý do trích từ CV giúp bạn phát hiện chuyện này.
- Che ảnh, ngày sinh, địa chỉ, số điện thoại trên CV trước khi đưa vào AI. Đó là những thứ không dùng để chấm.

## Nguồn tham khảo

- [Sàng lọc CV bằng trí tuệ nhân tạo](https://amis.misa.vn/233609/sang-loc-cv-bang-tri-tue-nhan-tao/), MISA AMIS.
- [Sàng lọc nhanh toàn bộ hồ sơ ứng tuyển với AI](https://www.vietnamworks.com/hrinsider/sang-loc-nhanh-chong-toan-bo-ho-so-ung-tuyen-voi-ai-application-screening.html), VietnamWorks HR Insider.
- [Ứng viên đủ năng lực vẫn bị AI loại vì định dạng, từ khoá](https://www.digitaltoday.co.kr/vn/view/66852/qualified-applicants-also-face-ai-resume-cuts-format-keywords-can-decide-outcome), Digital Today.
