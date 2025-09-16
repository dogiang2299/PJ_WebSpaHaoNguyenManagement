import Joi from "joi";

class updateKiemKhoSpaRequest {
    constructor(data) {
        this.MaKiemKho = data.MaKiemKho;
        this.ThoiGianThucHienKiemKho = data.ThoiGianThucHienKiemKho;
        this.NgayCanBangKho = data.NgayCanBangKho;
        this.MaNhanVien = data.MaNhanVien;
        this.MaChiNhanh = data.MaChiNhanh;
        this.TongChenhLech = data.TongChenhLech;
        this.SoLuongLechTang = data.SoLuongLechTang;
        this.SoLuongLechGiam = data.SoLuongLechGiam;
        this.GhiChu = data.GhiChu;
        this.TrangThaiKiemKho = data.TrangThaiKiemKho;
    }
    

    static validate(data) {
        const schema = Joi.object({
            MaKiemKho: Joi.string().optional().messages({
                "any.unknown": "Không được sửa mã kiểm kho."
            }),
    
            ThoiGianThucHienKiemKho: Joi.date().default(new Date()).messages({
                "date.base": "Thời gian thực hiện kiểm kho không hợp lệ."
            }),
    
            NgayCanBangKho: Joi.date().default(new Date()).messages({
                "date.base": "Ngày thực hiện cân bằng kho không hợp lệ."
            }),
    
            MaNhanVien: Joi.string().max(6).required().messages({
                "string.base": "Mã nhân viên phải là chuỗi.",
                "string.max": "Mã nhân viên tối đa 6 ký tự.",
                "any.required": "Mã nhân viên là bắt buộc."
            }),
    
            MaChiNhanh: Joi.string().max(6).required().messages({
                "string.base": "Mã chi nhánh phải là chuỗi.",
                "string.max": "Mã chi nhánh tối đa 6 ký tự.",
                "any.required": "Mã chi nhánh là bắt buộc."
            }),
    
            TongChenhLech: Joi.number().precision(2).required().messages({
                "number.base": "Tổng chênh lệch phải là số.",
                "any.required": "Tổng chênh lệch là bắt buộc."
            }),
    
            SoLuongLechTang: Joi.number().precision(2).required().messages({
                "number.base": "Số lượng lệch tăng phải là số.",
                "any.required": "Số lượng lệch tăng là bắt buộc."
            }),
    
            SoLuongLechGiam: Joi.number().precision(2).required().messages({
                "number.base": "Số lượng lệch giảm phải là số.",
                "any.required": "Số lượng lệch giảm là bắt buộc."
            }),
    
            GhiChu: Joi.string().max(200).allow(null, "").optional().messages({
                "string.max": "Ghi chú tối đa 200 ký tự."
            }),
    
            TrangThaiKiemKho: Joi.string()
                .valid("Phiếu tạm", "Đã cân bằng kho", "Đã hủy")
                .required()
                .messages({
                    "any.only": "Trạng thái kiểm kho phải là 'Phiếu tạm', 'Đã cân bằng kho', hoặc 'Đã hủy'.",
                    "any.required": "Trạng thái kiểm kho là bắt buộc."
                }),
        });
    
        return schema.validate(data, { abortEarly: false });
    }
    }

export default updateKiemKhoSpaRequest;
