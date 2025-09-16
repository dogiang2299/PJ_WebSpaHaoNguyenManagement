import Joi from "joi";

class insertGiamTruSpaRequest {
    constructor(data) {
        this.TenGiamTru = data.TenGiamTru;
        this.DonViGiamTru = data.DonViGiamTru;
        this.TheoSoLan = data.TheoSoLan;
        this.KhoanGiamTru = data.KhoanGiamTru;
    }

    static validate(data) {
        const schema = Joi.object({
            TenGiamTru: Joi.string().max(100).required().messages({
                "string.empty": "Tên giảm trừ không được để trống.",
                "string.max": "Tên giảm trừ tối đa 100 ký tự.",
                "any.required": "Tên giảm trừ là bắt buộc."
            }),

            DonViGiamTru: Joi.string().valid("VND", "%").max(50).required().messages({
                "string.empty": "Đơn vị giảm trừ không được để trống.",
                "string.max": "Đơn vị giảm trừ tối đa 50 ký tự.",
                "any.only": "Đơn vị giảm trừ phải là 'VND' hoặc '%'.",
                "any.required": "Đơn vị giảm trừ là bắt buộc."
            }),

            TheoSoLan: Joi.number().precision(2).min(0).required().messages({
                "number.base": "Số lần phải là số.",
                "number.min": "Số lần không thể nhỏ hơn 0.",
                "any.required": "Số lần là bắt buộc."
            }),

            KhoanGiamTru: Joi.number().precision(2).min(0).required().messages({
                "number.base": "Khoản giảm trừ phải là số.",
                "number.min": "Khoản giảm trừ không thể nhỏ hơn 0.",
                "any.required": "Khoản giảm trừ là bắt buộc."
            })
        });

        return schema.validate(data, { abortEarly: false });
    }
}

export default insertGiamTruSpaRequest;
