# Hướng dẫn quản lý web CEO Học AI

Mọi nội dung là file `.md`. Web chỉ đọc và hiển thị, bạn không cần sửa code.

| Phần trên web | File cần sửa |
|---|---|
| Kho AI: Prompt, Skill & .md, Repo | `kho/*.md` (mỗi món một file) |
| Kho AI: Hướng dẫn | `docs/*.md` |
| Bộ nâng cấp AI | `bo-nang-cap.md` |
| Hỗ trợ 1:1 | `ho-tro.md` (nhớ thay link Zalo, email, Messenger) |
| Tin hot (cột phải) | `tin-hot.md` |
| Câu tiêu đề trang chủ, đổi luân phiên 5 phút một câu | `slogan.md` (mỗi dòng một câu) |

## Thêm một món vào Kho AI

1. Tạo file mới trong `kho/`, tên không dấu, ví dụ `prompt-05-viet-tieu-de.md`.
2. Đầu file ghi thông tin. `type` là một trong: `Prompt`, `Skill & .md`, `Repo`.

```
---
type: Prompt
title: Viết 10 tiêu đề video
desc: Mô tả 1 câu.
for: Người làm video ngắn
date: 2026-12-01
---
```

- Skill & .md: thêm dòng `tenfile: SKILL.md` (tên file người dùng sẽ tải về).
- Repo: thêm `repo`, `url`, `top` (thứ hạng), `mac` và `win` (lệnh cài).

3. Viết nội dung bên dưới. Nhãn của khối code quyết định nút bấm:
   - Không nhãn: khung Prompt (Sao chép, ChatGPT, Claude)
   - Nhãn `md`: khung File (Sao chép, Tải file)
   - Nhãn `bash`: khung Lệnh (Sao chép lệnh)

4. Chạy lệnh cập nhật mục lục:

```
python3 tools/cap-nhat-muc-luc.py
```

Tin hot, Bộ nâng cấp AI và Hỗ trợ 1:1 không cần chạy lệnh: sửa file là web cập nhật ngay.

## Bộ nâng cấp AI

Mỗi món một dòng: `- Tên | Mô tả | Lệnh Mac | Lệnh Windows | Link`.
Thêm `*` trước tên để món đó được chọn sẵn. Nhóm "Phần nền (cài trước)" phải đứng đầu, vì trên Mac cần cài Homebrew trước. Không dùng dấu `|` bên trong lệnh.

## Xem thử trên máy

```
python3 -m http.server 5181
```

Mở http://localhost:5181. Không mở thẳng file index.html.

## Khi đưa lên mạng

```
python3 tools/cap-nhat-muc-luc.py https://ten-mien-cua-ban
```


## Xếp hạng AI tự cập nhật số liệu (05/12/2026)

Số liệu trong `model-ai.md` được tự lấy lại mỗi ngày lúc 7h sáng.

- **Arena**: lấy từ bộ dữ liệu công khai của Arena trên Hugging Face. Không cần làm gì thêm.
- **Artificial Analysis**: cần một mã khoá (API key) miễn phí.
  1. Vào https://artificialanalysis.ai, tạo tài khoản, rồi vào trang quản lý API key để tạo mã khoá.
  2. Trong kho GitHub của web: Settings → Secrets and variables → Actions → New repository secret.
  3. Tên: `AA_API_KEY`. Giá trị: dán mã khoá vừa tạo. Bấm lưu.
  Không dán mã khoá vào file nào trong web.

Chạy tay trên máy (ví dụ trước khi đưa web lên mạng):

```
python3 tools/cap-nhat-xep-hang.py
```

Có mã khoá thì thêm `AA_API_KEY=mã-khoá` vào đầu lệnh. Thêm `--thu` ở cuối để xem trước mà không ghi file.

Gói miễn phí không có "thời gian mỗi việc" và "ngữ cảnh"; Arena trên Hugging Face không có "chi phí mỗi việc". Các ô đó giữ số cũ nếu model đã có trong file, model mới thì để trống (web hiện "—").
