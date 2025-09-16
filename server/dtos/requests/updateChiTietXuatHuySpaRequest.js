import Joi from "joi";

class updateChiTietXuatHuySpaRequest {
    constructor(data) {
        this.MaChiTietXuatHuy = data.MaChiTietXuatHuy;
        this.MaXuatHuy = data.MaXuatHuy;
        this.MaSanPham = data.MaSanPham;
        this.MaChiNhanh = data.MaChiNhanh;
        this.SoLuong = data.SoLuong;
        this.DonGia = data.DonGia;
        this.ThanhTien = data.ThanhTien;
        this.GhiChu = data.GhiChu;
    }

    static validate(data) {
        const schema = Joi.object({
            MaChiTietXuatHuy: Joi.string().optional().messages({
                "any.unknown": "Không được phép sửa mã chi tiết xuất hủy."
            }),

            MaXuatHuy: Joi.string().length(6).required().messages({
                "string.empty": "Mã xuất hủy không được để trống.",
                "string.length": "Mã xuất hủy phải có 6 ký tự.",
                "any.required": "Mã xuất hủy là bắt buộc."
            }),

            MaSanPham: Joi.string().length(6).allow(null, "").messages({
                "string.empty": "Mã sản phẩm không được để trống.",
                "string.length": "Mã sản phẩm phải có 6 ký tự.",
                "any.required": "Mã sản phẩm là bắt buộc."
            }),

            MaChiNhanh: Joi.string().length(6).allow(null, "").messages({
                "string.empty": "Mã chi nhánh không được để trống.",
                "string.length": "Mã chi nhánh phải có 6 ký tự.",
                "any.required": "Mã chi nhánh là bắt buộc."
            }),

            SoLuong: Joi.number().precision(0).min(1).allow(null, "").messages({
                "number.base": "Số lượng phải là số.",
                "number.min": "Số lượng phải lớn hơn 0.",
                "any.required": "Số lượng là bắt buộc."
            }),

            DonGia: Joi.number().precision(0).min(0).allow(null, "").messages({
                "number.base": "Đơn giá phải là số.",
                "number.min": "Đơn giá không được âm.",
                "any.required": "Đơn giá là bắt buộc."
            }),

            ThanhTien: Joi.number().precision(0).min(0).allow(null, "").messages({
                "number.base": "Thành tiền phải là số.",
                "number.min": "Thành tiền không được âm.",
                "any.required": "Thành tiền là bắt buộc."
            }),

            GhiChu: Joi.string().max(100).allow(null, "").messages({
                "string.max": "Ghi chú tối đa 100 ký tự."
            })
        });

        return schema.validate(data, { abortEarly: false });
    }
}

export default updateChiTietXuatHuySpaRequest;
