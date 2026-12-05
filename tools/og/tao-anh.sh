#!/bin/sh
# Tạo lại og-image.png (ảnh hiện khi chia sẻ link lên Zalo, Facebook...) từ khuôn og-image.html.
# Chạy từ thư mục gốc web trên Mac: sh tools/og/tao-anh.sh
cd "$(dirname "$0")/../.." || exit 1
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars \
  --force-device-scale-factor=1 --window-size=1200,630 --virtual-time-budget=5000 \
  --screenshot="$PWD/og-image.png" "file://$PWD/tools/og/og-image.html"
