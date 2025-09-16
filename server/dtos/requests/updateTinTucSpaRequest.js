import Joi from "joi";

class updateTinTucSpaRequest {
    constructor(data) {
        this.MaTinTuc = data.MaTinTuc;
        this.TenTinTuc = data.TenTinTuc;
        this.MaLoaiTinTuc = data.MaLoaiTinTuc;
        this.NoiDungTinTuc = data.NoiDungTinTuc;
        this.HinhAnhTinTuc = data.HinhAnhTinTuc;
        this.TrangThai = data.TrangThai;
        this.NgayDang = data.NgayDang;
    }

    static validate(data) {
        const schema = Joi.object({
            MaTinTuc: Joi.string().optional().messages({
                "any.unknown": "Không được sửa mã tin tức."
            }),

            TenTinTuc: Joi.string().max(300).required().messages({
                "string.base": "Tên tin tức phải là chuỗi.",
                "string.max": "Tên tin tức tối đa 300 ký tự.",
                "any.required": "Tên tin tức là bắt buộc."
            }),

            MaLoaiTinTuc: Joi.string().max(6).required().messages({
                "string.max": "Mã loại tin tức tối đa 6 ký tự.",
                "any.required": "Mã loại tin tức là bắt buộc."
            }),

            NoiDungTinTuc: Joi.string().required().messages({
                "string.base": "Nội dung tin tức phải là chuỗi.",
                "any.required": "Nội dung tin tức là bắt buộc."
            }),

            HinhAnhTinTuc: Joi.string().max(255).allow(null, '').messages({
                "string.max": "Đường dẫn hình ảnh tối đa 255 ký tự."
            }),
 NgayDang: Joi.date().default(() => new Date()).messages({
                "date.base": "Thời gian tạo đơn phải là định dạng ngày hợp lệ."
            }),
            TrangThai: Joi.string().valid("Hiển thị", "Nháp").required().messages({
                "any.only": "Trạng thái phải là 'Hiển thị' hoặc 'Nháp'.",
                "any.required": "Trạng thái là bắt buộc."
            })
        });

        return schema.validate(data, { abortEarly: false });
    }
}

export default updateTinTucSpaRequest;
