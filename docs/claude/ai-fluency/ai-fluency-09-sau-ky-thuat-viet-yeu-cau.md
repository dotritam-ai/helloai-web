---
title: Sáu kỹ thuật viết yêu cầu cho AI
bai: 9
academy: claude
khoa: ai-fluency
desc: Bạn dùng được sáu kỹ thuật đơn giản để AI hiểu ý nhanh hơn và biết nhờ chính AI sửa câu yêu cầu cho mình.
date: 2026-12-04
---

# Sáu kỹ thuật viết yêu cầu cho AI

## Dặn AI như dặn một người

Cùng một việc, có người gõ vài dòng là AI hiểu, có người gõ mãi vẫn lệch. Khác nhau ở cách dặn. Bài này đưa bạn sáu cách dặn dùng được ngay.

**Prompt.** Câu yêu cầu bạn gõ gửi cho AI.

Viết prompt tốt không cần từ khóa bí mật. Nó là cách dặn dò rõ ràng mà bạn vẫn dùng với người, chỉnh lại một chút cho hợp với AI. Hãy theo chân chị Thu, chủ một tiệm hoa ở Đà Lạt, đang cần bài giới thiệu dịch vụ hoa cưới.

## Sáu kỹ thuật

**1. Cho bối cảnh.** AI không biết bạn là ai. Chị Thu kể: tiệm nhỏ, chuyên hoa địa phương, khách phần lớn là cặp đôi từ Sài Gòn lên tổ chức cưới. Chỉ thêm vài câu này, bài viết đã khác hẳn.

**2. Đưa ví dụ.** Chị dán hai bài đăng cũ mà khách thích và nói: "Viết theo giọng này." Một ví dụ thường hiệu quả hơn mười tính từ mô tả giọng văn.

**3. Đặt giới hạn.** Chị nêu rõ: dưới 120 chữ, không dùng từ "sang trọng", không nêu giá. Giới hạn giúp AI khỏi lan man và tránh thứ bạn không muốn.

**4. Chia thành bước.** Thay vì đòi một bài hoàn chỉnh ngay, chị yêu cầu: bước một liệt kê năm điểm khác biệt của tiệm, bước hai chọn ba điểm mạnh nhất, bước ba mới viết bài. Việc lớn chia nhỏ thì từng phần dễ kiểm tra.

**5. Bảo AI nghĩ trước khi viết.** Chị thêm: "Trước khi viết, hãy nghĩ xem một cô dâu đang lo lắng điều gì khi đặt hoa từ xa." Khi được yêu cầu suy nghĩ trước, AI thường cho câu trả lời chín hơn, nhất là với việc cần cân nhắc.

**6. Giao vai và giọng.** Chị viết: "Hãy viết như một người bán hoa lâu năm, ấm áp, nói chuyện thật thà." Vai và giọng cho AI biết nên đứng ở đâu để nói.

```ui claude-chat
ask: Viết như một người bán hoa lâu năm, ấm áp, thật thà: giới thiệu dịch vụ hoa cưới của tiệm ở Đà Lạt, dưới 120 chữ, không nêu giá.
answer: Hoa cưới ở tiệm mình hái từ vườn quanh Đà Lạt lúc sáng sớm, đến tay cô dâu vẫn tươi như vừa cắt. Đặt từ Sài Gòn cũng đừng lo: bạn chỉ cần kể màu váy và không khí buổi tiệc, phần còn lại để tiệm lo.
caption: Bối cảnh, giới hạn, vai và giọng gộp trong một yêu cầu cho ra bài đúng ý.
```

Bạn không cần dùng cả sáu mỗi lần. Việc đơn giản thì bối cảnh và giới hạn là đủ. Việc khó mới cần thêm.

## Nhờ AI sửa câu yêu cầu cho bạn

Một mẹo ít người biết: AI có thể giúp bạn viết prompt tốt hơn. Hãy đưa câu yêu cầu của bạn và hỏi nó còn thiếu thông tin gì. Nó sẽ chỉ ra những chỗ nó phải đoán. Đó chính là những chỗ bạn nên nói rõ.

```ui claude-chat
ask: Câu này còn thiếu gì khiến bạn phải đoán: “Viết bài giới thiệu hoa cưới”?
answer: Mình phải đoán ba điều: bài đăng ở đâu (Facebook, website hay tờ rơi), người đọc là ai, và dài bao nhiêu. Bạn cho mình biết ba điều đó, mình sẽ viết lại câu yêu cầu đầy đủ hơn.
caption: AI chỉ ra chỗ nó phải đoán, đó là chỗ bạn nên nói rõ.
```

## Lần đầu chưa đúng là chuyện thường

Prompt hiếm khi đúng ngay lần đầu. Người dùng giỏi không viết một câu hoàn hảo. Họ gửi, đọc kết quả, thấy lệch ở đâu thì nói thêm ở đó, rồi gửi lại. Coi đó như nêm canh: nếm rồi mới biết thiếu gì. Bài 11 sẽ nói kỹ về cách sửa qua nhiều lượt này.

## Thử ngay

Viết một câu yêu cầu cho việc bạn đang cần, rồi nhờ AI soi giúp:

```prompt
Đây là câu yêu cầu mình định gửi cho AI:
"[dán câu yêu cầu của bạn]"

Hãy chỉ ra 3 thông tin còn thiếu khiến bạn phải đoán. Hỏi mình về 3 điều đó. Sau khi mình trả lời, hãy viết lại câu yêu cầu cho đầy đủ hơn.
```

So bản đầu và bản sau khi sửa. Đếm xem bản sau đã có bao nhiêu trong sáu kỹ thuật.
