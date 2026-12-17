# V3.9 — Gia phả truyền thống họ Đoàn

- Bảng gia phả nền giấy ngà, khung vàng, đôi rồng vàng, hoa mai và hoa đào; tiêu đề Gia phả họ Đoàn. Hình trang trí được tạo mới bằng công cụ tạo ảnh, không lấy tên hoặc sơ đồ dòng họ trong ảnh tham khảo. Tệp ảnh nằm tại public/ornament.webp.
- Sơ đồ tự xếp theo từng đời, mỗi đời cùng một hàng. Mỗi người trực hệ chỉ xuất hiện một lần, tất cả vợ/chồng nằm liền kề cùng đời. Con được xếp theo thứ tự con đã nhập; đường dọc đi từ cha/mẹ trực hệ. Chi tiết mẹ/cha còn lại theo dữ liệu hiện có trong popup/hồ sơ.
- Khách chỉ xem họ tên xếp dọc, bấm để xem tóm tắt (con, vợ/chồng, ngày giỗ); admin hiển thị thêm thông tin và bấm để sửa. Giữ nút Xem như khách.
- Có nút Vừa khung, tăng/giảm tỷ lệ; chạm hai ngón để thu phóng, kéo sơ đồ, toàn màn hình và xoay ngang. Chữ co nhỏ theo độ dài tiếng.
- Sao lưu JSON trên web cũ trước khi cập nhật; chạy CAP_NHAT_V3.bat hoặc firebase deploy --only hosting --project hodoanchuancach --account EMAIL (thay EMAIL bằng tài khoản Google quản lý dự án). Không thay đổi Firestore, Authentication, cấu hình hay dữ liệu. Sau khi deploy, tải lại trang.
- Đã kiểm tra cú pháp JS và logic tạo sơ đồ bằng dữ liệu giả lập (3 đời, nhiều hôn phối, chế độ khách/admin, tỷ lệ vừa khung). Chưa chạy kiểm thử giao diện trên trình duyệt thật vì Chromium của môi trường không khả dụng; chưa deploy hoặc thử ghi Firebase thật.

---

# V3.8 — Ô họ tên dọc trên cây gia phả

Khách vẫn xem sơ đồ cây như V3.6; mỗi ô tên hẹp, chữ in hoa, mỗi tiếng một dòng (ĐOÀN / THANH / HÓA). Bấm tên để xem popup. Admin xem đầy đủ như cũ, có nút Xem như khách. Hỗ trợ điện thoại. Cập nhật bằng `firebase deploy --only hosting --project hodoanchuancach`. Không đổi Firestore, cấu hình dữ liệu hoặc Authentication.

---

# V3.6 — Cây gia phả dành cho khách

Khách xem chính sơ đồ cây từ trên xuống dưới như admin, mỗi ô chỉ có họ tên. Giữ đường nối hôn phối và nhánh con theo dữ liệu hiện tại. Bấm tên để mở popup. Admin dùng Xem như khách để kiểm tra. Khách cũng có tìm kiếm, thu phóng, xoay ngang và toàn màn hình.

Cập nhật Hosting: `firebase deploy --only hosting --project hodoanchuancach`. Không thay đổi Firestore, tài khoản hoặc cấu trúc dữ liệu.

---

# Gia phả họ Đoàn V3.0 — hodoanchuancach

## Cập nhật website đang hoạt động
1. Đăng nhập quản trị trên web cũ, vào Sao lưu & dữ liệu, tải bản sao JSON. Đóng các tab web cũ trên mọi thiết bị quản trị để tránh ghi từ phiên bản cũ.
2. Giải nén ZIP V3 vào thư mục riêng. Mở PowerShell ở thư mục chứa firebase.json. Chạy `firebase login:list`, kiểm tra tài khoản rồi `firebase deploy --only hosting --project hodoanchuancach --account EMAIL` (thay EMAIL bằng Gmail đã đăng nhập có quyền dự án). Hoặc chạy CAP_NHAT_V3.bat.
3. Mở lại https://hodoanchuancach.web.app và Ctrl+F5. Không chạy firebase init, không xóa hay nhập lại cơ sở dữ liệu. Lệnh này chỉ cập nhật Hosting; Firestore, Authentication và rules hiện có không đổi.

## Hôn phối
- Vợ/chồng là hồ sơ riêng, cùng đời, có ngày mất và ngày giỗ riêng. Người trực hệ nam có nhãn Vợ, nữ có nhãn Chồng. Có thể thêm nhiều hôn phối, sắp xếp theo thứ tự.
- Bấm hồ sơ trực hệ rồi Thêm vợ/chồng. Nếu đã nhập chuỗi tên trước đây, bấm Tách hồ sơ tương ứng. Chuỗi cũ được giữ đến khi lưu thành công; tên phân tách bằng dấu chấm phẩy hoặc xuống dòng. Kiểm tra tên, số thứ tự và tình trạng trước khi lưu. Không tự suy đoán tình trạng sống/mất.
- Mở từng con, chọn cha/mẹ trực hệ, rồi chọn cha/mẹ còn lại từ danh sách hôn phối. Chưa biết thì giữ trống; con xuất hiện ở nhóm chưa xác định nếu có hôn phối. Thứ tự con vẫn tính chung trong nhánh trực hệ. Không xóa hồ sơ đang có quan hệ phụ thuộc.
- Cây lặp lại ô người trực hệ cho từng cặp nhưng chỉ có một hồ sơ và không tính trùng thống kê. Mô hình gắn hôn phối ngoài dòng trực hệ vào một người trực hệ; không hỗ trợ hôn phối giữa hai nhánh trực hệ độc lập.
- Dữ liệu cũ được đọc tương thích; trường mới spouseOf, unionOrder, otherParent được lưu khi quản trị viên lưu hồ sơ. Dữ liệu vẫn ở genealogy/doan, tài khoản admins không thay đổi. Giới hạn lưu một document và 650 KB JSON như trước.
- Khách đọc công khai; chỉ quản trị viên được sửa. Không nhập dữ liệu nhạy cảm hoặc dữ liệu cá nhân của người sống chưa đồng ý công khai. Giỗ âm lịch báo khi mở web, không gửi thông báo nền.

