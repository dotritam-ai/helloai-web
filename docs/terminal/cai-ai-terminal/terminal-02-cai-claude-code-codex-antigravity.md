---
title: Cài Claude Code, Codex và Antigravity bằng một dòng lệnh
bai: 2
academy: terminal
khoa: cai-ai-terminal
desc: Bạn cài được trợ lý AI trong terminal của Anthropic, OpenAI hoặc Google trên Mac hay Windows, đăng nhập và thấy màn hình chào đầu tiên.
date: 2026-12-07
---

# Cài Claude Code, Codex và Antigravity bằng một dòng lệnh

Ba hãng AI lớn đều có trợ lý chạy trong terminal. Cách cài giống nhau: dán một dòng lệnh, bấm Enter, chờ vài chục giây, gõ tên lệnh để mở. Bài này có phần mô phỏng cho từng công cụ, chọn đúng hãng và đúng máy của bạn.

**Cần có trước:** biết mở terminal (bài 1) và có tài khoản của hãng bạn chọn. Claude Code cần gói Claude trả phí, Codex cần tài khoản ChatGPT gói Plus trở lên, Antigravity chỉ cần tài khoản Google.

**Học xong làm được:** cài xong một công cụ, đăng nhập và thấy màn hình chào của nó.

## Chọn công cụ và máy của bạn

Bấm vào logo của công cụ bạn muốn, rồi chọn macOS hoặc Windows. Cửa sổ bên trái chạy lại đúng những gì bạn sẽ thấy, các bước bên phải có nút sao chép lệnh cài.

```ui cai-terminal
```

## Ba công cụ khác nhau thế nào

| Công cụ | Lệnh mở | Tài khoản cần có | Hợp với |
|---|---|---|---|
| Claude Code (Anthropic) | `claude` | Claude Pro trở lên | Làm web, sửa tệp, viết tài liệu dài |
| Codex (OpenAI) | `codex` | ChatGPT Plus trở lên | Người đang dùng ChatGPT hằng ngày |
| Antigravity (Google) | `agy` | Tài khoản Google cá nhân | Muốn thử miễn phí trước |

Bạn không cần cài cả ba. Đang trả tiền cho hãng nào thì cài công cụ của hãng đó.

## Nếu gặp lỗi

- **Mac báo "command not found" khi gõ tên lệnh:** đóng cửa sổ terminal, mở lại cửa sổ mới rồi gõ lại.
- **Windows báo không chạy được tập lệnh:** mở PowerShell bằng cách bấm chuột phải, chọn Run as administrator, rồi dán lại lệnh cài.
- **Trình duyệt không tự mở để đăng nhập:** terminal in ra một đường link. Giữ phím ⌘ (Mac) hoặc Ctrl (Windows) rồi bấm vào link đó.

Lệnh cài lấy từ trang hướng dẫn chính thức của từng hãng, kiểm tra ngày 07/12/2026. Hãng có thể đổi lệnh, nên nếu lệnh không chạy, mở trang chính thức: code.claude.com, github.com/openai/codex, antigravity.google.

## Tự kiểm tra

1. Lệnh để mở Claude Code, Codex và Antigravity sau khi cài là gì?
2. Công cụ nào dùng được chỉ với tài khoản Google miễn phí?
3. Gõ tên lệnh mà máy báo không tìm thấy thì làm gì trước tiên?

Bài tiếp theo: giao việc đầu tiên cho AI trong terminal.
