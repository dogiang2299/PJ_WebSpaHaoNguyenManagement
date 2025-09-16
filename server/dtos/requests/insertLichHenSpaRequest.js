import Joi from "joi";

class insertLichHenSpaRequest {
  constructor(data) {
    this.TenKhachHang = data.TenKhachHang;
    this.SDT = data.SDT;
    this.MaChiNhanh = data.MaChiNhanh;
    this.NgayHen = data.NgayHen;
    this.MaKhachHang = data.MaKhachHang;
    this.GioHen = data.GioHen;
    this.TrangThai = data.TrangThai;
    this.GhiChu = data.GhiChu;
    this.ChiTiet = data.ChiTiet;
  }

  static validate(data) {
    const schema = Joi.object({
      MaKhachHang: Joi.string().alphanum().max(20).optional().allow(null, ''), 
      TenKhachHang: Joi.string().max(100).required().messages({
        "string.empty": "Họ và tên không được để trống",
        "string.max": "Họ và tên không vượt quá 100 ký tự",
        "any.required": "Họ và tên là bắt buộc",
      }),
      SDT: Joi.string().pattern(/^[0-9]{10,11}$/).required().messages({
        "string.pattern.base": "Số điện thoại không hợp lệ",
        "any.required": "Số điện thoại là bắt buộc",
      }),
      MaLichHen: Joi.forbidden(),
      MaChiNhanh: Joi.string().length(6).required().messages({
        "string.length": "Mã chi nhánh phải gồm 6 ký tự",
        "any.required": "Mã chi nhánh là bắt buộc",
      }),
      NgayHen: Joi.date().required().messages({
        "date.base": "Ngày hẹn không hợp lệ",
        "any.required": "Ngày hẹn là bắt buộc",
      }),
      GioHen: Joi.string().required().messages({
        "string.empty": "Giờ hẹn là bắt buộc",
      }),
      TrangThai: Joi.string()
        .valid(
          "Chờ xác nhận",
          "Chưa tới",
          "Đang sử dụng",
          "Đã hoàn thành",
          "Đã hủy"
        )
         .default("Chờ xác nhận")
        .messages({
          // Thêm các trạng thái từ option
          "any.only": "Trạng thái không hợp lệ",
          "any.required": "Trạng thái là bắt buộc",
        }),
      GhiChu: Joi.string().max(255).allow(null, "").messages({
        "string.max": "Ghi chú không vượt quá 255 ký tự",
      }),
      ChiTiet: Joi.array()
        .items(
          Joi.object({
            MaChiTiet: Joi.number().integer().messages({ // Bỏ .required() ở đây để linh hoạt hơn
    "number.base": "Mã chi tiết phải là số nguyên.",
    "number.integer": "Mã chi tiết phải là số nguyên.",
    // "any.required": "Mã chi tiết là bắt buộc." // Bỏ dòng này nếu bạn muốn nó optional
    }),
            MaDichVu: Joi.string().length(6).required().messages({
              "any.required": "Mã dịch vụ là bắt buộc",
              "string.length": "Mã dịch vụ phải gồm 6 ký tự",
            }),
            MaNhanVien: Joi.string().length(6).allow(null, "").optional().messages({
              "string.length": "Mã dịch vụ phải gồm 6 ký tự",
            }),
            MaPhong: Joi.string().length(6).allow(null, "").optional().messages({
              "string.length": "Mã dịch vụ phải gồm 6 ký tự",
            }),
            MaGiuong: Joi.string().length(6).allow(null, "").optional().messages({
              "string.length": "Mã dịch vụ phải gồm 6 ký tự",
            }),
             ThoiGianBatDau: Joi.string()
            .pattern(/^([01]\d|2[0-3]):([0-5]\d)$/)  // định dạng HH:mm
            .label("Thời gian bắt đầu"),

          ThoiGianKetThuc: Joi.string()
            .pattern(/^([01]\d|2[0-3]):([0-5]\d)$/)
            .label("Thời gian kết thúc"), 
            SoLuong: Joi.number()
    .integer() // Đảm bảo là số nguyên
    .min(1)    // Số lượng tối thiểu là 1
    .optional() // Có thể không bắt buộc nhập, sẽ dùng default
    .default(1) // Giá trị mặc định là 1 (đồng bộ với database)
    .label("Số lượng"),
          })
        )
        .min(1)
        .required()
        .messages({
          "array.base": "Chi tiết dịch vụ không hợp lệ",
          "array.min": "Phải chọn ít nhất 1 dịch vụ",
          "any.required": "Chi tiết là bắt buộc",
        }),
    });

    return schema.validate(data, { abortEarly: false });
  }
}

export default insertLichHenSpaRequest;
