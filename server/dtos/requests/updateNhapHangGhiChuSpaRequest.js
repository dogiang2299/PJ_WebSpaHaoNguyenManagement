import Joi from "joi";

class updateNhapHangGhiChuSpaRequest {
  constructor(data) {
    this.GhiChu = data.GhiChu;
  }
  static validate(data) {
    const schema = Joi.object({
        GhiChu: Joi.string().max(100).allow(null, "").messages({
          "string.max": "Ghi chú tối đa 100 ký tự.",
        })
      })
    return schema.validate(data, { abortEarly: false });
  }
}
export default updateNhapHangGhiChuSpaRequest;
