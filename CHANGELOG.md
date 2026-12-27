# Nhật ký thay đổi

Phiên bản theo [SemVer](https://semver.org/lang/vi/).

## Chưa phát hành

### Đổi

- `Input`, `Textarea`, `NativeSelect` có chữ 16px trên điện thoại: dưới cỡ đó Safari của iPhone tự phóng to trang khi bấm vào ô.
- `Input` có `error` thì có `aria-invalid`.
- Nút đặt trong `endAdornment` của `Input` bấm được, chẳng hạn để hiện mật khẩu. Trước đây mọi thứ ở đó đều không nhận chuột.

## [0.2.0] - 2026-12-25

Bản đầu tiên có số phiên bản để nơi khác ghim. So với những gì đang dùng dưới tên 0.1.0:

### Thêm

- `Slider`, `ColorInput`, `FileButton`, `NativeSelect`, `CommitInput`, `ColumnChart`, `PageHeader`.
- `density="compact"` cho `Input` và `Checkbox`; `pressed` cho `Button` và `IconButton`; `variant="tile"` cho `SelectableItem`.
- `FileUpload` nhận chữ đã dịch.
- `UiTextsProvider`: đổi ngôn ngữ của những chữ component tự có (nút đóng, tăng, giảm, chuyển trang, đang tải). Không dùng thì vẫn là tiếng Việt như cũ.

### Đổi

- Nút, ô nhập và ô chọn cùng một chiều cao; một màu nhấn. App đang dùng sẽ thấy khác đi.
- App tự chạy Tailwind phải có `@metap/ui/dist` trong `content`, nếu không thì thiếu class.

### Sửa

- `Autocomplete` hiện tên của giá trị có sẵn từ đầu; `NumberInput` do app điều khiển xoá trống được.
