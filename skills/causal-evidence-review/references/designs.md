# Phương pháp và nguồn đọc

Đọc chọn mục liên quan ngày 08/11/2026. Các dòng dưới là điều kiện kiểm, không phải bảo đảm thiết kế hợp lệ.

| Thiết kế | Kiểm gì |
| --- | --- |
| Ngẫu nhiên (RCT/A-B) | Đơn vị ngẫu nhiên và đơn vị phân tích, dữ liệu mất, tiếp nhận sai nhóm, lan truyền, đo đồng nhất. Ưu tiên báo ITT. Nếu ngẫu nhiên theo cụm, dùng sai số phù hợp. |
| Khác biệt trong khác biệt (DiD) | Diễn biến đối chứng hợp lý nếu không can thiệp, tránh cú sốc riêng nhóm, kiểm anticipation/thành phần mẫu. Xu hướng trước tương tự hỗ trợ chứ chưa xác lập giả định. Nếu áp dụng theo nhiều đợt, kiểm phương pháp có xử lý thời điểm và tác động không đồng nhất. |
| Gián đoạn hồi quy (RD) | Quy tắc ngưỡng rõ, không thao túng biến chạy, bối cảnh liên tục quanh ngưỡng, kiểm độ nhạy theo bandwidth. Hiệu ứng cục bộ quanh ngưỡng. |
| Biến công cụ (IV) | Công cụ làm đổi tiếp nhận, có cơ sở cho tính độc lập và loại trừ đường tác động trực tiếp. Diễn giải LATE cần điều kiện đơn điệu và chỉ cho nhóm tuân thủ với công cụ đó. |
| Hồi quy/ghép hoặc so trước–sau | Nêu yếu tố gây nhiễu và độ chồng lấp. Hồi quy quan sát cần giả định nhận diện. So trước–sau đơn nhóm không tự tạo đối chứng. |

- [Angrist và Pischke, Mastering ’Metrics — chương mẫu Randomized Trials](https://assets.press.princeton.edu/chapters/s10363.pdf). Dùng phần nhóm so sánh, sai lệch chọn mẫu và phân công để xác định kết quả đang ước lượng.
- [Esther Duflo, Field Experiments and the Practice of Policy (2019)](https://www.nobelprize.org/uploads/2019/10/duflo-lecture.pdf). Dùng phần về thử nghiệm, thiết kế chính sách và mở rộng để tách câu hỏi tác động khỏi câu hỏi triển khai.
- [Hội đồng giải Khoa học Kinh tế 2021 — Scientific Background](https://www.nobelprize.org/uploads/2021/10/advanced-economicsciencesprize2021.pdf). Dùng phần Card, Angrist và Imbens để nối tự nhiên/thể chế tạo biến thiên với giả định nhân quả và đối tượng nhận tác động.
- [Banerjee, Karlan và Zinman, Six Randomized Evaluations of Microcredit](https://www.povertyactionlab.org/sites/default/files/research-paper/AEJ%20Banerjee%20Intro.pdf). Dùng phần thiết kế và bối cảnh để kiểm khác biệt quần thể, can thiệp và kết quả giữa nhiều nơi.
- [J-PAL, Adapting and Scaling Evidence-Based Programs](https://www.povertyactionlab.org/blog/10-26-20/devils-details-adapting-and-scaling-evidence-based-programs). Dùng điều kiện địa phương và khả năng thực thi để lập danh sách kiểm chứng khi áp dụng ở nơi mới.

Ví dụ tự tạo. Tỷ lệ mua của nhóm thử tăng từ 10% lên 15%, nhóm so sánh từ 9% lên 13%. Phép tính DiD là 1 điểm phần trăm. Cần lý do thuyết phục về diễn biến giả định và sai số trước khi gọi 1 điểm là tác động. Nếu phải tăng ít nhất 3 điểm mới hòa vốn, so khoảng bất định với ngưỡng 3, không chỉ với số 0.
