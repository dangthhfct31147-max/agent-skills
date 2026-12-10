---
name: api-and-interface-design
description: 'Thiết kế hoặc sửa REST/GraphQL API và public interface: schema, lỗi, compatibility, validation và idempotency theo contract của dự án.'
license: MIT
---

# Thiết kế API và interface ổn định

Chuyển thể từ Addy Osmani. [Bản nguồn](references/upstream.md) có ví dụ contract, lỗi, pagination và idempotency; đọc phần phù hợp với tác vụ. Nguồn và SHA ở `origin.json`.

1. Đọc caller, schema, auth và contract hiện có. Chỉ rõ dữ liệu vào/ra, lỗi và hành vi công khai phải giữ trước khi triển khai.
2. Giữ quy ước của dự án về tên trường, enum, lỗi và phân trang. Các lựa chọn camelCase, UPPER_SNAKE hoặc PATCH trong ví dụ là minh họa; đổi convention/API đang dùng cần mục tiêu migration rõ.
3. Xác thực dữ liệu tại ranh giới tin cậy, kể cả phản hồi provider. Kiểm quyền và các invariant nghiệp vụ tại nơi cần bảo đảm chúng; dữ liệu đến từ database không tự chứng minh người gọi có quyền hoặc dữ liệu còn hợp lệ.
4. Ưu tiên thay đổi tương thích. Nếu phải phá contract, xác định caller, lộ trình migration và cách kiểm. Với collection có thể tăng lớn, chọn giới hạn và cách phân trang theo nhu cầu.
5. Với thao tác có side effect có thể bị retry, xác định cách xử lý trùng và trạng thái chưa biết. Nếu dùng idempotency key, key ổn định theo ý định; claim nguyên tử; kiểm payload; quy định request đang chạy và thời gian lưu theo đường retry thực tế. Không mặc định timeout đồng nghĩa side effect chưa xảy ra.
6. Kiểm contract, lỗi, quyền truy cập và retry liên quan bằng kiểm tra sẵn có hoặc ca hồi quy cần thiết. Cập nhật tài liệu/API types tương ứng.

Tài liệu gốc mô tả nhiều trường hợp; chỉ áp dụng cơ chế cần cho phạm vi và rủi ro đang xử lý.
