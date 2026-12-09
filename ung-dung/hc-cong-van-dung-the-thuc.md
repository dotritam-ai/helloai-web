---
title: Công văn đúng thể thức trong 3 phút
nganh: Hành chính
bai: 2
gain: Soạn công văn, dò từng phần thể thức → AI soạn đúng thể thức hành chính
desc: Lưu quy tắc thể thức của Nghị định 30 thành một tờ hướng dẫn cho AI, mỗi lần chỉ cần gõ ý chính là ra công văn đúng khuôn.
kieu: mau
tenfile: cong-van-nghi-dinh-30.md
date: 2026-12-09
---

# Công văn đúng thể thức trong 3 phút

## Cái gì

Bạn gõ vài ý chính: gửi ai, việc gì, hạn nào. AI viết thành công văn có đủ các phần theo **Nghị định 30/2020/NĐ-CP** về công tác văn thư: tên cơ quan, quốc hiệu và tiêu ngữ, số và ký hiệu, trích yếu, kính gửi, nội dung, nơi nhận, người ký.

Mẹo nằm ở chỗ bạn viết quy tắc thể thức **một lần** thành một tờ hướng dẫn, rồi lưu vào AI (Gem của Gemini, Project của ChatGPT hoặc Claude). Từ đó, lần nào AI cũng theo đúng khuôn mà bạn không phải dặn lại.

```ui ung-mau
title: cong-van-nhac-bao-cao.docx
hoi: Công văn gửi các phòng, nhắc nộp báo cáo quý IV trước ngày 20/12, gửi qua email phòng Hành chính.
o: Cơ quan=CÔNG TY ABC && ^Quốc hiệu=CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM | Số, ký hiệu=Số: .../CV-HC && ^Địa danh, ngày=Hà Nội, ngày ... tháng 12 năm 2026 | Trích yếu=V/v nộp báo cáo quý IV | Kính gửi=Trưởng các phòng, ban | Nội dung=Đề nghị các phòng gửi báo cáo quý IV về phòng Hành chính qua email trước ngày 20/12/2026. | Nơi nhận=Như trên; Lưu: VT, HC && ^Người ký=GIÁM ĐỐC
caption: Gõ vài ý chính, AI trả về công văn đủ các phần theo Nghị định 30.
```

## Giúp được gì

- Không phải nhớ khuôn, giảm lỗi thể thức hay bị văn thư trả lại.
- Lời văn hành chính gọn, đúng giọng, không lan man.
- Người mới vào làm cũng soạn được công văn đạt yêu cầu ngay tuần đầu.

## Cách thực hiện

1. Tải tờ hướng dẫn bên dưới, sửa tên cơ quan.
2. Tạo một Gem tên "Soạn công văn" và dán tờ hướng dẫn vào, như hình dưới. Dùng ChatGPT hay Claude thì tạo Project.
3. Mỗi lần cần, gõ ý chính, chép kết quả vào mẫu Word của cơ quan.

```ui ung-bam
app: gem
ten: Soạn công văn
hoi: Nhắc các phòng nộp báo cáo quý IV trước 20/12, gửi qua email phòng Hành chính
caption: Tạo Gem một lần trên gemini.google.com, lần sau chỉ cần chọn Gem rồi gõ ý chính.
```

```md
# Soạn công văn theo Nghị định 30/2020/NĐ-CP
Cơ quan của tôi: [TÊN CƠ QUAN]. Khi tôi đưa ý chính, hãy viết công văn đủ các phần theo thứ tự:
1. Tên cơ quan chủ quản (nếu có) và tên cơ quan ban hành: góc trên bên trái, chữ in hoa.
2. Quốc hiệu và Tiêu ngữ: góc trên bên phải. "CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM" (in hoa, đậm), dòng dưới "Độc lập - Tự do - Hạnh phúc" (đậm, chữ đầu mỗi cụm viết hoa).
3. Số, ký hiệu: dưới tên cơ quan, dạng "Số: .../...". Để trống phần số cho văn thư điền.
4. Trích yếu: ngay dưới số, ký hiệu, bắt đầu bằng "V/v".
5. Địa danh và ngày tháng: dưới tiêu ngữ, chữ nghiêng, dạng "Hà Nội, ngày ... tháng ... năm ...".
6. "Kính gửi:" và tên nơi nhận.
7. Nội dung: mở đầu nêu căn cứ hoặc lý do, thân nêu việc cần làm, kết thúc nêu đề nghị và thời hạn.
8. Quyền hạn, chức vụ, họ tên người ký: góc dưới bên phải.
9. "Nơi nhận:" góc dưới bên trái, gồm "- Như trên;" và "- Lưu: VT, ...".
Quy tắc:
- Câu ngắn, văn phong hành chính, không dùng từ cảm xúc.
- Không tự đặt số văn bản, tên người, căn cứ pháp lý. Chỗ chưa có thông tin ghi [cần bổ sung].
- Cuối bài nhắc tôi trình bày trên khổ A4, phông Times New Roman, cỡ chữ nội dung 13 đến 14.
```

## Tips

- AI viết nội dung tốt nhưng canh lề Word không chuẩn. Luôn dán vào mẫu Word của cơ quan, đừng xuất thẳng từ AI.
- AI có thể bịa căn cứ pháp lý nghe rất thật. Mọi số hiệu văn bản được viện dẫn phải tra lại trên cổng văn bản pháp luật trước khi trình ký.
- Đừng đưa văn bản mật hoặc thông tin chưa công khai vào AI. Tài liệu hướng dẫn kỹ năng AI của các cơ quan nhà nước đều nhắc phải phân loại dữ liệu trước khi đưa vào AI.
- Muốn có thêm tờ trình, thông báo, quyết định: thêm từng loại vào cuối tờ hướng dẫn, mỗi loại một đoạn ngắn.
- Số văn bản để văn thư điền theo sổ, người ký kiểm lại trước khi trình.

## Nguồn tham khảo

- Nghị định 30/2020/NĐ-CP về công tác văn thư, phần thể thức và kỹ thuật trình bày văn bản hành chính. Xem tóm tắt tại [LuatVietnam](https://luatvietnam.vn/hanh-chinh/the-thuc-van-ban-570-94255-article.html).
- [Tài liệu Kỹ năng ứng dụng AI trong công việc (iPMAC)](https://dx.moj.gov.vn/noidung/Lists/ListTinTuc/Attachments/1002/(iPMAC)%20T%C3%A0i%20li%E1%BB%87u%20K%E1%BB%B9%20n%C4%83ng%20%E1%BB%A9ng%20d%E1%BB%A5ng%20Tr%C3%AD%20tu%E1%BB%87%20nh%C3%A2n%20t%E1%BA%A1o%20(AI)%20trong%20c%C3%B4ng%20vi%E1%BB%87c.pdf), đăng trên trang chuyển đổi số của Bộ Tư pháp.
