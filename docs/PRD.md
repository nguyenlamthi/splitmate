# Product Requirements Document (PRD) — SplitMate (v1.0)

| Thuộc tính | Chi tiết |
| :--- | :--- |
| **Tên sản phẩm** | SplitMate |
| **Phiên bản** | PRD v1.0 (MVP) |
| **Bối cảnh thực hiện** | Dự án MVP ~7 tuần (1 lập trình viên) |
| **Ngày lập** | 2026-12-02 |
| **Tài liệu tham chiếu** | [problem-statement.md](./problem-statement.md) |

---

## 1. Tổng quan sản phẩm (Product Overview)

### 1.1 Tầm nhìn & Giá trị cốt lõi
**SplitMate** là ứng dụng web responsive ưu tiên di động (**mobile-first**) dành cho nhóm bạn Việt Nam đi du lịch ngắn ngày (**3–6 người**, chuyến đi **2–5 ngày**). Sản phẩm giúp thủ quỹ và các thành viên ghi nhận nhanh từng khoản chi tiêu bằng số nguyên **VND** (dưới **15–20 giây/khoản**), tự động cấn trừ đa chiều để đề xuất phương án chuyển khoản ít giao dịch nhất, đồng thời theo dõi trạng thái đã/chưa thanh toán theo thời gian thực.

Giá trị cốt lõi của SplitMate nằm ở việc **loại bỏ rào cản tạo tài khoản đồng loạt**: người tạo nhóm (thủ quỹ) có thể tạo chuyến đi và thêm tên các thành viên ngay lập tức trong dưới **1 phút** để bắt đầu ghi chép, không bị chặn nếu bạn bè chưa kịp đăng ký tài khoản. Các thành viên khác khi mở link mời từ Zalo có thể đăng nhập, chọn đúng tên mình để xem minh bạch toàn bộ khoản chi và con số quyết toán cuối cùng.

### 1.2 Tại sao các giải pháp hiện tại chưa giải quyết tốt?
* **Zalo & Google Sheets:** Các khoản chi bị ghi rải rác trong tin nhắn nhóm, cuối chuyến thủ quỹ phải lội tin nhắn tổng hợp tay vào bảng tính. Việc xử lý những bữa không đủ người tham gia, nhiều người cùng ứng trả chéo và làm tròn tiền lẻ dễ gây sai sót, mất thời gian và khó theo dõi ai đã chuyển khoản xong.
* **Splitwise / Tricount:** Yêu cầu mọi thành viên phải cài ứng dụng và tạo tài khoản mới dùng được trọn vẹn — chỉ cần 1–2 người ngại cài là cả nhóm quay về Zalo/Sheets. Ngoài ra, bản miễn phí hiện giới hạn số khoản chi mỗi ngày, có quảng cáo và chứa nhiều tùy chọn phức tạp (đa tiền tệ, chia tỷ lệ, liên kết ngân hàng) gây rối cho nhu cầu đơn giản bằng VND.
* **Tính năng chia tiền trên MoMo:** Chỉ phù hợp chia từng hóa đơn lẻ và buộc mọi thành viên dùng ví MoMo; không hỗ trợ tổng hợp nhiều khoản chi do nhiều người khác nhau đứng ra ứng tiền trong suốt chuyến đi nhiều ngày để cấn trừ công nợ cuối chuyến.

---

## 2. Người dùng mục tiêu & Vấn đề (Target Users, Personas & Pain Points)

### 2.1 Bối cảnh trọng tâm MVP
* **Tình huống số 1:** Chuyến đi du lịch nhóm **3–6 người**, thời gian ngắn **2–5 ngày**, có điểm bắt đầu và kết thúc rõ ràng (chưa xử lý chi phí lặp lại định kỳ hàng tháng như ở trọ ghép).
* **Quy mô dữ liệu điển hình:** Khoảng 10–30 khoản chi cho mỗi chuyến đi.

### 2.2 Chân dung người dùng (Personas)

