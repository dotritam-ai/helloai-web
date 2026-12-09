---
title: Andrej Karpathy: đổi chủ đề thì mở chat mới, chọn đúng model, chỉ bật "suy nghĩ" khi cần
mo-ta: Ba thói quen giúp AI trả lời tốt hơn mà đỡ tốn, rút từ video "How I use LLMs" của Karpathy: mở chat mới khi đổi chủ đề, biết mình đang dùng model nào, và chỉ dùng model suy nghĩ lâu cho việc khó.
nguoi: Andrej Karpathy
vai-tro: Đồng sáng lập OpenAI, nguyên Giám đốc AI Tesla
loai: Video
nguon: How I use LLMs · kênh YouTube Andrej Karpathy (phút 0 đến 31)
link: https://www.youtube.com/watch?v=EWvNQjAaOHw
ngay: 27/02/2025
dang: 2026-12-09
anh: anh-chuyen-gia/andrej-karpathy.jpg
ghi-cong: Gladwin Analytics · CC BY 3.0 · Wikimedia Commons
---

## Chi tiết

Tháng 2/2025, Andrej Karpathy đăng video "How I use LLMs" (Tôi dùng AI trò chuyện như thế nào) dài hơn 2 tiếng. Ông nói video dành cho mọi người, không riêng dân kỹ thuật, và ông dùng toàn ví dụ từ đời sống của chính mình. Bài này thuật lại nửa tiếng đầu: cách AI "đọc" một cuộc trò chuyện, và ba thói quen giúp dùng AI tốt hơn mà đỡ tốn. Mốc phút ghi trong ngoặc để bạn tự mở video kiểm tra.

### AI đọc chữ bằng "token"

Khi bạn gõ một câu, AI không đọc từng chữ như người. Nó cắt câu thành những mẩu nhỏ gọi là **token**. Karpathy minh hoạ bằng một trang web đếm token (phút 4): câu ông nhờ ChatGPT làm một bài thơ ngắn là **15 token**, bài thơ AI trả lời là **19 token**. Ông cho biết bộ "từ điển" của model khi đó có khoảng 200.000 loại token khác nhau.

Theo ông, những bong bóng chat qua lại mà ta thấy trên màn hình thật ra là **một chuỗi token nối dài**: bạn viết vài token, AI viết tiếp, rồi lại tới bạn. Cả cuộc trò chuyện ngắn ở trên, tính cả phần đánh dấu ai đang nói, là 42 token (phút 6).

> Giống như hai người cùng viết tiếp một cuốn vở: bạn viết một đoạn, AI viết tiếp một đoạn. Cuốn vở càng dày, AI càng phải đọc lại nhiều trước khi viết tiếp.

### Cửa sổ ngữ cảnh là "trí nhớ làm việc"

Karpathy gọi chuỗi token đó là **cửa sổ ngữ cảnh** (context window) và ví nó như **trí nhớ làm việc** của cuộc trò chuyện (phút 7). Thứ gì nằm trong cửa sổ thì AI "nhìn thấy" ngay. Khi bạn bấm **New chat** (cuộc trò chuyện mới), cửa sổ bị xoá sạch, đếm lại từ 0.

Ông cũng giải thích AI biết mọi thứ từ đâu. Theo ông, AI giống một **"file nén" của Internet**: các hãng cho model đọc thật nhiều trang web rồi nén kiến thức đó vào trong model. File nén này không chính xác tuyệt đối, chỉ nhớ "đại khái". Việc nén rất tốn kém, có thể hàng chục triệu đô và vài tháng, nên không làm thường xuyên. Vì vậy kiến thức của AI luôn **cũ đi một chút**, chỉ tới một thời điểm nhất định (phút 8 đến 12).

### Khi nào có thể tin câu trả lời

Ông kể hai lần hỏi ChatGPT (phút 13 đến 16):

- Hỏi một ly cà phê Americano có bao nhiêu caffeine. Ông thấy hỏi vậy là ổn vì đây là chuyện **không mới** và **được nói tới rất nhiều** trên mạng, nên AI nhiều khả năng nhớ đúng. Dù vậy ông vẫn tự tra nguồn khác để kiểm lại.
- Hỏi thuốc cảm nào đỡ sổ mũi. AI kể thành phần thuốc. Ông vẫn lấy hộp thuốc ở nhà ra đối chiếu, vì ông **không hoàn toàn tin** những gì AI nhớ, dù đây là chuyện phổ biến và không quá hệ trọng.

> Hỏi chuyện ai cũng biết, chuyện không mới, thì AI thường nhớ đúng. Chuyện quan trọng thì vẫn nên tự kiểm lại.

### Thói quen 1: đổi chủ đề thì mở cuộc trò chuyện mới

