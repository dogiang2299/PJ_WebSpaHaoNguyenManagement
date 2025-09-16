import Joi from "joi";

class updateNguoiDungRequest {
    constructor(data) {
        this.TenDangNhap = data.TenDangNhap;
        this.MatKhau = data.MatKhau;
        this.Email = data.Email;
        this.SDT = data.SDT;
        this.GhiChu = data.GhiChu;
        this.MaChiNhanh = data.MaChiNhanh;
        this.QuyenHan = data.QuyenHan;
        this.TrangThai = data.TrangThai;
    }

    static validate(data) {
        const schema = Joi.object({
            TenDangNhap: Joi.string()
                .max(100)
                .optional()
                .messages({
                    "string.max": "Tên đăng nhập tối đa 100 ký tự."
                }),

            MatKhau: Joi.string()
                .min(6)
                .max(100)
                .optional()
                .messages({
                    "string.min": "Mật khẩu phải có ít nhất 6 ký tự.",
                    "string.max": "Mật khẩu tối đa 100 ký tự."
                }),

            Email: Joi.string()
                .email()
                .max(100)
                .optional()
                .messages({
                    "string.email": "Email không hợp lệ.",
                    "string.max": "Email tối đa 100 ký tự."
                }),

            SDT: Joi.string()
                .pattern(/^[0-9]{10}$/)
                .allow(null, "")
                .optional()
                .messages({
                    "string.pattern.base": "Số điện thoại phải có đúng 10 chữ số.",
                }),

            GhiChu: Joi.string()
                .max(100)
                .allow(null, "")
                .optional()
                .messages({
                    "string.max": "Ghi chú tối đa 100 ký tự."
                }),

            MaChiNhanh: Joi.string()
                .max(6)
                .allow(null, "")
                .optional()
                .messages({
                    "string.max": "Mã chi nhánh tối đa 6 ký tự."
                }),

            QuyenHan: Joi.string()
                .valid("Admin", "Nhân viên", "Khách hàng")
                .optional()
                .messages({
                    "any.only": "Quyền hạn chỉ có thể là 'Admin', 'Nhân viên' hoặc 'Khách hàng'."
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

export default updateNguoiDungRequest;
