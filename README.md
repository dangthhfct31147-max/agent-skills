# Agent Skills

Bộ sưu tập dùng để thực hành và ghi lại cách triển khai kỹ năng cho coding agent, từ nghiên cứu có nguồn đến thẩm định kỹ thuật và điều phối công việc.

Bản công khai ngày 10/12/2026 có 73 gói, gồm 10 skill được trình bày ở bảng bên dưới và 63 gói trong [danh mục lưu trữ](CATALOG.md). Danh mục lưu trữ ghi giấy phép theo từng gói và giữ riêng các biến thể cùng tên.

- [Rule phối hợp với agent](rules/AGENTS.md) mô tả cách giao việc, kiểm chứng kết quả và xử lý thay đổi.
- [ProjectOS](projects/ProjectOS/README.md) minh họa cách AI hỗ trợ quản lý vòng đời dự án. Bộ hồ sơ gồm hướng dẫn, [rule của dự án](projects/ProjectOS/AGENTS.md) và [registry](projects/ProjectOS/PROJECT_REGISTRY.md).

| Skill | Dùng khi |
| --- | --- |
| [Evidence research](skills/evidence-research/SKILL.md) | Đối chiếu nhiều nguồn và kiểm các dữ kiện có thể làm đổi quyết định. |
| [Causal evidence review](skills/causal-evidence-review/SKILL.md) | Đánh giá bằng chứng nhân quả hoặc thiết kế thử nghiệm có nhóm so sánh. |
| [Technical design review](skills/technical-design-review/SKILL.md) | So phương án kiến trúc, kiểm giả định định lượng và xem lại kế hoạch trước khi triển khai. |
| [API and interface design](skills/api-and-interface-design/SKILL.md) | Thiết kế hợp đồng API, tương thích caller và hành vi khi thao tác được thử lại. |
| [Economic decision analysis](skills/economic-decision-analysis/SKILL.md) | So chi phí cơ hội, động cơ và tác động phân bổ của các phương án. |
| [Business strategy planning](skills/business-strategy-planning/SKILL.md) | Chọn khách hàng, kiểm lãi góp và lập kế hoạch thử nghiệm theo giai đoạn. |
| [Industry safety review](skills/industry-safety-review/SKILL.md) | Rà mối nguy, rào chắn, bằng chứng vận hành và điều kiện dừng. |
| [Report writing](skills/report-writing/SKILL.md) | Viết báo cáo khoa học, kỹ thuật hoặc chính sách từ dữ kiện và nguồn có thể kiểm tra. |
| [Analytical report review](skills/analytical-report-review/SKILL.md) | Phân xử nhận xét trái chiều và kiểm các luận điểm ảnh hưởng đến khuyến nghị. |
| [Agent skill maintenance](skills/agent-skill-maintenance/SKILL.md) | Kiểm kê manifest, nhóm trùng và nguồn của các skill đã cài. |

## Cách dùng

1. Mở `SKILL.md` của mục phù hợp để xem khi nào nên dùng, đầu vào và kết quả cần kiểm.
2. Để cài, sao chép cả thư mục của skill vào thư mục skills được client hỗ trợ. Giữ các tệp tham chiếu đi kèm để liên kết tương đối tiếp tục hoạt động.
3. Với Codex, có thể gọi trực tiếp tên skill. Ví dụ `$technical-design-review` cho một kế hoạch đổi kiến trúc. Cấp cho agent các yêu cầu, phương án đang so và bằng chứng cần kiểm.

## Nguồn

Phần lớn nội dung là các quy trình được phát triển cho bộ kỹ năng cá nhân, có dẫn nguồn công khai trong từng mục khi sử dụng nghiên cứu hoặc tài liệu tham khảo. Skill API là bản thích ứng từ Addy Osmani. [Mã nguồn theo đúng commit](https://github.com/addyosmani/agent-skills/tree/eb07f19f52c2669f2364897aaa293e2aaddd7b1c/skills/api-and-interface-design) · [Giấy phép MIT của skill API](skills/api-and-interface-design/LICENSE)

## Phạm vi và dữ liệu đã che

Các gói trong danh mục lưu trữ là bản sao hoặc bản thích ứng của tài liệu có giấy phép đi kèm. Quyền tác giả và giấy phép nằm tại từng gói. Công cụ, dịch vụ và quyền truy cập cần được thiết lập theo hướng dẫn của client trước khi chạy.

Dấu ngoặc vuông như [REDACTED_LOCAL_PATH], [REDACTED_SECRET] và [REDACTED_PRIVATE_PROJECT_RECORD] đánh dấu dữ liệu đã được che. Bản sao đầy đủ gồm 1.056 gói được lưu riêng. Các bản chứa nội dung hạn chế chia sẻ hoặc còn cần xác minh thêm nằm ở kho riêng.
