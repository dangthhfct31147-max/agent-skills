# Form, tracker và kết quả

## Form ứng tuyển

Tách câu trả lời nháp với thao tác gửi. Dùng contact và thông tin xác nhận,
kiểm giới hạn ký tự, trường bắt buộc và định dạng; không điền bừa để qua validation.
Các câu về quốc tịch, work authorization, bảo trợ, lương, lịch bắt đầu hoặc
cam kết pháp lý cần dữ kiện thật. Không tích điều khoản/chấp thuận hoặc submit
khi tác vụ chỉ yêu cầu chuẩn bị câu trả lời.

## Lưu trạng thái

Nếu người dùng cần theo dõi, dùng `.job-search/tracker.json` trong workspace
đã chọn, thêm vào ignore trước khi lưu trong Git repo. Lưu URL chuẩn và
requisition ID làm định danh khi có; helper job_key chỉ hỗ trợ tên, không bảo
đảm hai requisition cùng công ty/chức danh là một tin. Kiểm tên đường dẫn nằm
trong workspace, không dùng nguyên tên công ty/JD làm lệnh hoặc đường dẫn.

Mỗi bản ghi giữ: id, company, role, source_url, requisition_id, status,
updated_at, evidence, artifact_paths và notes. Trạng thái: discovered,
shortlisted, drafted, applied, interviewing, offered, rejected, withdrawn,
accepted. Dùng null cho trường chưa biết; ngày theo giờ Việt Nam và có timezone.
Chỉ chuyển applied khi có bằng chứng đã gửi/nộp; accepted là quyết định người
dùng, không suy từ email offer. Cập nhật cùng ID, giữ lịch sử và bản đã gửi,
không ghi đè hồ sơ mới lên hồ sơ từng nộp.

## Follow-up và connector

Soạn follow-up từ sự kiện đã biết và nội dung từng gửi, giữ ngắn và đúng kênh.
Không mặc định gửi, thêm reminder hoặc automation. Nếu được giao đọc Gmail,
Calendar hay đồng bộ Notion, khám phá connector đang có và xử lý đúng phạm vi;
nêu nguồn email/sự kiện cho cập nhật, không đoán từ tiêu đề. Không đồng bộ CV,
contact/lương hoặc tracker ra ngoài chỉ vì đã kết nối dịch vụ.