| Persona | Vai trò trong nhóm | Nỗi đau chính (Pain Points) | Mục tiêu & Kỳ vọng |
| :--- | :--- | :--- | :--- |
| **1. Thủ quỹ / Người ứng tiền chính** *(Persona trọng tâm — `Owner`)* | Sinh viên hoặc người đi làm trẻ đứng ra quản lý sổ chi tiêu và thường ứng trả nhiều khoản nhất chuyến đi. | Phải lội tin nhắn Zalo gom hóa đơn, nhập tay vào Google Sheets, tách riêng bữa có người vắng mặt, tự tính cấn trừ dễ nhầm tiền lẻ VND, và ngại khi phải đi nhắc từng người chuyển khoản. | Tạo nhóm và thêm tên bạn bè trong `< 1 phút` mà không cần đợi mọi người tạo tài khoản; nhập khoản chi `< 15–20 giây`; có nút copy bản tóm tắt quyết toán dán thẳng vào nhóm Zalo. |
| **2. Thành viên có ứng tiền** *(`Member` tích cực)* | Thành viên đứng ra trả một vài khoản lẻ (tiền xe, cà phê, vé tham quan...). | Nhắn vào nhóm Zalo dễ bị trôi tin nhắn; ngại mở app nặng hay điền form phức tạp nhiều bước. | Mở web từ link Zalo, tự ghi nhanh khoản mình đã ứng trong `< 15–20 giây` (hoặc nhờ thủ quỹ ghi hộ nếu bận). |
| **3. Thành viên chỉ xem & đối chiếu** *(Chiếm ~70–80% nhóm — `Member`)* | Thành viên ít hoặc không đứng ra ứng trả tiền. | Không muốn tốn công nhập liệu; chỉ muốn biết chi tiêu có minh bạch không và cuối chuyến cần chuyển cho ai bao nhiêu tiền. | Mở web xem danh sách chi tiêu rõ ràng, kiểm tra con số cuối cùng mình phải trả/được nhận và xác nhận hoàn tất thanh toán. |

---

## 3. Phạm vi sản phẩm theo MoSCoW

### 3.1 Must Have (Bắt buộc có trong MVP v1 — 6 User Stories)

> **Lưu ý kiến trúc khởi đầu:** **US-01** chọn **`Group`** làm entity cốt lõi độc lập đầu tiên để phục vụ bước scaffold CRUD ban đầu trước khi mở rộng sang các entity liên kết.

---

#### `US-01`: Quản lý nhóm chi tiêu (Core Entity: `Group`)
> **As a** người dùng đã đăng nhập (thủ quỹ),
> **I want to** tạo, xem, đổi tên và xóa nhóm chi tiêu của chuyến đi,
> **So that** tôi có không gian riêng biệt cho từng chuyến du lịch và đảm bảo chỉ thành viên trong nhóm mới xem được dữ liệu.
>
> **Phạm vi mốc M1 (scaffold ban đầu):** Triển khai trước CRUD độc lập cho `Group` (`id`, `name`, `inviteCode`, `createdAt`, `updatedAt`) chưa bật xác thực; liên kết `createdByUserId`, `GroupMember` và kiểm tra phân quyền `401`/`403` sẽ bổ sung khi triển khai `US-02` và `US-03`.

**Acceptance Criteria:**
1. **Given** người dùng đã đăng nhập và ở trang danh sách nhóm, **When** người dùng nhập tên nhóm hợp lệ (ví dụ `"Đà Lạt 3N2Đ"`) và gửi yêu cầu tạo nhóm, **Then** hệ thống lưu bản ghi `Group` mới kèm `inviteCode` duy nhất, tự động tạo bản ghi `GroupMember` đầu tiên liên kết `userId` của người tạo với vai trò `OWNER`, và hiển thị nhóm mới trong danh sách nhóm của người dùng.
2. **Given** người dùng gửi yêu cầu tạo hoặc đổi tên nhóm với tên rỗng, chỉ chứa khoảng trắng, hoặc dài hơn `80` ký tự, **When** server validate dữ liệu bằng Zod, **Then** hệ thống từ chối lưu và trả về HTTP `400` với payload dạng `{ "error": "..." }` bằng tiếng Việt.
3. **Given** người dùng A không phải là thành viên của nhóm G, **When** người dùng A xem danh sách nhóm hoặc gửi yêu cầu truy cập chi tiết nhóm G, **Then** nhóm G không xuất hiện trong danh sách của A và mọi truy cập trực tiếp vào nhóm G bị chặn với HTTP `403`.
4. **Given** người dùng B là thành viên vai trò `MEMBER` trong nhóm G, **When** người dùng B cố thực hiện thao tác đổi tên nhóm hoặc xóa nhóm G, **Then** hệ thống từ chối thao tác và trả về HTTP `403`; chỉ `OWNER` của nhóm G mới được đổi tên hoặc xóa nhóm.

---

#### `US-02`: Đăng ký, đăng nhập & bảo vệ phiên truy cập (`User`)
> **As a** người dùng SplitMate,
> **I want to** đăng ký và đăng nhập nhanh bằng Email, Mật khẩu và Tên hiển thị tối giản,
> **So that** tôi có thể tạo nhóm mới hoặc tham gia nhóm của bạn bè mà không gặp rào cản xác thực phức tạp.

