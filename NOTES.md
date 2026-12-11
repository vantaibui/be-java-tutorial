# Teaching notes

## Preferences (từ yêu cầu ban đầu, 10/12/2026)
- Ngôn ngữ bài học: **tiếng Việt**, giữ thuật ngữ kỹ thuật tiếng Anh (class, heap, override…).
- Ít chữ. Mỗi khái niệm = 1 khối ngắn: sơ đồ hoặc bảng, code ≤ 15 dòng, 1–2 edge case.
- Mỗi khái niệm trả lời 4 câu: **Là gì · Tại sao cần · Bên trong chạy thế nào · Khi nào dùng / không dùng**.
- Luôn có cột/khối **TS/NestJS ↔ Java** khi có điểm giống/khác.
- Ví dụ xuyên suốt: e-commerce (Product, Cart, Order, Payment).
- Code để *kiểm chứng*: "đoán kết quả trước → chạy → giải thích". Không làm bài tập lớn trước Restaurant.
- Java 25 / Spring Boot 4. Cấm cú pháp lỗi thời trừ khi ghi rõ "chỉ để đọc code cũ".
- Mỗi bài ghi rõ **video số mấy** (TITV "Java NN", giáo.làng "Bài NN phiên bản 1", Telusko "#NN"), không bắt xem cả playlist.
- Cuối ngày: quiz ngắn (dùng `assets/quiz.js`). Đầu phase: entry test → nhóm nào "vững" thì học rút gọn.
- Claim chưa chắc → kiểm chứng ở JLS / JVMS / dev.java / Javadoc / docs Spring và gắn link.

## Daily workflow
1. Mở bài học của ngày (`lessons/NNNN-*.html`) → xem video được chỉ định → làm "đoán rồi chạy".
2. Quiz cuối bài → bấm "Copy kết quả" → dán lại cho agent.
3. Agent viết `report/YYYY-MM-DD/report-vi.md` + `report-en.md` (template bên dưới), cập nhật learning-records.

## Report template (gọn, cho manager)
```
# Daily report: YYYY-MM-DD (Day N/…, Phase X)
## Đã học (theo sheet)        → mục số + tên
## Khái niệm chính            → 1 dòng / khái niệm
## Outcome đã trả lời được    → câu hỏi ở cột Outcome ✔ / ✖
## Còn chưa chắc              → bullet
## Quiz                       → điểm x/y, câu sai thuộc chủ đề gì
## Kế hoạch ngày mai          → mục sheet + video
```
Bản EN: cùng cấu trúc, dịch sát.

## Lịch
- Chi tiết theo ngày + video: `reference/roadmap.html`.
- Giả định học **thứ Hai–thứ Sáu**. Nghỉ 01/01/2027 (Tết Dương lịch). Tết Nguyên đán 2027 rơi vào khoảng đầu tháng 2, nên sẽ chốt ngày Phase 3 khi bắt đầu Phase 3.

## Open questions
- **Số giờ học / ngày**: user chưa điền. Bài học hiện được thiết kế cho ~3–4 giờ/ngày (≈1–1,5h video + 1,5–2h đọc & chạy thử + 15' quiz). Cần hỏi lại và điều chỉnh.
- Học thứ 7 / CN không? (giả định: không)

## Environment
- Máy chưa cài JDK (10/12/2026). Hướng dẫn: `brew install --cask temurin@25` (cask `temurin` không kèm số = JDK 27, không phải LTS → không dùng).
- Có Docker (cần cho Phase 2 PostgreSQL). Chưa có Maven (Phase 3).

## Entry test Phase 1 (10/12/2026): 14/30
- Rút gọn: mục 1–6. Học kỹ: 7–11, 12, 14, 16, 19, 20. Bình thường: 13, 15, 17, 18.
- Ngày "rút gọn" vẫn giữ đúng số ngày như sheet. Bài rút gọn = đào sâu "bên trong JVM" + bẫy phỏng vấn + cầu nối sang mục yếu (vd D1 nối sang == vs equals).
- Hỏi user: (1) có muốn dồn thời gian dư của D1–D6 sang mục yếu không (lệch số ngày so với sheet)? (2) 16 câu sai dồn hết ở nửa sau bài test là do không biết thật hay do mệt nên bỏ qua?
- Mỗi bài từ D1: có ô "Giải thích bằng lời của bạn" (`assets/explain.js`) và quiz cuối ngày gồm câu của hôm nay + 2 câu ôn tập có giãn cách.
