import Joi from "joi";

class updateSanPhamSpaRequest {
    constructor(data) {
        this.MaSanPham = data.MaSanPham;//
        this.TenSanPham = data.TenSanPham;//
        this.HinhAnhSanPham = data.HinhAnhSanPham;//
        this.GiaNhap = data.GiaNhap;//
        this.GiaBan = data.GiaBan;//
        this.GiaUuDaiThuongMai = data.GiaUuDaiThuongMai;//
        this.SoLuongTonKho = data.SoLuongTonKho;///
        this.TrongLuongSanPham = data.TrongLuongSanPham;//
        this.NhanHieuXuatXu = data.NhanHieuXuatXu;//
        this.MoTaSanPham = data.MoTaSanPham;//
        this.GhiChu = data.GhiChu;//
        this.MaDanhMucSanPham = data.MaDanhMucSanPham;//
        this.DinhMucTonItNhat = data.DinhMucTonItNhat;//
        this.DinhMucTonNhieuNhat = data.DinhMucTonNhieuNhat;//
        this.NgayTaoSanPham = data.NgayTaoSanPham;//
        this.NgayCapNhatSanPham = data.NgayCapNhatSanPham;//
        this.DonViSanPham = data.DonViSanPham;//
        this.TrangThai = data.TrangThai;//

    }

    static validate(data) {
        const schema = Joi.object({
            MaSanPham: Joi.string().optional().messages({
                "any.unknown": "Không được sửa mã sản phẩm."
            }),
            
            TenSanPham: Joi.string().max(100).required().messages({
                "string.base": "Tên sản phẩm phải là chuỗi.",
                "string.max": "Tên sản phẩm tối đa 100 ký tự.",
                "any.required": "Tên sản phẩm là bắt buộc."
            }),
            
            HinhAnhSanPham: Joi.string().max(500).allow(null, ""),
            GiaNhap: Joi.number().min(0).required(),
            GiaBan: Joi.number().min(0).required(),
            GiaUuDaiThuongMai: Joi.number().min(0).allow(null, ""),
            SoLuongTonKho: Joi.number().min(0).required(),
            TrongLuongSanPham: Joi.number().min(0).allow(null, ""),
            NhanHieuXuatXu: Joi.string().max(200).allow(null, ""),
            MoTaSanPham: Joi.string().allow(null, ""),
            GhiChu: Joi.string().max(100).allow(null, ""),
            MaDanhMucSanPham: Joi.string().max(6).required(),
            DinhMucTonItNhat: Joi.number().min(0).allow(null, ""),
            DinhMucTonNhieuNhat: Joi.number().min(0).allow(null, ""),
            NgayTaoSanPham: Joi.date().allow(null, ""),
            NgayCapNhatSanPham: Joi.date().allow(null, ""),
            DonViSanPham: Joi.string().max(50).allow(null, ""),
            TrangThai: Joi.string()
                .valid("Hàng đang kinh doanh", "Hàng ngừng kinh doanh")
                .default("Hàng đang kinh doanh") // Giá trị mặc định
                .messages({
                    "any.only": "Trạng thái chỉ có thể là 'Hàng đang kinh doanh' hoặc 'Hàng ngừng kinh doanh'."
                })
        });
        
        return schema.validate(data, { abortEarly: false });
    }
}

export default updateSanPhamSpaRequest;
