# Java Backend Resources

## Knowledge: nguồn chính thức (dùng để kiểm chứng)

- [dev.java/learn](https://dev.java/learn/): tutorial chính thức của Oracle, cập nhật theo Java mới. Dùng cho: hầu hết mục Phase 1 (OOP, generics, exceptions, collections, lambda, streams, records…). **Nguồn chính mặc định cho mỗi bài.**
- [Java Language Specification (JLS), Java SE 25](https://docs.oracle.com/javase/specs/jls/se25/html/index.html): luật gốc của ngôn ngữ. Dùng cho: các bẫy phỏng vấn (overload resolution, Integer cache §5.1.7, default method conflict §8.4.8.4, finally…).
- [JVM Specification, Java SE 25](https://docs.oracle.com/javase/specs/jvms/se25/html/index.html): dùng cho stack / heap / run-time data areas (§2.5).
- [Java SE 25 API docs](https://docs.oracle.com/en/java/javase/25/docs/api/index.html): Javadoc của String, Collections, java.nio.file, java.util.concurrent…
- [OpenJDK JDK 25 project page](https://openjdk.org/projects/jdk/25/): danh sách JEP của Java 25 (GA 16/09/2025). Đáng chú ý: JEP 512 (compact source files, `void main()`, `IO.println`), JEP 513 (flexible constructor bodies).
- [JUnit User Guide](https://docs.junit.org/current/user-guide/): bản hiện tại là JUnit 6 (6.1.x), vẫn dùng API Jupiter như JUnit 5 (`@Test`, `assertEquals`…). Dùng cho mục 17 và testing Phase 3.
- [PostgreSQL docs](https://www.postgresql.org/docs/current/) + [JDBC tutorial (Oracle)](https://docs.oracle.com/javase/tutorial/jdbc/basics/index.html): Phase 2.
- [Spring Boot reference](https://docs.spring.io/spring-boot/index.html) · [Spring Framework reference](https://docs.spring.io/spring-framework/reference/) · [Spring Data JPA](https://docs.spring.io/spring-data/jpa/reference/) · [Spring Security](https://docs.spring.io/spring-security/reference/): Phase 3.
- [Spring Boot 4.0 Release Notes](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Release-Notes) · [Spring Boot 4.0.0 announcement](https://spring.io/blog/2025/11/20/spring-boot-4-0-0-available-now/): Boot 4 có gì khác Boot 3 (Jackson 3, modular autoconfigure, Jakarta EE 11, baseline Java 17).

## Knowledge: sách (tham khảo sâu)

- [*Effective Java* 3rd ed., Joshua Bloch](https://www.informit.com/store/effective-java-9780134686097): Item 2 (Builder), Item 3 (Singleton bằng private constructor hoặc enum), Item 10–11 (equals, hashCode). Đã kiểm mục lục trên trang nhà xuất bản. Dùng cho: mục 12, 19.
- *Java Concurrency in Practice*, Goetz et al.: mục 20 Multi-threading (bản chất race condition, visibility).

## Knowledge: video (theo bảng "Video coverage" trong sheet)

- [TITV, Lập trình Java (VI)](https://www.youtube.com/playlist?list=PLyxSzL3F748401hWFgJ8gKMnN6MM8QQ7F): đánh số "Java NN". Bỏ 77–103 (Swing).
- [giáo.làng, Nhập môn OOP với Java (VI)](https://www.youtube.com/playlist?list=PLayYhLZuuO9ty9YiCDekVpCh_4V7NzO4C): mỗi bài quay 3–4 lần, chỉ xem **phiên bản 1**. Sâu về Stack/Heap, Static.
- [Telusko, Java Tutorial for Beginners (EN)](https://www.youtube.com/playlist?list=PLsyeobzWxl7pe_IiTfNyr55kwJPWbgxB5): đánh số "#NN".
- [Telusko, JUnit 5](https://www.youtube.com/watch?v=laPmEW913_k) · [freeCodeCamp, Multithreading (~6h)](https://www.youtube.com/watch?v=gvQGKRlgop4) · [Telusko, Design Patterns](https://www.youtube.com/playlist?list=PLsyeobzWxl7r2ZX1fl-7CKnayxHJA_1ol)
- Khải Thợ Code, "SERIES SOLID" [1/5]–[5/5] trên [Facebook](https://www.facebook.com/kido.kaitou): video ngắn, gắn nhãn AI content → đối chiếu lại với nguồn chính thức.
- Phase 3: [Telusko Spring 6/Boot 3](https://www.youtube.com/watch?v=Zxwq3aW9ctU&list=PLsyeobzWxl7qbKoSgR5ub6jolI8-ocxCF), [Devteria Spring Boot 3 (VI)](https://www.youtube.com/playlist?list=PL2xsxmVse9IaxzE8Mght4CFltGOqcG6FC), [freeCodeCamp / Dan Vega](https://www.freecodecamp.org/news/learn-app-development-with-spring-boot-3). Lưu ý các video này là Boot 3: đối chiếu khác biệt với Boot 4.

## Wisdom (Communities)

- [r/javahelp](https://www.reddit.com/r/javahelp/): hỏi khi code chạy ra kết quả không hiểu. Moderated, yêu cầu post code.
- [r/SpringBoot](https://www.reddit.com/r/SpringBoot/): Phase 3, hỏi về thiết kế API, cấu trúc project.
- [Stack Overflow, tag java / spring-boot](https://stackoverflow.com/questions/tagged/java): tra cứu bẫy cụ thể.
- Gợi ý: nhờ một backend dev trong công ty review bài Restaurant (wisdom thật nhất).

## Gaps

- Không có video cho NIO, Optional, virtual threads → dùng dev.java + Javadoc.
- Chưa có danh sách video của Telusko sau #98 và giáo.làng sau Bài 28 (chưa lấy được), nên chỉ ghi số video và link playlist.
- Video Spring trong sheet là Boot 3; chưa có video Boot 4 miễn phí đáng tin.
