import Joi from "joi";

class insertKiemKhoGanDaySpaRequest {
  constructor(data) {
    this.MaKiemKhoGanDay = data.MaKiemKhoGanDay;
    this.MaKiemKho = data.MaKiemKho;
    this.ThoiGianKiemKho = data.ThoiGianKiemKho;
    this.MaSanPham = data.MaSanPham;
    this.ThaoTac = data.ThaoTac;
  }

  static validate(data) {
    const schema = Joi.object({
      MaKiemKhoGanDay: Joi.string().optional().messages({
        "string.base": "Mã kiểm kho gần đây phải là chuỗi.",
      }),

      MaKiemKho: Joi.string().optional().allow(null).messages({
        "string.base": "Mã kiểm kho phải là chuỗi.",
      }),

      ThoiGianKiemKho: Joi.date().default(new Date()).messages({
        "date.base": "Thời gian kiểm kho không hợp lệ.",
      }),

      MaSanPham: Joi.string().optional().allow(null).messages({
        "string.base": "Mã sản phẩm phải là chuỗi.",
      }),

      ThaoTac: Joi.string().max(100).optional().allow(null, "").messages({
        "string.base": "Thao tác phải là chuỗi.",
        "string.max": "Thao tác tối đa 100 ký tự.",
      }),
    });

    return schema.validate(data, { abortEarly: false });
  }
}

export default insertKiemKhoGanDaySpaRequest;
