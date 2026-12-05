---
updated: 29/11/2026
---

<!--
  BỘ NÂNG CẤP AI
  Mỗi món một dòng:  - Tên dễ hiểu (Tên gốc) | Mô tả ngắn | Lệnh Mac | Lệnh Windows | Link trang chủ
  Thêm dấu * trước tên để món đó được chọn sẵn.
  Ghi "Chỉ Mac" hoặc "Chỉ Windows" ở mô tả nếu món chỉ dùng cho một loại máy.
  Để trống lệnh nếu phải cài bằng tay: web sẽ hiện link tải.
  Không dùng dấu | bên trong lệnh.
-->

Chọn món, sao chép lệnh, xong.

## Phần nền (cài trước)

- * Kho ứng dụng cho Mac (Homebrew) | Chỉ Mac. Cài cái này trước, các món sau mới cài được | /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)" | | https://brew.sh
- * Công cụ tải phần mềm từ GitHub (Git) | GitHub là thư viện phần mềm miễn phí lớn nhất thế giới | brew install git | winget install -e --id Git.Git | https://git-scm.com
- * Ngôn ngữ chạy nhiều công cụ AI (Python) | Giống xe cần xăng, nhiều công cụ AI cần có nó mới chạy | brew install python pipx | winget install -e --id Python.Python.3.12 | https://www.python.org
- * Bộ máy chạy trợ lý AI (Node.js) | Cần có để dùng Claude Code và n8n | brew install node | winget install -e --id OpenJS.NodeJS.LTS | https://nodejs.org

## Ứng dụng AI trên máy tính

- * Ứng dụng trên máy tính (ChatGPT) | Mở nhanh bằng phím tắt, không cần mở trình duyệt | brew install --cask chatgpt | | https://openai.com/chatgpt/download/
- * Ứng dụng trên máy tính (Claude) | Dùng được kỹ năng (Skills) và đọc file trên máy | brew install --cask claude | | https://claude.ai/download

## Thêm sức mạnh (chọn món bạn cần)

- Trợ lý AI làm việc với file trên máy (Claude Code) | Nói bằng lời bình thường, nó đọc, sửa, sắp xếp file giúp bạn | npm install -g @anthropic-ai/claude-code | npm install -g @anthropic-ai/claude-code | https://docs.claude.com/en/docs/claude-code/overview
- Chạy AI ngay trong máy (Ollama) | Như có ChatGPT riêng, không cần mạng | brew install ollama | winget install -e --id Ollama.Ollama | https://ollama.com
- Bộ xử lý video và âm thanh (FFmpeg) | Cắt, ghép, đổi định dạng video; nhiều công cụ AI cần nó | brew install ffmpeg | winget install -e --id Gyan.FFmpeg | https://ffmpeg.org
- Tải video và âm thanh về máy (yt-dlp) | Lưu lại để xem và học hỏi | brew install yt-dlp | winget install -e --id yt-dlp.yt-dlp | https://github.com/yt-dlp/yt-dlp
- Biến tài liệu thành chữ cho AI đọc (MarkItDown) | Đổi PDF, Word, Excel thành chữ thuần | pipx install "markitdown[all]" | pip install "markitdown[all]" | https://github.com/microsoft/markitdown
- Nghe giọng nói, chép lại thành chữ (Whisper) | Làm phụ đề, kiểm tra giọng đọc AI | pipx install openai-whisper | pip install -U openai-whisper | https://github.com/openai/whisper
