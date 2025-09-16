import Joi from "joi";

class updateNhanVienSpaRequest {
    constructor(data) {
        this.MaNhanVien = data.MaNhanVien;
        this.TenNhanVien = data.TenNhanVien;
        this.HinhAnhNhanVien = data.HinhAnhNhanVien;
        this.SDT = data.SDT;
        this.ChiNhanhLamViec = data.ChiNhanhLamViec;
        this.ChiNhanhTraLuong = data.ChiNhanhTraLuong;
        this.NgayBatDauLamViec = data.NgayBatDauLamViec;
        this.TaiKhoanDangNhap = data.TaiKhoanDangNhap;
        this.GhiChu = data.GhiChu;
        this.SoCMND = data.SoCMND;
        this.GioiTinh = data.GioiTinh;
        this.NgaySinh = data.NgaySinh;
        this.DiaChi = data.DiaChi;
        this.KhuVuc = data.KhuVuc;
        this.PhuongXa = data.PhuongXa;
        this.Email = data.Email;
        this.Facebook = data.Facebook;
        this.MaThuong = data.MaThuong;
        this.MaPhuCap = data.MaPhuCap;
        this.MaGiamTru = data.MaGiamTru;
        this.TrangThaiNhanVien = data.TrangThaiNhanVien;
    }

    static validate(data) {
        const schema = Joi.object({
            MaNhanVien: Joi.string().optional().messages({
                "any.unknown": "Không được sửa mã nhân viên."
            }),

            TenNhanVien: Joi.string().max(100).required().messages({
                "string.base": "Tên nhân viên phải là chuỗi.",
                "string.max": "Tên nhân viên tối đa 100 ký tự.",
                "any.required": "Tên nhân viên là bắt buộc."
            }),

            HinhAnhNhanVien: Joi.string().max(500).allow(null, "").messages({
                "string.max": "Đường dẫn hình ảnh tối đa 500 ký tự."
            }),

            SDT: Joi.string()
                .pattern(/^[0-9]{10}$/)
                .required()
                .messages({
                    "string.pattern.base": "Số điện thoại phải có 10 chữ số.",
                    "any.required": "Số điện thoại là bắt buộc."
                }),

            ChiNhanhLamViec: Joi.string().max(6).required().messages({
                "string.max": "Mã chi nhánh làm việc tối đa 6 ký tự.",
                "any.required": "Chi nhánh làm việc là bắt buộc."
            }),

            ChiNhanhTraLuong: Joi.string().max(6).required().messages({
                "string.max": "Mã chi nhánh trả lương tối đa 6 ký tự.",
                "any.required": "Chi nhánh trả lương là bắt buộc."
            }),

            NgayBatDauLamViec: Joi.date().iso().allow(null).messages({
                "date.base": "Ngày bắt đầu làm việc không hợp lệ."
            }),

            TaiKhoanDangNhap: Joi.string().max(6).allow(null, "").messages({
                "string.max": "Mã tài khoản đăng nhập tối đa 6 ký tự."
            }),

            GhiChu: Joi.string().max(100).allow(null, "").messages({
                "string.max": "Ghi chú tối đa 100 ký tự."
            }),

            SoCMND: Joi.string()
                .pattern(/^[0-9]{9,12}$/)
                .allow(null, "")
                .messages({
                    "string.pattern.base": "Số CMND/CCCD phải có từ 9 đến 12 chữ số."
                }),

            GioiTinh: Joi.string().valid("Nam", "Nữ", "Khác").allow(null, "").messages({
                "any.only": "Giới tính chỉ có thể là 'Nam', 'Nữ' hoặc 'Khác'."
            }),

            NgaySinh: Joi.date().iso().allow(null).messages({
                "date.base": "Ngày sinh không hợp lệ."
            }),

            DiaChi: Joi.string().max(200).allow(null, "").messages({
                "string.max": "Địa chỉ tối đa 200 ký tự."
            }),

            KhuVuc: Joi.string().max(200).allow(null, "").messages({
                "string.max": "Khu vực tối đa 200 ký tự."
            }),

            PhuongXa: Joi.string().max(200).allow(null, "").messages({
                "string.max": "Phường/Xã tối đa 200 ký tự."
            }),

            Email: Joi.string().email().max(200).allow(null, "").messages({
                "string.email": "Email không hợp lệ.",
                "string.max": "Email tối đa 200 ký tự."
            }),

            Facebook: Joi.string().max(200).allow(null, "").messages({
                "string.max": "Facebook tối đa 200 ký tự."
            }),

            MaThuong: Joi.string().max(6).allow(null, "").messages({
                "string.max": "Mã thưởng tối đa 6 ký tự."
            }),

            MaPhuCap: Joi.string().max(6).allow(null, "").messages({
                "string.max": "Mã phụ cấp tối đa 6 ký tự."
            }),

            MaGiamTru: Joi.string().max(6).allow(null, "").messages({
                "string.max": "Mã giảm trừ tối đa 6 ký tự."
            }),
            TrangThaiNhanVien: Joi.string()
                                    .valid("Đang làm việc", "Đã nghỉ việc")
                                    .default("Đang làm việc") // Giá trị mặc định
                                    .messages({
                                        "any.only": "Trạng thái chỉ có thể là 'Đang làm việc' hoặc 'Đã nghỉ việc'."
                                    })
        });

        return schema.validate(data, { abortEarly: false });
    }
}

export default updateNhanVienSpaRequest;
