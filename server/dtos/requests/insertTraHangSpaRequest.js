import Joi from "joi";

class insertTraHangSpaRequest {
  constructor(data) {
    this.MaTraHang = data.MaTraHang;
    this.ThoiGianTraDon = data.ThoiGianTraDon;
    this.MaChiNhanh = data.MaChiNhanh;
    this.MaNhanVien = data.MaNhanVien;
    this.MaKhachHang = data.MaKhachHang;
    this.TongTienHang = data.TongTienHang;
    this.GiamGiaTraHang = data.GiamGiaTraHang;
    this.TongSauGiamGia = data.TongSauGiamGia;
    this.PhiTraHang = data.PhiTraHang;
    this.CanTraKhach = data.CanTraKhach;
    this.DaTraKhach = data.DaTraKhach;
    this.GhiChu = data.GhiChu;
    this.TrangThai = data.TrangThai;
    this.ChiTiet = data.ChiTiet;
  }

  static validate(data) {
    const schema = Joi.object({
      MaTraHang: Joi.string().length(6).optional().messages({
        "string.length": "Mã trả hàng phải gồm 6 ký tự."
      }),

      ThoiGianTraDon: Joi.date().optional().messages({
        "date.base": "Thời gian trả đơn phải là ngày hợp lệ."
      }),

      MaChiNhanh: Joi.string().length(6).required().messages({
        "string.empty": "Mã chi nhánh không được để trống.",
        "string.length": "Mã chi nhánh phải gồm 6 ký tự.",
        "any.required": "Mã chi nhánh là bắt buộc."
      }),

      MaNhanVien: Joi.string().length(6).required().messages({
        "string.empty": "Mã nhân viên không được để trống.",
        "string.length": "Mã nhân viên phải gồm 6 ký tự.",
        "any.required": "Mã nhân viên là bắt buộc."
      }),

      MaKhachHang: Joi.string().length(6).required().messages({
        "string.empty": "Mã khách hàng không được để trống.",
        "string.length": "Mã khách hàng phải gồm 6 ký tự.",
        "any.required": "Mã khách hàng là bắt buộc."
      }),

      TongTienHang: Joi.number().precision(2).min(0).optional().messages({
        "number.base": "Tổng tiền hàng phải là số.",
        "number.min": "Tổng tiền hàng không được âm."
      }),

      GiamGiaTraHang: Joi.number().precision(2).min(0).optional().messages({
        "number.base": "Giảm giá phải là số.",
        "number.min": "Giảm giá không được âm."
      }),

      TongSauGiamGia: Joi.number().precision(2).min(0).optional().messages({
        "number.base": "Tổng sau giảm giá phải là số.",
        "number.min": "Tổng sau giảm giá không được âm."
      }),

      PhiTraHang: Joi.number().precision(2).min(0).optional().messages({
        "number.base": "Phí trả hàng phải là số.",
        "number.min": "Phí trả hàng không được âm."
      }),

      CanTraKhach: Joi.number().precision(2).min(0).optional().messages({
        "number.base": "Số tiền cần trả khách phải là số.",
        "number.min": "Số tiền cần trả không được âm."
      }),

      DaTraKhach: Joi.number().precision(2).min(0).optional().messages({
        "number.base": "Số tiền đã trả khách phải là số.",
        "number.min": "Số tiền đã trả không được âm."
      }),

      GhiChu: Joi.string().allow(null, "").max(255).messages({
        "string.max": "Ghi chú tối đa 255 ký tự."
      }),

      TrangThai: Joi.string().valid("Đã trả", "Đã hủy").optional().messages({
        "any.only": "Trạng thái chỉ được là 'Đã trả' hoặc 'Đã hủy'."
      }),

      ChiTiet: Joi.array().items(
        Joi.object({
          MaChiTietDonTra: Joi.string().optional(),
          MaSanPham: Joi.string().required().messages({
            "any.required": "Mã sản phẩm là bắt buộc."
          }),
          SoLuongSPKhachTra: Joi.number().min(1).required().messages({
            "number.base": "Số lượng phải là số.",
            "number.min": "Số lượng sản phẩm trả phải lớn hơn 0.",
            "any.required": "Số lượng sản phẩm trả là bắt buộc."
          }),
          DonGia: Joi.number().precision(2).min(0).required().messages({
            "number.base": "Đơn giá phải là số.",
            "number.min": "Đơn giá không được âm.",
            "any.required": "Đơn giá là bắt buộc."
          }),
          ThanhTien: Joi.number().precision(2).min(0).optional()
        })
      ).required().messages({
        "array.base": "Chi tiết trả hàng phải là mảng.",
        "any.required": "Chi tiết trả hàng là bắt buộc."
      })
    });

    return schema.validate(data, { abortEarly: false });
  }
}

export default insertTraHangSpaRequest;
