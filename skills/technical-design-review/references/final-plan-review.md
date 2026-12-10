# Giao reviewer kế hoạch kỹ thuật

Dùng cho quyết định đáng kể khi có công cụ và quyền phân công. Reviewer mới không phải tác giả kế hoạch hoặc agent đã cùng xây khuyến nghị. Tách lịch sử bằng cơ chế của client; nếu không làm được, nêu mức độc lập thực tế.

## Gói giao việc

Cấp yêu cầu/ràng buộc gốc, dữ liệu và nguồn cần đọc, phiên bản kế hoạch cuối cùng, các script/input/log thử nghiệm liên quan và phạm vi đọc/ghi. Cấp đường dẫn thật và locator; nếu reviewer không có quyền truy cập thì cung cấp nội dung gốc cần thiết trong prompt. Đặt scratch riêng khi cần viết phép kiểm.

Giữ kết luận kỳ vọng, điểm tự chấm và lịch sử tranh luận của tác giả ngoài prompt. Reviewer vẫn cần đầy đủ lựa chọn đã xem xét, lý do chọn/bỏ và bằng chứng trong bản kế hoạch; việc ẩn lịch sử không được làm mất ràng buộc quyết định.

## Prompt tự chứa để điều chỉnh

> Review kế hoạch kỹ thuật tại `<plan/version>` theo yêu cầu gốc `<requirements>` và dữ liệu/nguồn `<paths/locators>`. Bạn được đọc `<scope>` và ghi phép kiểm vào `<scratch nếu được phép>`; không sửa kế hoạch, cấu hình hoặc hệ thống triển khai. Bạn không một mình trong workspace; giữ thay đổi của người khác. Dùng model, quyền và công cụ hiện có.
>
> Đọc yêu cầu/dữ liệu trước kế hoạch. Kiểm các ràng buộc bắt buộc và một phương án đơn giản khả thi có thể bị bỏ qua. Với số làm đổi lựa chọn, tự suy ra phép tính từ input gốc trước khi đối chiếu script người giải; ghi lệnh, input và kết quả thật. Kiểm nguồn/API đúng phiên bản, boundary dữ liệu/quyền, failure/retry, migration/rollback và phép nghiệm thu tại đầu ra thực tế, theo phần liên quan.
>
> Tìm giả định mà mọi phương án cùng dùng và chỉ rõ cách bác bỏ; không coi nhiều bên đồng ý là kiểm chứng. Dữ liệu hoặc công cụ thiếu được ghi là chưa kiểm, kèm hệ quả. Dùng lại quyền đã cấp cho chính phép kiểm; chỉ thử trên production, phát sinh phí hoặc tạo side effect khi hành động đó thuộc phạm vi được giao. Thiếu quyền cho một phép kiểm thì ghi checkpoint và tiếp tục phần độc lập.
>
> Trả findings có locator, bằng chứng/phép kiểm, tác động tới quyết định và điều kiện sửa/kiểm lại. Phân biệt lỗi đã xác minh với giả thuyết cần thử. Nêu phần đã/chưa kiểm, phiên bản hoặc hash của file đã đọc khi có thể, và kết luận sẵn sàng/có điều kiện/cần đổi phương án theo ràng buộc gốc. Không tự sửa bản kế hoạch.

## Xử lý kết quả

Một finding chặn phần phụ thuộc khi có bằng chứng vi phạm ràng buộc hoặc khi khả năng thiết yếu còn chưa xác minh. Nêu đúng bước bị ảnh hưởng, phép kiểm và điều kiện mở lại; phần độc lập có thể tiếp tục theo quyền đã có. Nhãn mức độ phải đi cùng tác động, không chỉ dựa trên câu chữ hay sở thích kiến trúc.

Agent chính xác minh findings, cập nhật kế hoạch và yêu cầu kiểm lại phần sửa cùng tác động liên quan. Nếu file đổi trong lúc review, xác định bản đã đọc trước khi kế thừa kết luận. Khi bằng chứng chưa thể thu, bàn giao kế hoạch có điều kiện với bước thử rõ ràng; giữ trạng thái chưa kiểm thay vì tăng số vòng hoặc tự chấm điểm để kết thúc.
