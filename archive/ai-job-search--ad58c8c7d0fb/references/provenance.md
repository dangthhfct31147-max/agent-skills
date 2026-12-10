# Nguồn và bản chuyển đổi

- Upstream: https://github.com/ai-job-search-dev/ai-job-search
- Commit đã kiểm: `83c788d779b74522bb346145ef675b984bf2d3f7`, nhánh master.
- Skill gốc: `.claude/skills/job-application-assistant`; framework_version gốc 1.3.7.
- Giấy phép MIT, Copyright (c) 2026 Mads Lorentzen; giữ nguyên tại [LICENSE](../LICENSE).
- Cá nhân hóa cho Codex ngày 30/10/2026 theo yêu cầu người dùng.

Giữ ý chính: hồ sơ có nguồn, đánh giá phù hợp, CV/thư theo JD, kiểm bản xuất,
phỏng vấn STAR và tracker phân biệt soạn/gửi. Chuyển các file 01–09 sang hướng
dẫn Codex, bỏ allowed-tools/framework_version kiểu Claude, đường dẫn .claude
và các slash command bắt buộc. Không nhập permission, hook, agent hay cấu hình
Claude vào Codex.

Dùng ngôn ngữ trao đổi tiếng Việt và cách phối hợp đã được xác nhận. Cập nhật
[REDACTED_PERSONAL_CONTEXT].
Giữ kế hoạch học tương lai tách khỏi tình trạng nhập học hiện tại. Thông tin
cá nhân chi tiết, vai trò cụ thể và năng lực ngoại ngữ chưa biết vẫn để mở.
Không giữ mặc định Đan Mạch, DKK, cấm relocation, CV đúng 2 trang hoặc LaTeX.
Không coi thiếu hồ sơ là thất bại điều kiện tuyển dụng. Không gắn trắc nghiệm
tâm lý hoặc tự công khai dữ liệu của dự án cá nhân.

Ba helper posting_guard.py, page_decode.py và job_key.py được sao chép nguyên
byte từ tools/ ở commit trên, dùng thư viện chuẩn Python. Các test upstream
tương ứng được giữ; chỉ đổi đường dẫn tools thành scripts trong test để chạy
trên bản cài. Không đóng gói scraper theo thị trường hoặc tự cài Bun/TeX.

Bản gốc và manifest checksum được lưu trong gói bàn giao của lần cài.
Bản cài là bản cá nhân hóa riêng: cập nhật upstream cần đối chiếu diff, giữ
bản sao và chạy lại kiểm tra; không git pull đè nội dung đã sửa, không thêm
auto-update, lịch chạy hoặc memory từ việc cài skill này.

[REDACTED_PRIVATE_PROFILE_HISTORY]. assets/user-context.json chỉ giữ bối cảnh tối thiểu và
active_profile.path để skill đọc lại đúng dữ liệu người dùng đã yêu cầu lưu.
