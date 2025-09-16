import Joi from "joi";

class updatePhongSpaRequest {
    constructor(data) {
        this.MaPhong = data.MaPhong;
        this.TenPhong = data.TenPhong;
        this.MaChiNhanh = data.MaChiNhanh;
        this.TrangThai = data.TrangThai;
    }

    static validate(data) {
        const schema = Joi.object({
            MaPhong: Joi.string().optional().messages({
                "any.unknown": "Không được sửa mã phòng."
            }),

            TenPhong: Joi.string().max(100).required().messages({
                "string.base": "Tên phòng phải là chuỗi.",
                "string.max": "Tên phòng tối đa 100 ký tự.",
                "any.required": "Tên phòng là bắt buộc."
            }),

            MaChiNhanh: Joi.string().max(6).required().messages({
                "string.max": "Mã chi nhánh tối đa 6 ký tự.",
                "any.required": "Mã chi nhánh là bắt buộc."
            }),

            TrangThai: Joi.string().valid(
                "Trống", "Đang sử dụng", "Đang vệ sinh", "Bảo trì", "Đã đặt trước", "Ngừng hoạt động"
            ).required().messages({
                "any.only": "Trạng thái phải là một trong các giá trị: 'Trống', 'Đang sử dụng', 'Đang vệ sinh', 'Bảo trì', 'Đã đặt trước', 'Ngừng hoạt động'.",
                "any.required": "Trạng thái là bắt buộc."
            })
        });

        return schema.validate(data, { abortEarly: false });
    }
}

export default updatePhongSpaRequest;