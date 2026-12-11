# Báo cáo học tập: 11/12/2026

**Phase 1 · Day 1/14** (lịch gốc 14/12, học trước) · Mục 1: Basic of OOP · Chế độ: rút gọn

## Đã học (theo sheet)
- **1. Basic of OOP**: Class, Object, Attribute, Method, Constructor, Stack & Heap, Static, This
- Trước đó (10/12): cài môi trường Java 25 + entry test Phase 1 (14/30)

## Khái niệm chính
| Khái niệm | Tóm tắt |
|---|---|
| Stack | Mỗi thread có một stack riêng. Mỗi lần gọi method tạo một frame (biến local, tham số), method kết thúc thì frame bị huỷ |
| Heap | Vùng nhớ dùng chung giữa các thread, chứa mọi object và mảng. GC thu hồi object không còn reachable |
| Reference | Giá trị trỏ tới object, không phải bản thân object. Java luôn pass-by-value: thứ được copy khi truyền tham số là reference |
| Constructor | Thứ tự khởi tạo: cấp phát và gán giá trị mặc định → constructor cha → field initializer → thân constructor. Java 25 (JEP 513) cho phép gán field trước `super()` |
| static | Thuộc về class, chỉ có 1 bản. Static method được chọn lúc compile nên không override được (chỉ bị *hide*) |
| this | Luôn trỏ tới object hiện tại. Khác JS, Java không bị "mất this" khi truyền method làm callback |

## Câu hỏi Outcome
"Understand more on OOP":
- ✔ Object và biến reference nằm ở đâu
- ✔ Điều gì xảy ra khi chạy `new Product()`
- ✔ Vì sao `==` trên hai object có cùng nội dung có thể ra `false`
- ✖ Java pass-by-value: gán lại tham số có ảnh hưởng tới biến của caller không (sai trong quiz)
- ✖ Vì sao static method không override được (sai trong quiz)

## Còn chưa chắc
- Gán lại tham số (`c = new Cart()`) không làm đổi biến của caller
- `new String("x")` luôn tạo object mới, nên `==` với một literal là `false`. **Sai 2 lần** (entry test và quiz)
- Static method gắn với kiểu khai báo, quyết định lúc compile

## Quiz
- **5/8**. Kiến thức Day 1: 4/6. Ôn tập entry test: 1/2
- Phần tự giải thích (stack/heap/reference): đúng cả 4 ý, khớp JVMS §2.5–2.6 và JLS §12.5. Cần bổ sung: (1) thứ tự khởi tạo trong constructor, (2) `Object.equals` mặc định cũng là `==`
- Bài đoán lại cho 3 lỗi trên (2 câu): bỏ qua. 3 lỗi được ôn trong quiz Day 2

## Trạng thái trên sheet
- Mục 1 (Basic of OOP): đã tick **Done?**, có ghi chú ở cột Note
- Mục 2–5 vẫn thuộc khối 4 ngày OOP (D1–D4), chưa học

## Kế hoạch ngày mai
- **Day 2**: mục 2 Encapsulation + mục 3 Inheritance (phần 1). Chế độ rút gọn
- Video: TITV 48 (access modifiers), Telusko #51 (this & super)
- Ôn lại 3 lỗi trên bằng bài tập "đoán output"
- Môi trường: cài JDK 25 để chạy thử code mẫu (chưa cài)
