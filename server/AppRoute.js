import express from "express";
import multer from 'multer';
const path = require('path');
const router = express.Router();
import * as NguoiDungController from "./controllers/nguoiDungController.js";
import * as ChiNhanhController from "./controllers/chinhanhController.js";
import * as ChiTietLichHenController from "./controllers/chitietlichhenController.js";
import * as ChiTietKiemKhoController from "./controllers/chitietkiemkhoController.js"
import * as ChiTietHoaDonController from "./controllers/chitiethoadonController.js";
import * as ChiTietTraHangController from "./controllers/chitiettrahangController.js";
import * as ChiTietXuatHuyController from "./controllers/chitietxuathuyController.js";
import * as ChiTietNhapHangController from "./controllers/chitietnhaphangController.js";
import * as DanhMucDichVuController from "./controllers/danhmucdichvuController.js";
import * as DanMucSanPhamController from "./controllers/danhmucsanphamController.js";
import * as DichVuController from "./controllers/dichvuController.js";
import * as GiamTruController from "./controllers/giamtruController.js";
import * as GiuongController from "./controllers/giuongController.js";
import * as HoaDonController from "./controllers/hoadonController.js";
import * as KhachHangController from "./controllers/khachhangController.js";
import * as KiemKhoController from "./controllers/kiemkhoController.js";
import * as KiemKhoGanDayController from "./controllers/kiemkhogandayController.js";
import * as LichHenController from "./controllers/lichhenController.js";
import * as LoaiHinhThucHienController from "./controllers/loaihinhthuchienController.js";
import * as LoaiThuongController from "./controllers/loaithuongController.js";
import * as LoaiTinTucController from "./controllers/loaitintucController.js";
import * as NhaCungCapController from "./controllers/nhacungcapController.js";
import * as NhanVienController from "./controllers/nhanvienController.js";
import * as NhapHangController from "./controllers/nhaphangController.js";
import * as PhongController from "./controllers/phongController.js";
import * as PhuCapController from "./controllers/phucapController.js";
import * as SanPhamController from "./controllers/sanphamController.js";
import * as ThuongController from "./controllers/thuongController.js";
import * as TinTucController from "./controllers/tintucController.js";
import * as TraHangController from "./controllers/trahangController.js";
import * as XuatHuyController from "./controllers/xuathuyController.js";
import asyncHandler from "./middlewares/asyncHandler.js";
import validate from "./middlewares/validate.js";
import insertKiemKhoGanDaySpaRequest from "./dtos/requests/insertKiemKhoGanDaySpaRequest.js";
import updateKiemKhoGanDaySpaRequest from "./dtos/requests/updateKiemKhoGanDaySpaRequest.js";
import insertNguoiDungRequest from "./dtos/requests/insertNguoiDungRequest.js";
import loginNguoiDungRequest from "./dtos/requests/loginNguoiDungRequest.js";
import updateNguoiDungRequest from "./dtos/requests/updateNguoiDungRequest.js";
import insertChiNhanhSpaRequest from "./dtos/requests/insertChiNhanhSpaRequest.js";
import updateChiNhanhSpaRequest from "./dtos/requests/updateChiNhanhSpaRequest.js";
import insertChiTietLichHenSpaRequest from "./dtos/requests/insertChiTietLichHenSpaRequest.js";
import updateChiTietLichHenSpaRequest from "./dtos/requests/updateChiTietLichHenSpaRequest.js";
import insertChiTietHoaDonRequest from "./dtos/requests/insertChiTietHoaDonRequest.js";
import updateChiTietHoaDonSpaRequest from "./dtos/requests/updateChiTietHoaDonSpaRequest.js";
import insertChiTietKiemKhoSpaRequest from "./dtos/requests/insertChiTietKiemKhoSpaRequest.js";
import updateChiTietKiemKhoSpaRequest from "./dtos/requests/updateChiTietKiemKhoSpaRequest.js";
import insertChiTietNhapHangSpaRequest from "./dtos/requests/insertChiTietNhapHangSpaRequest.js";
import updateChiTietNhapHangSpaRequest from "./dtos/requests/updateChiTietNhapHangSpaRequest.js";
import insertChiTietTraHangRequest from "./dtos/requests/insertChiTietTraHangRequest.js";
import updateChiTietDonTraRequest from "./dtos/requests/updateChiTietTraHangRequest.js";
import insertChiTietXuatHuySpaRequest from "./dtos/requests/insertChiTietXuatHuySpaRequest.js";
import updateChiTietXuatHuySpaRequest from "./dtos/requests/updateChiTietXuatHuySpaRequest.js";
import insertDanhMucDVSpaRequest from "./dtos/requests/updateDanhMucDVSpaRequest.js";
import insertDanhMucSPSpaRequest from "./dtos/requests/insertDanhMucSPSpaRequest.js";
import updateDanhMucDVSpaRequest from "./dtos/requests/updateDanhMucDVSpaRequest.js";
import updateDanhMucSPSpaRequest from "./dtos/requests/updateDanhMucSPSpaRequest.js";
import insertDichVuSpaRequest from "./dtos/requests/insertDichVuSpaRequest.js";
import updateDichVuSpaRequest from "./dtos/requests/updateDichVuSpaRequest.js";
import insertGiamTruSpaRequest from "./dtos/requests/insertGiamTruSpaRequest.js";
import updateGiamTruSpaRequest from "./dtos/requests/updateGiamTruSpaRequest.js";
import insertGiuongSpaRequest from "./dtos/requests/insertGiuongSpaRequest.js";
import updateGiuongSpaRequest from "./dtos/requests/updateGiuongSpaRequest.js";
import insertHoaDonSpaRequest from "./dtos/requests/insertHoaDonSpaRequest.js";
import updateHoaDonSpaRequest from "./dtos/requests/updateHoaDonSpaRequest.js";
import updateHoaDonGhiChuSpaRequest from "./dtos/requests/updateHoaDonGhiChuSpaRequest.js"
import insertKhachHangSpaRequest from "./dtos/requests/insertKhachHangSpaRequest.js";
import updateKhachHangSpaRequest from "./dtos/requests/updateKhachHangSpaRequest.js";
import insertKiemKhoSpaRequest from "./dtos/requests/insertKiemKhoSpaRequest.js";
import updateKiemKhoSpaRequest from "./dtos/requests/updateKiemKhoSpaRequest.js";
import insertLichHenSpaRequest from "./dtos/requests/insertLichHenSpaRequest.js";
import updateLichHenSpaRequest from "./dtos/requests/updateLichHenSpaRequest.js";
import insertNhaCungCapSpaRequest from "./dtos/requests/insertNhaCungCapSpaRequest.js";
import updateNhaCungCapSpaRequest from "./dtos/requests/updateNhaCungCapSpaRequest.js";
import insertNhanVienSpaRequest from "./dtos/requests/insertNhanVienSpaRequest.js";
import updateNhanVienSpaRequest from "./dtos/requests/updateNhanVienSpaRequest.js";
import insertNhapHangSpaRequest from "./dtos/requests/insertNhapHangSpaRequest.js";
import updateNhapHangGhiChuSpaRequest from "./dtos/requests/updateNhapHangGhiChuSpaRequest.js";
import updateNhapHangSpaRequest from "./dtos/requests/updateNhapHangSpaRequest.js";
import insertPhongSpaRequest from "./dtos/requests/insertPhongSpaRequest.js";
import updatePhongSpaRequest from "./dtos/requests/updatePhongSpaRequest.js";
import insertSanPhamSpaRequest from "./dtos/requests/insertSanPhamSpaRequest.js";
import updateSanPhamSpaRequest from "./dtos/requests/updateSanPhamSpaRequest.js";
import insertThuongRequest from "./dtos/requests/insertThuongSpaRequest.js";
import updateThuongRequest from "./dtos/requests/updateThuongSpaRequest.js";
import insertTinTucSpaRequest from "./dtos/requests/insertTinTucSpaRequest.js";
import updateTinTucSpaRequest from "./dtos/requests/updateTinTucSpaRequest.js";
import insertTraHangSpaRequest from "./dtos/requests/insertTraHangSpaRequest.js";
import updateTraHangRequest from "./dtos/requests/updateTraHangSpaRequest.js";
import updateTraHangGhiChuSpaRequest from "./dtos/requests/updateTraHangGhiChuSpaRequest.js";
import insertXuatHuySpaRequest from "./dtos/requests/insertXuatHuySpaRequest.js";
import updateXuatHuySpaRequest from "./dtos/requests/updateXuatHuySpaRequest.js";
import updateXuatHuyGhiChuSpaRequest from "./dtos/requests/updateXuatHuyGhiChuSpaRequest.js";
export function AppRoute(app) {
  const upload = multer({ storage: multer.memoryStorage() });
 // BAOCAO 


  // NGUOIDUNG
  // router.get("/NguoiDung", asyncHandler(NguoiDungController.getAll));
  // router.get("/NguoiDung/:id", asyncHandler(NguoiDungController.getByID));
  router.get("/NguoiDung", asyncHandler(NguoiDungController.getAll));
  router.post(
    "/NguoiDung/register",
    validate(insertNguoiDungRequest),
    asyncHandler(NguoiDungController.registerUser)
  );
  router.post(
    "/NguoiDung/login",
    validate(loginNguoiDungRequest),
    asyncHandler(NguoiDungController.loginUser)
  );

 

  // CHINHANH
  router.get("/ChiNhanh", asyncHandler(ChiNhanhController.getAll));
  router.get("/ChiNhanh/:id", asyncHandler(ChiNhanhController.getByID));
  router.post(
    "/ChiNhanh",
    validate(insertChiNhanhSpaRequest),
    asyncHandler(ChiNhanhController.create)
  );
  router.put(
    "/ChiNhanh/:MaChiNhanh",
    validate(updateChiNhanhSpaRequest),
    asyncHandler(ChiNhanhController.update)
  );
  router.delete("/ChiNhanh/:id", asyncHandler(ChiNhanhController.deleteByID));

  // CHITIETHOADON
  router.get("/ChiTietHoaDon/HoaDon/:id", asyncHandler(ChiTietHoaDonController.getAll));
  router.get(
    "/ChiTietHoaDon/:id",
    asyncHandler(ChiTietHoaDonController.getByID)
  );
  router.post(
    "/ChiTietHoaDon",
    validate(insertChiTietHoaDonRequest),
    asyncHandler(ChiTietHoaDonController.create)
  );
  router.put(
    "/ChiTietHoaDon/:MaChiTietHoaDon",
    validate(updateChiTietHoaDonSpaRequest),
    asyncHandler(ChiTietHoaDonController.update)
  );
  router.delete(
    "/ChiTietHoaDon/:id",
    asyncHandler(ChiTietHoaDonController.deleteByID)
  );

  // CHITIETTRAHANG
  router.get("/ChiTietDonTra/TraHang/:id", asyncHandler(ChiTietTraHangController.getAll));
  router.get(
    "/ChiTietDonTra/:id",
    asyncHandler(ChiTietTraHangController.getByID)
  );
  router.post(
    "/ChiTietDonTra",
    validate(insertChiTietTraHangRequest),
    asyncHandler(ChiTietTraHangController.create)
  );
  router.put(
    "/ChiTietDonTra/:MaChiTietDonTra",
    validate(updateChiTietDonTraRequest),
    asyncHandler(ChiTietTraHangController.update)
  );
  router.delete(
    "/ChiTietDonTra/:id",
    asyncHandler(ChiTietTraHangController.deleteByID)
  );

   // CHITIETXUATHUY
  router.get("/ChiTietXuatHuy/XuatHuy/:id", asyncHandler(ChiTietXuatHuyController.getAll));
  router.get(
    "/ChiTietXuatHuy/:id",
    asyncHandler(ChiTietXuatHuyController.getByID)
  );
  router.post(
    "/ChiTietXuatHuy",
    validate(insertChiTietXuatHuySpaRequest),
    asyncHandler(ChiTietXuatHuyController.create)
  );
  router.put(
    "/ChiTietXuatHuy/:MaChiTietXuatHuy",
    validate(updateChiTietXuatHuySpaRequest),
    asyncHandler(ChiTietXuatHuyController.update)
  );
  router.delete(
    "/ChiTietXuatHuy/:id",
    asyncHandler(ChiTietXuatHuyController.deleteByID)
  );

    // CHITIETKIEMKHO
  router.get("/ChiTietKiemKho/KiemKho/:id", asyncHandler(ChiTietKiemKhoController.getAll));
  router.get(
    "/ChiTietKiemKho/:id",
    asyncHandler(ChiTietKiemKhoController.getByID)
  );
  router.post(
    "/ChiTietKiemKho",
    validate(insertChiTietKiemKhoSpaRequest),
    asyncHandler(ChiTietKiemKhoController.create)
  );
  router.put(
    "/ChiTietKiemKho/:MaChiTietKiemKho",
    validate(updateChiTietKiemKhoSpaRequest),
    asyncHandler(ChiTietKiemKhoController.update)
  );
  router.delete(
    "/ChiTietKiemKho/:id",
    asyncHandler(ChiTietKiemKhoController.deleteByID)
  );

  // CHITIETLICHHEN
  router.get(
    "/ChiTietLichHen/LichHen/:id",
    asyncHandler(ChiTietLichHenController.getAll)
  );
  router.get(
    "/ChiTietLichHen/:id",
    asyncHandler(ChiTietLichHenController.getByID)
  );
  router.post(
    "/ChiTietLichHen",
    validate(insertChiTietLichHenSpaRequest),
    asyncHandler(ChiTietLichHenController.create)
  );
  router.put(
    "/ChiTietLichHen/:MaChiTietLichHen",
    validate(updateChiTietLichHenSpaRequest),
    asyncHandler(ChiTietLichHenController.update)
  );
  router.delete(
    "/ChiTietLichHen/:MaChiTietLichHen",
    asyncHandler(ChiTietLichHenController.deleteByID)
  );

  // CHITIETNHAPHANG
  router.get(
    "/ChiTietNhapHang/NhapHang/:id",
    asyncHandler(ChiTietNhapHangController.getAll)
  );
  router.get(
    "/ChiTietNhapHang/:id",
    asyncHandler(ChiTietNhapHangController.getByID)
  );
  router.post(
    "/ChiTietNhapHang",
    validate(insertChiTietNhapHangSpaRequest),
    asyncHandler(ChiTietNhapHangController.create)
  );
  router.put(
    "/ChiTietNhapHang/:MaChiTietNhapHang",
    validate(updateChiTietNhapHangSpaRequest),
    asyncHandler(ChiTietNhapHangController.update)
  );
  router.delete(
    "/ChiTietNhapHang/:MaChiTietNhapHang",
    asyncHandler(ChiTietNhapHangController.deleteByID)
  );

  // DANHMUCDICHVU
  router.get("/DanhMucDichVu", asyncHandler(DanhMucDichVuController.getAll));
  router.get(
    "/DanhMucDichVu/:MaDanhMucDichVu",
    asyncHandler(DanhMucDichVuController.getByID)
  );
  router.post(
    "/DanhMucDichVu",
    validate(insertDanhMucDVSpaRequest),
    asyncHandler(DanhMucDichVuController.create)
  );
  router.put(
    "/DanhMucDichVu/:MaDanhMucDichVu",
    validate(updateDanhMucDVSpaRequest),
    asyncHandler(DanhMucDichVuController.update)
  );
  router.delete(
    "/DanhMucDichVu/:MaDanhMucDichVu",
    asyncHandler(DanhMucDichVuController.deleteByID)
  );

  // DANHMUCSANPHAM
  router.get("/DanhMucSanPham", asyncHandler(DanMucSanPhamController.getAll));
  router.get(
    "/DanhMucSanPham/:MaDanhMucSanPham",
    asyncHandler(DanMucSanPhamController.getByID)
  );
  router.post(
    "/DanhMucSanPham",
    validate(insertDanhMucSPSpaRequest),
    asyncHandler(DanMucSanPhamController.create)
  );
  router.put(
    "/DanhMucSanPham/:MaDanhMucSanPham",
    validate(updateDanhMucSPSpaRequest),
    asyncHandler(DanMucSanPhamController.update)
  );
  router.delete(
    "/DanhMucSanPham/:MaDanhMucSanPham",
    asyncHandler(DanMucSanPhamController.deleteByID)
  );

  // DICHVU
  router.get("/DichVu", asyncHandler(DichVuController.getAll));
  router.get("/DichVu/:MaDichVu", asyncHandler(DichVuController.getByID));
  router.post(
    "/DichVu",
    validate(insertDichVuSpaRequest),
    asyncHandler(DichVuController.create)
  );
  router.put(
    "/DichVu/:MaDichVu",
    validate(updateDichVuSpaRequest),
    asyncHandler(DichVuController.update)
  );
  router.delete("/DichVu/:MaDichVu", asyncHandler(DichVuController.deleteByID));

  // GIAMTRU
  router.get("/GiamTru", asyncHandler(GiamTruController.getAll));
  router.get("/GiamTru/:MaGiamTru", asyncHandler(GiamTruController.getByID));
  router.post(
    "/GiamTru",
    validate(insertGiamTruSpaRequest),
    asyncHandler(GiamTruController.create)
  );
  router.put(
    "/GiamTru/:MaGiamTru",
    validate(updateGiamTruSpaRequest),
    asyncHandler(GiamTruController.update)
  );
  router.delete("/GiamTru/:MaGiamTru", asyncHandler(GiamTruController.deleteByID));

  // GIUONG
  router.get("/Giuong", asyncHandler(GiuongController.getAll));
  router.get("/Giuong/:MaGiuong", asyncHandler(GiuongController.getByID));
  router.post(
    "/Giuong",
    validate(insertGiuongSpaRequest),
    asyncHandler(GiuongController.create)
  );
  router.put(
    "/Giuong/:MaGiuong",
    validate(updateGiuongSpaRequest),
    asyncHandler(GiuongController.update)
  );
  router.delete("/Giuong/:MaGiuong", asyncHandler(GiuongController.deleteByID));

  // HOADON
  router.get("/HoaDon", asyncHandler(HoaDonController.getAll));
  router.get("/HoaDon/:MaHoaDon", asyncHandler(HoaDonController.getByID));
  router.post(
    "/HoaDon",
    validate(insertHoaDonSpaRequest),
    asyncHandler(HoaDonController.create)
  );
    router.put(
    "/HoaDon/:MaHoaDon/GhiChu",
    validate(updateHoaDonGhiChuSpaRequest),
    asyncHandler(HoaDonController.updateGhiChuOnly)
  );

  router.put(
    "/HoaDon/:MaHoaDon",
    validate(updateHoaDonSpaRequest),
    asyncHandler(HoaDonController.update)
  );
  router.delete("/HoaDon/:MaHoaDon", asyncHandler(HoaDonController.deleteByID));

  // KHACHHANG
  router.get("/KhachHang", asyncHandler(KhachHangController.getAll));
  router.get("/KhachHang/:MaKhachHang", asyncHandler(KhachHangController.getByID));
  router.post(
    "/KhachHang",
    validate(insertKhachHangSpaRequest),
    asyncHandler(KhachHangController.create)
  );
  router.put(
    "/KhachHang/:MaKhachHang",
    validate(updateKhachHangSpaRequest),
    asyncHandler(KhachHangController.update)
  );
  router.delete("/KhachHang/:MaKhachHang", asyncHandler(KhachHangController.deleteByID));


  // KIEMKHO
  router.get("/KiemKho", asyncHandler(KiemKhoController.getAll));
  router.get("/KiemKho/:MaKiemKho", asyncHandler(KiemKhoController.getByID));
  router.post(
    "/KiemKho",
    validate(insertKiemKhoSpaRequest),
    asyncHandler(KiemKhoController.create)
  );
  router.put(
    "/KiemKho/:MaKiemKho",
    validate(updateKiemKhoSpaRequest),
    asyncHandler(KiemKhoController.update)
  );
  router.delete("/KiemKho/:MaKiemKho", asyncHandler(KiemKhoController.deleteByID));

  // KIEMKHOGANDAY
  router.get("/KiemKhoGanDay/KiemKho/:id", asyncHandler(KiemKhoGanDayController.getAll));
  router.get(
    "/KiemKhoGanDay/:id",
    asyncHandler(KiemKhoGanDayController.getByID)
  );
  router.post(
    "/KiemKhoGanDay",
    validate(insertKiemKhoGanDaySpaRequest),
    asyncHandler(KiemKhoGanDayController.create)
  );
  router.put(
    "/KiemKhoGanDay/:MaKiemKho",
    validate(updateKiemKhoGanDaySpaRequest),
    asyncHandler(KiemKhoGanDayController.update)
  );
  router.delete(
    "/KiemKhoGanDay/:id",
    asyncHandler(KiemKhoGanDayController.deleteByID)
  );

  // LICH HEN
  router.get("/LichHen", asyncHandler(LichHenController.getAll));
  router.get("/LichHen/:MaLichHen", asyncHandler(LichHenController.getById));
  router.post(
    "/LichHen",
    validate(insertLichHenSpaRequest),
    asyncHandler(LichHenController.create)
  );
  router.put(
    "/LichHen/:MaLichHen",
    validate(updateLichHenSpaRequest),
    asyncHandler(LichHenController.update)
  );
  router.delete("/LichHen/:MaLichHen", asyncHandler(LichHenController.deleteByID));

  

  // LOAI HINH THUC HIEN
  router.get(
    "/LoaiHinhThucHien",
    asyncHandler(LoaiHinhThucHienController.getAll)
  );
  router.get(
    "/LoaiHinhThucHien/:MaLoaiHinhThucHien",
    asyncHandler(LoaiHinhThucHienController.getByID)
  );
  router.post(
    "/LoaiHinhThucHien",
    asyncHandler(LoaiHinhThucHienController.create)
  );
  router.put(
    "/LoaiHinhThucHien/:MaLoaiHinhThucHien",
    asyncHandler(LoaiHinhThucHienController.update)
  );
  router.delete(
    "/LoaiHinhThucHien/:MaLoaiHinhThucHien",
    asyncHandler(LoaiHinhThucHienController.deleteByID)
  );

 

  // LOAITHUONG
  router.get("/LoaiThuong", asyncHandler(LoaiThuongController.getAll));
  router.get("/LoaiThuong/:MaLoaiThuong", asyncHandler(LoaiThuongController.getByID));
  router.post("/LoaiThuong", asyncHandler(LoaiThuongController.create));
  router.put("/LoaiThuong/:MaLoaiThuong", asyncHandler(LoaiThuongController.update));
  router.delete(
    "/LoaiThuong/:MaLoaiThuong",
    asyncHandler(LoaiThuongController.deleteByID)
  );

  // LOAITINTUC
  router.get("/LoaiTinTuc", asyncHandler(LoaiTinTucController.getAll));
  router.get("/LoaiTinTuc/:MaLoaiTinTuc", asyncHandler(LoaiTinTucController.getByID));
  router.post("/LoaiTinTuc", asyncHandler(LoaiTinTucController.create));
  router.put("/LoaiTinTuc/:MaLoaiTinTuc", asyncHandler(LoaiTinTucController.update));
  router.delete(
    "/LoaiTinTuc/:MaLoaiTinTuc",
    asyncHandler(LoaiTinTucController.deleteByID)
  );

  // NHACUNGCAP
  router.get("/NhaCungCap", asyncHandler(NhaCungCapController.getAll));
  router.get("/NhaCungCap/:MaNhaCungCap", asyncHandler(NhaCungCapController.getByID));
  router.post(
    "/NhaCungCap",
    validate(insertNhaCungCapSpaRequest),
    asyncHandler(NhaCungCapController.create)
  );
  router.put(
    "/NhaCungCap/:MaNhaCungCap",
    validate(updateNhaCungCapSpaRequest),
    asyncHandler(NhaCungCapController.update)
  );
  router.delete(
    "/NhaCungCap/:MaNhaCungCap",
    asyncHandler(NhaCungCapController.deleteByID)
  );

  // NHANVIEN
  router.get("/NhanVien", asyncHandler(NhanVienController.getAll));
  router.get("/NhanVien/:MaNhanVien", asyncHandler(NhanVienController.getByID));
  router.post(
    "/NhanVien",
    validate(insertNhanVienSpaRequest),
    asyncHandler(NhanVienController.create)
  );
  router.put(
    "/NhanVien/:MaNhanVien",
    validate(updateNhanVienSpaRequest),
    asyncHandler(NhanVienController.update)
  );
  router.delete("/NhanVien/:MaNhanVien", asyncHandler(NhanVienController.deleteByID));

  // NHAPHANG
  router.get("/NhapHang", asyncHandler(NhapHangController.getAll));
  router.get("/NhapHang/:MaNhapHang", asyncHandler(NhapHangController.getByID));
  router.post(
    "/NhapHang",
    validate(insertNhapHangSpaRequest),
    asyncHandler(NhapHangController.create)
  );
  router.put(
    "/NhapHang/:MaNhapHang",
    validate(updateNhapHangSpaRequest),
    asyncHandler(NhapHangController.updateTam)
  );
  router.put(
    "/NhapHang/:MaNhapHang/GhiChu",
    validate(updateNhapHangGhiChuSpaRequest),
    asyncHandler(NhapHangController.updateGhiChuOnly)
  );
  router.delete("/NhapHang/:MaNhapHang", asyncHandler(NhapHangController.deleteByID));

  // PHONG
  router.get("/Phong", asyncHandler(PhongController.getAll));
  router.get("/Phong/:MaPhong", asyncHandler(PhongController.getByID));
  router.post(
    "/Phong",
    validate(insertPhongSpaRequest),
    asyncHandler(PhongController.create)
  );
  router.put(
    "/Phong/:MaPhong",
    validate(updatePhongSpaRequest),
    asyncHandler(PhongController.update)
  );
  router.delete("/Phong/:MaPhong", asyncHandler(PhongController.deleteByID));

  // PHUCAP
  router.get("/PhuCap", asyncHandler(PhuCapController.getAll));
  router.get("/PhuCap/:MaPhuCap", asyncHandler(PhuCapController.getByID));
  router.post("/PhuCap", asyncHandler(PhuCapController.create));
  router.put("/PhuCap/:MaPhuCap", asyncHandler(PhuCapController.update));
  router.delete("/PhuCap/:MaPhuCap", asyncHandler(PhuCapController.deleteByID));

  // SANPHAM
 
  router.get("/SanPham", asyncHandler(SanPhamController.getAll));
  router.get("/SanPham/:id", asyncHandler(SanPhamController.getByID));
  router.post(
    "/SanPham",
    validate(insertSanPhamSpaRequest),
    asyncHandler(SanPhamController.create)
  );
  router.put(
    "/SanPham/:MaSanPham",
    validate(updateSanPhamSpaRequest),
    asyncHandler(SanPhamController.update)
  );
  router.delete(
    "/SanPham/:MaSanPham",
    asyncHandler(SanPhamController.deleteByID)
  );

  // THUONG
  router.get("/Thuong", asyncHandler(ThuongController.getAll));
  router.get("/Thuong/:MaThuong", asyncHandler(ThuongController.getByID));
  router.post(
    "/Thuong",
    validate(insertThuongRequest),
    asyncHandler(ThuongController.create)
  );
  router.put(
    "/Thuong/:MaThuong",
    validate(updateThuongRequest),
    asyncHandler(ThuongController.update)
  );
  router.delete("/Thuong/:MaThuong", asyncHandler(ThuongController.deleteByID));

  // TINTUC
  router.get("/TinTuc", asyncHandler(TinTucController.getAll));
  router.get("/TinTuc/:MaTinTuc", asyncHandler(TinTucController.getByID));
  router.post(
    "/TinTuc",
    validate(insertTinTucSpaRequest),
    asyncHandler(TinTucController.create)
  );
  router.put(
    "/TinTuc/:MaTinTuc",
    validate(updateTinTucSpaRequest),
    asyncHandler(TinTucController.update)
  );
  router.delete("/TinTuc/:MaTinTuc", asyncHandler(TinTucController.deleteByID));

  // TRAHANG
  router.get("/TraHang", asyncHandler(TraHangController.getAll));
  router.get("/TraHang/:MaTraHang", asyncHandler(TraHangController.getByID));
  router.post(
  "/TraHang",
  validate(insertTraHangSpaRequest),          // ✅ middleware validate riêng
  asyncHandler(TraHangController.create)      // ✅ controller xử lý async
);
   router.put(
    "/TraHang/:MaTraHang/GhiChu",
    validate(updateTraHangGhiChuSpaRequest),
    asyncHandler(TraHangController.updateGhiChuOnly)
  );
  router.put(
    "/TraHang/:MaTraHang",
    validate(updateTraHangRequest),
    asyncHandler(TraHangController.update)
  );
  router.delete("/TraHang/:MaTraHang", asyncHandler(TraHangController.deleteByID));

    // XUATHUY
  router.get("/XuatHuy", asyncHandler(XuatHuyController.getAll));
  router.get("/XuatHuy/:id", asyncHandler(XuatHuyController.getByID));
  router.post(
    "/XuatHuy",
    validate(insertXuatHuySpaRequest),
    asyncHandler(XuatHuyController.create)
  );
  router.put(
    "/XuatHuy/:MaXuatHuy",
    validate(updateXuatHuySpaRequest),
    asyncHandler(XuatHuyController.updateTam)
  );
  router.put(
    "/XuatHuy/:MaXuatHuy/GhiChu",
    validate(updateXuatHuyGhiChuSpaRequest),
    asyncHandler(XuatHuyController.updateGhiChuOnly)
  );
  router.delete("/XuatHuy/:MaXuatHuy", asyncHandler(XuatHuyController.deleteByID));


  app.use("/api/", router);
}
