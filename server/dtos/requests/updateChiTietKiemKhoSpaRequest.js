import Joi from "joi";

class updateChiTietKiemKhoSpaRequest {
    constructor(data) {
        this.MaChiTietKiemKho = data.MaChiTietKiemKho;
        this.MaKiemKho = data.MaKiemKho;
        this.MaSanPham = data.MaSanPham;
        this.SoLuongThucTe = data.SoLuongThucTe;
        this.SoLuongLech = data.SoLuongLech;
        this.GiaTriLech = data.GiaTriLech;
        this.TongThucTe = data.TongThucTe;
        this.TongLechTang = data.TongLechTang;
        this.TongLechGiam = data.TongLechGiam;
        this.TongChenhLech = data.TongChenhLech;
    }

    static validate(data) {
        const schema = Joi.object({
            MaChiTietKiemKho: Joi.string().max(10).required().messages({
                "string.base": "Mã chi tiết kiểm kho phải là chuỗi.",
                "string.max": "Mã chi tiết kiểm kho tối đa 10 ký tự.",
                "any.required": "Mã chi tiết kiểm kho là bắt buộc."
            }),

            MaKiemKho: Joi.string().max(6).required().messages({
                "string.base": "Mã kiểm kho phải là chuỗi.",
                "string.max": "Mã kiểm kho tối đa 6 ký tự.",
                "any.required": "Mã kiểm kho là bắt buộc."
            }),

            MaSanPham: Joi.string().max(6).required().messages({
                "string.base": "Mã sản phẩm phải là chuỗi.",
                "string.max": "Mã sản phẩm tối đa 6 ký tự.",
                "any.required": "Mã sản phẩm là bắt buộc."
            }),

            SoLuongThucTe: Joi.number().precision(0).min(0).required().messages({
                "number.base": "Số lượng thực tế phải là số.",
                "number.min": "Số lượng thực tế không được âm.",
                "any.required": "Số lượng thực tế là bắt buộc."
            }),

            SoLuongLech: Joi.number().precision(0).required().messages({
                "number.base": "Số lượng lệch phải là số.",
                "any.required": "Số lượng lệch là bắt buộc."
            }),

            GiaTriLech: Joi.number().precision(0).required().messages({
                "number.base": "Giá trị lệch phải là số.",
                "any.required": "Giá trị lệch là bắt buộc."
            }),

            TongThucTe: Joi.number().precision(0).required().messages({
                "number.base": "Tổng thực tế phải là số.",
                "any.required": "Tổng thực tế là bắt buộc."
            }),

            TongLechTang: Joi.number().precision(0).required().messages({
                "number.base": "Tổng lệch tăng phải là số.",
                "any.required": "Tổng lệch tăng là bắt buộc."
            }),

            TongLechGiam: Joi.number().precision(0).required().messages({
                "number.base": "Tổng lệch giảm phải là số.",
                "any.required": "Tổng lệch giảm là bắt buộc."
            }),

            TongChenhLech: Joi.number().precision(0).required().messages({
                "number.base": "Tổng chênh lệch phải là số.",
                "any.required": "Tổng chênh lệch là bắt buộc."
            }),
        });

        return schema.validate(data, { abortEarly: false });
    }
}

export default updateChiTietKiemKhoSpaRequest;
