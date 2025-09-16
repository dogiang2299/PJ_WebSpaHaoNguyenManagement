import Joi from "joi";

class updateChiNhanhSpaRequest {
    constructor(data) {
        this.MaChiNhanh = data.MaChiNhanh;
        this.TenChiNhanh = data.TenChiNhanh;
        this.SDT = data.SDT;
        this.Email = data.Email;
        this.DiaChi = data.DiaChi;
        this.KhuVuc = data.KhuVuc;
        this.PhuongXa = data.PhuongXa;
        this.MuiGio = data.MuiGio;
        this.NgayLamViec = data.NgayLamViec;
    }

    static validate(data) {
        const schema = Joi.object({
            MaChiNhanh: Joi.string().optional().messages({
                            "any.unknown": "Không được sửa mã chi nhánh."
                        }),
            TenChiNhanh: Joi.string().max(255).required().messages({
                "string.empty": "Tên chi nhánh không được để trống.",
                "string.max": "Tên chi nhánh tối đa 255 ký tự.",
                "any.required": "Tên chi nhánh là bắt buộc."
            }),

            SDT: Joi.string().pattern(/^\d{10,11}$/).required().messages({
                "string.empty": "Số điện thoại không được để trống.",
                "string.pattern.base": "Số điện thoại phải có 10-11 chữ số.",
                "any.required": "Số điện thoại là bắt buộc."
            }),

            Email: Joi.string().email().allow(null, "").messages({
                "string.email": "Email không hợp lệ."
            }),

            DiaChi: Joi.string().allow(null, "").max(255).messages({
                "string.max": "Địa chỉ tối đa 255 ký tự."
            }),

            KhuVuc: Joi.string().allow(null, "").max(100).messages({
                "string.max": "Khu vực tối đa 100 ký tự."
            }),

            PhuongXa: Joi.string().allow(null, "").max(100).messages({
                "string.max": "Phường/Xã tối đa 100 ký tự."
            }),

            MuiGio: Joi.string().allow(null, "").max(50).messages({
                "string.max": "Múi giờ tối đa 50 ký tự."
            }),

            NgayLamViec: Joi.string().allow(null, "").max(50).messages({
                "string.max": "Ngày làm việc tối đa 50 ký tự."
            })
        });

        return schema.validate(data, { abortEarly: false });
    }
}

export default updateChiNhanhSpaRequest;
