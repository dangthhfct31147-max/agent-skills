# ProjectOS

> Bản công khai tháng 12/2026. Nội dung trong dấu ngoặc vuông đánh dấu dữ kiện đã được che trong bản lưu này.

ProjectOS là không gian để người dùng và AI cùng đọc tài liệu, hướng dẫn và theo dõi các dự án cá nhân. Đây không phải hệ thống agent tự vận hành.

## Bắt đầu một phiên

1. AI đọc `AGENTS.md` và `PROJECT_REGISTRY.md` trước khi tư vấn.
2. Người dùng nêu dự án hoặc vấn đề muốn trao đổi.
3. AI đọc các tài liệu liên quan có thể truy cập, tóm tắt điều đã biết và phân biệt thông tin còn thiếu.
4. Hai bên cùng xem xét tình trạng, lựa chọn và bước tiếp theo nếu cần.
5. Khi người dùng yêu cầu ghi nhận, AI cập nhật hồ sơ hiện có và nêu rõ nội dung đã thay đổi.

Không cần mở lại một dự án chỉ để xem tài liệu hoặc trao đổi về nó.

## Các file nền tảng

- `AGENTS.md`: quy tắc cho AI đồng hành.
- `PROJECT_REGISTRY.md`: danh mục dự án và trạng thái được người dùng xác nhận.

Chỉ tạo hồ sơ, template hoặc thư mục bổ sung khi có nhu cầu thực tế. Không dựng trước hạ tầng Cloudflare, API, multi-agent hay dashboard.

## Quy trình vòng đời dự án

Các bước dưới đây được thực hiện cùng người dùng trong phiên làm việc. Đọc và phân tích trong phạm vi yêu cầu không cần hỏi lại; chỉ hỏi khi thiếu thông tin ảnh hưởng đến quyết định hoặc cần quyền truy cập mới. Cập nhật hồ sơ khi được yêu cầu hoặc đã được cho phép trong nhiệm vụ hiện tại. Các quyết định bắt đầu, tiếp tục, tạm dừng và kết thúc dự án vẫn do người dùng xác nhận.

### 1. Truy tìm dự án bị quên hoặc nằm rải rác

**Khi dùng:** người dùng muốn kiểm kê, tìm lại dự án hoặc làm rõ tài liệu chưa thuộc hồ sơ nào.

1. Đọc registry và danh mục nguồn đã biết. Xác định phạm vi được phép tìm: workspace, thư mục người dùng chỉ định, Drive, repository, ghi chú hoặc lịch sử trao đổi có thể truy cập. Không mặc định được quét toàn bộ máy hoặc tài khoản.
2. Kiểm tra công cụ và quyền truy cập thực tế. Ghi nguồn đọc được, nguồn không truy cập được và giới hạn tìm kiếm; chỉ hỏi thêm đường dẫn hoặc quyền còn thiếu sau khi đã kiểm tra nguồn hiện có.
3. Tìm theo tên, tên cũ, cách viết khác, sản phẩm, cuộc thi, thành viên, mốc thời gian và liên kết chéo. Mở tài liệu phù hợp để kiểm tra ngữ cảnh, không kết luận chỉ từ tên thư mục.
4. Lập danh sách ứng viên: tên tạm, dấu vết nguồn, mục tiêu có thể có, tên khác, liên hệ với dự án đã biết và câu hỏi chưa rõ. Một ý tưởng, tài liệu tham khảo hoặc bản sao chưa đủ chứng minh có một dự án riêng.
5. Đối chiếu ứng viên với registry. Không tự gộp các dự án có tên giống nhau hoặc tách những tên khác nhau thành nhiều dự án; trình bày bằng chứng khi chưa chắc.
6. Cùng người dùng xác nhận ứng viên nào là dự án, tên sử dụng và trạng thái. Sau đó mới đăng ký hoặc cập nhật mục hiện có khi được phép. Ứng viên chưa xác nhận phải được tách rõ khỏi danh mục dự án đã xác nhận.

**Kết quả tối thiểu:** phạm vi đã tìm, nguồn và truy vấn chính, ứng viên kèm bằng chứng, khả năng trùng lặp, phần chưa tìm được và quyết định cần người dùng xác nhận. Không tuyên bố tìm hết dự án khi còn nguồn chưa kiểm tra. Với dự án hiện tại mới tìm thấy, giữ xác nhận chung PAUSED nếu người dùng chưa xác nhận thay đổi; không suy diễn trạng thái lịch sử của dự án chỉ từ tài liệu cũ.

### 2. Bắt đầu dự án mới hoặc tiếp tục dự án cũ

**Khi dùng:** người dùng muốn chuẩn bị hoặc thực sự bắt đầu/tiếp tục một dự án. Việc đọc hồ sơ, nghiên cứu hay trao đổi đơn thuần không kích hoạt quy trình chuyển trạng thái.

