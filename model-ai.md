---
updated: 05/12/2026
---

<!--
  REVIEW MODEL AI (mục "Review model" trên web)
  Số liệu từ 2 trang chấm điểm độc lập. Tự cập nhật mỗi ngày bằng tools/cap-nhat-xep-hang.py
  (lịch chạy .github/workflows/cap-nhat-xep-hang.yml). Vẫn sửa tay được; lần chạy sau sẽ ghi đè các ô có số mới.

  Phần "Arena": người dùng thật bỏ phiếu so hai câu trả lời, điểm kiểu Elo (càng cao càng tốt).
    - Hạng | Tên model | Hãng | Điểm | Chi phí mỗi việc (USD, P50)
  Phần "Artificial Analysis": chạy bộ bài kiểm tra chuẩn, chấm Intelligence Index (0–100).
    - Tên model | Hãng | Intelligence Index | Chi phí mỗi việc (USD) | Thời gian mỗi việc (phút) | Chờ chữ đầu tiên (giây) | Ngữ cảnh
  Dòng "nguon:" là trang gốc, dòng "ngay:" là ngày số liệu.
-->

## Arena

nguon: https://arena.ai/leaderboard/text
ngay: 22/11/2026
tong: 427 model · dữ liệu công khai của Arena trên Hugging Face (CC BY 4.0)

- 1 | Gemini 4 Carbon (High) | Google | 1527 | 0.09
- 2 | Gemini 4 Argon (High) | Google | 1520 | 0.04
- 3 | Gemini 4 Neon (High) | Google | 1512 | 
- 4 | Muse Wonder (Max) | Meta | 1512 | 0.10
- 5 | Claude Opus 5.5 (High) | Anthropic | 1507 | 0.08
- 6 | Claude Fable 5 (High) | Anthropic | 1504 | 0.14
- 7 | Claude Opus 4.6 (High) | Anthropic | 1503 | 0.07
- 8 | Claude Fable 5.2 (Max) | Anthropic | 1502 | 0.25
- 9 | Claude Fable 5.1 (Max) | Anthropic | 1502 | 0.46
- 10 | Claude Opus 4.7 (High) | Anthropic | 1501 | 0.06
- 11 | Gemini 3.8 Flash (High) | Google | 1498 | 0.01
- 12 | Muse Spark 1.3 (Max) | Meta | 1498 | 0.02
- 13 | Claude Opus 4.6 | Anthropic | 1496 | 0.06
- 14 | Claude Opus 4.7 | Anthropic | 1494 | 0.06
- 15 | Muse Spark 1.2 (xHigh) | Meta | 1493 | 0.01
- 16 | Muse Spark 1.1 | Meta | 1491 | 0.02
- 17 | Gemini 4 Hydrogen (High) | Google | 1490 | 
- 18 | Gemini 3.7 Flash (High) | Google | 1490 | 0.01
- 19 | Claude Opus 5 (High) | Anthropic | 1490 | 0.12
- 20 | Muse Spark | Meta | 1489 | 
- 21 | Claude Opus 5 (Max) | Anthropic | 1489 | 0.16
- 22 | Kimi K3 (Max) | Kimi | 1488 | 0.06
- 23 | Gemini 3.1 Pro Preview | Google | 1487 | 0.04
- 24 | Gemini 3 Pro | Google | 1486 | 
- 25 | GPT-5.6 Sol (xHigh) | OpenAI | 1485 | 0.07
- 26 | Qwen3.8-Max | Alibaba | 1484 | 0.02
- 27 | Kimi K3.1 Pro (Max) | Kimi | 1483 | 0.03
- 28 | Gemini 3.6 Flash (High) | Google | 1482 | 0.02
- 29 | GPT-6.1 Sol (Max) | OpenAI | 1482 | 0.04
- 30 | Claude Opus 4.8 (High) | Anthropic | 1482 | 0.07

## Artificial Analysis

nguon: https://artificialanalysis.ai/leaderboards/models
ngay: 05/12/2026
tong: Intelligence Index v5

- Claude Fable 5.2 (Max, Default Fallback) | Anthropic | 65 | 26.54 |  | 213.20 | 
- GPT-6.2 Astra (Xhigh) | OpenAI | 62 | 2.52 |  | 56.01 | 
- GPT-6.2 Astra (Max) | OpenAI | 62 | 4.00 |  | 201.77 | 
- Claude Fable 5.2 (Xhigh, Default Fallback) | Anthropic | 62 | 14.83 |  | 56.33 | 
- Gemini 4 Neon (Xhigh) | Google | 62 | 6.44 |  | 59.66 | 
- Claude Fable 5.2 (High, Default Fallback) | Anthropic | 62 | 9.08 |  | 26.79 | 
- Gemini 4 Carbon (High) | Google | 60 | 7.76 |  | 84.82 | 
- Gemini 4 Neon (High) | Google | 60 | 3.74 |  | 30.23 | 
- GPT-6.2 Astra (High) | OpenAI | 60 | 2.07 |  | 21.50 | 
- Claude Opus 5.5 (Max, Default Fallback) | Anthropic | 59 | 10.04 |  | 321.44 | 
- Gemini 4 Carbon (Medium) | Google | 58 | 6.59 |  | 28.69 | 
- Claude Opus 5.5 (Xhigh, Default Fallback) | Anthropic | 58 | 6.05 |  | 68.24 | 
- GPT-6 Astra (Max) | OpenAI | 57 | 6.24 |  | 191.11 | 
- GPT-6.2 Astra (Medium) | OpenAI | 57 | 1.62 |  | 4.22 | 
- GPT-6.2 Sol (Max) | OpenAI | 57 | 1.01 |  | 131.29 | 
- Claude Fable 5.2 (Medium, Default Fallback) | Anthropic | 56 | 3.80 |  | 10.66 | 
- GPT-6.2 Sol (Xhigh) | OpenAI | 56 | 0.65 |  | 63.36 | 
- GPT-6 Astra (Xhigh) | OpenAI | 55 | 3.66 |  | 87.39 | 
- Gemini 4 Neon (Medium) | Google | 55 | 1.90 |  | 25.28 | 
- Claude Sonnet 5.5 (Max, Default Fallback) | Anthropic | 55 | 10.02 |  | 236.16 | 
- GPT-6.1 Sol (Max) | OpenAI | 55 | 1.27 |  | 178.19 | 
- GPT-6.2 Sol (High) | OpenAI | 55 | 0.56 |  | 17.64 | 
- GPT-6 Astra (High) | OpenAI | 55 | 3.24 |  | 47.98 | 
- Gemini 4 Carbon (Low) | Google | 54 | 7.19 |  | 9.87 | 
- Claude Fable 5.2 (Low, Default Fallback) | Anthropic | 54 | 3.10 |  | 7.86 | 
- Gemini 4 Hydrogen (Xhigh) | Google | 54 | 3.16 |  | 43.99 | 
- GPT-6.1 Sol (Xhigh) | OpenAI | 52 | 0.76 |  | 78.86 | 
- GPT-6.2 Sol (Medium) | OpenAI | 52 | 0.41 |  | 4.62 | 
- GPT-6 Astra (Medium) | OpenAI | 52 | 2.73 |  | 5.24 | 
- Claude Opus 5.5 (High, Default Fallback) | Anthropic | 52 | 3.46 |  | 22.67 | 