Đây là lời khuyên đầu tiên ông nhấn mạnh (phút 16:34): **mỗi khi đổi sang chủ đề khác, hãy mở chat mới**, nếu những gì đã nói trước đó không còn giúp gì cho câu hỏi tiếp theo. Ông nói token trong cửa sổ "đắt" theo hai cách:

1. **AI dễ bị phân tâm.** Có quá nhiều token cũ không liên quan, AI có thể bị những thứ đó làm rối khi trả lời câu mới, và **độ chính xác có thể giảm**.
2. **AI tốn công hơn một chút.** Càng nhiều token, AI tính ra chữ tiếp theo càng tốn hơn và chậm hơn. Ông nói rõ là chỉ tốn hơn **một chút**, không nhiều.

Vì vậy ông khuyên coi token trong cửa sổ là **tài nguyên quý**: đừng nhồi thông tin không liên quan, giữ cuộc trò chuyện **ngắn nhất có thể**, và bạn có thể mong AI chạy nhanh hơn, trả lời tốt hơn một chút. Ông cũng nói nếu thông tin cũ vẫn liên quan đến việc đang làm thì cứ giữ lại.

> Cửa sổ ngữ cảnh giống cái bàn học. Càng chất nhiều sách vở của môn khác lên bàn, bạn càng khó tìm đúng quyển đang cần.

### Thói quen 2: luôn biết mình đang dùng model nào

Lời khuyên thứ hai (phút 18): **để ý xem mình đang nói chuyện với model nào**. Mỗi app AI có nhiều model, to nhỏ khác nhau. Ông chỉ ra rằng khi chưa đăng nhập hoặc dùng gói miễn phí, bạn có thể đang dùng một **model nhỏ hơn**. Theo ông, model nhỏ viết kém hay hơn, biết ít hơn và dễ "bịa" hơn. Ông còn phàn nàn rằng ChatGPT khi chưa đăng nhập không cho biết đang dùng model nào.

Ông giải thích các hãng thường **tính giá cao hơn cho model lớn** vì model lớn tốn nhiều sức máy hơn. Lời khuyên của ông: tự cân nhắc theo nhu cầu. Nếu bản rẻ đủ dùng thì dùng bản rẻ. Nếu dùng cho công việc mà thấy AI chưa đủ giỏi, nên cân nhắc trả tiền cho model mạnh nhất. Bản thân ông trả tiền cho nhiều app, và có lúc hỏi cùng một câu ở nhiều AI rồi so sánh, ông gọi đó là **"hội đồng AI"** của mình (phút 22).

Lưu ý: giá và tên model trong video là của tháng 2/2025, nay đã khác. Ý chính của ông là luôn biết mình đang dùng model nào.

### Thói quen 3: chỉ bật chế độ "suy nghĩ" khi việc khó

Phần thứ ba (phút 22 đến 31) nói về **model suy nghĩ** (thinking model). Đây là loại model được luyện thêm để tự nháp, thử nhiều hướng, quay lại kiểm tra trước khi trả lời, giống cách người ta lẩm nhẩm khi giải bài khó. Karpathy nói loại này **viết ra rất nhiều token** trong lúc nghĩ, nên có khi phải chờ vài phút.

Ông kể một lần bị kẹt khi viết code. Model thường không tìm ra lỗi. Ông chuyển sang model suy nghĩ, nó nghĩ khoảng 1 phút rồi chỉ đúng chỗ sai. Ông cũng thử ở vài AI khác, có AI không cần chế độ suy nghĩ vẫn giải ra.

Kết luận của ông: model suy nghĩ hợp nhất với **việc khó như toán, lập trình**. Với những câu như hỏi nên đi du lịch ở đâu thì **không cần**, chẳng cần chờ cả phút. Cách ông làm: thường dùng model không suy nghĩ vì trả lời nhanh. Khi nghi câu trả lời chưa tốt, ông mới chuyển sang model suy nghĩ để nó nghĩ lâu hơn.

> Không ai làm bài kiểm tra 45 phút cho câu hỏi "hôm nay thứ mấy". Câu dễ thì hỏi nhanh, bài khó mới cần ngồi nháp.

## Gom gọn ý

- AI đọc chữ thành những mẩu nhỏ gọi là token. Cả cuộc trò chuyện là một chuỗi token nối dài, Karpathy gọi là "trí nhớ làm việc".
- Kiến thức của AI giống bản nén của Internet, chỉ nhớ đại khái và luôn cũ đi một chút. Chuyện quan trọng thì tự kiểm lại.
- Đổi chủ đề thì mở chat mới: AI đỡ bị phân tâm, đúng hơn và nhanh hơn một chút. Thông tin cũ còn liên quan thì giữ lại.
- Luôn biết mình đang dùng model nào. Bản miễn phí có thể là model nhỏ hơn, dễ sai hơn.
- Model suy nghĩ tốn nhiều token và thời gian, chỉ đáng dùng cho việc khó như toán, lập trình. Việc dễ thì dùng model thường cho nhanh.