1. Kiểm tra dự án đã tồn tại chưa; với dự án cũ, đọc điểm dừng, quyết định và tài liệu gần nhất trước khi đề xuất làm lại.
2. Chốt vấn đề cần giải quyết, mục tiêu, sản phẩm đầu ra, phạm vi ngoài dự án và tiêu chí hoàn thành có thể kiểm tra.
3. Kiểm tra tài liệu và kết quả còn dùng được. Tách bằng chứng thực tế khỏi ý tưởng, giả định và thông tin lỗi thời.
4. Làm rõ người phụ trách, nguồn lực, thời gian, ngân sách, phụ thuộc và rủi ro quan trọng. Deadline chỉ ghi khi có nguồn hoặc do người dùng chốt; không biết thì ghi chưa xác định.
5. Đề xuất kế hoạch nhỏ nhất phù hợp: cột mốc gần nhất và một next action có hành động, đầu ra mong đợi, người thực hiện và thời lượng ước tính nếu có cơ sở. Không ép ước lượng không có căn cứ.
6. Cùng người dùng xác nhận bắt đầu ở PLANNING hay ACTIVE. Nếu đã có hai dự án ACTIVE, nêu xung đột và để người dùng quyết định; không tự hạ trạng thái dự án khác.
7. Khi được phép ghi nhận, cập nhật mục dự án hiện có với quyết định, nguồn, next action và lịch sử thay đổi. Chỉ tạo hồ sơ riêng khi có đủ nhu cầu, tránh sao chép trạng thái sang nhiều nơi.

**Điều kiện chuyển bước:** mục tiêu và tiêu chí hoàn thành đủ rõ, trở ngại quan trọng được nêu, người dùng xác nhận trạng thái; ACTIVE phải có next action cụ thể. Nếu chưa đủ, trình bày phần cần làm rõ và giữ trạng thái hiện tại.

### 3. Duy trì và review trong phiên

**Khi dùng:** người dùng yêu cầu kiểm tra tiến độ hoặc cùng làm việc với dự án. ACTIVE được review theo bước tiếp theo; MAINTENANCE được review theo nhu cầu duy trì đã thỏa thuận. PAUSED chỉ được review khi người dùng muốn.

1. Đọc trạng thái, kế hoạch, next action và lần cập nhật có ý nghĩa gần nhất.
2. So sánh kế hoạch với bằng chứng mới: việc hoàn thành, đang làm, chưa làm và phần chưa xác minh. Việc AI sửa hồ sơ không tự được tính là tiến triển sản phẩm.
3. Kiểm tra deadline có nguồn, rủi ro, phụ thuộc, tài liệu lỗi thời và phản hồi chưa xử lý. Với ACTIVE không có cập nhật có ý nghĩa từ 7 ngày trở lên, nêu dấu hiệu cần kiểm tra trong phiên; không kết luận thất bại. Thiếu mốc thời gian thì ghi không đủ dữ liệu. Không áp dụng quy tắc này cho PAUSED.
4. Nếu có deadline đã xác nhận, xác định mốc chuẩn bị 30/14/7/3/1 ngày phù hợp tại thời điểm review và đề xuất checklist cần thiết. Nếu đã bỏ lỡ mốc, tập trung phần còn hữu ích; không tạo hàng loạt nhắc bù hoặc thông báo nền.
5. Sau cột mốc hoặc vòng thi, tổng hợp kết quả và feedback có nguồn, rồi đề xuất mục tiêu giai đoạn tiếp theo. Không tự tạo thành tích, deadline hoặc tự chuyển dự án sang ACTIVE.
6. Cùng người dùng điều chỉnh kế hoạch và chốt next action cho ACTIVE. Nếu có trở ngại hoặc thay đổi ưu tiên, đề xuất BLOCKED, MAINTENANCE, PAUSED hoặc kết thúc để người dùng quyết định.
7. Khi được phép, cập nhật hồ sơ hiện hành và lịch sử: ngày, bằng chứng, thay đổi, quyết định và bước tiếp theo. Tách đề xuất khỏi việc đã thực hiện.

**Kết quả tối thiểu:** trạng thái theo bằng chứng, thay đổi so với lần trước, điểm chưa rõ, rủi ro cần quyết định và bước tiếp theo đã chốt hoặc đang chờ xác nhận. Review tuần là hoạt động có thể yêu cầu trong phiên, chưa có lịch chạy tự động.

### 4. Tạm dừng và khôi phục

**Khi dùng:** người dùng muốn tạm dừng hoặc quay lại dự án. Một dự án im lặng lâu ngày không tự động được coi là PAUSED.

