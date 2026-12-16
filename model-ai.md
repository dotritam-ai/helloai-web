---
updated: 16/12/2026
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
ngay: 15/12/2026
tong: 430 model · dữ liệu công khai của Arena trên Hugging Face (CC BY 4.0)

- 1 | GPT-6.3 Astra (Max) | OpenAI | 1549 | 
- 2 | Gemini 4 Carbon (High) | Google | 1528 | 0.09
- 3 | Gemini 4 Argon (High) | Google | 1523 | 0.04
- 4 | Muse Wonder (Max) | Meta | 1513 | 0.10
- 5 | Gemini 4 Neon (xHigh) | Google | 1511 | 
- 6 | Claude Fable 5.2 (Max) | Anthropic | 1507 | 0.25
- 7 | Claude Opus 5.5 (High) | Anthropic | 1504 | 0.08
- 8 | Claude Fable 5 (High) | Anthropic | 1504 | 0.14
- 9 | Claude Opus 4.6 (High) | Anthropic | 1503 | 0.07
- 10 | Claude Opus 4.7 (High) | Anthropic | 1501 | 0.06
- 11 | Claude Fable 5.1 (Max) | Anthropic | 1500 | 0.46
- 12 | Muse Spark 1.3 (Max) | Meta | 1497 | 0.02
- 13 | Claude Opus 4.6 | Anthropic | 1496 | 0.06
- 14 | Gemini 3.8 Flash (High) | Google | 1496 | 0.01
- 15 | Gemini 4 Hydrogen (xHigh) | Google | 1495 | 
- 16 | Muse Spark 1.2 (xHigh) | Meta | 1494 | 0.01
- 17 | Claude Opus 4.7 | Anthropic | 1494 | 0.06
- 18 | Muse Spark 1.1 | Meta | 1491 | 0.02
- 19 | Gemini 3.7 Flash (High) | Google | 1490 | 0.01
- 20 | Muse Spark | Meta | 1490 | 
- 21 | Claude Opus 5 (High) | Anthropic | 1490 | 0.12
- 22 | Claude Opus 5 (Max) | Anthropic | 1489 | 0.16
- 23 | Kimi K3 (Max) | Kimi | 1488 | 0.06
- 24 | Gemini 3.1 Pro Preview | Google | 1487 | 0.04
- 25 | Gemini 3 Pro | Google | 1486 | 
- 26 | GPT-5.6 Sol (xHigh) | OpenAI | 1485 | 0.07
- 27 | Qwen3.8-Max | Alibaba | 1484 | 0.02
- 28 | Kimi K3.1 Pro (Max) | Kimi | 1484 | 0.03
- 29 | Gemini 3.6 Flash (High) | Google | 1482 | 0.02
- 30 | GPT-6.1 Sol (Max) | OpenAI | 1482 | 0.04

## Artificial Analysis

nguon: https://artificialanalysis.ai/leaderboards/models
ngay: 16/12/2026
tong: Intelligence Index v5

- Claude Fable 5.2 Max | Anthropic | 65 | 26.54 | 42.2 | 297.61 | 1M
- GPT-6.3 Astra Max | OpenAI | 64 | 6.13 |  | 127.38 | 
- Gemini 4 Neon Xhigh | Google | 62 | 6.44 | 26.6 | 51.78 | 1M
- Gemini 4 Carbon High | Google | 60 | 7.76 | 38.5 | 64.90 | 1M
- Claude Opus 5.5 Max | Anthropic | 59 | 10.04 | 25.6 | 394.07 | 1M
- GPT-6.2 Sol Max | OpenAI | 57 | 1.01 | 12.6 | 113.37 | 1M
- Claude Sonnet 5.5 Max | Anthropic | 55 | 10.02 | 31.9 | 270.49 | 1M
- Gemini 4 Hydrogen Xhigh | Google | 54 | 3.16 | 15.6 | 41.33 | 1M
- GPT-6.1 Terra Max | OpenAI | 51 | 0.96 | 19.4 | 218.45 | 1M
- Gemini 4 Argon High | Google | 51 | 7.06 | 25.2 | 40.24 | 1M
- Muse Wonder Full Max | Meta | 50 |  |  |  | 1M
- MiniMax-M4 Max | MiniMax | 47 | 1.74 |  | 124.03 | 
- Kimi K3.1 Pro | Kimi | 47 | 3.68 | 38.6 | 179.15 | 1M
- Muse Wonder Max | Meta | 44 | 6.95 | 18.1 | 21.53 | 1M
- Qwen4 Max | Alibaba | 43 | 3.27 | 19.3 | 79.37 | 984k
- GLM-5.4 Max | Z AI | 42 | 5.08 | 14.9 | 42.49 | 1M
- Muse Ember 1.1 Max | Meta | 41 | 0.08 |  | 22.49 | 
- DeepSeek V4.1 Flash 1214 Max | DeepSeek | 41 | 0.86 |  | 27.39 | 
- Step 5 | StepFun | 40 | 1.48 | 7.9 | 32.54 | 1M
- Amazon Ergo | Amazon | 38 | 1.67 | 7.8 | 17.32 | 1M
- Claude Haiku 5.5 Max | Anthropic | 37 | 1.87 | 15.2 | 193.51 | 1M
- Muse Spark 1.3 Max | Meta | 37 | 2.39 |  | 20.83 | 
- Muse Ember Max | Meta | 36 | 0.18 | 4.2 | 13.82 | 1M
- Grok 4.7 Xhigh | SpaceXAI | 35 | 12.43 | 20.9 | 47.66 | 500k
- Tencent Hy4 | Tencent | 35 | 1.03 | 13.5 | 58.69 | 1M
- Ling 3.2 Flash | InclusionAI | 33 | 0.76 |  | 36.67 | 
- Gemini 3.8 Flash High | Google | 31 | 3.02 |  | 22.94 | 
- ERNIE 5.5 Flash Preview | Baidu | 31 | 1.14 | 15.2 | 11.80 | 1M
- Inkling 2 Small | Thinking Machines | 31 | 1.18 | 23.6 | 35.67 | 1M
- Beam 2.0 Pre-RL Checkpoint | Reflection | 31 |  |  |  | 
