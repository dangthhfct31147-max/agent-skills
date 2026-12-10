# Hồ sơ có nguồn

Mẫu dữ liệu: [assets/profile.template.json](assets/profile.template.json).
Định hướng cá nhân: [assets/user-context.json](assets/user-context.json), có mốc
ngày và nguồn người dùng xác nhận. Dùng làm bối cảnh cho mẫu, không thay hồ sơ.
`active_profile.path` trong bối cảnh dẫn tới hồ sơ riêng có nguồn ảnh, thành
tích và bảng điểm. Ưu tiên sửa đổi người dùng đã xác nhận. [REDACTED_ACADEMIC_RECORD]. Không
coi điểm chưa có là 0, tự tính GPA tổng hoặc đổi Ngoại ngữ 1 thành IELTS/CEFR.
Đọc hồ sơ hiện có trước; giữ mọi sửa đổi mới hơn của người dùng. Chưa có hồ sơ
thì cho phép nhập từ CV được chỉ định, thông tin dán vào chat hoặc vài câu hỏi.
Không chạy /setup của Claude và không bắt người dùng hoàn thành toàn bộ hồ sơ
để làm một việc nhỏ.

Tách bốn loại:
- Người dùng xác nhận: có thể đưa vào CV theo phạm vi được phép.
- Có tài liệu/repo hỗ trợ nhưng chưa rõ vai trò cá nhân: đầu mối cần xác nhận.
- Suy luận: chỉ dùng như câu hỏi/gợi ý, không viết thành thành tích.
- Chưa biết: null hoặc danh sách chưa xác định, không biến thành 0 hay “không có”.

Mỗi claim quan trọng cần source, vai trò của người dùng, thời gian và kết quả.
Với dự án do AI hỗ trợ, phân biệt phần người dùng thiết kế/thực hiện, phần
agent hỗ trợ và phần đã được triển khai/kiểm chứng. Không biến test qua,
benchmark công khai hoặc demo thành kết quả sản phẩm/người dùng thật.

Bối cảnh đã biết có các dự án Glucose_Care, LIFE RPG và Klyfaro/FolderFlow.
Chúng là đầu mối portfolio, không chứng minh chức danh, kinh nghiệm làm thuê,
quyền sở hữu độc lập hay năng lực chuyên môn cụ thể. Chỉ đọc repo/tài liệu tương
ứng khi tác vụ cho phép; không tự công khai mã, dữ liệu sức khỏe, ảnh hoặc bí mật.

Phân biệt current_education, planned_study và career_goal trong user-context.
Dự định học AI tại [REDACTED_UNIVERSITY] không phải bằng chứng đã trúng tuyển, đang học tại [REDACTED_UNIVERSITY],
đã có bằng hoặc có quyền làm việc tại [REDACTED_TARGET_MARKET]. Không tự đặt tên chính thức
của chương trình, năm nhập học/tốt nghiệp hoặc học bổng. Khi tình trạng học tập
cần được cập nhật, hỏi thông tin thay đổi thay vì suy theo thời gian đã trôi qua.

Ngôn ngữ trao đổi là tiếng Việt; trình độ làm việc bằng ngoại ngữ, vai trò nghề
nghiệp cụ thể, lịch bắt đầu, remote/onsite, khả năng di chuyển và kỳ vọng lương
vẫn cần xác nhận. Mục tiêu đã chốt trong user-context không cần hỏi lại.
