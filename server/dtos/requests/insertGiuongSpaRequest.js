import Joi from "joi";

class insertGiuongSpaRequest {
    constructor(data) {
        this.TenGiuong = data.TenGiuong;
        this.MaPhong = data.MaPhong;
        this.TrangThai = data.TrangThai;
    }

    static validate(data) {
        const schema = Joi.object({
            TenGiuong: Joi.string().max(100).required().messages({
                "string.empty": "Tên giường không được để trống.",
                "string.max": "Tên giường tối đa 100 ký tự.",
                "any.required": "Tên giường là bắt buộc."
            }),

            MaPhong: Joi.string().max(6).required().messages({
                "string.empty": "Mã phòng không được để trống.",
                "string.max": "Mã phòng tối đa 6 ký tự.",
                "any.required": "Mã phòng là bắt buộc."
            }),

            TrangThai: Joi.string()
            .valid("Trống", "Đã đặt trước", "Đang sử dụng")
            .allow("", null)
                .messages({
                    "any.only": "Trạng thái phải là một trong các giá trị hợp lệ.",
                    "any.required": "Trạng thái là bắt buộc."
                }),
           
            
        });

        return schema.validate(data, { abortEarly: false });
    }
}

export default insertGiuongSpaRequest;
