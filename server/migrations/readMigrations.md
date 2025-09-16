🛠 Migrate trong Sequelize dùng để làm gì?
Migration trong Sequelize có mục đích chính là quản lý thay đổi cấu trúc của database một cách có hệ thống, thay vì phải chỉnh sửa database bằng tay.

Khi chị chạy lệnh npx sequelize-cli db:migrate, Sequelize sẽ: 
✅ Tạo bảng mới nếu chưa có.
✅ Cập nhật bảng hiện có nếu có thay đổi trong migration mới.
✅ Giữ lịch sử thay đổi trong bảng SequelizeMeta, giúp rollback dễ dàng nếu cần.

🤔 Chị đã có đầy đủ bảng rồi, vậy có cần migrate nữa không?
🔹 Nếu không có thay đổi gì về database → Không cần chạy migrate nữa vì database đã khớp với các migration trước đó.

🔹 Nếu chị muốn thay đổi cấu trúc bảng (thêm cột, sửa kiểu dữ liệu, xóa bảng, v.v.)
👉 Chị tạo file migration mới, rồi chạy lại migrate. Ví dụ:

- npx sequelize-cli migration:generate --name add_phone_to_users
sau đó chạy lại: 
- npx sequelize-cli db:migrate
🔹 Nếu muốn rollback (hoàn tác migration cũ)
Chạy lệnh này để xóa hết migration và làm lại từ đầu:
npx sequelize-cli db:migrate:undo:all
npx sequelize-cli db:migrate
npx sequelize-cli db:migrate:undo


🎯 Tổng Kết:
Bảng đã có sẵn? 👉 Chỉ cần viết model, bỏ qua migration.

Muốn sửa bảng sau này? 👉 Dùng migration nhưng KHÔNG createTable().

Không nên chạy db:migrate nếu bảng đã tồn tại, trừ khi chị biết rõ mình đang làm gì.

🔥 Chốt: Nếu CSDL đã có bảng, chỉ cần tạo model và dùng luôn, đỡ mất công migrate lại! 🚀