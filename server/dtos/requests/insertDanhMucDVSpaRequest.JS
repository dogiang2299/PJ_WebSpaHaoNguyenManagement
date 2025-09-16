import Joi from "joi";

class insertDanhMucDVSpaRequest {
    constructor(data) {
        this.TenDanhMucDichVu = data.TenDanhMucDichVu;
    }

    static validate(data) {
        const schema = Joi.object({
            TenDanhMucDichVu: Joi.string().max(100).required().messages({
                "string.empty": "Tên danh mục dịch vụ không được để trống.",
                "string.max": "Tên danh mục dịch vụ tối đa 100 ký tự.",
                "any.required": "Tên danh mục dịch vụ là bắt buộc."
            })
        });

        return schema.validate(data, { abortEarly: false });
    }
}

export default insertDanhMucDVSpaRequest;
