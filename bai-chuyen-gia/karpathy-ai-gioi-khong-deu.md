---
title: Andrej Karpathy: AI giỏi không đều, nên người dùng phải luôn theo sát
mo-ta: Buổi trò chuyện ở Sequoia Ascent 2026: từ tháng 12/2025 agent làm việc ổn hơn hẳn, AI giỏi những việc chấm được đúng sai, có thể sai câu rất dễ, giống thực tập sinh, và con người vẫn phải tự hiểu việc mình làm.
nguoi: Andrej Karpathy
vai-tro: Đồng sáng lập OpenAI, nguyên Giám đốc AI Tesla
loai: Video
nguon: Sequoia Ascent 2026 · bản ghi trên blog Karpathy
link: https://karpathy.bearblog.dev/sequoia-ascent-2026/
ngay: 30/04/2026
dang: 2026-12-08
anh: anh-chuyen-gia/andrej-karpathy.jpg
ghi-cong: Gladwin Analytics · CC BY 3.0 · Wikimedia Commons
---

## Chi tiết

Tháng 4/2026, Andrej Karpathy ngồi trò chuyện với bà Stephanie Zhan trên sân khấu hội nghị Sequoia Ascent (Sequoia là một quỹ đầu tư lớn ở Mỹ). Sau đó ông đăng bản ghi lời buổi nói lên blog. Ông ghi rõ bản ghi do AI làm sạch từ video (sửa lỗi chép, bỏ từ thừa), nên câu chữ có thể hơi khác lời nói gốc. Bài này thuật lại theo bản ghi đó, theo thứ tự các chủ đề.

### Tháng 12/2025: lúc mọi thứ "bắt đầu chạy"

Karpathy kể ông dùng các công cụ AI tự viết code (như Claude Code, Codex) đã khoảng một năm. Trước đó, chúng viết được từng đoạn code khá tốt, nhưng ông thường phải sửa lại.

Tới **tháng 12/2025**, ông thấy một bước ngoặt rõ ràng. Lúc đó ông đang nghỉ, có nhiều thời gian. Ông giao việc, kết quả ra là dùng được luôn. Ông giao thêm, vẫn ổn. Ông nói không còn nhớ lần cuối phải sửa lại cho nó là khi nào, và ông bắt đầu tin nó hơn.

Ông khuyên ai năm trước còn nghĩ AI chỉ là "một kiểu ChatGPT" thì nên nhìn lại, vì cách làm việc bằng **agent** (AI tự làm nhiều bước liền nhau) giờ đã thật sự chạy được. Bản thân ông từ đó lao vào làm rất nhiều dự án phụ, thư mục dự án phụ của ông "đầy ắp".

### "Phần mềm 3.0": ra lệnh bằng chữ

Ông chia việc làm phần mềm thành ba thời:

- **Phần mềm 1.0**: con người tự viết từng dòng lệnh.
- **Phần mềm 2.0**: con người gom dữ liệu rồi luyện mạng nơ-ron (một kiểu "bộ não" máy tính) cho nó tự học.
- **Phần mềm 3.0**: con người **ra lệnh bằng lời** cho AI. Đoạn chữ bạn đưa cho AI chính là "chương trình".

Ông kể hai ví dụ. Ví dụ thứ nhất là cách cài đặt phần mềm OpenClaw. Thường thì muốn cài một phần mềm phức tạp lên nhiều loại máy, người ta phải viết một kịch bản cài đặt rất dài. Ở đây, cách cài chỉ là **một đoạn chữ** để bạn dán vào agent của mình. Agent tự xem máy bạn có gì, tự làm, gặp lỗi thì tự sửa.

Ví dụ thứ hai là ứng dụng MenuGen ông tự làm: chụp thực đơn ở nhà hàng, ứng dụng đọc tên món, vẽ hình từng món rồi hiện ra cho bạn xem. Sau đó ông thấy một cách mới: chỉ cần đưa ảnh thực đơn cho AI của Google (Gemini) và bảo nó vẽ hình món ăn chèn lên ảnh thực đơn. Ông nói theo cách nhìn này, ứng dụng của ông **"lẽ ra không cần tồn tại"**, vì AI làm thẳng được việc đó.

Ông nhấn mạnh: đừng chỉ hỏi AI làm việc cũ nhanh hơn bao nhiêu, mà hãy hỏi **giờ làm được thêm việc gì mới** mà trước đây không làm được.

