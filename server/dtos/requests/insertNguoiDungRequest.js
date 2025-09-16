import Joi from "joi";
import { argon2d } from "argon2";
class insertNguoiDungRequest {
    constructor(data) {
        this.TenDangNhap = data.TenDangNhap;
        this.MatKhau = data.MatKhau;
        this.Email = data.Email;
        this.SDT = data.SDT || null;
        this.GhiChu = data.GhiChu || null;
        this.MaChiNhanh = data.MaChiNhanh || null;
       // this.QuyenHan = data.QuyenHan;
        this.NgayTaoTaiKhoan = data.NgayTaoTaiKhoan || new Date();
        this.TrangThai = data.TrangThai;
    }

    static validate(data) {
        if (typeof data !== "object" || data === null) {
            throw new Error("Dữ liệu truyền vào validate() phải là một object hợp lệ.");
        }

        const schema = Joi.object({
            TenDangNhap: Joi.string().required()
                .max(100)
                .required()
                .messages({
                    "string.empty": "Tên đăng nhập không được để trống.",
                    "string.max": "Tên đăng nhập tối đa 100 ký tự."
                }),

            MatKhau: Joi.string().required()
                .max(100)
                .required()
                .messages({
                    "string.empty": "Mật khẩu không được để trống.",
                    "string.max": "Mật khẩu tối đa 100 ký tự."
                }),

            Email: Joi.string().required()
                .email()
                .max(100)
                .required()
                .messages({
                    "string.email": "Email không hợp lệ.",
                    "string.empty": "Email không được để trống.",
                    "string.max": "Email tối đa 100 ký tự."
                }),

            SDT: Joi.string()
                .pattern(/^[0-9]{10}$/)
                .allow(null)
                .messages({
                    "string.pattern.base": "Số điện thoại phải có đúng 10 chữ số.",
                }),

            GhiChu: Joi.string()
                .max(100)
                .allow(null, "")
                .messages({
                    "string.max": "Ghi chú tối đa 100 ký tự."
                }),

            MaChiNhanh: Joi.string()
                .max(6)
                .allow(null, "")
                .messages({
                    "string.max": "Mã chi nhánh tối đa 6 ký tự."
                }),

            // QuyenHan: Joi.string()
            //     .valid("Admin", "Nhân viên", "Khách hàng")
            //     .required()
            //     .messages({
            //         "any.only": "Trạng thái chỉ có thể là 'Admin', 'Nhân viên' hoặc 'Khách hàng'.",
            //         "any.required": "Trạng thái không được để trống."
            //     }),

            NgayTaoTaiKhoan: Joi.date()
                .default(() => new Date())
                .allow(null)
                .messages({
                    "date.base": "Ngày tạo tài khoản không hợp lệ."
                }),
            TrangThai: Joi.string()
                .valid("Tất cả", "Đang hoạt động", "Ngừng hoạt động")
                .messages({
                    "any.only": "Trạng thái chỉ có thể là 'Tất cả', 'Đang hoạt động' hoặc 'Ngừng hoạt động'.",
                }),
        });

        return schema.validate(data, { abortEarly: false });
    }
}

export default insertNguoiDungRequest;
