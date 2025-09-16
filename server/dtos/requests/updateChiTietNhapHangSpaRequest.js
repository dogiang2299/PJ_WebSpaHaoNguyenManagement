import Joi from "joi";

class updateChiTietNhapHangSpaRequest {
  constructor(data) {
    this.MaChiTietNhapHang = data.MaChiTietNhapHang;  // có thể undefined – DB tự sinh
    this.MaNhapHang        = data.MaNhapHang;
    this.MaNguoiTaoPhieu   = data.MaNguoiTaoPhieu;
    this.MaChiNhanh        = data.MaChiNhanh;
    this.MaSanPham         = data.MaSanPham;
    this.SoLuongNhap       = data.SoLuongNhap;
    this.DonGiaNhap        = data.DonGiaNhap;
    this.GiamGia           = data.GiamGia;
    this.ThanhTien         = data.ThanhTien;
  }

  static validate(data) {
    const schema = Joi.object({
      MaChiTietNhapHang: Joi.string().length(10).optional(),

      MaNhapHang: Joi.string().length(6).required().messages({
        "string.empty"  : "Mã nhập hàng không được để trống.",
        "string.length" : "Mã nhập hàng phải có 6 ký tự.",
        "any.required"  : "Mã nhập hàng là bắt buộc."
      }),

      MaNguoiTaoPhieu: Joi.string().length(6).required().messages({
        "string.empty"  : "Mã người tạo phiếu không được để trống.",
        "string.length" : "Mã người tạo phiếu phải có 6 ký tự.",
        "any.required"  : "Mã người tạo phiếu là bắt buộc."
      }),

      MaChiNhanh: Joi.string().length(6).required().messages({
        "string.empty"  : "Mã chi nhánh không được để trống.",
        "string.length" : "Mã chi nhánh phải có 6 ký tự.",
        "any.required"  : "Mã chi nhánh là bắt buộc."
      }),

      MaSanPham: Joi.string().length(6).required().messages({
        "string.empty"  : "Mã sản phẩm không được để trống.",
        "string.length" : "Mã sản phẩm phải có 6 ký tự.",
        "any.required"  : "Mã sản phẩm là bắt buộc."
      }),

      SoLuongNhap: Joi.number().precision(2).min(0).required().messages({
        "number.base"  : "Số lượng nhập phải là số.",
        "number.min"   : "Số lượng nhập không được âm.",
        "any.required" : "Số lượng nhập là bắt buộc."
      }),

      DonGiaNhap: Joi.number().precision(2).min(0).required().messages({
        "number.base"  : "Đơn giá nhập phải là số.",
        "number.min"   : "Đơn giá nhập không được âm.",
        "any.required" : "Đơn giá nhập là bắt buộc."
      }),

      GiamGia: Joi.number().precision(2).min(0).allow(null, 0).messages({
        "number.base": "Giảm giá phải là số.",
        "number.min" : "Giảm giá không được âm."
      }),

      // (backend sẽ tự tính, nên optional)
      ThanhTien: Joi.number().precision(2).min(0).optional().messages({
        "number.base": "Thành tiền phải là số.",
        "number.min" : "Thành tiền không được âm."
      })
    });

    return schema.validate(data, { abortEarly: false });
  }
}

export default updateChiTietNhapHangSpaRequest;
