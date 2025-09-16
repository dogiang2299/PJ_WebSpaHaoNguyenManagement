import Joi from "joi";

class updateDanhMucDVSpaRequest {
    constructor(data) {
        this.MaDanhMucDichVu = data.MaDanhMucDichVu;
        this.TenDanhMucDichVu = data.TenDanhMucDichVu;
    }

    static validate(data) {
        const schema = Joi.object({
            MaDanhMucDichVu: Joi.string().optional().messages({
                    "any.unknown": "Không được sửa mã danh mục dịch vụ."
                }),
            
            TenDanhMucDichVu: Joi.string().max(100).required().messages({
                "string.empty": "Tên danh mục dịch vụ không được để trống.",
                "string.max": "Tên danh mục dịch vụ tối đa 100 ký tự.",
                "any.required": "Tên danh mục dịch vụ là bắt buộc."
            })
        });

        return schema.validate(data, { abortEarly: false });
    }
}

export default updateDanhMucDVSpaRequest;
