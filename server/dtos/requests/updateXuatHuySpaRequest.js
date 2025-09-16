import Joi from "joi";

class updateXuatHuySpaRequest {
  constructor(data) {
    this.MaXuatHuy = data.MaXuatHuy;
    this.ThoiGianXuatHuy = data.ThoiGianXuatHuy;
    this.MaChiNhanh = data.MaChiNhanh;
    this.TongGiaTriHuy = data.TongGiaTriHuy;
    this.GhiChu = data.GhiChu;
    this.TrangThai = data.TrangThai;
    this.ChiTiet = data.ChiTiet;
  }

  static validate(data, trangThaiHienTai = "Phiếu tạm") {
    let schema;

    if (trangThaiHienTai === "Hoàn thành") {
      // Chỉ cho phép sửa GhiChu
      schema = Joi.object({
        GhiChu: Joi.string().max(100).allow(null, "").required().messages({
          "string.max": "Ghi chú tối đa 100 ký tự.",
          "any.required": "Ghi chú là bắt buộc khi cập nhật phiếu đã hoàn thành.",
        }),
      });
    } else {
      // Validate đầy đủ
      schema = Joi.object({
        MaXuatHuy: Joi.string().length(6).optional().messages({
          "string.length": "Mã xuất hủy phải gồm 6 ký tự.",
        }),

        ThoiGianXuatHuy: Joi.date().optional().messages({
          "date.base": "Thời gian xuất hủy phải là ngày hợp lệ.",
        }),

        MaChiNhanh: Joi.string().length(6).required().messages({
          "string.empty": "Mã chi nhánh không được để trống.",
          "string.length": "Mã chi nhánh phải gồm 6 ký tự.",
          "any.required": "Mã chi nhánh là bắt buộc.",
        }),

        TongGiaTriHuy: Joi.number().precision(2).min(0).required().messages({
          "number.base": "Tổng tiền hủy phải là số.",
          "number.min": "Tổng tiền hủy không được âm.",
          "any.required": "Tổng tiền hủy là bắt buộc.",
        }),

        GhiChu: Joi.string().max(100).allow(null, "").messages({
          "string.max": "Ghi chú tối đa 100 ký tự.",
        }),

        TrangThai: Joi.string().valid("Phiếu tạm", "Hoàn thành", "Đã hủy"),

        ChiTiet: Joi.array()
          .items(
            Joi.object({
              MaChiTietXuatHuy: Joi.string().optional(),
              MaNhanVien: Joi.string().required(),
              MaSanPham: Joi.string().required(),
              SLHuy: Joi.number().min(1).required(),
              GiaTriHuy: Joi.number().min(0).required(),
            })
          )
          .required()
          .messages({
            "array.base": "Chi tiết phải là mảng các đối tượng hợp lệ.",
            "any.required": "Chi tiết là bắt buộc.",
          }),
      });
    }

    return schema.validate(data, { abortEarly: false });
  }

}

export default updateXuatHuySpaRequest;