**Acceptance Criteria:**
1. **Given** người dùng chưa có tài khoản ở màn hình Đăng ký, **When** người dùng nhập Email hợp lệ, Mật khẩu tối thiểu `8` ký tự và Tên hiển thị không rỗng rồi gửi biểu mẫu, **Then** hệ thống băm mật khẩu an toàn trước khi lưu (không lưu plain text), tạo tài khoản `User` và cấp phiên đăng nhập hợp lệ.
2. **Given** người dùng gửi form Đăng ký với Email đã tồn tại, Email sai định dạng, mật khẩu dưới `8` ký tự, hoặc thiếu trường bắt buộc, **When** server kiểm tra dữ liệu bằng Zod và kiểm tra trùng Email, **Then** hệ thống trả về HTTP `400` hoặc `409` dạng `{ "error": "..." }` bằng tiếng Việt và không tạo bản ghi trùng.
3. **Given** người dùng đã có tài khoản, **When** nhập đúng Email và Mật khẩu ở màn hình Đăng nhập, **Then** người dùng truy cập được vào trang danh sách nhóm; ngược lại nếu sai Email hoặc Mật khẩu, hệ thống trả về HTTP `401` kèm thông báo lỗi chung bằng tiếng Việt (không tiết lộ Email có tồn tại hay không).
4. **Given** một request chưa xác thực (không có token/session hợp lệ), **When** gọi vào bất kỳ API nghiệp vụ nào của nhóm, thành viên, khoản chi hoặc thanh toán, **Then** server từ chối với HTTP `401`.

---

#### `US-03`: Quản lý thành viên nhóm & tham gia qua link mời (`GroupMember`)
> **As a** thủ quỹ (`Owner`) hoặc bạn bè trong chuyến đi,
> **I want to** thêm trước tên các thành viên vào nhóm và cho phép bạn bè mở link mời để gắn tài khoản vào đúng tên của mình,
> **So that** tôi có thể khởi tạo nhóm 3–6 người và ghi chi tiêu trong dưới 1 phút mà không phải chờ mọi người đăng ký tài khoản.

**Acceptance Criteria:**
1. **Given** `Owner` đang ở trang chi tiết nhóm (hoặc ngay sau khi tạo nhóm), **When** `Owner` nhập tên thành viên (ví dụ `"Minh"`, `"Lan"`) và bấm Thêm, **Then** hệ thống tạo bản ghi `GroupMember` mới với `userId = null` và `role = MEMBER`, hiển thị ngay trong danh sách thành viên để có thể chọn làm người trả hoặc người tham gia chia tiền.
2. **Given** người dùng đã đăng nhập mở link mời hợp lệ `/invite/:inviteCode` của nhóm G, **When** trang mời tải dữ liệu, **Then** hệ thống hiển thị tên nhóm G và danh sách các thành viên chưa gắn tài khoản (`userId = null`); khi người dùng chọn đúng tên mình (hoặc nhập tên mới để tạo thành viên mới) và xác nhận tham gia, hệ thống liên kết `userId` vào `GroupMember` đó với vai trò `MEMBER` và chuyển hướng vào trang chi tiết nhóm. Nếu `inviteCode` không tồn tại trả HTTP `404`; nếu người dùng đã là thành viên của nhóm G thì đưa thẳng vào chi tiết nhóm.
3. **Given** `Owner` yêu cầu xóa một thành viên M khỏi nhóm, **When** M chưa từng xuất hiện ở bất kỳ khoản chi nào (người trả hoặc người tham gia chia) và chưa từng xuất hiện ở bản ghi thanh toán nào, **Then** hệ thống xóa thành viên M thành công; ngược lại nếu M đã xuất hiện trong ít nhất 1 khoản chi hoặc 1 bản ghi thanh toán, **Then** hệ thống từ chối xóa và trả về HTTP `400` dạng `{ "error": "..." }` bằng tiếng Việt để bảo toàn lịch sử sổ sách.
4. **Given** thành viên vai trò `MEMBER` trong nhóm, **When** gửi yêu cầu thêm thành viên hộ hoặc xóa thành viên khác trong nhóm, **Then** hệ thống từ chối với HTTP `403`.

---

#### `US-04`: Ghi nhanh, xem, sửa và xóa khoản chi tiêu (`Expense` & `ExpenseParticipant`)
> **As a** thành viên trong nhóm,
> **I want to** ghi nhanh khoản chi tiêu trong dưới 15–20 giây (chọn người trả, giữ mặc định chia đều cả nhóm hoặc bỏ chọn người không tham gia) và sửa/xóa khi có nhầm lẫn,
> **So that** mọi chi phí phát sinh trong chuyến đi được ghi lại kịp thời, minh bạch và chính xác từng đồng VND.

