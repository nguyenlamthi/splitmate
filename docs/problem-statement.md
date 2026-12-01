# Problem Statement – SplitMate

## 1. Target User
Sinh viên hoặc người đi làm trẻ (nhóm 3–6 người) thường xuyên đi du lịch, ăn uống chung hoặc ở trọ ghép và cần chia sẻ chi phí sinh hoạt.

## 2. Specific Pain Point
Hiện tại, các nhóm thường ghi lại khoản chi rải rác trong tin nhắn Zalo hoặc nhập tay vào Google Sheets. Khi nhiều người cùng đứng ra trả tiền và không phải khoản nào cũng chia đều cho tất cả thành viên, việc tổng hợp cuối chuyến/cuối tháng rất mất thời gian, dễ tính sai số tiền cần hoàn trả và gây khó khăn khi theo dõi ai đã thanh toán xong.

## 3. Proposed Solution
Xây dựng ứng dụng web **SplitMate** cho phép tạo nhóm chi tiêu, ghi nhanh từng khoản chi (kèm người trả và danh sách người cùng chia), tự động tính toán số dư ròng và đề xuất phương án chuyển khoản ít giao dịch nhất, đồng thời theo dõi trạng thái đã/chưa thanh toán.

## 4. Success Criteria (MVP)
- Tạo nhóm chi tiêu và thêm thành viên trong dưới 1 phút.
- Thêm, sửa, xóa khoản chi với tùy chọn chia đều hoặc chia theo thành viên được chọn.
- Tự động tính đúng bảng quyết toán "ai chuyển cho ai bao nhiêu" (được kiểm chứng bằng unit test).
- Lưu trữ dữ liệu bền vững trên PostgreSQL và có phân quyền chỉ thành viên trong nhóm mới truy cập được dữ liệu nhóm mình.
