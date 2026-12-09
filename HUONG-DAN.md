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

## AI ứng dụng theo phòng ban (09/12/2026)

Chuyên mục `/ung-dung/` (trước là "Tối ưu AI" ở `/toi-uu/`, link cũ tự chuyển). Mỗi bài là một file `.md` trong thư mục `ung-dung/`, đặt tên theo phòng ban: `hc-` Hành chính, `kt-` Kế toán, `ns-` Nhân sự, `mk-` Marketing, `sl-` Sales.

- Đầu file: `title`, `nganh` (đúng một trong 5 tên: Hành chính, Kế toán, Nhân sự, Marketing, Sales), `bai` (số thứ tự trong phòng ban), `gain` (kết quả, một dòng), `desc`, `kieu` (kiểu motion, để vẽ hình nhỏ trên thẻ), `date`.
- Thân bài giữ 4 phần, đúng tên: `## Cái gì`, `## Giúp được gì`, `## Cách thực hiện`, `## Tips`. Web tự chia thành 4 thẻ. Cuối bài có `## Nguồn tham khảo`.
- Motion: một khối ```` ```ui ung-<kiểu> ```` đặt trong phần "Cái gì". Có 13 kiểu: ghi-am, mau, tach, doi-chieu, cot, loc, hoi-dap, lich, toa, kiem, ho-so, nhan-tin, dong-vai. Cách điền từng kiểu ghi ở đầu mỗi kiểu trong `ung.js`; dễ nhất là chép khối của một bài cùng kiểu rồi sửa chữ.
- Motion thao tác (kiểu `bam`, 09/12/2026): bước nào phải mở app, bấm nút, tìm mục thì đặt một khối ```` ```ui ung-bam ```` ngay dưới danh sách "Cách thực hiện". Hình bắt đầu từ màn hình app, con trỏ đi tới từng nút và bấm, bên cạnh là danh sách bước sáng theo. Chọn màn hình bằng `app:` meet (Google Meet, Ghi chú cho tôi), gem (tạo Gem trong Gemini), tep (đính kèm tệp vào Gemini), so (Gemini Notebook), giong (trò chuyện bằng giọng nói trên điện thoại). Chữ các bước có sẵn, muốn đổi thì `buoc:` (ngăn bằng `|`) hoặc `xong:` (chỉ đổi bước cuối). Nhãn nút lấy theo trang hỗ trợ tiếng Việt của Google; giao diện app đổi thì sửa màn hình trong `BAM` ở `ung.js`. Bài chỉ cần chép câu lệnh thì không cần khối này.
- Khối không nhãn là prompt (có nút Sao chép, mở ChatGPT/Claude). Khối ```` ```md ```` là file tải về, tên file lấy từ `tenfile:` ở đầu bài.

Thêm hoặc sửa bài xong thì chạy `python3 tools/cap-nhat-muc-luc.py` (ghi `ung-dung/index.json`) rồi `python3 tools/tao-trang.py`.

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

## Đăng nhập để học (05/12/2026)

Bấm vào một lộ trình hay một bài học trong Học AI mà chưa đăng nhập thì web hiện hộp "Vào học miễn phí" với hai cách:

- **Tiếp tục với Google**: tiến độ học lưu trên tài khoản, mở máy nào cũng học tiếp được.
- **Chọn một con vật** (ví dụ "Tê giác #4821"): không cần tài khoản, hồ sơ chỉ nằm trên máy đó. **30 ngày không vào học thì hồ sơ và tiến độ tự xoá.** Người học có thể bấm "Lưu lên Google" để chuyển sang tài khoản Google mà không mất bài đã học.

Trang chủ, trang Học AI (`/lop-5/`), Tin tức, Kho AI, Xếp hạng AI vẫn xem tự do. Google vẫn đọc được bài học (phần chữ có sẵn trong file sinh tĩnh).

Mở web trong Zalo hay Facebook thì Google không cho đăng nhập. Hộp đăng nhập tự nhận ra và chỉ người xem bấm ⋯ → "Mở bằng trình duyệt", hoặc chọn con vật.

### Nút Google đã bật (05/12/2026)

Dự án Firebase **helloai-web** (mã `helloai-web-d282e`, tài khoản Google của chủ web, gói Spark miễn phí) đã tạo xong theo các bước dưới, cấu hình đã nằm trong `app.js`. Quản lý ở https://console.firebase.google.com/project/helloai-web-d282e. Các bước dưới giữ lại để làm lại nếu cần (ví dụ chuyển sang tài khoản khác).

1. Vào https://console.firebase.google.com bằng tài khoản Google của Billion Studio, bấm **Tạo dự án** (Create a project), đặt tên ví dụ `helloai-web`. Có thể tắt Google Analytics cho dự án này (web đã có GA4 riêng). Gói mặc định Spark miễn phí, không cần thẻ.
2. Trong dự án: **Build → Authentication → Get started → Sign-in method → Google → Enable**, chọn email hỗ trợ, bấm Save.
3. Vẫn trong Authentication: **Settings → Authorized domains → Add domain**, thêm `helloaivn.com` (localhost có sẵn để thử trên máy).
4. **Build → Firestore Database → Create database**, chọn vùng `asia-southeast1` (Singapore), chế độ **production**. Sang tab **Rules**, xoá hết rồi dán nội dung file `firebase/firestore.rules`, bấm **Publish**.
5. **Project settings** (bánh răng) → **Your apps** → bấm biểu tượng `</>` (Web), đặt tên `helloai-web`, không cần Hosting. Firebase hiện một đoạn `const firebaseConfig = { apiKey: ..., authDomain: ..., projectId: ..., ... }`.
6. Mở `app.js`, tìm dòng `const FIREBASE = null;`, thay `null` bằng phần trong ngoặc nhọn, ví dụ:
   `const FIREBASE = { apiKey: "AIza...", authDomain: "helloai-web.firebaseapp.com", projectId: "helloai-web", appId: "1:...:web:..." };`
   Đoạn cấu hình này không phải mật khẩu, để công khai trong web là bình thường; dữ liệu được bảo vệ bằng luật ở bước 4.
7. Tăng số `?v=` của `app.js` trong `index.html`, commit, đẩy lên.

Xem ai đã đăng nhập: Firebase → Authentication → Users. Tiến độ: Firestore → bảng `hoc` (mỗi người một dòng, chỉ có danh sách bài đã học). Số người chọn Google hay con vật: GA4, sự kiện `dang_nhap` (tham số `cach`).

## Góc nhìn chuyên gia (09/12/2026)

Mỗi bài là một file trong `bai-chuyen-gia/`, có trang riêng `helloaivn.com/tin/<tên-file>/`. Bài mới nhất (theo dòng `dang:`) đứng đầu.

```
---
title: Tên người: ý chính của bài, viết tiếng Việt
mo-ta: 1 đến 2 câu tóm tắt, hiện trên thẻ và khi chia sẻ link.
nguoi: Andrew Ng
vai-tro: Sáng lập DeepLearning.AI
loai: Bài viết        (hoặc Video, Podcast, Diễn đàn)
nguon: Tên bài gốc · nơi đăng
link: https://link-bai-goc
ngay: 02/04/2025      (ngày của bài gốc)
dang: 2026-12-09      (ngày Hello AI đăng)
anh: anh-chuyen-gia/andrew-ng.jpg
ghi-cong: Tác giả ảnh · giấy phép · Wikimedia Commons
---

## Chi tiết
...

## Gom gọn ý
- ...
```

Luật của mục: chỉ thuật lại điều chuyên gia thật sự nói, bắt buộc có link và ngày. Được giải thích dễ hiểu như cho học sinh lớp 5; ví dụ so sánh cho dễ hiểu thì để trong một ô riêng (dòng bắt đầu bằng dấu `>`), không cần ghi nhãn. Không chia chuyên đề, không tab lọc.

Ảnh: chỉ lấy ảnh giấy phép tự do. Lưu ảnh gốc vào `anh-chuyen-gia/goc/`, thêm một dòng vào `tools/cat-anh-chuyen-gia.py` (tâm đầu, chiều cao đầu) rồi chạy nó để có ảnh vuông rõ mặt.

Sau khi thêm bài, chạy (hoặc để lịch "Sinh trang tĩnh" tự chạy khi đẩy lên):

```
python3 tools/cap-nhat-chuyen-gia.py
python3 tools/tao-trang.py
```
