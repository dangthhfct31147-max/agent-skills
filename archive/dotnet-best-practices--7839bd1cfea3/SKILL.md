---
name: dotnet-best-practices
description: Viết hoặc review .NET/C# về naming, async, disposal, DI, logging, cấu hình và trách nhiệm module; bám target framework và convention của solution.
license: MIT
---

# .NET/C# theo quy chuẩn của solution

Chuyển từ skill của GitHub Copilot. [Bản nguồn](references/upstream.md) được giữ nguyên; `${selection}` trong nguồn tương ứng đoạn code, file hoặc diff người dùng đang yêu cầu xử lý. Nguồn và SHA ở `origin.json`.

1. Đọc `AGENTS.md`, `.editorconfig`, project/solution, target framework, `LangVersion`, nullable settings, analyzer và code lân cận.
2. Giữ namespace, naming và cách tổ chức của solution. Tách trách nhiệm khi giúp hiểu luồng; thêm interface/factory/base class khi có nhu cầu thay thế, vòng đời hoặc tái sử dụng cụ thể.
3. Với async, kiểm I/O, cancellation, exception và UI context. Tránh blocking trên Task và dùng async theo luồng gọi. Cân nhắc `ConfigureAwait(false)` theo ngữ cảnh thư viện/UI, không áp dụng máy móc.
4. Quản lý `IDisposable`/`IAsyncDisposable` và lifetime DI đúng chủ sở hữu; tránh service lifetime gây giữ sai state. Dùng cú pháp constructor phù hợp phiên bản và style dự án.
5. Dùng logging, localization và cấu hình đã có; giữ thông tin lỗi hữu ích và tránh lộ dữ liệu nhạy cảm. XML docs tập trung vào public contract cần giải thích theo chính sách dự án.
6. Chạy build, analyzer và test phù hợp của solution; kiểm runtime liên quan khi đổi hành vi, nhất là UI và tương tác native.

Bản nguồn gắn một số lựa chọn với dự án mẫu: MSTest, Moq, FluentAssertions, Semantic Kernel, namespace mẫu, resource layout và Command Handler. Chúng không phải phụ thuộc bắt buộc và không thay framework, thư viện hoặc kiến trúc mà dự án đã chọn.