**Acceptance Criteria:**
1. **Given** thành viên đang mở form Thêm khoản chi trong nhóm, **When** form mở ra, **Then** danh sách người tham gia chia được tick sẵn toàn bộ thành viên hiện có của nhóm và ngày chi mặc định là ngày hôm nay; sau khi người dùng nhập tên khoản chi, số tiền nguyên dương VND, chọn 1 người trả, bỏ tick người không tham gia (nếu có), nhập ghi chú tùy chọn và bấm Lưu, **Then** khoản chi được lưu thành công, hiển thị mới nhất lên đầu danh sách theo định dạng tiền `150.000 ₫` và ngày `dd/mm/yyyy`, đồng thời tổng chi nhóm và bảng quyết toán được cập nhật ngay.
2. **Given** người dùng gửi dữ liệu tạo/sửa khoản chi không hợp lệ (tên rỗng hoặc dài hơn `100` ký tự, ghi chú dài hơn `200` ký tự, số tiền `<= 0` hoặc không phải số nguyên, danh sách người tham gia có `0` thành viên, hoặc người trả / người tham gia không thuộc nhóm hiện tại), **When** server validate bằng Zod và kiểm tra tư cách thành viên, **Then** hệ thống không lưu dữ liệu và trả về HTTP `400` dạng `{ "error": "..." }` bằng tiếng Việt.
3. **Given** một khoản chi do thành viên A (`MEMBER`) tạo ra, **When** thành viên B (`MEMBER` khác) cố sửa hoặc xóa khoản chi đó, **Then** hệ thống từ chối với HTTP `403`; trong khi A sửa/xóa được khoản chi của mình và `Owner` sửa/xóa được mọi khoản chi trong nhóm.
4. **Given** một khoản chi có số tiền không chia hết cho số người tham gia (ví dụ `100.000 ₫` chia đều cho `3` thành viên), **When** hệ thống tính phần phải chịu của từng người bằng số nguyên VND, **Then** phần dư (`1 ₫`) được phân bổ nhất quán theo thứ tự thành viên cố định (`33.334 ₫`, `33.333 ₫`, `33.333 ₫`) sao cho tổng phần chia của mọi người tham gia luôn bằng chính xác `100.000 ₫`.

---

#### `US-05`: Tự động tính số dư ròng & đề xuất chuyển khoản tối giản (`Settlement Engine`)
> **As a** thành viên trong nhóm du lịch,
> **I want to** hệ thống tự động cấn trừ các khoản nhiều người trả chéo nhau để tính số dư ròng từng người và đề xuất danh sách chuyển khoản ít lượt nhất,
> **So that** cả nhóm không phải tự tính tay hay chuyển tiền lắt nhắt cho từng người.

**Acceptance Criteria:**
1. **Given** bất kỳ tập khoản chi và bản ghi thanh toán hợp lệ nào trong nhóm (bao gồm các khoản chia không hết VND), **When** engine tính toán bảng quyết toán, **Then** tổng `netBalance` của tất cả thành viên trong nhóm luôn bằng chính xác `0 ₫` (bảo toàn tổng bằng 0, không thất thoát hay dôi dư 1 đồng nào).
2. **Given** một chuyến đi có nhiều thành viên ứng tiền chéo nhau và có `K` thành viên có `netBalance != 0`, **When** engine chạy thuật toán cấn trừ và ghép cặp tối giản (greedy matching giữa nhóm có số dư dương và nhóm có số dư âm), **Then** danh sách gợi ý chuyển khoản sinh ra có tối đa `K - 1` giao dịch, và nếu cộng toàn bộ các giao dịch gợi ý đó vào số dư hiện tại thì `netBalance` của mọi thành viên đều về `0 ₫` (được kiểm chứng tự động bằng unit test Vitest).
3. **Given** một nhóm chưa có khoản chi nào hoặc tất cả thành viên đều có `netBalance = 0 ₫`, **When** người dùng xem khối Bảng quyết toán, **Then** danh sách gợi ý chuyển khoản trống và giao diện hiển thị trạng thái nhóm đã cân bằng rõ ràng bằng tiếng Việt.

---

#### `US-06`: Ghi nhận thanh toán, xử lý hóa đơn muộn & copy tóm tắt gửi Zalo (`Settlement`)
> **As a** thành viên hoặc thủ quỹ trong nhóm,
> **I want to** đánh dấu đã thanh toán cho từng gợi ý chuyển khoản, hoàn tác nếu bấm nhầm, không làm hỏng lịch sử khi có khoản chi bổ sung muộn và copy nhanh tóm tắt gửi vào Zalo,
> **So that** tôi theo dõi chính xác ai đã trả tiền xong và nhắc mọi người dễ dàng mà không phải nhắn tin đòi từng người.

