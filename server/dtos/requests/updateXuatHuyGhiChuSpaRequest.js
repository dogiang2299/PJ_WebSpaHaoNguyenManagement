import Joi from "joi";

class updateXuatHuyGhiChuSpaRequest {
  constructor(data) {
    this.GhiChu = data.GhiChu;
  }
  static validate(data) {
    const schema = Joi.object({
        GhiChu: Joi.string().max(100).allow(null, "").required().messages({
          "string.max": "Ghi chú tối đa 100 ký tự.",
          "any.required": "Ghi chú là bắt buộc khi cập nhật phiếu đã hoàn thành.",
        })
      })
    return schema.validate(data, { abortEarly: false });
  }
}
export default updateXuatHuyGhiChuSpaRequest;
