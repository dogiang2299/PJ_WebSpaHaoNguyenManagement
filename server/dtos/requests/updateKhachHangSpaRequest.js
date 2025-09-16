import Joi from "joi";

class updateKhachHangSpaRequest {
    constructor(data) {
        this.MaKhachHang = data.MaKhachHang;
        this.TenKhachHang = data.TenKhachHang;
        this.SDT = data.SDT;
        this.NgaySinh = data.NgaySinh;
        this.DiaChi = data.DiaChi;
        this.KhuVuc = data.KhuVuc;
        this.PhuongXa = data.PhuongXa;
        this.MaSoThue = data.MaSoThue;
        this.GioiTinh = data.GioiTinh;
        this.NguonKhach = data.NguonKhach;
        this.Email = data.Email;
        this.Facebook = data.Facebook;
        this.QuocTich = data.QuocTich;
        this.SoCMND = data.SoCMND;
        this.NhanVienPhuTrach = data.NhanVienPhuTrach;
        this.NhanVienLienHe = data.NhanVienLienHe;
        this.MaGioiThieu = data.MaGioiThieu;
        this.TienSuBenhLyDangMac = data.TienSuBenhLyDangMac;
        this.TienSuMangThaiHoacDiUngThuoc = data.TienSuMangThaiHoacDiUngThuoc;
        this.NhuCauHienTai = data.NhuCauHienTai;
        this.NgayTaoKhachHang = data.NgayTaoKhachHang;
        this.KhaNangTuVanHuongToi = data.KhaNangTuVanHuongToi;
        this.DichVuQuanTam = data.DichVuQuanTam;
        this.TenChuTheNganHang = data.TenChuTheNganHang;
        this.TenNganHang = data.TenNganHang;
        this.SoTaiKhoan = data.SoTaiKhoan;
    }

    static validate(data) {
        const schema = Joi.object({
            MaKhachHang: Joi.string().optional().messages({
                "any.unknown": "Không được sửa mã khách hàng."
            }),

            TenKhachHang: Joi.string().max(100).required().messages({
                "string.base": "Tên khách hàng phải là chuỗi.",
                "string.max": "Tên khách hàng tối đa 100 ký tự.",
                "any.required": "Tên khách hàng là bắt buộc."
            }),

            SDT: Joi.string().pattern(/^\d{10}$/).required().messages({
                "string.pattern.base": "Số điện thoại phải có 10 chữ số.",
                "any.required": "Số điện thoại là bắt buộc."
            }),

            NgaySinh: Joi.date().allow(null, "").optional().messages({
                            "date.base": "Ngày sinh không hợp lệ."
                        }),
                        NgayTaoKhachHang: Joi.date().allow(null, "").default(() => new Date()).messages({
                                        "date.base": "Thời gian tạo đơn phải là định dạng ngày hợp lệ."
                                    }),
            
                        DiaChi: Joi.string().allow(null, "").max(200).optional(),
            
                        KhuVuc: Joi.string().allow(null, "").max(200).optional(),
            
                        PhuongXa: Joi.string().allow(null, "").max(200).optional(),
            
                        MaSoThue: Joi.string().allow(null, "").max(10).optional(),
            
                        GioiTinh: Joi.string().allow(null, "").valid("Nam", "Nữ", "Khác").optional(),
            
                        NguonKhach: Joi.string().allow(null, "").max(200).optional(),
            
                        Email: Joi.string().allow(null, "").email().optional().messages({
                            "string.email": "Email không hợp lệ."
                        }),
            
                        Facebook: Joi.string().allow(null, "").max(200).optional(),
                        
                        QuocTich: Joi.string().max(50).allow(null, "").optional(),
            
                        SoCMND: Joi.string().max(12).allow(null, "").optional(),
            
                        NhanVienPhuTrach: Joi.string().allow(null, "").max(6).optional(),
            
                        NhanVienLienHe: Joi.string().allow(null, "").allow(null, "").max(6).optional(),
            
                        MaGioiThieu: Joi.string().allow(null, "").max(6).optional(),
            
                        TienSuBenhLyDangMac: Joi.string().allow(null, "").max(500).optional(),
            
                        TienSuMangThaiHoacDiUngThuoc: Joi.string().allow(null, "").max(500).optional(),
            
                        NhuCauHienTai: Joi.string().max(500).allow(null, "").optional(),
            
                        KhaNangTuVanHuongToi: Joi.string().allow(null, "").max(500).optional(),
            
                        DichVuQuanTam: Joi.string().allow(null, "").max(6).optional(),
            
                        TenChuTheNganHang: Joi.string().allow(null, "").max(100).optional(),
            
                        TenNganHang: Joi.string().max(100).allow(null, "").optional(),
            
                        SoTaiKhoan: Joi.string().max(100).allow(null, "").optional(),
                    });

        return schema.validate(data, { abortEarly: false });
    }
}

export default updateKhachHangSpaRequest;
