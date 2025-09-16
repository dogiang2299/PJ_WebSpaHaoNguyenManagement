import Joi from "joi";

class updateChiTietTraHangRequest {
  constructor(data) {
    this.MaChiTietDonTra = data.MaChiTietDonTra;
    this.MaTraHang = data.MaTraHang;
    this.MaSanPham = data.MaSanPham;
    this.SoLuongSPKhachTra = data.SoLuongSPKhachTra;
    this.DonGia = data.DonGia;
    this.ThanhTien = data.ThanhTien;
  }

  static validate(data) {
    const schema = Joi.object({
      MaChiTietDonTra: Joi.string().optional().messages({
        "any.unknown": "Không được phép sửa mã chi tiết đơn trả."
      }),

      MaTraHang: Joi.string().length(6).required().messages({
        "string.empty": "Mã trả hàng không được để trống.",
        "string.length": "Mã trả hàng phải có 6 ký tự.",
        "any.required": "Mã trả hàng là bắt buộc."
      }),

      MaSanPham: Joi.string().length(6).required().messages({
        "string.empty": "Mã sản phẩm không được để trống.",
        "string.length": "Mã sản phẩm phải có 6 ký tự.",
        "any.required": "Mã sản phẩm là bắt buộc."
      }),

      SoLuongSPKhachTra: Joi.number().precision(0).min(1).required().messages({
        "number.base": "Số lượng sản phẩm khách trả phải là số.",
        "number.min": "Số lượng phải ít nhất là 1.",
        "any.required": "Số lượng sản phẩm là bắt buộc."
      }),

      DonGia: Joi.number().precision(2).min(0).required().messages({
        "number.base": "Đơn giá phải là số.",
        "number.min": "Đơn giá không được âm.",
        "any.required": "Đơn giá là bắt buộc."
      }),

      ThanhTien: Joi.number().precision(2).min(0).required().messages({
        "number.base": "Thành tiền phải là số.",
        "number.min": "Thành tiền không được âm.",
        "any.required": "Thành tiền là bắt buộc."
      })
    });

    return schema.validate(data, { abortEarly: false });
  }
}

export default updateChiTietTraHangRequest;
