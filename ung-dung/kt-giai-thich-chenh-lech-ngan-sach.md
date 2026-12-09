---
title: Giải thích vì sao chi vượt ngân sách
nganh: Kế toán
bai: 3
gain: Tự viết giải trình chênh lệch → AI tìm khoản lệch lớn, viết giải trình
desc: Đưa bảng ngân sách và thực tế, AI tính chênh lệch, chỉ ra khoản lệch đáng chú ý, tách lệch do số lượng và do giá, viết tóm tắt cho lãnh đạo.
kieu: cot
date: 2026-12-09
---

# Giải thích vì sao chi vượt ngân sách

## Cái gì

Giám đốc hỏi: "Tháng này sao chi vượt?" Kế toán có bảng ngân sách và bảng thực tế, nhưng biến hai bảng số thành câu trả lời rõ ràng thì mất thời gian. AI tính chênh lệch từng khoản, lọc ra khoản lệch đáng nói, rồi viết vài câu giải thích dễ hiểu.

Trong bộ **Finance** của Anthropic (kho [knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins)) có kỹ năng **variance-analysis** (phân tích chênh lệch). Cách làm cốt lõi của nó: tách phần lệch của doanh thu hay giá vốn thành phần do **bán nhiều hay ít hơn** (lượng) và phần do **giá thay đổi**, đặt ngưỡng để chỉ giải thích khoản lệch đủ lớn, rồi viết lời giải thích.

```ui ung-cot
title: Ngân sách tháng 11
don: triệu đồng
dong: Doanh thu;1200;1130;thu | Giá vốn;780;805 | Lương;210;214 | Quảng cáo;60;92 | Vận chuyển;45;43
loi: Quảng cáo vượt 53% vì chạy thêm đợt Black Friday ngoài kế hoạch. Doanh thu hụt 6% do bán ít hơn 120 đơn, giá bán giữ nguyên.
caption: Thanh ngân sách và thực tế dài ra, khoản lệch nhiều nhất được khoanh lại và giải thích.
```

## Giúp được gì

- Có ngay câu trả lời cho lãnh đạo thay vì gửi nguyên bảng số.
- Không sót khoản lệch lớn, không mất công giải thích khoản lệch vặt.
- Biết lệch vì bán ít đi hay vì giá thay đổi: hai nguyên nhân cần hai cách xử lý khác nhau.

## Cách thực hiện

1. Lập bảng Excel: Khoản mục | Ngân sách | Thực tế, ghi thêm vài dòng bối cảnh.
2. Đưa tệp vào AI, dán câu lệnh bên dưới.
3. Sửa chỗ AI hiểu sai bối cảnh rồi gửi lãnh đạo.

```ui ung-bam
app: tep
tep: ngan-sach-t11.xlsx
lenh: Tính chênh lệch, giải thích các khoản lệch quá 10%…
xong: Gemini trả bảng chênh lệch và 5 câu tóm tắt
caption: Đưa tệp Excel ngân sách vào Gemini, dán câu lệnh rồi gửi.
```

```
Đây là bảng ngân sách và thực tế tháng [tháng] theo từng khoản mục, đơn vị triệu đồng.
1. Tính chênh lệch số tiền và phần trăm cho từng khoản.
2. Chỉ giải thích các khoản lệch quá 10% hoặc quá 20 triệu.
3. Với doanh thu và giá vốn: tách phần lệch do số lượng và phần lệch do giá.
4. Viết 5 câu tóm tắt cho giám đốc, câu đầu là điều quan trọng nhất.
Chỉ dùng số có trong bảng và phần bối cảnh tôi ghi. Nguyên nhân nào không có trong đó thì ghi "cần hỏi phòng [tên phòng]", đừng đoán.
```

## Tips

- Ngưỡng 10% hay 20 triệu là ví dụ. Hỏi lãnh đạo ngưỡng họ quan tâm rồi sửa vào câu lệnh.
- Doanh thu thấp hơn kế hoạch là xấu, chi phí thấp hơn kế hoạch là tốt. Dặn AI rõ điều này để nó không tô màu ngược.
- Bắt AI ghi phép tính bên cạnh mỗi con số. Bạn kiểm nhanh được bằng máy tính.
- Kỹ năng gốc của Anthropic cũng ghi: kết quả phải được người có chuyên môn tài chính xem lại trước khi đưa vào báo cáo.
- Dùng Claude có cài bộ Finance thì gõ thêm "dùng kỹ năng variance-analysis".

## Nguồn tham khảo

- [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins), bộ Finance, kỹ năng variance-analysis. Mô tả kỹ năng xem tại [mcpservers.org](https://mcpservers.org/agent-skills/anthropic/variance-analysis).
