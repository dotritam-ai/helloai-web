---
title: Trợ lý trả lời câu hỏi về nội quy, chế độ
nganh: Nhân sự
bai: 3
gain: Trả lời đi trả lời lại câu hỏi chế độ → AI trả lời theo sổ tay nhân viên
desc: Đưa sổ tay nhân viên, nội quy, quy chế lương thưởng vào Gemini Notebook (trước đây là NotebookLM); nhân viên tự hỏi và nhận câu trả lời kèm đoạn trích nguồn.
kieu: hoi-dap
date: 2026-12-09
---

# Trợ lý trả lời câu hỏi về nội quy, chế độ

## Cái gì

Phòng nhân sự ngày nào cũng trả lời lại những câu giống nhau: "Em được nghỉ phép mấy ngày?", "Đi công tác thì thanh toán thế nào?". Câu trả lời đều nằm trong sổ tay nhân viên, chỉ là không ai đọc. Bạn đưa các tài liệu đó vào một công cụ AI, rồi để nhân viên tự hỏi.

Công cụ hợp nhất cho việc này là **Gemini Notebook** của Google (tên cũ NotebookLM, đổi tên từ 16/07/2026). Theo trang hỗ trợ của Google, công cụ này chỉ trả lời dựa trên các tài liệu bạn đưa vào, mỗi câu trả lời có trích dẫn trỏ đúng đoạn trong tài liệu, và nếu tài liệu không có thông tin thì nó không trả lời bừa.

```ui ung-hoi-dap
tai-lieu: so-tay-nhan-vien-2026.pdf
muc: 3.1. Giờ làm việc: 8h00 đến 17h00, thứ Hai đến thứ Sáu. | 3.2. Nghỉ phép năm: 12 ngày, cộng 1 ngày cho mỗi 5 năm làm việc. | 3.3. Nghỉ ốm: nộp giấy của cơ sở y tế trong 3 ngày. | 4.1. Công tác phí: thanh toán trong 7 ngày kể từ khi nộp đủ chứng từ.
hoi: Em làm được 6 năm thì được nghỉ phép mấy ngày ạ?
nguon: 2
dap: Bạn được 13 ngày phép năm: 12 ngày cơ bản, cộng 1 ngày vì đã đủ 5 năm làm việc.
chip: Sổ tay nhân viên, mục 3.2
caption: Nhân viên hỏi, AI tìm đúng đoạn trong sổ tay rồi trả lời kèm nguồn.
```

## Giúp được gì

- Nhân viên có câu trả lời ngay, kể cả ngoài giờ hành chính.
- Nhân sự bớt trả lời câu lặp lại, dành thời gian cho việc cần con người.
- Câu trả lời kèm trích đoạn nên dễ kiểm, ai cũng thấy quy định gốc.
- Nhân viên mới làm quen công ty nhanh hơn.

## Cách thực hiện

1. Tải sổ tay, nội quy, quy chế bản mới nhất lên Gemini Notebook (notebook.google.com, trước đây là NotebookLM).
2. Hỏi thử 10 câu nhân viên hay hỏi, bấm vào trích dẫn để kiểm.
3. Chia sẻ cho nhân viên ở chế độ chỉ xem và hỏi.

```ui ung-bam
app: so
ten: Sổ tay nhân viên
tep: so-tay-nhan-vien-2026.pdf | noi-quy-lao-dong.pdf | quy-che-luong-thuong.pdf
hoi: Làm 6 năm thì được nghỉ phép mấy ngày?
dap: 13 ngày: 12 ngày cơ bản, cộng 1 ngày cho mỗi 5 năm làm việc.
muc: mục 3.2
caption: Từ trang chủ Gemini Notebook: tạo sổ, tải tài liệu lên, hỏi thử, rồi chia sẻ cho nhân viên.
```

Dùng ChatGPT, Claude hoặc Gemini thay Gemini Notebook: tạo một Project hoặc Gem, đưa tài liệu vào, dán hướng dẫn sau.

```
Bạn là trợ lý nhân sự của [tên công ty]. Chỉ trả lời dựa trên các tài liệu đã được đưa vào.
Mỗi câu trả lời phải ghi rõ tên tài liệu và số mục đã dùng.
Nếu tài liệu không có thông tin, nói "Tài liệu chưa có quy định này, bạn hỏi phòng Nhân sự nhé" và không tự suy ra.
Không trả lời về lương, kỷ luật hay hồ sơ của một cá nhân cụ thể.
Trả lời ngắn, thân thiện, xưng "mình" và gọi "bạn".
```

## Tips

- Chỉ đưa tài liệu dùng chung. Không đưa bảng lương, hồ sơ cá nhân, quyết định kỷ luật vào notebook chia sẻ.
- Ghi ngày hiệu lực ở đầu mỗi tài liệu. Khi có hai bản khác nhau, AI và người đọc đều biết bản nào mới.
- Ghi lại những câu AI trả lời "chưa có quy định": đó là danh sách chỗ sổ tay cần viết thêm.
- Gợi ý cho nhân viên luôn bấm xem trích dẫn với câu hỏi về tiền và ngày nghỉ.
- Quy định thay đổi thì thay tài liệu cũ bằng bản mới ngay trong ngày.

## Nguồn tham khảo

- [NotebookLM is now Gemini Notebook](https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/), blog Google, 16/07/2026.
- [Tạo sổ ghi chú trong Gemini Notebook](https://support.google.com/notebooklm/answer/16206563?hl=vi), trang hỗ trợ của Google.
- [Tìm hiểu về NotebookLM](https://support.google.com/notebooklm/answer/16164461), trang hỗ trợ của Google.
- [Câu hỏi thường gặp về NotebookLM](https://support.google.com/notebooklm/answer/16269187): khi tài liệu không có thông tin, NotebookLM không đưa ra câu trả lời.
