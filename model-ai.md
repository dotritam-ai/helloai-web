---
updated: 30/12/2026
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
ngay: 28/12/2026
tong: 437 model · dữ liệu công khai của Arena trên Hugging Face (CC BY 4.0)

- 1 | GPT-6.3 Astra (Max) | OpenAI | 1551 | 
- 2 | Gemini 4 Carbon (High) | Google | 1531 | 0.09
- 3 | Gemini 4 Argon (High) | Google | 1523 | 0.04
- 4 | Gemini 4 Neon (xHigh) | Google | 1519 | 
- 5 | Muse Wonder (Max) | Meta | 1514 | 0.10
- 6 | Claude Fable 5 (High) | Anthropic | 1504 | 0.14
- 7 | Claude Fable 5.2 (Max) | Anthropic | 1504 | 0.25
- 8 | Claude Opus 5.5 (High) | Anthropic | 1503 | 0.08
- 9 | Claude Opus 4.6 (High) | Anthropic | 1503 | 0.07
- 10 | Claude Opus 4.7 (High) | Anthropic | 1501 | 0.06
- 11 | Claude Fable 5.1 (Max) | Anthropic | 1500 | 0.46
- 12 | Gemini 4 Hydrogen (xHigh) | Google | 1498 | 
- 13 | Gemini 3.8 Flash (High) | Google | 1498 | 0.01
- 14 | Muse Spark 1.3 (Max) | Meta | 1498 | 0.02
- 15 | Gemini Helium (xHigh) | Google | 1496 | 
- 16 | Claude Opus 4.6 | Anthropic | 1496 | 0.06
- 17 | Claude Opus 5.6 (Medium) | Anthropic | 1495 | 
- 18 | Muse Spark 1.2 (xHigh) | Meta | 1494 | 0.01
- 19 | Claude Opus 4.7 | Anthropic | 1494 | 0.06
- 20 | Claude Sonnet 5.6 (Medium) | Anthropic | 1493 | 
- 21 | Muse Spark 1.1 | Meta | 1491 | 0.02
- 22 | Gemini 3.7 Flash (High) | Google | 1490 | 0.01
- 23 | Claude Opus 5 (High) | Anthropic | 1490 | 0.12
- 24 | Muse Spark | Meta | 1490 | 
- 25 | Claude Opus 5 (Max) | Anthropic | 1488 | 0.16
- 26 | Kimi K3 (Max) | Kimi | 1488 | 0.06
- 27 | Gemini 3.1 Pro Preview | Google | 1487 | 0.04
- 28 | Gemini 3 Pro | Google | 1486 | 
- 29 | GPT-5.6 Sol (xHigh) | OpenAI | 1485 | 0.07
- 30 | Qwen3.8-Max | Alibaba | 1485 | 0.02

## Artificial Analysis

nguon: https://artificialanalysis.ai/leaderboards/models
ngay: 30/12/2026
tong: Intelligence Index v5.1

- Claude Opus 5.6 Max | Anthropic | 65 | 11.54 |  | 180.09 | 
- Claude Fable 5.2 Max | Anthropic | 62 | 32.67 | 42.2 | 282.38 | 1M
- GPT-6.3 Astra Max | OpenAI | 61 | 8.71 |  | 180.43 | 
- Claude Sonnet 5.6 Max | Anthropic | 59 | 7.96 |  | 137.12 | 
- Gemini 4 Neon Xhigh | Google | 59 | 10.81 | 26.6 | 54.33 | 1M
- Gemini Helium Xhigh | Google | 55 | 3.80 |  | 32.40 | 
- Gemini 4 Carbon High | Google | 55 | 8.75 | 38.5 | 61.49 | 1M
- GPT-6.2 Sol Max | OpenAI | 54 | 1.14 | 12.6 | 84.05 | 1M
- Gemini 4 Hydrogen Xhigh | Google | 51 | 3.74 | 15.6 | 55.43 | 1M
- GPT-6.1 Terra Max | OpenAI | 47 | 1.08 | 19.4 | 179.35 | 1M
- Muse Wonder Full Max | Meta | 46 |  |  |  | 1M
- Kimi K3.2 Flash Max | Kimi | 44 | 1.64 |  | 43.32 | 
- MiniMax-M4 Max | MiniMax | 43 | 1.80 |  | 146.08 | 
- Kimi K3.1 Pro Max | Kimi | 43 | 4.55 |  | 171.04 | 
- Ling 3.3 Flash | InclusionAI | 41 | 4.58 |  | 8.30 | 
- DeepSeek V4.1 Flash 1214 Max | DeepSeek | 40 | 1.17 |  | 33.44 | 
- Muse Wonder Max | Meta | 40 | 8.32 | 18.1 | 10.44 | 1M
- Qwen4 Max | Alibaba | 39 | 2.38 | 19.3 | 91.39 | 984k
- SubQ Savant 1.5 | Subquadratic | 38 | 0.92 |  | 70.30 | 
- Mistral 5 Flash Max | Mistral | 37 | 0.97 |  | 49.97 | 
- Muse Ember 1.1 Max | Meta | 37 | 0.09 |  | 16.74 | 
- GLM-5.4 Max | Z.ai | 37 | 9.25 | 14.9 | 32.41 | 1M
- Step 5 | StepFun | 37 | 1.90 | 7.9 | 28.46 | 1M
- Amazon Ergo | Amazon | 35 | 2.15 | 7.8 | 18.70 | 1M
- Mistral 5 Nano Max | Mistral | 34 | 0.57 |  | 29.68 | 
- Claude Haiku 5.5 Max | Anthropic | 34 | 2.28 | 15.2 | 192.99 | 1M
- Grok 4.7 Xhigh | SpaceXAI | 34 | 16.07 | 20.9 | 65.14 | 500k
- Tencent Hy4 | Tencent | 32 | 1.19 | 13.5 | 70.35 | 1M
- Muse Glimmer 1.5 Xhigh | Meta | 31 | 2.77 |  | 25.52 | 
- ERNIE 5.5 Flash Preview | Baidu | 29 | 0.79 | 15.2 | 11.64 | 1M
