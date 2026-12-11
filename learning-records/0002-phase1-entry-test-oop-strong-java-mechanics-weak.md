# Phase 1 entry test: OOP concepts vững, cơ chế riêng của Java yếu

Entry test 10/12/2026: **14/30**. Mục 1–6 (OOP + SOLID) đúng 10/10; mục 7–20 (ngôn ngữ và thư viện Java) chỉ đúng 4/20. Kiến thức OOP/SOLID chuyển được từ TS/NestJS, còn những thứ Java làm *khác* TS thì chưa có: chia int, Integer cache, hashCode/equals, generics invariance + erasure, finally, String pool, StringBuilder, stream lazy, Builder/Factory, race condition, Callable.

**Evidence**: đúng: static, stack/heap, getter rò rỉ list, constructor chaining, overriding lúc runtime vs overloading lúc compile, default method conflict, OCP, DIP. Sai/bỏ qua: câu 11–15, 17–19, 21–22, 24–25, 27–30.

**Implications**
- D1–D6 (mục 1–6): **Rút gọn**. Không dạy lại khái niệm, chỉ đi vào "bên trong chạy thế nào" + bẫy phỏng vấn + các chi tiết riêng của Java 25 (vd: JEP 513).
- Học kỹ: 7–11, 12, 14, 16, 19, 20. Bình thường: 13, 15, 17, 18.
- Nỗi sợ lớn nhất: **reference semantics** (`==` vs `equals`, cache, pool) và **concurrency**. Gài trước `==`/`equals` vào D1 vì nó đi ra trực tiếp từ mô hình stack/heap.
- Chưa chắc: 16 câu sai dồn hết vào nửa sau bài test. Có thể một phần là bỏ qua vì mệt chứ không phải không biết → cần hỏi lại user.
