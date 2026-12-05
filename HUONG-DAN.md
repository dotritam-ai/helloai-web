# Hướng dẫn quản lý web Hello AI Vietnam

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

Lệnh mục lục ở trên tự ghi link đầy đủ `https://helloaivn.com/...` vào `llms.txt`. Đổi tên miền thì thêm tên miền mới vào cuối lệnh:

```
python3 tools/cap-nhat-muc-luc.py https://ten-mien-moi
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


## SEO, thẻ chia sẻ và theo dõi web (05/12/2026)

- **Ảnh khi chia sẻ link** lên Zalo, Facebook: `og-image.png` (1200×630). Muốn đổi chữ thì sửa `tools/og/og-image.html` rồi chạy `sh tools/og/tao-anh.sh` trên Mac.
  Zalo và Facebook nhớ ảnh cũ vài ngày; muốn làm mới ngay trên Facebook thì dán link vào https://developers.facebook.com/tools/debug/ và bấm "Scrape Again".
- **Dán mã Google Search Console, Cloudflare Web Analytics hoặc Google Analytics**: mở `index.html`, tìm dòng `CHỖ DÁN MÃ XÁC MINH VÀ THỐNG KÊ`, làm theo ghi chú ở đó. Nhớ commit và đẩy lên.
- **Sitemap**: `sitemap.xml` chỉ có trang chủ, vì các trang con dùng đường dẫn có dấu `#` mà Google coi là cùng một trang. Gửi `https://helloaivn.com/sitemap.xml` trong Search Console.
- **Trang lỗi**: `404.html` hiện khi ai đó gõ sai đường dẫn.
- **Theo dõi web sập**: lịch GitHub "Kiểm tra web còn chạy" (`.github/workflows/kiem-tra-web.yml`) mở thử web mỗi 30 phút. Web lỗi thì GitHub gửi email cho chủ kho. Xem kết quả ở tab Actions của kho.

## Đường dẫn thật cho từng trang (05/12/2026)

Mỗi trang có địa chỉ riêng: `helloaivn.com/tin/`, `/kho/`, `/lop-5/`, `/hoc/claude/`, `/model/`, `/ho-tro/`, mỗi bài là `/doc/<tên-file>/`. Link cũ có dấu `#` (ví dụ `helloaivn.com/#/tin`) vẫn mở được và tự chuyển sang địa chỉ mới.

Mỗi địa chỉ có một file `index.html` sinh sẵn (để Google đọc được). Sau khi thêm hay sửa bài, sửa `index.html` hay `hoc-ai.json`, chạy:

```
python3 tools/cap-nhat-muc-luc.py
python3 tools/tao-trang.py
```

Quên chạy cũng không sao: khi đẩy lên GitHub, lịch "Sinh trang tĩnh" tự chạy hai lệnh này. Đừng sửa tay các file trong thư mục `tin/`, `doc/`, `hoc/`, `kho/<ngăn>/`... (có dòng ghi "TỰ SINH").
