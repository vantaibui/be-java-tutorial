# Day 1: hiểu stack/heap tốt, nhưng 3 chỗ hổng về "reference" vẫn còn

Tài giải thích stack, heap, reference và quá trình `new` đúng với JVMS §2.5–2.6 và JLS §12.5. Thế nhưng quiz cho thấy chưa áp dụng được mô hình đó vào 3 tình huống cụ thể. Đây là kiểu "hiểu khi giải thích, sai khi dự đoán": biết định nghĩa nhưng chưa chạy được mô hình trong đầu.

**Evidence**
- Tự giải thích (11/12/2026): đúng cả 4 ý. Thiếu (a) thứ tự super() → field initializer → thân constructor; (b) `Object.equals` mặc định cũng là `==`.
- Quiz Day 1: 5/8. Sai câu 2 (`c = new Cart()` trong method có đổi biến của caller không), câu 6 (vì sao static không override được), câu 8 (`"sale" == new String("sale")`).
- **Câu 8 sai lần thứ 2** (entry test câu 21 cũng sai) → misconception bền: chưa tin rằng `new` *luôn* tạo object mới (JLS §15.9.4: "Every time the expression is evaluated, a fresh object is created").

**Implications**
- Day 2 phải có ôn tập có giãn cách cho cả 3 lỗi, dưới dạng "đoán output" chứ không phải câu hỏi định nghĩa.
- Gán lại tham số và static binding sẽ quay lại ở D3 (overloading chọn lúc compile, cùng cơ chế "theo kiểu khai báo"), nên nối vào đó.
- String pool / `new String` sẽ học sâu ở D10. Đến lúc đó cần kiểm tra lại lỗi này lần 3.