1. Khi người dùng xác nhận tạm dừng, ghi điểm dừng: phần đã làm có bằng chứng, việc dang dở, tài liệu/bản sản phẩm quan trọng, quyết định gần nhất và trở ngại còn lại. Lý do là tùy chọn, không ép cung cấp.
2. Ghi thời hạn tạm dừng hoặc vô thời hạn theo xác nhận; không tự đặt ngày trở lại. Điều kiện tiếp tục có thể để chưa xác định.
3. Nêu các nghĩa vụ bên ngoài hoặc chi phí duy trì đã biết để người dùng quyết định xử lý. Ghi rõ việc nào chỉ được đề xuất; không tự hủy lịch, dịch vụ hay cam kết.
4. Giữ tài liệu tại chỗ và chuyển trạng thái sang PAUSED theo quyết định của người dùng khi được phép cập nhật. Không tạo next action thực thi bắt buộc, cảnh báo đình trệ hoặc nhắc quay lại định kỳ.
5. Khi người dùng muốn tiếp tục, đọc điểm dừng, kiểm tra tài liệu/deadline/phụ thuộc còn hiệu lực, sau đó thực hiện quy trình 2. Không tự khôi phục kế hoạch cũ như thể mọi điều kiện vẫn giữ nguyên.

**Kết quả tối thiểu:** điểm dừng có thể đọc lại, tài liệu then chốt, vấn đề còn mở, điều kiện/ngày tiếp tục đã biết hoặc chưa xác định, và trạng thái do người dùng xác nhận. Thiếu thông tin thì ghi thiếu, không bịa để điền đủ checklist.

[REDACTED_PROJECT_STATUS]

### 5. Kết thúc và lưu bài học

**Khi dùng:** người dùng muốn đánh giá hoàn thành hoặc quyết định dừng hẳn dự án.

1. Đọc mục tiêu, tiêu chí hoàn thành và bằng chứng sản phẩm/kết quả. Nếu tiêu chí chưa từng được xác định, nêu rõ và cùng người dùng chốt cách đánh giá; không viết lại mục tiêu để hợp thức hóa kết quả.
2. Phân biệt COMPLETED (hoàn thành mục tiêu được xác nhận), CANCELLED (người dùng quyết định dừng hẳn dù mục tiêu chưa hoàn thành) và PAUSED (còn để ngỏ khả năng tiếp tục). Không suy diễn kết thúc từ thời gian không hoạt động.
3. Liệt kê đầu ra cuối cùng, nguồn xác minh và giới hạn; ghi nhận hạng mục chưa hoàn thành, trách nhiệm bàn giao, nghĩa vụ hoặc nhu cầu duy trì còn tồn tại. Cùng người dùng quyết định cách xử lý, không tự coi chúng đã xong.
4. Tổng hợp bài học theo các mục: bối cảnh, điều hiệu quả, điều chưa hiệu quả, nguyên nhân có bằng chứng hoặc giả thuyết, mẫu có thể tái sử dụng, khuyến nghị tương lai và nguồn. Có thể ghi trong hồ sơ hiện có, không bắt buộc tạo file mới. Không khái quát feedback hay một kết quả đơn lẻ thành quy luật chắc chắn.
5. Cùng người dùng xác nhận quyết định đóng dự án, trạng thái và ngày kết thúc. Nếu chưa xác nhận, giữ trạng thái hiện tại và ghi kết luận là đề xuất.
6. Khi được phép cập nhật, ghi trạng thái, lý do/kết quả, liên kết bản cuối, việc tồn đọng và lịch sử thay đổi. Lưu trữ ở đây nghĩa là bảo toàn hồ sơ và khả năng tìm lại; không mặc định di chuyển, đổi tên hoặc xóa file gốc.
7. Khi xem lại dự án đã đóng, vẫn cho phép đọc và rút kinh nghiệm. Muốn mở lại cần người dùng xác nhận và thực hiện quy trình 2.

**Kết quả tối thiểu:** quyết định kết thúc có xác nhận, kết quả kèm bằng chứng, liên kết đầu ra cuối hoặc ghi rõ chưa có, việc tồn đọng và cách xử lý đã biết, bài học có thể tìm lại. Chưa rõ trách nhiệm còn lại thì nêu rõ giới hạn, không tuyên bố đã đóng mọi nghĩa vụ.

## Mốc trạng thái ban đầu

[REDACTED_PRIVATE_REGISTRY_BASELINE]

## Tài liệu và quyền truy cập

Định hướng lưu trữ: Google Drive giữ tài liệu gốc; GitHub có thể quản lý cấu hình, template và code. Chưa có tích hợp hoặc đồng bộ nào được thiết lập trong workspace này.

AI chỉ đọc được các tài liệu thực sự có quyền và công cụ truy cập trong phiên. Nếu không truy cập được một nguồn, AI phải nói rõ, không giả vờ đã đọc hoặc đã đồng bộ.

Không tự di chuyển, đổi tên, xóa hay ghi đè tài liệu gốc.

## Giới hạn theo dõi

AI hỗ trợ kiểm tra và nhắc việc trong phiên làm việc khi đọc hồ sơ và được yêu cầu. Không có tiến trình theo dõi nền, lịch chạy hay thông báo tự động. Những khả năng đó chỉ được bổ sung nếu người dùng yêu cầu sau này.
