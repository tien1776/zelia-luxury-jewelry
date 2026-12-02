# Quá trình phát triển — ZÉLIA

Tài liệu ghi lại các mốc đã thực hiện trên dự án landing page trang sức ZÉLIA.
Cập nhật lần cuối: 02/12/2026.

## 1. Mục tiêu

- Dựng landing page trang sức cao cấp theo hướng thiết kế từ một concept Dribbble.
- Giao diện tối ấm, vàng kim, chữ serif biên tập, ảnh trang sức.
- Nội dung tiếng Việt đầy đủ, font hỗ trợ dấu tiếng Việt.
- Giỏ hàng hoạt động thật ở phía client: thêm/xóa, số lượng, lưu qua lần tải lại.
- Checkout có VAT và phí vận chuyển, tạo đơn demo.
- Trang quản trị demo để quản lý sản phẩm, danh mục, đơn hàng và email đăng ký.
- Section danh mục trên landing, bấm để lọc sản phẩm trong bộ sưu tập.

## 2. Các mốc commit

| Commit | Nội dung |
| --- | --- |
| `04904c5` | Landing page ZÉLIA đầu tiên (Vite + React + Tailwind) |
| `c115d83` | Chuyển toàn bộ nội dung sang tiếng Việt, font hỗ trợ tiếng Việt |
| `6d978ec` | Giỏ hàng trượt: thêm/xóa, số lượng, tổng tiền, lưu localStorage |
| `d8182c0` | VAT 21%, phí vận chuyển, miễn phí từ $300, checkout demo |
| `b8819c9` | Admin panel demo: đăng nhập, sản phẩm, đơn hàng, dashboard |
| `e39cc65` | Danh mục sản phẩm: section lọc trên landing + quản lý trong admin |
| `a6474dc` | Refactor: helper dùng chung cho catalog và UI admin |

## 3. Chức năng hiện có

### Landing page

- Hero, statement, danh mục, bộ sưu tập, bán chạy, chế tác, đánh giá, newsletter, footer.
- Menu desktop và drawer mobile; bỏ qua nội dung cho keyboard.
- Section **Danh mục**: 5 thẻ (Nhẫn, Dây chuyền, Bông tai, Lắc tay, Vòng tay), kèm số món.
- Bấm thẻ danh mục sẽ cuộn tới bộ sưu tập và lọc đúng sản phẩm; có chip lọc và trạng thái rỗng.
- Ảnh local trong `public/images/`, không phụ thuộc ảnh bên ngoài.

### Giỏ hàng

- Drawer bên phải, khóa focus, đóng bằng `Escape`, trả focus về nút mở.
- Thêm sản phẩm, tăng/giảm số lượng (tối đa 9), xóa món.
- Lưu giỏ trong `localStorage` và khôi phục sau khi tải lại.
- Tạm tính, VAT 21%, vận chuyển $15, miễn phí từ $300; tổng = tạm tính + VAT + vận chuyển.
- Thanh toán tạo đơn demo, xóa giỏ và hiện mã đơn + tổng đã gồm VAT.

### Admin demo (`/admin`)

- Đăng nhập bằng mật khẩu demo, phiên lưu trong `sessionStorage`.
- **Tổng quan:** số sản phẩm, danh mục, tồn kho, đơn hàng, doanh thu ước tính, sản phẩm sắp hết, đơn gần đây, email đăng ký.
- **Sản phẩm:** thêm/sửa/xóa, ẩn/hiện, gán vị trí hiển thị, chọn ảnh, khôi phục catalog gốc.
- **Danh mục:** thêm/sửa/xóa, ẩn/hiện, đổi ảnh/mô tả; đổi tên tự cập nhật sản phẩm; chặn xóa khi còn sản phẩm.
- **Đơn hàng:** danh sách đơn demo, mở rộng để xem món và các dòng tiền.
- **Newsletter:** email hợp lệ ở landing được lưu và hiển thị trong dashboard.

## 4. Dữ liệu và lưu trữ

Catalog gốc nằm trong `src/lib/data.js` (`baseCatalog`, `baseCategories`).
Admin đọc/ghi bản sao trong `localStorage`:

| Key | Nội dung |
| --- | --- |
| `zelia.cart.v1` | Giỏ hàng |
| `zelia.admin.products.v1` | Catalog đã chỉnh |
| `zelia.admin.categories.v1` | Danh mục đã chỉnh |
| `zelia.admin.orders.v1` | Đơn demo |
| `zelia.admin.subscribers.v1` | Email đăng ký |
| `zelia.admin.session` | Phiên đăng nhập admin (`sessionStorage`) |

Quy ước dữ liệu:

- Sản phẩm tham chiếu danh mục bằng **tên danh mục**; đổi tên danh mục sẽ cập nhật các sản phẩm liên quan.
- Danh mục còn sản phẩm thì không xóa được.
- Khôi phục catalog gốc hoặc danh mục gốc có thể làm lệch tên danh mục đã đổi; UI và README đã cảnh báo.

## 5. Kiểm thử đã chạy

- `npm run build` pass qua từng mốc; bundle cuối khoảng 307 kB JS (88 kB gzip).
- Browser:
  - Giỏ hàng: thêm món, đổi số lượng, VAT và tổng đúng; tải lại vẫn còn giỏ.
  - Checkout: tạo mã đơn, xóa giỏ, đơn xuất hiện trong admin với đủ dòng tiền.
  - Admin: đăng nhập sai hiện lỗi; đăng nhập đúng vào dashboard.
  - Sản phẩm: sửa giá cập nhật landing; thêm/xóa/ẩn/hiện hoạt động.
  - Danh mục: đếm đúng 2/2/2/1/1; lọc đúng; đổi tên cập nhật sản phẩm; chặn xóa khi còn sản phẩm.
  - Newsletter: email lưu và hiện trong dashboard.
- Console không có lỗi; dữ liệu test đã được dọn sau khi kiểm tra.

## 6. Giới hạn và lưu ý

- Đây là **demo client-side**: không có backend, không có xác thực thật, không có thanh toán thật.
- Mật khẩu admin chỉ là hàng rào giao diện; dữ liệu chỉ nằm trên trình duyệt đang dùng.
- Không dùng để lưu dữ liệu thật hoặc thông tin thanh toán.
- Khi deploy tĩnh, cần cấu hình SPA rewrite để `/admin` trả về `index.html`.
- Nếu chuyển sang backend thật: thay xác thực phía client, xác thực lại giá/đơn ở server và không tin dữ liệu từ `localStorage`.
