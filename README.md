# Agent Skills

Bộ 9 skill cho coding agent, phục vụ nghiên cứu có nguồn, thẩm định kỹ thuật, phân tích quyết định và viết báo cáo. Mỗi mục có một `SKILL.md` với tình huống sử dụng, các bước thực hiện và tiêu chí kiểm kết quả. Một số skill kèm tài liệu tham chiếu và ví dụ.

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

## Cách dùng

1. Mở `SKILL.md` của mục phù hợp để xem khi nào nên dùng, đầu vào và kết quả cần kiểm.
2. Để cài, sao chép cả thư mục của skill vào thư mục skills được client hỗ trợ. Giữ các tệp tham chiếu đi kèm để liên kết tương đối tiếp tục hoạt động.
3. Với Codex, có thể gọi trực tiếp tên skill. Ví dụ `$technical-design-review` cho một kế hoạch đổi kiến trúc. Cấp cho agent các yêu cầu, phương án đang so và bằng chứng cần kiểm.

## Nguồn

Phần lớn nội dung là các quy trình được phát triển cho bộ kỹ năng cá nhân, có dẫn nguồn công khai trong từng mục khi sử dụng nghiên cứu hoặc tài liệu tham khảo. Skill API là bản thích ứng từ Addy Osmani. [Mã nguồn theo đúng commit](https://github.com/addyosmani/agent-skills/tree/eb07f19f52c2669f2364897aaa293e2aaddd7b1c/skills/api-and-interface-design) · [Giấy phép MIT của skill API](skills/api-and-interface-design/LICENSE)