> Trước đây muốn máy làm gì, phải viết hướng dẫn bằng ngôn ngữ của máy. Giờ chỉ cần dặn bằng lời, như dặn một người trợ lý.

### AI giỏi những việc "chấm được đúng sai"

Đây là ý chính của buổi nói. Karpathy nói: máy tính kiểu cũ tự động hoá được những việc mình **mô tả** được bằng code. AI bây giờ tự động hoá được những việc mình **kiểm tra đúng sai** được.

Ông giải thích các hãng AI luyện model bằng rất nhiều bài tập có đáp án để chấm tự động. **Toán và lập trình** có đáp án rõ, nên AI được luyện rất nhiều ở đó và tiến bộ nhanh nhất. Ông thêm rằng các hãng cũng ưu tiên luyện những việc mang lại nhiều tiền, ví dụ viết code. Có những việc chấm được đúng sai nhưng các hãng chưa luyện, vì chưa thấy đáng.

> Giống một bạn học sinh luyện rất nhiều đề toán có đáp án ở cuối sách. Bạn ấy giỏi toán lên rất nhanh, nhưng môn nào không có đáp án để tự chấm thì tiến bộ chậm hơn.

### AI giỏi "lởm chởm"

Vì vậy, theo Karpathy, AI giỏi **không đều**. Ông dùng chữ *jagged*, nghĩa là răng cưa: giỏi vọt lên chỗ này, hụt xuống chỗ kia. Ông nhắc ba ví dụ:

- AI từng đếm sai số chữ "r" trong từ tiếng Anh "strawberry". Lỗi này sau đó đã được sửa.
- Hỏi tiệm rửa xe chỉ cách **50 mét** thì nên đi bộ hay lái xe, AI rất mạnh vẫn có thể khuyên đi bộ. Trong khi muốn rửa xe thì phải mang xe tới. Cũng chính những AI đó có thể sửa lại cả một phần mềm 100.000 dòng hoặc tìm ra lỗ hổng bảo mật chưa ai biết.
- Từ GPT-3.5 lên GPT-4, AI đánh cờ vua giỏi lên vượt hẳn mức chung. Ông cho rằng lý do là có người ở OpenAI đã cho thêm rất nhiều dữ liệu cờ vua vào lúc luyện.

Từ đó ông rút ra: **AI không có sách hướng dẫn**. Muốn biết nó giỏi gì, dở gì, bạn phải tự dùng thử và tự khám phá. Việc nằm trong vùng nó đã được luyện kỹ thì nó làm rất giỏi. Việc nằm ngoài vùng đó thì nó vất vả, và bạn có thể phải tự làm, hoặc đưa thêm thông tin cho nó.

> Giống như một bạn thi toán được 10 điểm nhưng lại quên mang cặp đi học. Giỏi việc khó không có nghĩa là không sai việc dễ.

### Agent như thực tập sinh

Karpathy ví agent như **thực tập sinh**: làm được rất nhiều việc, nhưng con người phải giữ phần **thẩm mỹ, đánh giá, chọn cái gì hay và giám sát**.

Ông kể một lỗi thật khi làm MenuGen. Agent ghép tài khoản thanh toán với tài khoản Google của người dùng **bằng địa chỉ email**. Nhưng hai email đó có thể khác nhau, nên người dùng có thể trả tiền mà không nhận được lượt dùng. Theo ông, phải dùng một mã riêng cố định cho từng người dùng. Đây là kiểu lỗi agent vẫn còn mắc.

Vì vậy, theo ông, con người nên lo phần **kế hoạch và mô tả chi tiết** việc cần làm, còn agent lo phần viết. Ông cũng phàn nàn code AI viết thường chạy được nhưng **rườm rà, chép đi chép lại, dễ vỡ**. Ông nói có lúc nhìn mà "muốn lên cơn đau tim". Ông đoán lý do là các hãng chưa luyện AI về cái đẹp, vì chưa có cách chấm điểm cho nó. Ông kể có lần nhờ AI rút gọn một đoạn code vốn đã rất gọn của ông, và nó làm rất vất vả. Ông nói không có gì ngăn AI làm tốt chuyện này, chỉ là các hãng chưa làm.

### Thứ nên giao cho AI, thứ phải tự hiểu

