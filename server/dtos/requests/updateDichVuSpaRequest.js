import Joi from "joi";

class updateDichVuSpaRequest {
    constructor(data) {
        this.MaDichVu = data.MaDichVu;
        this.TenDichVu = data.TenDichVu;
        this.MaDanhMucDichVu = data.MaDanhMucDichVu;
        this.DonGiaDichVu = data.DonGiaDichVu;
        this.ThoiGianThucHien = data.ThoiGianThucHien;
        this.HinhAnhDichVu = data.HinhAnhDichVu;
        this.VideoDichVu = data.VideoDichVu;
        this.MoTaDichVu = data.MoTaDichVu;
        this.GhiChu = data.GhiChu;
    }

    static validate(data) {
        const schema = Joi.object({
            MaDichVu: Joi.string().optional().messages({
                                                                "any.unknown": "Không được sửa mã dịch vụ."
                                                            }),
            
            TenDichVu: Joi.string().max(100).required().messages({
                "string.empty": "Tên dịch vụ không được để trống.",
                "string.max": "Tên dịch vụ tối đa 100 ký tự.",
                "any.required": "Tên dịch vụ là bắt buộc."
            }),

            MaDanhMucDichVu: Joi.string().max(6).required().messages({
                "string.empty": "Mã danh mục dịch vụ không được để trống.",
                "string.max": "Mã danh mục dịch vụ tối đa 6 ký tự.",
                "any.required": "Mã danh mục dịch vụ là bắt buộc."
            }),

            DonGiaDichVu: Joi.number().precision(2).min(0).required().messages({
                "number.base": "Đơn giá dịch vụ phải là số.",
                "number.min": "Đơn giá dịch vụ không thể nhỏ hơn 0.",
                "any.required": "Đơn giá dịch vụ là bắt buộc."
            }),

            ThoiGianThucHien: Joi.number().precision(2).min(0).required().messages({
                "number.base": "Thời gian thực hiện phải là số.",
                "number.min": "Thời gian thực hiện không thể nhỏ hơn 0.",
                "any.required": "Thời gian thực hiện là bắt buộc."
            }),

            HinhAnhDichVu: Joi.string().allow(null, "").messages({
                "string.base": "Hình ảnh dịch vụ phải là chuỗi."
            }),

            VideoDichVu: Joi.string().allow(null, "").messages({
                "string.base": "Video dịch vụ phải là chuỗi."
            }),

            MoTaDichVu: Joi.string().allow(null, "").messages({
                "string.base": "Mô tả dịch vụ phải là chuỗi."
            }),

            GhiChu: Joi.string().max(200).allow(null, "").messages({
                "string.max": "Ghi chú tối đa 200 ký tự."
            })
        });

        return schema.validate(data, { abortEarly: false });
    }
}

export default updateDichVuSpaRequest;
