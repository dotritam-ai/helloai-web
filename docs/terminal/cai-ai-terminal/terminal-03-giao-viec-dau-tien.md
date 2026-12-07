---
title: Giao việc đầu tiên cho AI trong terminal
bai: 3
academy: terminal
khoa: cai-ai-terminal
desc: Bạn tạo một thư mục dự án, nhờ AI trong terminal làm một trang web giới thiệu cửa hàng, duyệt từng thay đổi và mở kết quả lên xem.
date: 2026-12-07
---

# Giao việc đầu tiên cho AI trong terminal

Cài xong rồi, giờ giao việc thật. Khác với khung chat, AI trong terminal tự tạo và sửa tệp trên máy bạn. Vì vậy nó luôn hỏi trước khi làm. Việc của bạn là nói rõ muốn gì và duyệt từng bước.

**Cần có trước:** đã cài một trong ba công cụ ở bài 2.

**Học xong làm được:** nhờ AI tạo một trang web một tệp, cho phép nó ghi tệp, và mở trang đó trên trình duyệt.

## Tạo thư mục riêng cho mỗi việc

Luôn làm trong một thư mục mới, để AI không đụng vào tài liệu khác của bạn. Gõ lần lượt hai lệnh: tạo thư mục, rồi đi vào nó. Sau đó gọi công cụ bạn đã cài.

```ui terminal
os: mac
title: Terminal — zsh
lines: $ mkdir tiem-banh-nha-lan
  $ cd tiem-banh-nha-lan
  $ claude
  > ✻ Claude Code v2.1.335 · ~/tiem-banh-nha-lan
caption: Tạo thư mục mới, đi vào đó rồi mới gọi AI. Thay claude bằng codex hoặc agy nếu bạn cài công cụ khác
```

## Nói việc như nhờ một người làm web

Gõ yêu cầu bằng tiếng Việt, đủ ba phần: bạn là ai, cần làm gì, có quy tắc gì. Ví dụ: "Mình bán bánh mì ở Hội An. Làm một trang web một tệp index.html giới thiệu tiệm, có bảng giá 5 món, nút gọi điện, màu kem và nâu."

AI sẽ trình bày kế hoạch, rồi hỏi bạn có cho phép tạo tệp không. Đọc qua, thấy đúng thì chọn Yes.

```ui terminal
os: mac
title: claude — tiem-banh-nha-lan
lines: › Làm một trang web index.html giới thiệu tiệm bánh mì ở Hội An, bảng giá 5 món, nút gọi điện, màu kem và nâu
  > ● Mình sẽ tạo một tệp index.html gồm: phần giới thiệu, bảng giá 5 món, nút gọi điện.
  > Create file index.html?
  ! › 1. Yes
  >   2. Yes, and don't ask again this session
  >   3. No, and tell Claude what to do differently
  ! ✔ Created index.html (128 lines)
caption: AI luôn hỏi trước khi tạo hay sửa tệp. Đọc kế hoạch rồi mới chọn Yes
```

## Mở kết quả và sửa tiếp

Mở thư mục tiem-banh-nha-lan bằng Finder (Mac) hoặc File Explorer (Windows), bấm đúp vào tệp index.html để xem trên trình duyệt. Muốn sửa thì quay lại terminal, gõ tiếp như nhắn tin: "Đổi giá bánh mì thịt thành 25.000đ, thêm địa chỉ 12 Trần Phú".

Gõ `/exit` hoặc bấm Ctrl + C hai lần để thoát.

## Thử ngay

Làm đúng ví dụ trên với tiệm của bạn. Sau khi có trang đầu tiên, nhờ AI thêm một mục đánh giá của khách và xem nó hỏi bạn những gì trước khi sửa.

## Tự kiểm tra

1. Vì sao nên tạo thư mục mới trước khi gọi AI?
2. Khi AI hỏi "Create file index.html?", bạn nên làm gì trước khi chọn Yes?
3. Thoát khỏi công cụ bằng cách nào?
