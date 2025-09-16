import Joi from "joi";

class updateThuongRequest {
    constructor(data) {
        this.MaThuong = data.MaThuong;
        this.TenThuong = data.TenThuong;
        this.MaLoaiHinhThucHien = data.MaLoaiHinhThucHien;
        this.MaLoaiThuong = data.MaLoaiThuong;
        this.DonViThuong = data.DonViThuong;
        this.DoanhThuThuan = data.DoanhThuThuan;
    }

    static validate(data) {
        const schema = Joi.object({
            MaThuong: Joi.string().optional().messages({
                "any.unknown": "Không được sửa mã thưởng."
            }),

            TenThuong: Joi.string().max(100).required().messages({
                "string.base": "Tên thưởng phải là chuỗi.",
                "string.max": "Tên thưởng tối đa 100 ký tự.",
                "any.required": "Tên thưởng là bắt buộc."
            }),

            MaLoaiHinhThucHien: Joi.string().max(6).required().messages({
                "string.max": "Mã loại hình thực hiện tối đa 6 ký tự.",
                "any.required": "Mã loại hình thực hiện là bắt buộc."
            }),

            MaLoaiThuong: Joi.string().max(6).required().messages({
                "string.max": "Mã loại thưởng tối đa 6 ký tự.",
                "any.required": "Mã loại thưởng là bắt buộc."
            }),

            DonViThuong: Joi.string().valid("VND", "%").required().messages({
                "any.only": "Đơn vị thưởng chỉ có thể là 'VND' hoặc '%'.",
                "any.required": "Đơn vị thưởng là bắt buộc."
            }),

            DoanhThuThuan: Joi.number().min(0).required().messages({
                "number.base": "Doanh thu thuần phải là số.",
                "number.min": "Doanh thu thuần không thể âm.",
                "any.required": "Doanh thu thuần là bắt buộc."
            })
        });

        return schema.validate(data, { abortEarly: false });
    }
}

export default updateThuongRequest;