**Acceptance Criteria:**
1. **Given** bảng quyết toán đang hiển thị gợi ý `"An chuyển cho Bình 200.000 ₫"`, **When** bất kỳ thành viên nào trong nhóm bấm **"Đánh dấu đã thanh toán"** trên gợi ý đó, **Then** hệ thống lưu một bản ghi `Settlement` (`fromMemberId`, `toMemberId`, `amount = 200000`, `paidAt`, `recordedByUserId`), hiển thị giao dịch này trong mục Lịch sử thanh toán, và bảng quyết toán tính trực tiếp theo `Expenses - Settlements` cập nhật số dư liên quan về `0 ₫`.
2. **Given** nhóm đã có bản ghi thanh toán trước đó (ví dụ An đã chuyển `200.000 ₫` cho Bình), **When** một thành viên thêm mới hoặc chỉnh sửa một khoản chi cũ (phát sinh thêm `50.000 ₫` An cần trả Bình), **Then** bản ghi thanh toán `200.000 ₫` trước đó vẫn được giữ nguyên trong lịch sử và bảng quyết toán chỉ đề xuất chuyển thêm phần chênh lệch mới (`50.000 ₫`).
3. **Given** một bản ghi `Settlement` bị đánh dấu nhầm trong lịch sử thanh toán, **When** bất kỳ thành viên nào trong nhóm bấm xóa/hoàn tác bản ghi thanh toán đó, **Then** bản ghi bị xóa khỏi cơ sở dữ liệu và số dư ròng cùng gợi ý chuyển khoản được tính lại tương ứng.
4. **Given** nhóm đang có dữ liệu chi tiêu và bảng quyết toán, **When** người dùng bấm nút **"Copy tóm tắt quyết toán"**, **Then** hệ thống sao chép vào clipboard đoạn văn bản thuần tiếng Việt gồm: tên nhóm, tổng chi chuyến đi và danh sách các lượt chuyển khoản còn lại (hoặc thông báo đã thanh toán xong) với số tiền định dạng `xxx.xxx ₫`, kèm phản hồi đã sao chép trên giao diện để người dùng dán thẳng vào nhóm Zalo.

---

### 3.2 Should Have (Nên có nếu dư thời gian trong 7 tuần)
* Cho phép `Owner` sửa tên hiển thị của thành viên chưa gắn tài khoản (`userId = null`).
* Cho phép `Owner` tạo lại mã mời mới (`regenerate inviteCode`) để vô hiệu hóa link mời cũ nếu cần.
* Lọc nhanh danh sách khoản chi theo thành viên (người trả hoặc người tham gia).
* Hiển thị thêm bảng phụ chi tiết theo từng thành viên: Tổng đã ứng, Tổng phần phải chịu, Tổng đã thanh toán/nhận lại.

### 3.3 Could Have (Cân nhắc ở phiên bản sau MVP)
* Hỗ trợ chia hóa đơn không đều (nhập số tiền cụ thể cho từng người hoặc chia theo phần trăm).
* Hỗ trợ cơ chế đóng quỹ chung đầu chuyến (pool fund).
* Lưu thông tin tài khoản ngân hàng của thành viên và tạo mã VietQR cho từng gợi ý chuyển khoản.
* Đính kèm ảnh chụp hóa đơn cho mỗi khoản chi; xuất báo cáo CSV/PDF.

### 3.4 Won't Have (Không làm trong MVP v1)
Toàn bộ các hạng mục không nằm trong chu kỳ 7 tuần đầu được liệt kê tường minh tại **Mục 4 — Out of Scope**.

---

## 4. Danh sách Out of Scope (Ngoài phạm vi MVP v1)

Các tính năng và tình huống sau đây **chủ động không triển khai** trong MVP v1 để đảm bảo giao diện tối giản (< 15–20 giây/khoản chi) và hoàn thành đúng lộ trình 7 tuần:

1. **Bối cảnh ở trọ ghép / chi phí lặp lại:** Chưa hỗ trợ tạo khoản chi định kỳ hàng tháng hoặc chu kỳ thanh toán nhiều kỳ.
2. **Quỹ chung (Pool Fund):** Chưa hỗ trợ luồng thu quỹ chung từ đầu chuyến để trừ dần.
3. **Chia tiền phức tạp:** Không hỗ trợ chia số tiền khác nhau cho từng người trong cùng một hóa đơn (exact split), chia theo phần trăm/tỷ trọng, hoặc một hóa đơn có nhiều người cùng đứng ra trả tiền.
4. **Đa tiền tệ & tỷ giá:** Chỉ hỗ trợ duy nhất **số nguyên VND**; không hỗ trợ USD/ngoại tệ hay quy đổi tỷ giá.
5. **Danh mục & thống kê nâng cao:** Không phân loại khoản chi theo danh mục (Ăn uống, Di chuyển, Khách sạn...), không làm biểu đồ thống kê, không làm tìm kiếm/bộ lọc nâng cao.
6. **Tích hợp thanh toán & VietQR:** Không lưu số tài khoản ngân hàng, không sinh mã VietQR, không tích hợp cổng thanh toán trực tuyến (MoMo, ZaloPay, ngân hàng).
7. **Lưu trữ tệp & ảnh hóa đơn:** Không hỗ trợ upload hoặc đính kèm ảnh chụp hóa đơn.
8. **Thông báo & xác thực mở rộng:** Không gửi thông báo nhắc nợ tự động qua Zalo/Email; không gửi email xác thực tài khoản; không có luồng "Quên mật khẩu" qua email; không tích hợp đăng nhập Google/OAuth.
9. **Duyệt thanh toán 2 chiều:** Không yêu cầu luồng người trả bấm "Đã gửi" rồi chờ người nhận bấm "Xác nhận".
10. **Nền tảng & ngôn ngữ ngoài web:** Không làm ứng dụng mobile native (iOS/Android), không hỗ trợ chế độ offline, không hỗ trợ đa ngôn ngữ (i18n).

