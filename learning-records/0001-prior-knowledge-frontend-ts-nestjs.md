# Prior knowledge: 5 năm Frontend (TS), có NestJS, Java cơ bản

Tài tự khai: 5 năm React/Angular/TypeScript, đã làm NestJS, có nền Java cơ bản (độ sâu chưa đo). Điều này nghĩa là các khái niệm class/interface/DI/decorator đã quen *ở dạng TypeScript*, nên bài học nên dạy bằng cách đối chiếu TS ↔ Java, tập trung vào những chỗ **Java khác TS** (nominal typing, overload resolution lúc compile, primitive vs wrapper, checked exception, generics bị erase, multi-thread thật).

**Implications**
- Kỳ vọng nhanh: control flow, data types (mục 7–11), DI concept (Phase 3 mục 4 ↔ NestJS `@Injectable/@Module`).
- Kỳ vọng chậm / dễ sai: stack vs heap & reference, `==` vs `equals`, hashCode contract, checked exception, concurrency (JS single-thread nên không có trực giác về race condition), JDBC transaction.
- Độ sâu thật sẽ được chốt bằng Phase 1 entry test ([lesson 0001](../lessons/0001-phase1-entry-test.html)), sau đó ghi learning record mới.
