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

- Claude Fable 5.2 Max | Anthropic | 65 | 26.54 | 42.2 | 213.20 | 1M
- GPT-6.2 Astra Max | OpenAI | 62 | 4.00 | 18.2 | 201.77 | 1M
- Gemini 4 Neon Xhigh | Google | 62 | 6.44 | 26.6 | 59.66 | 1M
- Gemini 4 Carbon High | Google | 60 | 7.76 | 38.5 | 84.82 | 1M
- Claude Opus 5.5 Max | Anthropic | 59 | 10.04 | 25.6 | 321.44 | 1M
- GPT-6.2 Sol Max | OpenAI | 57 | 1.01 | 12.6 | 131.29 | 1M
- Claude Sonnet 5.5 Max | Anthropic | 55 | 10.02 | 31.9 | 236.16 | 1M
- Gemini 4 Hydrogen Xhigh | Google | 54 | 3.16 | 15.6 | 43.99 | 1M
- GPT-6.1 Terra Max | OpenAI | 51 | 0.96 | 19.4 | 242.92 | 1M
- Gemini 4 Argon High | Google | 51 | 7.06 | 25.2 | 34.42 | 1M
- Muse Wonder Full Max | Meta | 50 |  |  |  | 1M
- MiniMax-M4 | MiniMax | 47 | 1.74 | 16.9 | 60.44 | 1M
- Kimi K3.1 Pro | Kimi | 47 | 3.68 | 38.6 | 171.15 | 1M
- Muse Wonder Max | Meta | 44 | 6.95 | 18.1 | 27.46 | 1M
- Qwen4 Max | Alibaba | 43 | 3.27 | 19.3 | 61.12 | 984k
- GLM-5.4 Max | Z AI | 42 | 5.08 | 14.9 | 32.29 | 1M
- Step 5 | StepFun | 40 | 1.48 | 7.9 | 27.31 | 1M
- Amazon Ergo | Amazon | 38 | 1.67 | 7.8 | 16.59 | 1M
- Claude Haiku 5.5 Max | Anthropic | 37 | 0.41 | 15.2 | 189.35 | 1M
- Muse Spark 1.3 Max | Meta | 37 | 2.39 |  | 23.11 | 
- Muse Ember Max | Meta | 36 | 0.14 | 4.2 | 6.87 | 1M
- Grok 4.7 Xhigh | SpaceXAI | 35 | 7.77 | 20.9 | 53.53 | 500k
- Tencent Hy4 | Tencent | 35 | 1.03 | 13.5 | 84.46 | 1M
- DeepSeek V4.1 Flash 1017 Max | DeepSeek | 32 | 0.60 | 14.2 | 42.38 | 1M
- Gemini 3.8 Flash High | Google | 31 | 3.02 |  | 21.17 | 
- ERNIE 5.5 Flash Preview | Baidu | 31 | 1.14 | 15.2 | 13.95 | 1M
- Inkling 2 Small | Thinking Machines | 31 | 1.18 | 23.6 | 38.42 | 1M
- MiMo-V2.6-Pro | Xiaomi | 30 | 0.26 | 41.9 | 43.68 | 1M
- Ling 3.1 Flash 1019 | InclusionAI | 30 | 3.19 |  |  | 1M
- Step 5 Preview | StepFun | 29 | 3.94 |  | 34.52 | 
