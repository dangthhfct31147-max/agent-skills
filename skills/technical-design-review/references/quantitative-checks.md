# Kiểm định lượng cho thiết kế kỹ thuật

Đọc khi số liệu về tải, độ trễ, dung lượng hoặc chi phí có thể đổi phương án. Chọn các đại lượng liên quan; không biến mọi mục thành yêu cầu cho mọi dự án.

## Hồ sơ tính có thể kiểm lại

Với từng số quyết định, giữ: vị trí dùng trong kế hoạch → input và nguồn → đơn vị/kỳ/phạm vi → công thức → lệnh thực sự chạy và kết quả → giả định/giới hạn. Có thể dùng một bảng nhỏ hoặc JSON/CSV cùng script trong scratch. Số trong văn xuôi và bảng phải cùng cơ sở tính.

Input có thể là đo thực tế, dữ kiện do người dùng cấp, giới hạn được tài liệu hóa hoặc giả định. Ghi nhãn tương ứng; giá trị chưa biết giữ thành biến hoặc khoảng. Độ chính xác của kết quả phù hợp độ chắc chắn của input. Với công cụ cần môi trường riêng, dùng môi trường dự án đã cấu hình.

Kiểm đơn vị, đổi đơn vị, dấu, mẫu số, khoảng thời gian và phạm vi trước khi tính. Phân biệt trung bình/đỉnh, logical/physical, request/job/message, byte/bit, decimal/binary và client/server khi chúng ảnh hưởng kết quả. Mỗi bảng so phương án dùng cùng định nghĩa.

## Chọn phép tính theo quyết định

| Vấn đề | Phép kiểm có ích | Điểm cần làm rõ |
| --- | --- | --- |
| Tải request/job | Số tác nhân × tần suất × số thao tác; baseline, peak và retry amplification | Người dùng hoạt động so với đăng ký; burst/synchronization; request phát sinh ở tầng nào |
| Đồng thời/queue | Sức phục vụ, thời gian chiếm tài nguyên, queue growth và backlog recovery | `L = λW` chỉ mô tả trung bình trong điều kiện ổn định, cùng ranh giới và đơn vị; không chứng minh p95 hoặc chịu burst |
| Độ trễ | Critical path và ngân sách cho network, queue, xử lý, provider; đo luồng đầu cuối khi có thể | Các bước tuần tự so với song song; warm/cold/cache; tổng các p95 thành phần không tự là p95 đầu cuối |
| Lưu trữ | Tốc độ tạo dữ liệu × retention, rồi xét metadata/index/replica/backup và tăng trưởng | Dữ liệu trước/sau nén, vùng giữ bản sao, TTL/xóa thực tế, migration tạm thời |
| Băng thông | Payload × tần suất × số người nhận, theo đúng chiều truyền và kỳ | Fan-out, retransmit, overhead, upload/download; giới hạn và tính phí ở ranh giới nào |
| CPU | Throughput × CPU-time mỗi job cho nhu cầu core trung bình; chia mức sử dụng mục tiêu khi dự trù headroom | Dùng CPU-time đã đo, tách thời gian chờ I/O và elapsed time; đo burst, tranh chấp và giới hạn song song |
| RAM/kết nối | Tài nguyên mỗi job × số job đồng thời, cộng phần nền và tài nguyên dùng chung | Payload cực trị, buffer/cache, per-process so với toàn máy; tránh tính trùng cache chung; quota chưa chứng minh năng lực thực |
| Chi phí | Usage có đơn vị × đơn giá/tiers theo kỳ, cộng phần cố định và thành phần vận hành áp dụng | Theo region/date/currency; free quota, minimum, egress, storage, request, thuế/tài trợ khi thuộc phạm vi |

Phép tính cho biết hệ quả của mô hình đã chọn. Đối chiếu mô hình với luồng thực tế: batching/cache làm thay đổi số lượt; fan-out/retry có thể khuếch đại; queue chỉ dời thời điểm nếu lượng đến bền vững vượt sức phục vụ.

## Kịch bản và ngưỡng đổi lựa chọn

Chọn kịch bản cơ sở và trạng thái xấu hợp lý dựa trên cơ chế. Xét cú sốc kết hợp khi các biến liên quan nhau; không gán xác suất từ số lượng kịch bản. Nếu chưa có giá hoặc hệ số đo được, trả công thức/khoảng và chỉ rõ dữ liệu cần thu.

Tính ngược ngưỡng vi phạm ràng buộc hoặc làm phương án khác tốt hơn. Nêu biến thay đổi, biến giữ nguyên và cơ sở tính; phân biệt phần trăm tương đối với điểm phần trăm. Kiểm lại phương án gần ngưỡng bằng input hoặc phép tính độc lập khi sai số có thể đảo quyết định.

## Kiểm độc lập và diễn giải

Tự lập ít nhất một phép tính quyết định từ yêu cầu và dữ liệu gốc, rồi mới so model tác giả. Chọn thêm boundary/counterexample phù hợp: tải bằng 0, giới hạn quota, burst, timeout/retry hoặc retention cực trị. Dùng công thức khác, trường hợp nhỏ tính trực tiếp hay kiểm ràng buộc từ đầu ra; import cùng helper không tạo phép kiểm độc lập.

Giữ đầu ra lệnh và phạm vi thực thi. `exit 0` xác nhận chương trình chạy thành công theo check của nó; đánh giá số và mô hình vẫn cần thực hiện. Các con số tính từ giả định là dự báo có điều kiện, không phải benchmark. Nêu hệ số nào cần đo trên provider hoặc thiết bị đích trước khi cam kết phụ thuộc.
