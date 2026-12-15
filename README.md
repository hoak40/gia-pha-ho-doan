# Gia phả họ Đoàn

Website tĩnh, tiếng Việt, không cần cài thư viện.

## Đăng lên GitHub Pages
1. Tạo repository public tên `gia-pha-ho-doan` (chỉ chứa mã nguồn, không đưa dữ liệu gia đình lên).
2. Tải các tệp trong thư mục này lên nhánh `main`, ở thư mục gốc.
3. Settings → Pages → Build and deployment → Deploy from a branch → main → / (root) → Save.
4. Sau khi GitHub triển khai xong, mở địa chỉ hiển thị trong Settings → Pages.

## Dùng thử
Mở `index.html` hoặc chạy `python -m http.server 8000` trong thư mục này. Tạo thành viên đầu tiên, sau đó mở hồ sơ và chọn Thêm con. Có thể tạo dữ liệu minh họa tại Sao lưu & dữ liệu.

## Dữ liệu và bảo mật
Dữ liệu lưu bằng localStorage theo trình duyệt và tên miền. Không tự đồng bộ thiết bị, không có đăng nhập, không gửi thông báo khi đóng website. Hãy xuất bản sao lưu JSON, giữ riêng và nhập lại trên thiết bị khác khi cần. Muốn dùng chung trực tuyến cần backend có xác thực và phân quyền (ví dụ Firebase). Không đăng bản sao lưu JSON chứa thông tin cá nhân lên repository công khai.

## Lịch giỗ
Ngày mất âm lịch hoặc dương lịch; lịch Việt Nam UTC+7. Có thể bỏ trống năm âm lịch nếu không rõ. Hiển thị ngày giỗ hôm nay đến hết ngày thứ 7 kể từ hôm nay; tháng nhuận mặc định lấy tháng thường, có tùy chọn ưu tiên tháng nhuận; ngày 30 tháng thiếu mặc định chuyển ngày 29, có thể chọn bỏ qua. Thuật toán thiên văn dựa trên phương pháp Hồ Ngọc Đức / Jean Meeus; ngày giáp ranh sóc có thể cần đối chiếu lịch chính thức, đặc biệt với dữ liệu lịch sử.

Mỗi hồ sơ có một liên kết cha/mẹ trực hệ; tên vợ/chồng là trường văn bản. Có thể lưu vợ/chồng thành hồ sơ riêng nếu cần theo dõi ngày giỗ.