---

## 5. Mô hình dữ liệu mức khái niệm (Conceptual Data Model)

### 5.1 Sơ đồ quan hệ thực thể (ER Diagram)

```mermaid
erDiagram
    User ||--o{ Group : "creates (owner)"
    User ||--o{ GroupMember : "links to"
    User ||--o{ Expense : "records"
    User ||--o{ Settlement : "records"
    Group ||--|{ GroupMember : "has"
    Group ||--o{ Expense : "contains"
    Group ||--o{ Settlement : "tracks"
    GroupMember ||--o{ Expense : "pays (payer)"
    GroupMember ||--o{ ExpenseParticipant : "shares in"
    Expense ||--|{ ExpenseParticipant : "split among"
    GroupMember ||--o{ Settlement : "sends (from)"
    GroupMember ||--o{ Settlement : "receives (to)"

    User {
        string id PK
        string email UK
        string passwordHash
        string displayName
        datetime createdAt
    }

    Group {
        string id PK
        string name
        string inviteCode UK
        string createdByUserId FK
        datetime createdAt
        datetime updatedAt
    }

    GroupMember {
        string id PK
        string groupId FK
        string userId FK "nullable"
        string displayName
        string role "OWNER | MEMBER"
        datetime createdAt
    }

    Expense {
        string id PK
        string groupId FK
        string title
        int amount "integer VND > 0"
        string payerMemberId FK
        date expenseDate
        string note "nullable"
        string createdByUserId FK
        datetime createdAt
        datetime updatedAt
    }

    ExpenseParticipant {
        string id PK
        string expenseId FK
        string memberId FK
    }

    Settlement {
        string id PK
        string groupId FK
        string fromMemberId FK
        string toMemberId FK
        int amount "integer VND > 0"
        datetime paidAt
        string recordedByUserId FK
        datetime createdAt
    }
```

### 5.2 Mô tả thực thể & quy tắc toàn vẹn dữ liệu

| Thực thể | Mô tả & Thuộc tính chính | Ràng buộc & Quy tắc nghiệp vụ |
| :--- | :--- | :--- |
| **`User`** | Tài khoản người dùng tối giản (`id`, `email`, `passwordHash`, `displayName`, `createdAt`). | `email` là duy nhất; `passwordHash` được băm an toàn. |
| **`Group`** *(Core Entity — US-01)* | Đại diện cho một chuyến đi / nhóm chi tiêu (`id`, `name`, `inviteCode`, `createdByUserId`, `createdAt`, `updatedAt`). | `inviteCode` duy nhất trên toàn hệ thống; chỉ thành viên thuộc nhóm mới có quyền xem/thao tác dữ liệu nhóm. |
| **`GroupMember`** | Thành viên trong một nhóm (`id`, `groupId`, `userId`, `displayName`, `role`, `createdAt`). | `userId` cho phép `null` (thành viên do thủ quỹ thêm tên trước khi có tài khoản). Khi `userId != null`, cặp `(groupId, userId)` là duy nhất (một tài khoản chỉ gắn với 1 thành viên trong cùng nhóm). `role` chỉ nhận giá trị `OWNER` hoặc `MEMBER`. **Không được phép xóa** `GroupMember` đang được tham chiếu bởi `Expense`, `ExpenseParticipant`, hoặc `Settlement`. |
| **`Expense`** | Một khoản chi tiêu trong nhóm (`id`, `groupId`, `title`, `amount`, `payerMemberId`, `expenseDate`, `note`, `createdByUserId`, `createdAt`, `updatedAt`). | `amount` là số nguyên dương (`> 0`, đơn vị VND). `payerMemberId` phải thuộc cùng `groupId`. |
| **`ExpenseParticipant`** | Danh sách thành viên cùng chia một khoản chi (`id`, `expenseId`, `memberId`). | Cặp `(expenseId, memberId)` là duy nhất. Mỗi `Expense` phải có ít nhất 1 `ExpenseParticipant` và tất cả `memberId` phải thuộc cùng `groupId` với `Expense`. |
| **`Settlement`** | Bản ghi giao dịch thanh toán thực tế (`id`, `groupId`, `fromMemberId`, `toMemberId`, `amount`, `paidAt`, `recordedByUserId`, `createdAt`). | `amount` là số nguyên dương (`> 0`, VND); `fromMemberId != toMemberId`; cả hai thành viên phải thuộc cùng `groupId`. |

### 5.3 Quy tắc tính toán tài chính (Settlement Rules)

