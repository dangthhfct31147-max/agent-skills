---
name: analytical-report-review
description: Rà soát và cải thiện báo cáo phân tích khi sửa nhiều vòng ít tiến bộ, nhận phiếu chấm bên ngoài hoặc có bất đồng giữa agent; kiểm luận điểm quyết định, so bản cùng đầu vào và phân xử bằng chứng.
---

# Cải thiện báo cáo và phân xử đánh giá

Dùng cho báo cáo phân tích hoặc tư vấn có khuyến nghị. Sửa câu chữ nhỏ đã rõ không cần chạy toàn bộ. Quy tắc cuộc thi, rubric chính thức và phạm vi người dùng giao được ưu tiên. Không tự đổi model, quyền, rubric hoặc mở subagent.

## 1. Chốt đối tượng cần kiểm

Ghi bản báo cáo/file hoặc hash, đề và rubric được phép, bộ dữ liệu, thời hạn, giới hạn đầu ra và câu hỏi quyết định. Phiếu chấm phải gắn với đúng bản đã đọc; không chuyển điểm của bản cũ sang bản sửa. Phân biệt điểm chính thức, điểm mô phỏng và nhận xét chưa kiểm. Khi nguồn không công bố trọng số, ghi rõ mọi trọng số tự chọn.

Mỗi điểm tổng ghi bản/file hoặc hash, người chấm/ngữ cảnh, ngày và thang/trọng số. Reviewer ghi đã đọc báo cáo/phụ lục nào, trang nào và phần chưa truy cập. Chưa đọc đủ bộ cần chấm thì không cho điểm toàn bài; chỉ nhận xét phần đã đọc. Với phiếu ngoài đã cho điểm khi chưa đọc, giữ phiếu làm lịch sử nhưng đánh dấu điểm không đủ căn cứ, vẫn kiểm từng nhận xét có thể kiểm độc lập. Cùng model không đồng nghĩa cùng ngữ cảnh; muốn gọi độc lập phải có nguồn gốc phiên reviewer tách khỏi tác giả, không fork/resume người giải hoặc cấp điểm kỳ vọng. Thiếu hồ sơ thì ghi chưa xác minh độc lập, không kết luận tự chấm chỉ từ lời tổng hợp của tác giả.

## 2. Tìm nút thắt trước khi sửa

Đọc khuyến nghị và bằng chứng quyết định trước bố cục. Kiểm phương án mốc, đối chứng mạnh nhất, điều kiện khả thi, chi phí cơ hội, hiệu lực đồng thời của các giả định và phép tính xếp hạng. Chọn tối đa ba vấn đề có thể đổi lựa chọn hoặc mất điểm đáng kể. Mỗi vấn đề ghi: vị trí → dữ kiện thiếu/sai → phép kiểm phân xử → đầu ra cần đổi. Nếu chỉ thiếu tính toán hoặc dữ liệu, xử lý đúng phần đó trước khi viết lại.

Giữ bản tốt nhất làm mốc. Sau mỗi vòng ghi phần đã sửa, bằng chứng mới, vấn đề đã đóng/còn mở và hồi quy. Xuất PDF đúng, hash khớp và số học đúng không tự chứng minh khuyến nghị tốt hoặc điểm cao hơn. Chứng minh hình thức chỉ bảo đảm mệnh đề đã mã hóa; không chứng nhận bản đồ, quy tắc hay input. Chỉ bổ sung phép chứng minh khi nghĩa vụ đó có thể đổi quyết định hoặc người dùng đã yêu cầu; không dùng như thay thế cho kiểm giả định.

## 3. Xử lý nhận xét trái chiều

Tách mỗi ý của reviewer thành mệnh đề có thể kiểm. Với từng ý, mở đúng câu/bảng của bản bị chấm và nguồn gốc liên quan; tự suy ra phép kiểm trước khi đọc kết luận của bên khác nếu khả thi. Ghi kết quả:

- `SUPPORTED`: chứng cứ hỗ trợ nhận xét; sửa và kiểm lại tác động.
- `PARTLY_SUPPORTED`: chỉ đúng một phần; giữ phần đúng và chỉ ra phần vượt chứng cứ.
- `REFUTED`: có phản chứng cụ thể từ đúng phiên bản, kèm locator/phép tính.
- `UNRESOLVED`: thiếu dữ liệu hoặc cách hiểu chưa thể phân xử; chỉ rõ phép kiểm còn thiếu.

