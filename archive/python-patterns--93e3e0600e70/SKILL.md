---
name: python-patterns
description: Viết hoặc review Python về readability, type hints, context manager, generator, exception và tổ chức module theo phiên bản cùng quy chuẩn dự án.
license: MIT
metadata:
  origin: ECC
---

# Python dễ đọc và đúng ngữ cảnh

Nguồn ECC ban đầu phục vụ Claude Code và nhiều agent khác. Đọc phần liên quan trong [bản nguồn](references/upstream.md) khi cần ví dụ. Nguồn và SHA ở `origin.json`.

1. Trước khi chạy Python hoặc cài package, dùng môi trường ảo đã cấu hình và kích hoạt trong phiên lệnh; nếu chưa có, tạo theo công cụ dự án. Dừng khi kích hoạt thất bại. Dùng interpreter trong môi trường đó, không cài package toàn cục.
2. Kiểm `requires-python`, công cụ formatter/linter và style hiện có. Giữ mức tương thích này khi chọn cú pháp type hints hoặc API mới.
3. Đặt tên theo nghiệp vụ; dùng type hints ở các ranh giới giúp hiểu contract. Ưu tiên context manager cho tài nguyên, generator khi cần xử lý lười, comprehension khi biểu thức còn dễ đọc.
4. Bắt exception cụ thể và giữ nguyên nhân khi hữu ích; tránh nuốt lỗi hoặc đưa dữ liệu nhạy cảm vào thông báo/log. Chọn giữa tra cứu trực tiếp, `.get()` và try/except theo ngữ nghĩa thực tế.
5. Dùng dataclass, protocol, decorator, concurrency hoặc `__slots__` khi chúng giải quyết nhu cầu cụ thể. Với tối ưu, đo trước/sau; xem xét tính đúng của shared state, thứ tự và giới hạn song song.
6. Chạy kiểm tra phù hợp đã được dự án cấu hình. Danh sách Black/isort/Ruff/Pylint/mypy trong nguồn là các lựa chọn, không phải yêu cầu cài hoặc chạy đồng thời; ví dụ `pyproject.toml` cần đối chiếu phiên bản công cụ trước khi dùng.

Đổi layout package hoặc style diện rộng cần nằm trong phạm vi yêu cầu; sửa phần liên quan và giữ hành vi đã chốt.