1. **Quy tắc chia phần dư tiền lẻ VND:**
   Với khoản chi có số tiền nguyên dương `A` chia đều cho `k` thành viên tham gia (`k >= 1`):
   * Sắp xếp danh sách `k` thành viên tham gia theo một thứ tự tất định cố định (ví dụ theo `memberId` tăng dần).
   * Phần cơ bản: `base = floor(A / k)`
   * Phần dư: `remainder = A % k` (với `0 <= remainder < k`)
   * `remainder` thành viên đầu tiên trong danh sách đã sắp xếp chịu `base + 1` VND; các thành viên còn lại chịu `base` VND.
   * **Đảm bảo bất biến:** Tổng phần chia của `k` người luôn bằng `A` tuyệt đối.

2. **Công thức tính số dư ròng (`netBalance`) cho mỗi thành viên `m`:**
   $$\text{netBalance}(m) = \text{TotalPaid}(m) - \text{TotalOwed}(m) + \text{TotalSettledSent}(m) - \text{TotalSettledReceived}(m)$$
   Trong đó:
   * `TotalPaid(m)`: Tổng `Expense.amount` của các khoản mà `m` là `payerMemberId`.
   * `TotalOwed(m)`: Tổng phần phải chịu của `m` qua tất cả `ExpenseParticipant` thuộc nhóm.
   * `TotalSettledSent(m)`: Tổng `Settlement.amount` mà `m` là `fromMemberId` (đã trả nợ).
   * `TotalSettledReceived(m)`: Tổng `Settlement.amount` mà `m` là `toMemberId` (đã nhận lại tiền).
   * **Ý nghĩa:** `netBalance(m) > 0` nghĩa là `m` đang được nhận lại tiền; `netBalance(m) < 0` nghĩa là `m` đang cần chuyển trả thêm. Tổng `netBalance` trên toàn bộ thành viên trong nhóm luôn bằng `0`.

---

## 6. Cấu trúc màn hình & Trải nghiệm người dùng (UX Overview)

Ứng dụng thiết kế **web responsive mobile-first** (tối ưu thao tác một tay khi mở link từ Zalo trên điện thoại, đồng thời hiển thị thoáng gọn trên màn hình desktop) với 4 màn hình chính:

1. **Màn hình Đăng nhập / Đăng ký:** Chuyển đổi nhanh giữa 2 tab Đăng nhập và Đăng ký (Email, Mật khẩu, Tên hiển thị).
2. **Màn hình Danh sách nhóm:** Hiển thị các nhóm người dùng đang tham gia, vai trò tương ứng và nút tạo nhóm mới nhanh (nhập mỗi tên nhóm để vào ngay).
3. **Màn hình Tham gia nhóm qua link mời (`/invite/:inviteCode`):** Hiển thị tên nhóm, danh sách thành viên chưa gắn tài khoản để chọn đúng tên mình hoặc tạo thành viên mới.
4. **Màn hình Chi tiết nhóm (gồm đúng 3 khối chính):**
   * **(a) Khối Tổng quan:** Tên nhóm, tổng chi phí toàn chuyến đi, danh sách thành viên (hiển thị trạng thái đã gắn tài khoản hay chưa; `Owner` có nút thêm/xóa thành viên, đổi tên/xóa nhóm) và nút **Copy link mời**.
   * **(b) Khối Danh sách khoản chi:** Nút **Thêm khoản chi** nổi bật; danh sách khoản chi sắp xếp mới nhất lên đầu hiển thị tên khoản, số tiền (`xxx.xxx ₫`), người trả, số người chia, ngày chi (`dd/mm/yyyy`), kèm nút sửa/xóa theo phân quyền.
   * **(c) Khối Bảng quyết toán:** Số dư ròng của từng thành viên, danh sách gợi ý chuyển khoản tối giản kèm nút **"Đánh dấu đã thanh toán"**, nút **"Copy tóm tắt quyết toán"** để dán vào Zalo, và danh sách **Lịch sử thanh toán** kèm nút xóa nếu ghi nhầm.

---

## 7. Yêu cầu phi chức năng (NFRs) & Ràng buộc kỹ thuật

### 7.1 Yêu cầu phi chức năng (NFRs)
* **Ngôn ngữ & Định dạng hiển thị:**
  * 100% giao diện và thông báo lỗi dùng **tiếng Việt** thống nhất (không làm đa ngôn ngữ i18n).
  * Tiền tệ hiển thị dạng số nguyên VND có dấu chấm phân cách hàng nghìn (ví dụ: `150.000 ₫`).
  * Ngày tháng hiển thị thống nhất theo định dạng `dd/mm/yyyy`.
* **Validation & Chuẩn lỗi API:**
  * Toàn bộ input gửi lên server được kiểm tra chặt chẽ bằng **Zod** (số tiền phải là số nguyên dương `> 0`, khoản chi phải có ít nhất 1 người tham gia thuộc đúng nhóm...).
  * Mọi lỗi validation trả về HTTP `400` với cấu trúc thống nhất `{ "error": "<thông báo tiếng Việt>" }`.
