class ResponseUser {
    constructor(user) {
        this.MaNguoiDung = user.MaNguoiDung;
        this.TenDangNhap = user.TenDangNhap;
        this.Email = user.Email;
        this.SDT = user.SDT;
        this.GhiChu = user.GhiChu;
        this.MaChiNhanh = user.MaChiNhanh;
        this.QuyenHan = user.QuyenHan;
        this.NgayTaoTaiKhoan = user.NgayTaoTaiKhoan;
    }
}
export default ResponseUser;