Độ nặng của lỗi cần gắn với ảnh hưởng đến lựa chọn/rubric. Một phản ví dụ bác được tuyên bố phổ quát nhưng không chứng minh toàn bộ phương án khác tối ưu. Không bác toàn bộ phiếu vì một ý sai; không nhận toàn bộ phiếu vì nhiều agent đồng ý. Không quy kết động cơ, dùng nhãn “vu khống”/“bịa đặt” hay đánh giá năng lực model thay cho kiểm nội dung. Khi nguồn không đủ, nói chưa kiểm được.

Kết thúc phân xử bằng các ý còn đúng, bị bác và chưa giải quyết; không suy việc bác một lỗi thành bác cả phiếu. Tách nhãn động cơ của bất kỳ bên nào khỏi mệnh đề cần kiểm. Ý kiến người dùng không được coi là chứng cứ, nhưng skill không ghi đè chỉ thị hiện hành của họ.

## 4. Thoát vòng sửa không tiến bộ

Trước khi tiếp tục hoặc tạo phiên bản mới, đọc fix-log/CHANGELOG hoặc checkpoint gần nhất của chuỗi. Giữ bản tốt nhất, số vòng thực chất đã dùng, quyền vòng thêm, nút thắt còn mở và phép kiểm kế tiếp trong bản bàn giao hiện có. Nếu thiếu số vòng, ghi chưa xác định và tìm hồ sơ liên quan; không đoán bằng số phiên bản, không tự đặt lại về 0. Sửa chính tả nhỏ không phải vòng cải thiện nội dung; file đã khóa thay đổi vẫn cần manifest mới theo quy trình dự án.

Trước phép tìm kiếm/tính toán dài, đo một mẫu nhỏ và ước lượng tổng thời gian. Nếu không vừa ngân sách, thu hẹp miền hoặc đổi cách tính trước chạy; nếu chạy dài, ghi ngay kết quả tạm có ích và giới hạn vào hồ sơ làm việc hiện có. Không tạo bộ file khung rỗng chỉ để chứng tỏ tiến độ.

Nếu hai vòng sửa liên tiếp không đóng được vấn đề trọng yếu hoặc có cùng lỗi quay lại, dừng vá văn bản. Kiểm lại mô hình từ đề/dữ liệu gốc, tách phần đã tái lập khỏi phần chỉ kế thừa. Nếu một cách hiểu có thể đảo thứ hạng, tính các phương án còn khả thi dưới cùng cách hiểu; thêm disclaimer không thay được phép so còn thiếu. Chưa tính được thì hạ mức cam kết và nêu chính xác quyết định nào bị chặn.

Khi được phép dùng reviewer/solver riêng, giao một lần xây lại hoặc kiểm phản ví dụ trong ngữ cảnh mới: cùng đề, dữ liệu, công cụ, giới hạn, ngân sách và rubric, không đưa bài cũ/điểm kỳ vọng trước lần giải đầu. Agent chính tự làm được phần kiểm mà không cần dispatch. Sau đó mới so với mốc. Trần vòng của dự án tính xuyên chat, đổi tên phiên bản và client; đổi phiên không tự đặt lại trần. Nếu người dùng đã chỉ định vòng thêm, thực hiện phạm vi đó và ghi quyền đã cấp.

## 5. Chọn bản và dừng

So hai bản trên cùng input, kỳ, đơn vị, mẫu số, quy tắc khả thi và tập file được chấm. Tách hai câu hỏi: phương án nào tốt hơn về quyết định và tài liệu nào giải thích tốt hơn. So gói bản địa chỉ có giá trị mô tả khi đầu vào khác nhau.

Chỉ giữ thay đổi có lợi đã chỉ ra hoặc cần sửa lỗi xác minh; không tăng phụ lục chỉ để trông đầy đủ. Không hứa điểm mục tiêu. Dừng khi đạt yêu cầu đã giao, hết trần hoặc phép kiểm tiếp theo không giải quyết được ẩn số quyết định. Bàn giao bản tốt nhất, bằng chứng, giới hạn và bước có thể phân xử tiếp. Báo thời gian/token thực đo nếu có; nếu không có telemetry thì ghi chưa đo, không suy từ số phiên.

Một lần thắng cho thấy ứng viên/luồng đó hiệu quả trong ca đã quan sát. Chỉ khuyến nghị đổi mặc định model sau so sánh đại diện có kiểm soát; không suy từ tên model tự khai trong transcript.