Đã thử giao diện Chromium với dữ liệu giả lập, tách hai hôn phối cũ, chọn mẹ cho từng con, kiểm tra khách chỉ đọc. Chưa thử lưu trên Firebase thật hoặc triển khai thực tế. Sao lưu trước khi cập nhật.

## V3.2
- Nút Xoay ngang và Toàn màn hình trong khu vực cây gia phả. Xoay ngang mô phỏng bằng CSS khi thiết bị đang dựng dọc; không bắt buộc xoay toàn bộ điện thoại.
- Nút thoát toàn màn hình và nút xoay lại. Nếu trình duyệt không hỗ trợ Fullscreen API, sử dụng khung phủ màn hình.
- Chỉ deploy hosting; không thay đổi dữ liệu hay quy tắc Firestore.

## V3.3 — giao diện khách và quản trị
- Khách (kể cả tài khoản không được cấp quyền admin): màn hình chính là bảng một cột họ tên, có tìm kiếm không dấu, sắp xếp theo đời và nhánh gia đình. Bấm tên để xem popup tóm tắt; không có biểu mẫu chỉnh sửa. Lịch giỗ vẫn là mục riêng dành cho khách.
- Admin: sau khi xác nhận quyền từ Firebase, tự chuyển sang cây gia phả đầy đủ như V3.2; đăng xuất trở về bảng dọc. Giữ nguyên nút xoay ngang, toàn màn hình và các thao tác quản trị.
- Chỉ thay đổi giao diện, không thay đổi cấu trúc dữ liệu, cấu hình hoặc Firestore rules. Việc rút gọn giao diện khách không làm dữ liệu Firestore trở thành bí mật: hồ sơ vẫn được đọc công khai theo rules hiện tại.
- Kiểm thử Chromium giả lập điện thoại 390 × 844, dùng dữ liệu mẫu và mô phỏng phân quyền; chưa kiểm thử trên Firebase thật. Kiểm tra danh sách, tìm kiếm, popup, chuyển admin/khách và không tràn ngang trang.
- Cập nhật: chạy firebase deploy --only hosting --project hodoanchuancach trong thư mục chứa firebase.json, hoặc dùng CAP_NHAT_V3.bat để chọn tài khoản. Không cần nhập lại dữ liệu.

## V3.4 — gia phả dạng văn bản và xem trước dành cho admin
- Giao diện khách: từng nhánh theo chiều dọc, tiêu đề con cả/con thứ n theo dữ liệu; họ tên, ngày giỗ âm lịch trong ngoặc, vợ/chồng và các con theo từng hôn phối. Tên người thân có hồ sơ đều mở popup tóm tắt. Có thể tìm không dấu theo tên người hoặc người thân trực tiếp. Các con chưa rõ cha/mẹ còn lại được giữ riêng; thông tin hôn phối dạng chữ cũ vẫn hiện nguyên văn.
- Admin bấm Xem như khách, sau đó Về quản trị; không cần đăng xuất. Chế độ xem trước ẩn thao tác ghi dữ liệu và giữ mục lịch giỗ.
- Đã kiểm thử giao diện Chromium ở kích thước 390 x 844, bằng cách nạp HTML/CSS/JS và dữ liệu giả lập, gồm hai vợ, một chồng, ba con thuộc các nhóm khác nhau, popup liên kết, tìm kiếm, ngày giỗ và chuyển quyền. Chưa kiểm thử kết nối Firebase thật.
- Chỉ cập nhật Hosting. Không thay cấu trúc dữ liệu, cấu hình Firebase hay quy tắc bảo mật. Sao lưu trước khi triển khai.

## V3.5 — chỉ họ tên trên danh sách khách
- Bảng khách một cột chỉ họ tên, bao gồm cả hồ sơ hôn phối, tìm kiếm theo tên. Không hiện ngày giỗ hay quan hệ trước khi bấm.
- Popup giữ thông tin cá nhân, ngày giỗ trong ngoặc, vợ/chồng và các con theo từng hôn phối. Mỗi con trên một dòng, kèm vợ/chồng và các con của người đó nếu có dữ liệu. Bấm tên người thân để xem tiếp.
- Admin vẫn có nút Xem như khách / Về quản trị. Chỉ cập nhật Hosting, không đổi dữ liệu hoặc rules.
