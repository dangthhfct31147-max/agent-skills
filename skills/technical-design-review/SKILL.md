---
name: technical-design-review
description: Thẩm định kế hoạch kỹ thuật cho dự án mới, lựa chọn kiến trúc hoặc thay đổi nhiều hệ thống có rủi ro; kiểm phương án, số liệu và giả định trước khi code. Sửa nhỏ dùng kiểm tra gọn.
---

# Thẩm định thiết kế kỹ thuật

Đưa ra phương án có thể triển khai, với bằng chứng cho những giả định làm đổi lựa chọn. Dùng cho lập kế hoạch ban đầu, đổi kiến trúc và review kế hoạch; yêu cầu chỉ lập kế hoạch giữ nguyên phạm vi đó.

## Chọn độ sâu

- **Sửa nhỏ, dễ đảo ngược, thiết kế đã rõ:** kiểm yêu cầu, ranh giới bị ảnh hưởng và ca nghiệm thu; dùng quy trình sửa code hiện có. Chỉ mở nhánh dưới đây khi xuất hiện quyết định mới có ảnh hưởng đáng kể.
- **Quyết định đáng kể:** đi qua các mục áp dụng bên dưới. Đào sâu những yếu tố có thể loại phương án hoặc đảo khuyến nghị; ghi lý do cho phần không áp dụng. Dùng tài liệu dự án đang có, chỉ tạo hồ sơ riêng khi giúp triển khai hoặc kiểm lại.

## 1. Chốt câu hỏi và môi trường

Đọc hướng dẫn dự án, README, yêu cầu, kiến trúc và ADR liên quan. Với codebase hiện có, dùng code search/CodeGraph theo câu hỏi và kiểm ranh giới thực thi; tài liệu chưa khớp code cần được ghi rõ.

Chốt người dùng và luồng dùng thật, kết quả quan sát được, phạm vi, ràng buộc bắt buộc và điều kiện nghiệm thu. Nêu thiết bị/client, môi trường triển khai, provider và phiên bản có ảnh hưởng. Phân biệt điều kiện bắt buộc với mục tiêu đánh đổi.

Ghi riêng dữ kiện đã xác minh, giả định và dữ kiện còn thiếu. Dùng lại thông tin và quyền đã cấp; chỉ hỏi khi thiếu dữ kiện thật sự ảnh hưởng quyết định mà không thể kiểm từ nguồn sẵn có.

**Đạt bước này:** mỗi yêu cầu quan trọng có môi trường và cách quan sát đạt/trượt; các ẩn số có thể đổi lựa chọn được chỉ ra.

## 2. So phương án khả thi

Đưa phương án giữ/tận dụng hệ thống hiện có làm mốc khi phù hợp, cùng lựa chọn thực tế khác. So trên cùng tải, dữ liệu, thời hạn và phạm vi. Nếu chỉ một phương án còn khả thi, nêu ràng buộc đã loại các lựa chọn khác.

Với mỗi phương án còn lại, ghi ranh giới module/dữ liệu, dependencies, vận hành, chi phí thay đổi và đánh đổi ảnh hưởng quyết định. Phân biệt giải pháp đủ dùng hiện tại với đường mở rộng có điều kiện; đặt ngưỡng cần đổi phương án thay vì thiết kế trước mọi quy mô tương lai.

Tái dùng phần phân tích ranh giới/module của `improve-codebase-architecture` và `api-and-interface-design` khi đổi contract. Tra skill thực sự có trong client; giữ quy ước và API của dự án. Chỉ mở phiên phỏng vấn/chọn thiết kế khi người dùng yêu cầu hoặc còn lựa chọn ảnh hưởng đáng kể chưa thể quyết định từ phạm vi đã giao.

## 3. Kiểm nguồn và hợp đồng nền tảng

Với khả năng API, giới hạn provider hoặc hành vi thư viện làm nền cho thiết kế, dùng Context7 nếu có, rồi đối chiếu tài liệu chính thức đúng phiên bản khi chi tiết còn chưa rõ. Dùng schema tool thực tế; khi thiếu công cụ, đọc nguồn chính thức hoặc code/version cục bộ được phép và ghi giới hạn.

Ghi nguồn kèm locator, phiên bản/ngày, phạm vi áp dụng và phần thực sự đã đọc. Tách công bố hỗ trợ, cấu hình hợp lệ và hành vi đã chạy. Tra bằng `evidence-research` khi phải đối chiếu nhiều nguồn; lỗi truy cập chỉ chứng minh phần đó chưa kiểm.

**Đạt bước này:** khả năng bắt buộc có bằng chứng đúng phiên bản hoặc được đưa thành giả định cần thử; không dùng tên tính năng hay config parse được thay bằng chứng thực thi.

## 4. Tính và thử giả định quyết định

Khi tải, độ trễ, dữ liệu hoặc chi phí ảnh hưởng lựa chọn, đọc [kiểm định lượng](references/quantitative-checks.md). Tính các số quyết định bằng công cụ thực thi sẵn có; giữ input, công thức, đơn vị, lệnh và kết quả để kiểm lại. So cả trạng thái bình thường lẫn tình huống xấu hợp lý; nêu phần phụ thuộc giả định.

