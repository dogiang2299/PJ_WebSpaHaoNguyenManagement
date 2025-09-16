import Joi from "joi";

class updateChiTietHoaDonRequest {
    constructor(data) {
        this.MaChiTietHoaDon = data.MaChiTietHoaDon; //
        this.MaHoaDon = data.MaHoaDon;//
        this.KenhThucHien = data.KenhThucHien;//
        this.MaSanPham = data.MaSanPham;//
        this.SoLuongDonKhachMuaVaSuDung = data.SoLuongDonKhachMuaVaSuDung;//
        this.MaDichVu = data.MaDichVu;//
        this.SoLuongDichVuKhachMuaVaSuDung = data.SoLuongDichVuKhachMuaVaSuDung;//
    }

    static validate(data) {
        const schema = Joi.object({
            MaChiTietHoaDon: Joi.string().optional().messages({
                                        "any.unknown": "Không được sửa mã chi tiết hóa đơn."
                                    }),
            
            MaHoaDon: Joi.string().length(6).required().messages({
                "string.empty": "Mã hóa đơn không được để trống.",
                "string.length": "Mã hóa đơn phải có 6 ký tự.",
                "any.required": "Mã hóa đơn là bắt buộc."
            }),
           
            KenhThucHien: Joi.string().valid(
                "Khách đến trực tiếp", "Đặt lịch online", "Facebook", "Google",
                "Instagram", "Khách đặt qua điện thoại", "Khách giới thiệu",
                "Nhân viên giới thiệu", "Website", "Zalo", "Khác"
            ).allow(null, "").messages({
                "any.only": "Kênh thực hiện không hợp lệ.",
            }),

            MaSanPham: Joi.string().length(6).allow(null, "").messages({
                "string.length": "Mã sản phẩm phải có 6 ký tự."
            }),
           
            SoLuongDonKhachMuaVaSuDung: Joi.number().precision(0).min(0).required().messages({
                "number.base": "Số lượng đơn khách mua phải là số.",
                "number.min": "Số lượng đơn khách mua không được âm.",
                "any.required": "Số lượng đơn khách mua là bắt buộc."
            }),

            MaDichVu: Joi.string().length(6).allow(null, "").messages({
                "string.length": "Mã dịch vụ phải có 6 ký tự."
            }),
            
            SoLuongDichVuKhachMuaVaSuDung: Joi.number().precision(0).min(0).required().messages({
                "number.base": "Số lượng dịch vụ khách mua phải là số.",
                "number.min": "Số lượng dịch vụ khách mua không được âm.",
                "any.required": "Số lượng dịch vụ khách mua là bắt buộc."
            }),
            
          
        });

        return schema.validate(data, { abortEarly: false });
    }
}

export default updateChiTietHoaDonRequest;
