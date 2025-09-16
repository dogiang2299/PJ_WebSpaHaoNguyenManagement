import Joi from "joi";

class updateNhapHangSpaRequest {
  constructor(data) {
    this.MaNhapHang = data.MaNhapHang; //
    this.ThoiGianTaoPhieu = data.ThoiGianTaoPhieu; //
    this.MaNhaCungCap = data.MaNhaCungCap; //
    this.TongSoMatHang = data.TongSoMatHang; //
    (this.TongSoLuong = data.TongSoLuong), //
      (this.TongTienHang = data.TongTienHang), //
      (this.GiamGiaPhieuNhap = data.GiamGiaPhieuNhap); //
    this.CanTraNCC = data.CanTraNCC; //
    (this.TienDaTra = data.TienDaTra), //
      (this.TinhVaoCongNo = data.TinhVaoCongNo), //
      (this.GhiChu = data.GhiChu);
    this.TrangThai = data.TrangThai;
    (this.MaNguoiTaoPhieu = data.MaNguoiTaoPhieu),
      (this.MaChiNhanh = data.MaChiNhanh),
      (this.ChiTiet = data.ChiTiet);
    // Mapping mảng chi tiết nếu có
    if (Array.isArray(data.ChiTiet)) {
      this.ChiTiet = data.ChiTiet.map((item) => ({
        MaChiTietNhapHang: item.MaChiTietNhapHang,
        MaSanPham: item.MaSanPham,
        SoLuongNhap: item.SoLuongNhap,
        DonGiaNhap: item.DonGiaNhap,
        GiamGia: item.GiamGia,
        ThanhTien: item.ThanhTien,
      }));
    }
  }

  static validate(data, trangThaiHienTai = "Phiếu tạm") {
    let schema;

    if (trangThaiHienTai === "Hoàn thành") {
      // Chỉ cho phép sửa GhiChu
      schema = Joi.object({
        GhiChu: Joi.string().max(100).allow(null, "").required().messages({
          "string.max": "Ghi chú tối đa 100 ký tự.",
          "any.required":
            "Ghi chú là bắt buộc khi cập nhật phiếu đã hoàn thành.",
        }),
      });
    } else {
      // Validate đầy đủ
      schema = Joi.object({
        MaNhapHang: Joi.string().length(6).optional().messages({
          "string.length": "Mã nhập hàng phải gồm 6 ký tự.",
        }),

        ThoiGianTaoPhieu: Joi.date().optional().messages({
          "date.base": "Thời gian nhập hàng phải là ngày hợp lệ.",
        }),

        MaNhaCungCap: Joi.string().length(6).optional().messages({
          "string.empty": "Mã nhà cung cấp không được để trống.",
          "string.length": "Mã nhà cung cấp phải gồm 6 ký tự.",
          "any.required": "Mã nhà cung cấp là bắt buộc.",
        }),

        TongSoMatHang: Joi.number().precision(2).min(0).optional().messages({
          "number.base": "Tổng số mặt hàng phải là số.",
          "number.min": "Tổng số mặt hàng không được âm.",
          "any.required": "Tổng số mặt hàng là bắt buộc.",
        }),
        TongSoLuong: Joi.number().min(0).precision(2).optional(),

        TienDaTra: Joi.number().min(0).precision(2).optional(),

        TongTienHang: Joi.number().min(0).precision(0).optional(),

        TinhVaoCongNo: Joi.number().min(0).precision(0).optional(),

        GiamGiaPhieuNhap: Joi.number().min(0).precision(0).optional(),

        CanTraNCC: Joi.number().precision(2).min(0).optional().messages({
          "number.base": "Số tiền cần trả nhà cung cấp phải là số.",
          "number.min": "Số tiền cần trả nhà cung cấp không được âm.",
          "any.required": "Số tiền cần trả nhà cung cấp là bắt buộc.",
        }),

        GhiChu: Joi.string().max(100).allow(null, "").messages({
          "string.max": "Ghi chú tối đa 100 ký tự.",
        }),

        TrangThai: Joi.string().valid("Phiếu tạm", "Hoàn thành", "Đã hủy"),
        MaNguoiTaoPhieu: Joi.string().length(6).required().messages({
          "string.length": "Mã người tạo phiếu phải gồm 6 ký tự.",
          "any.required": "Mã người tạo phiếu là bắt buộc.",
        }),

        MaChiNhanh: Joi.string().length(6).required().messages({
          "string.length": "Mã chi nhánh phải gồm 6 ký tự.",
          "any.required": "Mã chi nhánh là bắt buộc.",
        }),
        ChiTiet: Joi.array()
          .items(
            Joi.object({
              MaChiTietNhapHang: Joi.string().length(6).optional(),

              MaSanPham: Joi.string().length(6).required().messages({
                "string.length": "Mã sản phẩm phải gồm 6 ký tự.",
                "any.required": "Mã sản phẩm là bắt buộc.",
              }),

              SoLuongNhap: Joi.number()
                .min(0)
                .precision(2)
                .required()
                .messages({
                  "number.base": "Số lượng nhập phải là số.",
                  "any.required": "Số lượng nhập là bắt buộc.",
                }),

              DonGiaNhap: Joi.number().min(0).precision(2).required().messages({
                "number.base": "Đơn giá nhập phải là số.",
                "any.required": "Đơn giá nhập là bắt buộc.",
              }),

              GiamGia: Joi.number().min(0).precision(2).optional(),

              ThanhTien: Joi.number().min(0).precision(2).optional(),             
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

export default updateNhapHangSpaRequest;
