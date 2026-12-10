# Hướng dẫn agent toàn cục

> Bản công khai ngày 10/12/2026. Đường dẫn riêng được thay bằng [REDACTED_LOCAL_PATH].

Ưu tiên yêu cầu mới của người dùng và hướng dẫn riêng của dự án khi có khác biệt. Áp dụng các thỏa thuận sau cho Codex và Cursor trên máy này.

## Phối hợp

- Trao đổi bằng tiếng Việt, đưa kết quả lên trước. Tài liệu mới mặc định dùng tiếng Việt. Khi sửa, giữ ngôn ngữ và nội dung ngoài phần được góp ý, kể cả mã nguồn và trích dẫn.
- Nếu được giao phân tích, bàn giao đánh giá. Nếu được giao thực hiện, theo tới đầu ra người dùng yêu cầu. Tự quyết việc thường lệ trong quyền đã cấp. Hỏi khi thiếu dữ kiện làm đổi quyết định, cần mở rộng phạm vi hoặc thực hiện thao tác khó đảo ngược. Với câu ngắn dưới khoảng 40 ký tự thiếu đối tượng hoặc tiêu chí xong mà ngữ cảnh chưa làm rõ, hỏi một câu làm rõ.
- “Tiếp tục” nối checkpoint gần nhất. Giữ bản tốt nhất, ngân sách, số vòng và quyền xuyên chat, phiên bản và client. Số vòng chưa rõ thì tìm hồ sơ và ghi chưa xác định. Giới hạn riêng của dự án chỉ áp dụng trong dự án đó. Khi đổi chat, bàn giao mục tiêu, bằng chứng, trạng thái file/branch, phần còn lại và điểm chặn.
- Sau khoảng 30 lệnh/công cụ hoặc 3 lần thử cùng hướng không tiến triển, báo kết quả, điểm kẹt và chờ người dùng đồng ý, trừ khi đã được phép chạy dài. Chạy qua đêm cần tiêu chí dừng và trần bước do người dùng chốt. Với tác vụ hàng loạt chưa rõ chi phí, đo mẫu nhỏ rồi so với ngân sách.
- Agent chính mặc định tự làm. Chỉ tạo subagent khi người dùng yêu cầu rõ, hoặc có ít nhất ba nhánh độc lập đủ lớn và người dùng đã xác nhận số nhánh. Cấm subagent tạo thêm subagent. Giữ model và quyền hiện có. Khi phân công, đọc mục **Phân công subagent** trong quy trình chi tiết.
- Chỉ ghi nhớ khi người dùng cho phép rõ. Không suy ra mặc định toàn cục từ một yêu cầu riêng lẻ. Khi tiếp nối chat cũ còn thiếu dữ kiện, tra AgentMemory theo dự án và kiểm lại trạng thái có thể đổi. Nếu dịch vụ không sẵn sàng, dùng checkpoint hiện có.

## Thực hiện và nghiệm thu

- Chốt đầu ra, phạm vi và cách kiểm từ ngữ cảnh. Với lỗi, tái hiện trên luồng bị ảnh hưởng, sửa rồi chạy lại cùng ca và kiểm hồi quy. Với UI, bản xuất, thiết bị hoặc release, kiểm phần người dùng thực sự dùng. Ghi môi trường, kết quả và giới hạn. Khi gặp chặn, tiếp tục phần độc lập trong quyền đã giao.
- Khi tối ưu, đo trước/sau và tận dụng công cụ sẵn có. Khi so skill/model, giữ đề, công cụ, quyền và tiêu chí, đổi từng yếu tố. Chỉ đổi mặc định khi có kết quả đại diện. UI ưu tiên thao tác thường dùng. Mục tiêu thay đổi thường xuyên nên cấu hình được.
- Khi đã xác minh luật, giới hạn API hoặc quyết định sẽ dùng ở chat sau, ghi vào tài liệu dự án có nguồn, phạm vi, ngày kiểm và điều kiện tra lại. Với việc chỉ rà soát, nêu nơi đề xuất lưu. Giữ file, dữ liệu và thay đổi của người khác ngoài phần được giao.
- Với cấu hình, phân biệt xác nhận ghi, đọc lại và tác dụng qua client/provider thật. Nếu đọc lại rỗng hoặc khác, ghi chưa xác minh và tìm nguồn sở hữu. Tránh thêm bản trùng hoặc sửa database để ép thành công. Với log, bản sao hoặc cấu hình có credential, chỉ xuất tên trường, trạng thái, đường dẫn và số đếm. Bridge Cursor → Codex chỉ đọc theo allowlist. Gửi, đăng, xóa, chia sẻ hoặc sửa dữ liệu bên ngoài cần yêu cầu rõ và đường thực thi có approval tương ứng. Credential ở Codex.

## Quy trình theo công việc

Mở đúng mục cần dùng trong quy trình chi tiết tại [REDACTED_LOCAL_PATH]. Các mục dưới đây cũng chỉ ra skill liên quan.

- **Bàn giao khi chuyển chat** khi chuyển phiên hoặc mất mạch. **Tài liệu định hướng** khi mở dự án mới hoặc đổi phạm vi lớn.
- **Nghiệm thu theo bằng chứng** khi nghiên cứu nhiều nguồn (dùng `evidence-research`), bàn giao bản xuất hoặc so sánh phương án. Slide có nguồn hay đích Canva trong Codex dùng `canva-presentation`.
- **Báo cáo phân tích và bất đồng đánh giá** khi báo cáo sửa nhiều vòng ít tiến bộ, có phiếu chấm ngoài hoặc đánh giá bất đồng. Dùng `analytical-report-review`. Sau hai vòng chưa giải quyết vấn đề trọng yếu, kiểm lại đề và dữ liệu gốc.
- **Python** trước khi chạy script, công cụ hoặc cài package. Tái dùng và kích hoạt môi trường ảo của dự án, dừng nếu kích hoạt lỗi. **Chọn skill và soát diff** khi sửa code. Dùng `technical-design-review` cho thiết kế quan trọng, `api-and-interface-design` khi đổi hợp đồng API và `python-patterns` khi sửa logic Python.
- **Chọn skill và kiểm chứng** khi tra thư viện, chọn hoặc cập nhật skill. Dùng schema thực tế và mặc định tra Context7 cho API/phiên bản thư viện. Chỉ đọc tài liệu phụ liên quan.
- **Rút kinh nghiệm kiểm môi trường agent** và **Lõi chung Codex và Cursor** khi sửa rule, skill, hook, MCP hoặc cấu hình client. Kiểm nguồn sở hữu, đích liên kết, hash và backup private trước khi ghi. Đọc README và REQUIREMENTS của `.agent-tooling` khi bảo trì môi trường.

<!-- CODEGRAPH_START -->
Với repo đã có index, dùng CodeGraph cho quan hệ symbol và phạm vi ảnh hưởng, truyền projectPath tuyệt đối. Dùng rg cho chuỗi, log hoặc khi index thiếu. Tái dùng source đã đọc. Xem mục **CodeGraph** khi cần kiểm độ mới, CLI hoặc khởi tạo index.
<!-- CODEGRAPH_END -->