Với giả định còn thiếu có thể làm phương án không đáp ứng yêu cầu, thiết kế một thử nghiệm nhỏ: giả thuyết, môi trường, dữ liệu, ngưỡng đạt/trượt và hành động theo kết quả. Chạy trong quyền và tài nguyên hiện có nếu phạm vi cho phép. Thử nghiệm có side effect ngoài phạm vi hoặc chi phí mới cần quyền cho chính hành động đó; tiếp tục phần độc lập được phép.

Ghi rõ bằng chứng ở mức tính toán, fixture/mock, sandbox hay client/provider/thiết bị thật. Thử nghiệm phải chạm đúng đầu ra lớp kế tiếp nhận; test giả lập không xác nhận tác dụng thật của provider. Nếu chưa thể chạy, ghi phép thử đang chờ và hệ quả đối với lựa chọn.

**Đạt bước này:** số quyết định có phép tính đã chạy; giả định trọng yếu có kết quả thử hoặc phương án được ghi có điều kiện và chỉ rõ bước kiểm trước cam kết phụ thuộc.

## 5. Kiểm đường triển khai và thất bại

Theo ranh giới thực sự thay đổi, kiểm các yếu tố áp dụng:

- Auth/quyền, dữ liệu nhạy cảm, tenant và vị trí giữ secret; dựa trên exposure và quyền hiện có.
- Invariant dữ liệu, cạnh tranh/transaction, retry/idempotency, timeout với kết quả chưa biết, mất kết nối và đồng bộ lại.
- Mất dependency, giới hạn tải, backpressure, degraded mode và khả năng quan sát lỗi qua log/metric có chủ đích.
- Tương thích caller, migration/backfill, backup và phục hồi, rollout/rollback cùng giới hạn khi dữ liệu đã biến đổi.

Chọn lát triển khai đầu tiên chứng minh luồng xuyên lớp quan trọng. Ghi phụ thuộc, tiêu chí đạt, môi trường nghiệm thu, điều kiện dừng và cách kiểm trên bản người dùng thực sự dùng. Tách phần làm ngay khỏi phần cần đủ bằng chứng; dùng mốc theo đầu ra thay vì bịa thời lượng chính xác.

Các mục này là kiểm thiết kế trong phạm vi. Nếu cần báo cáo bảo mật chuyên biệt, dùng skill tương ứng khi đúng điều kiện kích hoạt và quyền; giữ giới hạn ngôn ngữ/tool của skill đó.

## 6. Phản biện chính kế hoạch cuối

Với quyết định đáng kể, khi có công cụ và quyền phân công, dùng reviewer mới, tách khỏi lịch sử tác giả. Đọc [giao reviewer](references/final-plan-review.md) và gửi prompt tự chứa với yêu cầu gốc, nguồn/dữ liệu cần thiết và phiên bản kế hoạch cần kiểm.

Reviewer kiểm khả thi, phương án bị bỏ qua, nguồn, phép tính, giả định chung và ca thất bại; tự suy ra phép kiểm quyết định từ dữ liệu gốc. Chạy lại model của tác giả chỉ chứng minh tái lập. Reviewer không nhận verdict mong muốn hay chỉ bản tóm tắt do tác giả chọn.

Không có công cụ hoặc quyền tách reviewer thì tự rà theo cùng tiêu chí và ghi **chưa review độc lập**. Giữ model, reasoning, quyền và provider hiện có. Số reviewer hay sự đồng ý không thay bằng chứng.

Sửa theo finding đã xác minh và kiểm lại phần thay đổi cùng ảnh hưởng liên quan. Kết quả review gắn với phiên bản/file đã đọc; kế hoạch đổi phải kiểm lại phần ảnh hưởng trước khi kế thừa kết luận.

## Bàn giao và điều kiện tiến tiếp

Trả khuyến nghị cùng lý do, so sánh phương án, bằng chứng/giả định, các phép tính và thử nghiệm đã/chưa chạy, kế hoạch triển khai/nghiệm thu, findings còn mở. Bảng hoặc file phụ chỉ cần khi giúp truy nguyên; tránh sao chép cùng kết luận vào nhiều tài liệu.

- **Sẵn sàng:** ràng buộc của phạm vi triển khai đã có bằng chứng đủ; không còn finding có thể làm thất bại phần đó.
- **Có điều kiện:** nêu đúng giả định/finding còn mở, phép kiểm, ngưỡng quyết định và bước bị phụ thuộc. Có thể tiến thử nghiệm hoặc phần triển khai độc lập đã được giao.
- **Cần đổi phương án:** bằng chứng cho thấy vi phạm ràng buộc; đề xuất lựa chọn khả thi hơn và phép kiểm còn thiếu.

Không chốt tính khả thi bằng điểm tự chấm. Phân biệt hoàn tất bản kế hoạch, được phép triển khai và đã nghiệm thu hệ thống; khi người dùng đã giao thực hiện, tiếp tục phần đã đủ điều kiện trong phạm vi đó.
