# Thay đổi cấu hình VS Code

Ngày 11/12/2026 trên macOS. VS Code đã tự cập nhật lên 1.150.0 trong lần khởi động lại.

## Default

- Cả bốn profile dùng Settings, Keyboard Shortcuts, Snippets và Tasks từ Default. Hai profile đổi tên giữ ID cũ.
- Đánh dấu 11 extension nền là **Apply Extension to all Profiles**. Bộ nền gồm Prettier, ESLint, GitLens, Error Lens, EditorConfig, Code Spell Checker, Evondev Dracula, Helium Icon Theme, Claude Code, Codex và Codex Audio đi kèm.
- Bật lại ESLint và bỏ ESLint, Prettier khỏi `settingsSync.ignoredExtensions` để chúng đủ điều kiện đồng bộ qua GitHub. Dùng bản ESLint 3.0.34 đã có ở profile Angular. Claude Code dùng bản 2.1.283 đã ghim trong Default.
- Chuyển hoặc gỡ 37 mục khỏi danh sách extension của Default. Giữ các công cụ theo dự án trong các profile bên dưới.

## Profile làm việc

| Profile | Thao tác | Icon | Extension riêng | Tổng qua CLI |
|---|---|---|---:|---:|
| FE - React/Next | Tạo | `layout` | 4 | 15 |
| FE - Angular | Đổi tên từ `Angular - ICON` | `symbol-structure` | 8 | 19 |
| BE - Node/NestJS | Tạo | `server-process` | 5 | 16 |
| BE - Java/Spring | Đổi tên từ `Java` | `coffee` | 16 | 27 |

- React/Next dùng Tailwind, Pretty TypeScript Errors, ES7 React snippets và MUI snippets. Có workspace React dùng MUI trong dữ liệu đã kiểm tra.
- Angular dùng Angular Language Service, Tailwind, Pretty TypeScript Errors, Angular snippets, Angular Schematics, Angular Switcher, RxJS snippets và Vitest. Có workspace Angular dùng Vitest và RxJS.
- Node/NestJS dùng Pretty TypeScript Errors, Jest, SQLTools, driver PostgreSQL và Container Tools.
- Java/Spring dùng Java Extension Pack, Test Runner for Java, Spring Boot Extension Pack, Red Hat XML/YAML, SQLTools, driver PostgreSQL và Container Tools. Số mục gồm các thành phần của extension pack.

## Settings và sao lưu

- `User/settings.json` dùng formatter theo ngôn ngữ, bật format khi lưu, bật inlay hints và chạy ESLint fix cho JS/TS khi lưu thủ công. Bỏ ánh xạ toàn cục `*.css` sang `tailwindcss`. Giữ Evondev Dracula, Helium, editor 16 px và màu tô dòng.
- `java.configuration.runtimes` có mẫu `JavaSE-25` với đường dẫn trống trong chú thích. Mục runtime đang hoạt động là mảng rỗng.
- Đã sao lưu `settings.json` của Default, Angular và Java, cùng metadata profile và manifest extension phục vụ khôi phục, tại `~/Library/Application Support/VS Code Profile Backups/20261211-184352-o9vcd9fz/`.
- Đã đối chiếu danh sách extension của cả bốn profile qua `code --list-extensions --profile` sau khi VS Code mở lại.
- Bản ghi Settings Sync gần nhất có đủ bốn profile cùng ESLint và Prettier ở phạm vi dùng chung.
