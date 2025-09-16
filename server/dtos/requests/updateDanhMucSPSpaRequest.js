import Joi from "joi";

class updateDanhMucSPSpaRequest {
    constructor(data) {
        this.MaDanhMucSanPham = data.MaDanhMucSanPham;
        this.TenDanhMucSanPham = data.TenDanhMucSanPham;
    }

    static validate(data) {
        const schema = Joi.object({
            MaDanhMucSanPham: Joi.string().optional().messages({
                                "any.unknown": "Không được sửa mã danh mục sản phẩm."
                            }),
            TenDanhMucSanPham: Joi.string().max(100).required().messages({
                "string.empty": "Tên danh mục sản phẩm không được để trống.",
                "string.max": "Tên danh mục sản phẩm tối đa 100 ký tự.",
                "any.required": "Tên danh mục sản phẩm là bắt buộc."
            })
        });

        return schema.validate(data, { abortEarly: false });
    }
}

export default updateDanhMucSPSpaRequest;
