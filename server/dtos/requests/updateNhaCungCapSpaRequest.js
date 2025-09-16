import Joi from "joi";

class updateNhaCungCapSpaRequest {
    constructor(data) {
        this.MaNhaCungCap = data.MaNhaCungCap;
        this.TenNhaCungCap = data.TenNhaCungCap;
        this.SDT = data.SDT;
        this.Email = data.Email;
        this.DiaChi = data.DiaChi;
        this.KhuVuc = data.KhuVuc;
        this.PhuongXa = data.PhuongXa;
        this.MaSoThue = data.MaSoThue;
        this.GhiChu = data.GhiChu;
    }

    static validate(data) {
        const schema = Joi.object({
            MaNhaCungCap: Joi.string().optional().messages({
                "any.unknown": "Không được sửa mã nhà cung cấp."
            }),

            TenNhaCungCap: Joi.string().max(100).required().messages({
                "string.base": "Tên nhà cung cấp phải là chuỗi.",
                "string.max": "Tên nhà cung cấp tối đa 100 ký tự.",
                "any.required": "Tên nhà cung cấp là bắt buộc."
            }),

            SDT: Joi.string()
                .pattern(/^[0-9]{10}$/)
                .required()
                .messages({
                    "string.pattern.base": "Số điện thoại phải có 10 chữ số.",
                    "any.required": "Số điện thoại là bắt buộc."
                }),

            Email: Joi.string().email().max(100).required().messages({
                "string.email": "Email không hợp lệ.",
                "string.max": "Email tối đa 100 ký tự.",
                "any.required": "Email là bắt buộc."
            }),

            DiaChi: Joi.string().max(100).allow(null, "").messages({
                "string.max": "Địa chỉ tối đa 100 ký tự."
            }),

            KhuVuc: Joi.string().max(200).allow(null, "").messages({
                "string.max": "Khu vực tối đa 200 ký tự."
            }),

            PhuongXa: Joi.string().max(200).allow(null, "").messages({
                "string.max": "Phường/Xã tối đa 200 ký tự."
            }),

            MaSoThue: Joi.string().max(100).allow(null, "").messages({
                "string.max": "Mã số thuế tối đa 100 ký tự."
            }),

            GhiChu: Joi.string().max(100).allow(null, "").messages({
                "string.max": "Ghi chú tối đa 100 ký tự."
            })
        });

        return schema.validate(data, { abortEarly: false });
    }
}

export default updateNhaCungCapSpaRequest;
