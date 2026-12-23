---
updated: 23/12/2026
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
ngay: 20/12/2026
tong: 433 model · dữ liệu công khai của Arena trên Hugging Face (CC BY 4.0)

- 1 | GPT-6.3 Astra (Max) | OpenAI | 1552 | 
- 2 | Gemini 4 Carbon (High) | Google | 1528 | 0.09
- 3 | Gemini 4 Argon (High) | Google | 1523 | 0.04
- 4 | Gemini 4 Neon (xHigh) | Google | 1514 | 
- 5 | Muse Wonder (Max) | Meta | 1514 | 0.10
- 6 | Claude Fable 5.2 (Max) | Anthropic | 1506 | 0.25
- 7 | Claude Fable 5 (High) | Anthropic | 1504 | 0.14
- 8 | Claude Opus 5.5 (High) | Anthropic | 1503 | 0.08
- 9 | Claude Opus 4.6 (High) | Anthropic | 1503 | 0.07
- 10 | Claude Fable 5.1 (Max) | Anthropic | 1501 | 0.46
- 11 | Claude Opus 4.7 (High) | Anthropic | 1501 | 0.06
- 12 | Muse Spark 1.3 (Max) | Meta | 1498 | 0.02
- 13 | Gemini 3.8 Flash (High) | Google | 1497 | 0.01
- 14 | Gemini Helium (xHigh) | Google | 1497 | 
- 15 | Claude Opus 4.6 | Anthropic | 1496 | 0.06
- 16 | Gemini 4 Hydrogen (xHigh) | Google | 1495 | 
- 17 | Claude Opus 4.7 | Anthropic | 1494 | 0.06
- 18 | Muse Spark 1.2 (xHigh) | Meta | 1493 | 0.01
- 19 | Muse Spark 1.1 | Meta | 1491 | 0.02
- 20 | Gemini 3.7 Flash (High) | Google | 1490 | 0.01
- 21 | Claude Opus 5 (High) | Anthropic | 1490 | 0.12
- 22 | Muse Spark | Meta | 1490 | 
- 23 | Claude Opus 5 (Max) | Anthropic | 1489 | 0.16
- 24 | Kimi K3 (Max) | Kimi | 1487 | 0.06
- 25 | Gemini 3.1 Pro Preview | Google | 1487 | 0.04
- 26 | Gemini 3 Pro | Google | 1486 | 
- 27 | GPT-5.6 Sol (xHigh) | OpenAI | 1485 | 0.07
- 28 | Kimi K3.1 Pro (Max) | Kimi | 1485 | 0.03
- 29 | Qwen3.8-Max | Alibaba | 1484 | 0.02
- 30 | GLM-5.3 (Max) | Z AI | 1483 | 

## Artificial Analysis

nguon: https://artificialanalysis.ai/leaderboards/models
ngay: 23/12/2026
tong: Intelligence Index v5.1

- Claude Opus 5.6 Max | Anthropic | 65 | 11.56 |  | 124.46 | 
- Claude Fable 5.2 Max | Anthropic | 62 | 32.63 | 42.2 | 238.65 | 1M
- GPT-6.3 Astra Max | OpenAI | 61 | 8.06 |  | 161.50 | 
- Claude Sonnet 5.6 Max | Anthropic | 59 | 7.89 |  | 131.48 | 
- Gemini 4 Neon Xhigh | Google | 59 | 7.52 | 26.6 | 57.80 | 1M
- Gemini Helium Xhigh | Google | 55 | 3.80 |  | 25.63 | 
- Gemini 4 Carbon High | Google | 55 | 8.80 | 38.5 | 66.10 | 1M
- GPT-6.2 Sol Max | OpenAI | 54 | 1.14 | 12.6 | 92.87 | 1M
- Gemini 4 Hydrogen Xhigh | Google | 50 | 3.61 | 15.6 | 37.48 | 1M
- GPT-6.1 Terra Max | OpenAI | 47 | 1.08 | 19.4 | 158.24 | 1M
- Muse Wonder Full Max | Meta | 46 |  |  |  | 1M
- MiniMax-M4 Max | MiniMax | 43 | 1.91 |  | 105.46 | 
- Kimi K3.1 Pro Max | Kimi | 43 | 4.59 |  | 154.07 | 
- Kimi K3.2 Flash Max | Kimi | 43 | 1.54 |  |  | 
- Muse Wonder Max | Meta | 40 | 7.83 | 18.1 | 23.55 | 1M
- Qwen4 Max | Alibaba | 39 | 3.72 | 19.3 | 70.55 | 984k
- DeepSeek V4.1 Flash 1214 Max | DeepSeek | 38 | 0.97 |  | 30.92 | 
- Mistral 5 Flash Max | Mistral | 37 | 0.99 |  | 53.54 | 
- Muse Ember 1.1 Max | Meta | 37 | 0.09 |  | 12.48 | 
- GLM-5.4 Max | Z.ai | 37 | 6.62 | 14.9 | 37.13 | 1M
- SubQ Savant 1.5 | Subquadratic | 37 | 0.89 |  | 68.59 | 
- Step 5 | StepFun | 36 | 1.93 | 7.9 | 22.13 | 1M
- Amazon Ergo | Amazon | 35 | 2.12 | 7.8 | 17.69 | 1M
- Claude Haiku 5.5 Max | Anthropic | 34 | 2.28 | 15.2 | 169.42 | 1M
- Grok 4.7 Xhigh | SpaceXAI | 34 | 14.89 | 20.9 | 66.31 | 500k
- Mistral 5 Nano Max | Mistral | 33 | 0.58 |  | 25.10 | 
- Tencent Hy4 | Tencent | 32 | 1.19 | 13.5 | 62.39 | 1M
- Muse Glimmer 1.5 Xhigh | Meta | 31 | 2.77 |  | 240.25 | 
- ERNIE 5.5 Flash Preview | Baidu | 29 | 1.29 | 15.2 | 11.38 | 1M
- Ling 3.2 Flash | InclusionAI | 29 | 4.20 |  | 30.08 | 
