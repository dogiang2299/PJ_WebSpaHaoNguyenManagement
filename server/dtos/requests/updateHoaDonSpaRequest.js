import Joi from "joi";

class updateHoaDonSpaRequest {
  constructor(data) {
    this.ThoiGianTaoDon = data.ThoiGianTaoDon; //
    this.MaKhachHang = data.MaKhachHang; //
    this.TienHangBanDau = data.TienHangBanDau; //
    this.GiamGia = data.GiamGia; //
    this.TongTienSauGiamGia = data.TongTienSauGiamGia; //
    this.SoTienKhachDaThanhToan = data.SoTienKhachDaThanhToan; //
    this.MaChiNhanh = data.MaChiNhanh; //
    this.MaNguoiTaoPhieu = data.MaNguoiTaoPhieu; //
    this.PhuongThucThanhToan = data.PhuongThucThanhToan;
    this.TrangThai = data.TrangThai; //
    this.GhiChu = data.GhiChu; //
    this.TrangThaiThanhToan = data.TrangThaiThanhToan;
  }

  static validate(data) {
    const schema = Joi.object({
      ThoiGianTaoDon: Joi.date()
        .default(() => new Date())
        .messages({
          "date.base": "Thời gian tạo đơn phải là định dạng ngày hợp lệ.",
        }),

      MaKhachHang: Joi.string().max(6).allow(null).messages({
        "string.max": "Mã khách hàng tối đa 6 ký tự.",
      }),

      TienHangBanDau: Joi.number().precision(2).required().messages({
        "number.base": "Tiền hàng ban đầu phải là số.",
        "any.required": "Tiền hàng ban đầu là bắt buộc.",
      }),

      GiamGia: Joi.number().precision(2).required().messages({
        "number.base": "Giảm giá phải là số.",
        "any.required": "Giảm giá là bắt buộc.",
      }),

      TongTienSauGiamGia: Joi.number().precision(2).required().messages({
        "number.base": "Tổng tiền sau giảm giá phải là số.",
        "any.required": "Tổng tiền sau giảm giá là bắt buộc.",
      }),

      SoTienKhachDaThanhToan: Joi.number().precision(2).required().messages({
        "number.base": "Số tiền khách đã thanh toán phải là số.",
        "any.required": "Số tiền khách đã thanh toán là bắt buộc.",
      }),
      MaChiNhanh: Joi.string().length(6).required().messages({
        "string.empty": "Mã chi nhánh không được để trống.",
        "string.length": "Mã chi nhánh phải có 6 ký tự.",
        "any.required": "Mã chi nhánh là bắt buộc.",
      }),

      MaNguoiTaoPhieu: Joi.string().length(6).required().messages({
        "string.empty": "Mã người tạo phiếu không được để trống.",
        "string.length": "Mã người tạo phiếu phải có 6 ký tự.",
        "any.required": "Mã người tạo phiếu là bắt buộc.",
      }),
      PhuongThucThanhToan: Joi.string().valid(
        "Tiền mặt",
        "Thẻ",
        "Chuyển khoản"
      ),
      TrangThai: Joi.string()
        .valid("Hoàn thành", "Đã hủy")
        .required()
        .messages({
          "any.only": "Trạng thái không hợp lệ.",
          "any.required": "Trạng thái là bắt buộc.",
        }),

      GhiChu: Joi.string().max(100).allow(null, "").messages({
        "string.max": "Ghi chú tối đa 100 ký tự.",
      }),
       TrangThaiThanhToan: Joi.string()
        .valid('Chưa thanh toán','Đã thanh toán','Thanh toán một phần')
        .required()
        .messages({
          "any.only": "Trạng thái thanh toán không hợp lệ.",
          "any.required": "Trạng thái là bắt buộc.",
        }),
    });

    return schema.validate(data, { abortEarly: false });
  }
}

export default updateHoaDonSpaRequest;
