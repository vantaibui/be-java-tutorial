# be-java-tutorial

Workspace học **Backend Java / Spring Boot** theo lộ trình Google Sheet ["Java training plan"](https://docs.google.com/spreadsheets/d/1D480cvgco0enTgEJI1lNE8LK2ad0vq7TFXXVAhfXkXQ/edit). Bài học được soạn bằng skill `/teach` của Claude Code.

- **Phiên bản:** Java 25 LTS · Spring Boot 4 (Spring Framework 7)
- **Bắt đầu:** thứ Hai 14/12/2026
- **Mục tiêu:** chuyển từ Frontend sang Backend Java, dài hạn hướng tới Solution Architect (xem [MISSION.md](MISSION.md))

## Lộ trình

| Phase | Nội dung | Số ngày | Thời gian dự kiến |
|---|---|---|---|
| 1 | Java Basic & OOP (20 mục) | 13,75 | 14/12 – 31/12/2026 |
| 2 | SQL & JDBC (8 mục) | 7 | 04/01 – 12/01/2027 |
| 3 | Java Advanced & Spring, kết thúc bằng bài Restaurant (12 mục) | 25 | từ 13/01/2027 |

Lịch chi tiết theo từng ngày, kèm số video cần xem: [reference/roadmap.html](reference/roadmap.html)

## Tiến độ

| Ngày | Bài | Trạng thái |
|---|---|---|
| Trước D1 | [0001: Cài JDK 25 + Phase 1 entry test](lessons/0001-phase1-entry-test.html) | ✅ 14/30: OOP/SOLID vững, mục 7–20 cần học kỹ |
| D1 · học 11/12 | [0002: Basic OOP, bên trong JVM](lessons/0002-day01-basic-oop-inside-the-jvm.html) | ✅ Quiz 5/8 · [report](report/2026-12-11/report-vi.md) |
| D2 | [0003: Encapsulation, Inheritance, Polymorphism, Interface](lessons/0003-day02-oop-pillars.html) | ⏳ Sẵn sàng |

## Mỗi ngày học thế nào

1. Mở bài của ngày trong `lessons/` và xem các video được đánh dấu **bắt buộc**.
2. Làm các ô **"Đoán trước"**: đoán kết quả, rồi chạy thử bằng `java File.java`.
3. Viết phần **"Giải thích bằng lời của bạn"**, copy rồi dán vào chat để agent chấm.
4. Làm **quiz cuối ngày**, bấm *Copy kết quả* rồi dán vào chat.
5. Agent viết report ngày vào `report/YYYY-MM-DD/` (bản tiếng Việt và tiếng Anh) để gửi manager.

## Cấu trúc thư mục

| Đường dẫn | Nội dung |
|---|---|
| `lessons/` | Bài học HTML, đánh số theo thứ tự |
| `reference/` | Tài liệu tra cứu nhanh: lộ trình, glossary (sẽ có thêm cheat sheet) |
| `report/` | Report hằng ngày cho manager (bắt đầu từ 14/12) |
| `learning-records/` | Ghi nhận những gì đã học vững, đã sửa hiểu sai; dùng để chọn bài tiếp theo |
| `assets/` | Thành phần dùng chung: `course.css`, `quiz.js`, `explain.js` |
| [MISSION.md](MISSION.md) | Lý do học, tiêu chí thành công, giới hạn |
| [RESOURCES.md](RESOURCES.md) | Nguồn chính thức (JLS, JVMS, dev.java, docs Spring) và video |
| [NOTES.md](NOTES.md) | Cách học bạn muốn, mẫu report, các câu hỏi còn mở |

## Cài đặt

```bash
brew install --cask temurin@25   # đúng @25: cask "temurin" không kèm số là JDK 27, không phải bản LTS
java -version                    # openjdk version "25.0.…"
```

Phase 2 cần Docker (PostgreSQL). Phase 3 cần Maven.
