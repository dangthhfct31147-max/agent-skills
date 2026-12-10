---
name: code-simplifier
description: Làm gọn code, cải thiện readability và giảm nesting khi refactor hoặc review phần vừa sửa; giữ nguyên hành vi và quy chuẩn dự án.
license: Apache-2.0
---

# Làm code dễ đọc và dễ bảo trì

Chuyển thể từ Sentry, giữ [bản nguồn](references/upstream.md) để đối chiếu các nguyên tắc và ví dụ khi cần. Thông tin nguồn và SHA ở `origin.json`.

1. Xác định phần vừa thay đổi và hành vi phải giữ. Mở rộng phạm vi khi người dùng yêu cầu.
2. Đọc `AGENTS.md`, cấu hình formatter/linter và code lân cận. Làm theo quy chuẩn dự án; `CLAUDE.md` là nguồn bổ sung nếu dự án dùng nó. Các lựa chọn ES modules, `function`/arrow, kiểu trả về và React trong bản nguồn là ví dụ theo stack, không phải yêu cầu cho mọi dự án.
3. Giảm nesting, nhánh trùng, biến đặt tên mơ hồ và abstraction không giúp hiểu vấn đề. Dùng guard clause hoặc tách hàm khi chúng làm trách nhiệm rõ hơn. Giữ lại abstraction có ích và comment giải thích lý do.
4. Ưu tiên luồng đọc rõ; không đổi một biểu thức dễ hiểu thành nhiều bước chỉ để tăng số dòng, hoặc nén nhiều trách nhiệm thành một dòng. Với đường chạy nhạy hiệu năng, kiểm ảnh hưởng của cấp phát và số lượt duyệt.
5. Chạy formatter, lint, kiểm tra kiểu và test phù hợp đã có; xem lại diff để xác nhận phạm vi và hành vi. Ghi giới hạn kiểm chứng nếu có.

Lời khuyên trong bản nguồn cần được cân nhắc theo ngôn ngữ, phiên bản và bằng chứng của dự án. Đích đến là dễ hiểu hơn mà vẫn đúng.