* **Bảo mật & Toàn vẹn dữ liệu:**
  * Mật khẩu băm một chiều an toàn (bcrypt/argon2); kiểm tra xác thực (`401`) và phân quyền theo nhóm/vai trò `Owner` vs `Member` (`403`) ở mọi endpoint bảo vệ.
  * Sử dụng database transaction cho các thao tác ghi liên quan nhiều bảng (ví dụ tạo nhóm + thêm `Owner` vào `GroupMember`; tạo/cập nhật khoản chi + `ExpenseParticipant`).
  * Không cho phép xóa thành viên đã có dữ liệu chi tiêu hoặc thanh toán.
  * Không lưu thông tin bí mật (JWT secret, database URL...) hoặc file `.env` vào Git; kiểm soát lỗ hổng bảo mật tĩnh bằng **Semgrep**.
* **Hiệu năng & Trải nghiệm thao tác:**
  * Thời gian khởi tạo nhóm và thêm đủ thành viên chuyến đi 3–6 người dưới **1 phút**.
  * Thời gian thao tác thêm 1 khoản chi tiêu mới dưới **15–20 giây** nhờ mặc định chọn sẵn toàn bộ thành viên và ngày hôm nay.

### 7.2 Ràng buộc Tech Stack & Môi trường triển khai

| Thành phần | Công nghệ bắt buộc |
| :--- | :--- |
| **Cấu trúc mã nguồn** | Monorepo sử dụng **npm workspaces** (`client/` và `server/`) |
| **Frontend (`client/`)** | React + Vite + TypeScript (Responsive mobile-first) |
| **Backend (`server/`)** | Node.js + Express + TypeScript + Zod |
| **ORM & Cơ sở dữ liệu** | **Prisma ORM**: sử dụng **SQLite** khi phát triển local; chuyển sang **PostgreSQL** (Neon hoặc Supabase) khi deploy production |
| **Triển khai (Deploy)** | Đưa bản web chạy thực tế lên môi trường công khai (Vercel / Render) |
| **Kiểm thử tự động** | **Vitest** (unit test thuật toán quyết toán & logic nghiệp vụ), **Supertest** (API integration test), **Playwright** (E2E test luồng chính) |
| **Quét bảo mật** | **Semgrep** (SAST scan) |

---

## 8. Tiêu chí nghiệm thu sau 7 tuần (MVP Acceptance & Success Criteria)

Bản MVP SplitMate được nghiệm thu đạt yêu cầu khi thỏa mãn đồng thời toàn bộ các tiêu chí sau:

1. **Vận hành thực tế trên Internet:** Ứng dụng được deploy thành công trên URL công khai, kết nối bền vững với cơ sở dữ liệu **PostgreSQL** (không lỗi CORS, không lỗi cấu hình môi trường).
2. **Hoàn thành 100% phạm vi Must Have:** Toàn bộ **6 Must User Stories (`US-01` đến `US-06`)** hoạt động đầy đủ và vượt qua tất cả Acceptance Criteria đã định nghĩa.
3. **Đạt kịch bản kiểm thử nghiệp vụ thực tế:**
   * Tạo tài khoản mới, tạo nhóm **4 người** và thêm thành viên hoàn thành trong **< 1 phút**.
   * Bạn bè mở link mời, đăng nhập và gắn tài khoản đúng tên mình thành công.
   * Nhập được các khoản chi đa dạng: khoản chia đều cả nhóm, khoản chỉ chia cho **2–3 người**, và khoản chia không hết VND (ví dụ `100.000 ₫ / 3 người`).
   * Bảng quyết toán hiển thị số dư khớp từng đồng, tối giản số lượt chuyển khoản; bấm **"Đánh dấu đã thanh toán"** đưa số dư tương ứng về `0 ₫`; khi bổ sung/sửa khoản chi muộn không làm sai lệch bản ghi thanh toán cũ; nút **"Copy tóm tắt quyết toán"** xuất ra văn bản chuẩn sẵn sàng dán vào Zalo.
   * Kiểm tra bảo mật & toàn vẹn dữ liệu: người ngoài nhóm nhận `403`, `Member` không sửa/xóa được khoản chi của người khác hoặc xóa nhóm (`403`), không xóa được thành viên đã phát sinh chi tiêu/thanh toán (`400`).
4. **Chất lượng kỹ thuật & kiểm thử tự động:**
   * Toàn bộ unit test thuật toán quyết toán (**Vitest**), kiểm thử API (**Supertest**) và kiểm thử đầu-cuối luồng chính (**Playwright**) chạy **pass 100%**.
   * Kết quả quét **Semgrep** không còn cảnh báo bảo mật mức độ nghiêm trọng; không có secrets hay file `.env` bị commit trong lịch sử Git.