Karpathy nói ông không còn nhớ nhiều chi tiết lặt vặt khi viết code, như tên các lệnh xoay, đổi chiều dữ liệu trong các thư viện, vì ông không cần nhớ nữa: AI nhớ giùm. Nhưng ông vẫn phải hiểu **cái gốc**, ví dụ dữ liệu được cất trong máy ra sao, lúc nào thì máy phải chép thêm một bản, việc gì làm máy chạy chậm. Theo ông, cái gốc thì vẫn phải tự hiểu.

Ông phân biệt hai cách làm:

- **Vibe coding** (viết code theo cảm hứng): ai cũng làm ra được phần mềm, kể cả người không biết lập trình. Ông nói nó **nâng cái sàn** lên cho mọi người.
- **Agentic engineering** (làm kỹ sư cùng agent): vẫn giữ chuẩn của dân chuyên nghiệp, không để lỗ hổng bảo mật, bạn vẫn chịu trách nhiệm, chỉ là làm nhanh hơn nhiều. Ông nói giới hạn trên của cách này rất cao, gọi là nhanh gấp 10 lần vẫn còn ít.

Ông còn nói những kỹ sư dùng AI giỏi nhất đều chịu khó chăm chút bộ đồ nghề riêng của mình, giống như các kỹ sư ngày trước chăm chút phần mềm soạn code.

### La mắng AI không có tác dụng

Karpathy từng viết rằng AI giống **"bóng ma" hơn là "con vật"**. Ông thừa nhận ý này hơi triết lý, nhưng giúp hiểu đúng về AI. Một hệ quả thực tế: **la mắng AI không làm nó làm tốt hơn hay tệ hơn**. Theo ông, AI là một mạch mô phỏng dựa trên thống kê, không phải con vật biết sợ. Thái độ đúng là: nghi ngờ vừa phải, tự thử xem cách nào hiệu quả, rồi điều chỉnh.

### Hiểu biết vẫn là chỗ nghẽn

Một câu của ông được nhắc nhiều: bạn có thể giao việc suy nghĩ cho AI, nhưng **không thể giao việc hiểu cho AI**. Ông nói chính ông đang trở thành chỗ nghẽn: biết nên làm gì, vì sao làm, và chỉ đạo agent ra sao. Muốn chỉ đạo giỏi thì phải hiểu. Theo ông, AI chưa thật sự giỏi chuyện hiểu, nên đây vẫn là việc của con người.

Ông kể cách ông tự học: đưa đống tài liệu lộn xộn cho AI sắp xếp thành một cuốn sổ tay riêng (kiểu wiki), mỗi lần AI trình bày theo một cách mới là ông hiểu thêm một chút.

### Tương lai: agent nói chuyện với agent

Karpathy không thích những tài liệu hướng dẫn viết cho người đọc kiểu "vào trang này, bấm nút kia". Ông muốn hướng dẫn là một đoạn chữ để dán thẳng cho agent. Khi làm MenuGen, ông nói viết code không phải phần khó. Phần khó là các bước đưa ứng dụng lên mạng: tên miền, đăng nhập, thanh toán, mật khẩu hệ thống. Ông muốn tới lúc chỉ cần nói "làm MenuGen" là agent tự làm hết, không cần người bấm tay bước nào.

Ông hình dung một tương lai **"agent của tôi nói chuyện với agent của bạn"**, ví dụ để tự hẹn lịch gặp. Cuối buổi, bà Stephanie Zhan nói vài năm nữa sẽ mời ông quay lại, để xem con người đã hoàn toàn rời khỏi vòng kiểm tra hay chưa.

## Gom gọn ý

- Từ khoảng tháng 12/2025, agent (AI tự làm nhiều bước) làm việc ổn hơn hẳn. Karpathy giao cho chúng nhiều việc hơn.
- "Phần mềm 3.0": ra lệnh cho AI bằng lời. Hãy hỏi AI giúp làm được việc gì mới, không chỉ làm việc cũ nhanh hơn.
- AI giỏi nhất ở những việc chấm được đúng sai như toán, lập trình. Ở chỗ khác nó có thể sai rất ngớ ngẩn: AI giỏi không đều.
- AI không có sách hướng dẫn. Phải tự dùng thử để biết nó giỏi, dở chỗ nào, và luôn theo sát.
- Agent giống thực tập sinh: con người giữ phần kế hoạch, đánh giá, cái đẹp và giám sát.
- La mắng AI không có tác dụng. Hãy thử nhiều cách và giữ cách hiệu quả.
- Có thể giao việc suy nghĩ cho AI, nhưng không thể giao việc hiểu. Hiểu biết của con người vẫn là chỗ nghẽn.
