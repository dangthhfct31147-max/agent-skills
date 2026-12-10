---
name: agent-skill-maintenance
description: Rà soát, cập nhật và dọn bộ skill hoặc hướng dẫn agent khi người dùng yêu cầu bảo trì môi trường Codex.
---

# Bảo trì skill và hướng dẫn agent

## Kiểm kê

Chạy `node scripts/inventory.mjs --help` tại thư mục skill để xem tham số. Script đọc metadata và SHA-256 của `SKILL.md`, xuất JSON về số lượng, tên trùng, manifest thiếu và liên kết lỗi; không sửa hay xóa skill, không gọi mạng hoặc đọc thông tin xác thực. `--output` chỉ ghi báo cáo tại đường dẫn đã chỉ định.

Đối chiếu danh mục trên đĩa với skill thực sự được host nạp nếu có công cụ liệt kê. Phân biệt skill người dùng, system và cache plugin. Chỉ ra khoảng trống cụ thể trước khi bổ sung repo mới.

## Quyết định và thay đổi

- Xác minh README/manifest upstream hiện tại, trạng thái deprecated, phụ thuộc và công cụ đang có. Danh sách tổng hợp chỉ là đầu mối.
- Hai manifest giống nhau chưa chứng minh cả skill trùng: so cả script, reference và asset trước khi gỡ. Xem tham chiếu trước khi bỏ bản cũ hoặc alias.
- Chỉ sửa/gỡ trong phạm vi người dùng giao; không tự ghi bộ nhớ, đổi model, thêm dịch vụ/provider hoặc chỉnh cache plugin. Để runtime/plugin manager quản lý phần của nó.
- Với mục có căn cứ cần gỡ, lập manifest nguồn/đích/lý do và giữ bản khôi phục ngoài thư mục tự khám phá skill. Không ghi đè bản mới khi khôi phục.

## Kiểm tra và bàn giao

Kiểm tra metadata, đường dẫn phụ thuộc, bản được host nạp và khả năng khôi phục. So sánh trước/sau với cùng phương pháp. Nếu cần đánh giá tĩnh sâu hơn, xem [NVIDIA SkillEvaluator](https://github.com/NVIDIA/SkillEvaluator); điểm tĩnh không chứng minh hiệu quả tác vụ.

Báo riêng: thay đổi đã áp dụng, phần cần mở lại ứng dụng và phần chưa kiểm chứng. Chỉ khẳng định cải thiện tốc độ/tỷ lệ thành công sau benchmark tác vụ đại diện, cùng model, công cụ, quyền và tiêu chí đạt.
