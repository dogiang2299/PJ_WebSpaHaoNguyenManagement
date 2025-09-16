import Joi from "joi";

class updateChiTietLichHenSpaRequest {
  constructor(data) {
    this.MaChiTiet = data.MaChiTiet;
    this.MaLichHen = data.MaLichHen;
    this.MaDichVu = data.MaDichVu;
    this.MaNhanVien = data.MaNhanVien;
    this.MaPhong = data.MaPhong;
    this.MaGiuong = data.MaGiuong;
    this.ThoiGianBatDau = data.ThoiGianBatDau;
    this.ThoiGianKetThuc = data.ThoiGianKetThuc;
    this.SoLuong = data.SoLuong;
  }

  static validate(data) {
    const schema = Joi.object({
      MaChiTiet: Joi.number().integer().messages({ // Bỏ .required() ở đây để linh hoạt hơn
          "number.base": "Mã chi tiết phải là số nguyên.",
          "number.integer": "Mã chi tiết phải là số nguyên.",
          // "any.required": "Mã chi tiết là bắt buộc." // Bỏ dòng này nếu bạn muốn nó optional
          }),
      MaLichHen: Joi.string().length(6).required().messages({
        "string.empty": "Mã lịch hẹn không được để trống.",
        "string.length": "Mã lịch hẹn phải gồm 6 ký tự.",
        "any.required": "Mã lịch hẹn là bắt buộc.",
      }),

      MaDichVu: Joi.string().length(6).required().messages({
        "string.empty": "Mã dịch vụ không được để trống.",
        "string.length": "Mã dịch vụ phải gồm 6 ký tự.",
        "any.required": "Mã dịch vụ là bắt buộc.",
      }),
      MaNhanVien: Joi.string().length(6).optional().messages({
                    "string.length": "Mã dịch vụ phải gồm 6 ký tự",
                  }),
                  MaPhong: Joi.string().length(6).optional().messages({
                    "string.length": "Mã dịch vụ phải gồm 6 ký tự",
                  }),
                  MaGiuong: Joi.string().length(6).optional().messages({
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
                                  .label("Số lượng")
    });

    return schema.validate(data, { abortEarly: false });
  }
}

export default updateChiTietLichHenSpaRequest;
