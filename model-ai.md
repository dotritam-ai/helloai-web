---
updated: 19/12/2026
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
ngay: 19/12/2026
tong: Intelligence Index v5.1

- Claude Fable 5.2 Max | Anthropic | 62 | 32.63 | 42.2 | 253.82 | 1M
- GPT-6.3 Astra Max | OpenAI | 61 | 8.06 |  | 151.77 | 
- Gemini 4 Neon Xhigh | Google | 59 | 7.52 | 26.6 | 52.06 | 1M
- Claude Opus 5.5 Max | Anthropic | 55 | 12.22 | 25.6 | 356.76 | 1M
- Gemini Helium Xhigh | Google | 55 | 3.80 |  | 25.89 | 
- Gemini 4 Carbon High | Google | 55 | 8.80 | 38.5 | 64.70 | 1M
- GPT-6.2 Sol Max | OpenAI | 54 | 1.14 | 12.6 | 105.36 | 1M
- Claude Sonnet 5.5 Max | Anthropic | 52 | 12.25 | 31.9 | 261.49 | 1M
- Gemini 4 Hydrogen Xhigh | Google | 50 | 3.61 | 15.6 | 37.33 | 1M
- GPT-6.1 Terra Max | OpenAI | 47 | 1.08 | 19.4 | 262.58 | 1M
- Muse Wonder Full Max | Meta | 46 |  |  |  | 1M
- MiniMax-M4 Max | MiniMax | 43 | 1.91 |  | 115.22 | 
- Kimi K3.1 Pro | Kimi | 43 | 4.59 | 38.6 | 149.12 | 1M
- Muse Wonder Max | Meta | 40 | 7.83 | 18.1 | 21.90 | 1M
- Qwen4 Max | Alibaba | 39 | 3.72 | 19.3 | 70.37 | 984k
- DeepSeek V4.1 Flash 1214 Max | DeepSeek | 38 | 0.97 |  | 25.56 | 
- Mistral 5 Flash Max | Mistral | 37 | 0.99 |  | 36.21 | 
- Muse Ember 1.1 Max | Meta | 37 | 0.09 |  | 13.43 | 
- GLM-5.4 Max | Z.ai | 37 | 6.62 | 14.9 | 32.09 | 1M
- Step 5 | StepFun | 36 | 1.93 | 7.9 | 28.98 | 1M
- Amazon Ergo | Amazon | 35 | 2.12 | 7.8 | 15.55 | 1M
- Claude Haiku 5.5 Max | Anthropic | 34 | 2.28 | 15.2 | 175.95 | 1M
- Grok 4.7 Xhigh | SpaceXAI | 34 | 14.89 | 20.9 | 41.20 | 500k
- Mistral 5 Nano Max | Mistral | 33 | 0.56 |  | 21.56 | 
- Tencent Hy4 | Tencent | 32 | 1.19 | 13.5 | 62.01 | 1M
- Muse Glimmer 1.5 Xhigh | Meta | 31 |  |  |  | 
- ERNIE 5.5 Flash Preview | Baidu | 29 | 1.29 | 15.2 | 9.54 | 1M
- Ling 3.2 Flash | InclusionAI | 29 | 1.05 |  | 32.47 | 
- Inkling 2 Small | Thinking Machines | 28 | 1.37 |  | 32.49 | 
- MiMo-V2.6-Pro | Xiaomi | 27 | 0.32 |  | 36.90 | 
