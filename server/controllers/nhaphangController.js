import { Sequelize } from "sequelize"
import db from "../models"
import insertNhapHangSpaRequest from "../dtos/requests/insertNhapHangSpaRequest.js";

const { Op } = Sequelize
const {NhapHang, ChiTietNhapHang, SanPham, sequelize } = require('../models');

export async function getAll(req, res) {
    const nhapHang = await db.NhapHang.findAll()
    res.status(200).json({
        message: 'Lấy danh sách nhập hàng thành công!',
        data: nhapHang
    })
}

export async function getByID(req, res) {
    const { MaNhapHang } = req.params
    const nhapHang = await db.NhapHang.findByPk(MaNhapHang)

    if (!nhapHang) {
        return res.status(404).json({
            message: 'Không tìm thấy đơn nhập hàng'
        })
    }

    res.status(200).json({
        message: 'Lấy thông tin nhập hàng thành công!',
        data: nhapHang
    })
}

export async function create(req, res) {
  /* ─── 1. VALIDATE INPUT ───────────────────────────── */
  const { error } = insertNhapHangSpaRequest.validate(req.body);
  if (error) {
    return res.status(400).json({
      message: "Validation Error",
      error: error.details.map((e) => e.message).join(", "),
    });
  }

  /* ─── 2. GIẢI NÉN BODY ────────────────────────────── */
  const {
    MaNhaCungCap,
    TrangThai,
    GhiChu,
    MaNguoiTaoPhieu,
    MaChiNhanh,
    GiamGiaPhieuNhap = 0,
    TienDaTra = 0,
    ChiTiet,
  } = req.body;

  /* ─── 3. BIẾN TỔNG HỢP ────────────────────────────── */
  let TongSoLuong = 0;   // tổng số lượng SP
  let TongTienHang = 0;  // tổng tiền hàng (sau giảm giá dòng)

  /* ─── 4. TRANSACTION ─────────────────────────────── */
  const t = await sequelize.transaction();
  try {
    /* 4.1: TẠO PHIẾU NHẬP (header) */
    const phieu = await NhapHang.create(
      {
        MaNhaCungCap,
        TrangThai,
        GhiChu,
        MaNguoiTaoPhieu,
        MaChiNhanh,
        ThoiGianTaoPhieu: new Date(),
      },
      { transaction: t }
    );

    /* 4.2: LOOP CHI TIẾT & CẬP NHẬP TỒN KHO */
    for (const item of ChiTiet) {
      const { SoLuongNhap, DonGiaNhap, GiamGia = 0 } = item;
      const thanhTien = SoLuongNhap * DonGiaNhap - GiamGia;

      TongSoLuong += SoLuongNhap;
      TongTienHang += thanhTien;

      // object insert chi tiết
      const chiTietData = {
        MaNhapHang: phieu.MaNhapHang,
        MaSanPham: item.MaSanPham,
        SoLuongNhap,
        DonGiaNhap,
        GiamGia,
        ThanhTien: thanhTien,
      };
      // nếu client gửi sẵn PK thì gán
      if (item.MaChiTietNhapHang) chiTietData.MaChiTietNhapHang = item.MaChiTietNhapHang;

      await ChiTietNhapHang.create(chiTietData, { transaction: t });

      /* Cập nhật tồn kho sản phẩm */
      const sp = await SanPham.findByPk(item.MaSanPham, { transaction: t });
      if (!sp) throw new Error(`Sản phẩm ${item.MaSanPham} không tồn tại`);
      console.log(`SP: ${sp.MaSanPham} - Tồn kho cũ: ${sp.SoLuongTonKho} + Nhập: ${SoLuongNhap}`);
      sp.SoLuongTonKho += SoLuongNhap;
      await sp.save({ transaction: t });
    }

    /* 4.3: TÍNH GIÁ TRỊ TỔNG & CÔNG NỢ */
    const CanTraNCC = TongTienHang - GiamGiaPhieuNhap;
    const TinhVaoCongNo = TienDaTra - CanTraNCC; // âm ⇒ còn nợ, dương ⇒ dư

    /* 4.4: UPDATE PHIẾU VỚI SỐ LIỆU CHUẨN */
    await phieu.update(
      {
        TongSoMatHang: ChiTiet.length,
        TongSoLuong,
        TongTienHang,
        GiamGiaPhieuNhap,
        CanTraNCC,
        TienDaTra,
        TinhVaoCongNo,
      },
      { transaction: t }
    );

    await t.commit();
    return res.status(201).json({
      message: "Tạo phiếu nhập kho thành công!",
      data: {
        MaNhapHang: phieu.MaNhapHang,
        TinhVaoCongNo, // có thể âm (nợ) hoặc dương (dư)
      },
    });
  } catch (err) {
    await t.rollback();
    return res.status(500).json({
      message: "Lỗi khi tạo phiếu nhập kho",
      error: err.message,
    });
  }
}

export async function deleteByID(req, res) {
    const { MaNhapHang } = req.params
    const nhapHang = await db.NhapHang.findByPk(MaNhapHang)

    if (!nhapHang) {
        return res.status(404).json({
            message: 'Không tìm thấy đơn nhập hàng để xóa!'
        })
    }

    await nhapHang.destroy()
    return res.status(200).json({
        message: 'Xóa đơn nhập hàng thành công!'
    })
}

export async function updateTam(req, res) {
  const { MaNhapHang } = req.params;
  const data = req.body;

  if (!MaNhapHang) {
    return res.status(400).json({ message: "Thiếu MaNhapHang trong request" });
  }

  try {
    const nhapHang = await db.NhapHang.findOne({ where: { MaNhapHang } });

    if (!nhapHang) {
      return res.status(404).json({ message: "Không tìm thấy phiếu nhập hàng" });
    }

    if (nhapHang.TrangThai !== "Phiếu tạm") {
      return res.status(400).json({ message: "Chỉ được phép cập nhật khi trạng thái là Phiếu tạm" });
    }

    const {
      ThoiGianTaoPhieu,
      MaNhaCungCap,
      TongSoMatHang,
      CanTraNCC,
      GhiChu,
      TrangThai,
      ChiTiet,
    } = data;

    // Cập nhật phiếu nhập chính
    await db.NhapHang.update(
      {
        ThoiGianTaoPhieu,
        MaNhaCungCap,
        TongSoMatHang,
        CanTraNCC,
        GhiChu,
        TrangThai,
      },
      { where: { MaNhapHang } }
    );

    // Cập nhật chi tiết nhập hàng
    if (Array.isArray(ChiTiet)) {
      for (const ct of ChiTiet) {
        const {
          MaChiTietNhapHang,
          MaNguoiTaoPhieu,
          MaChiNhanh,
          MaSanPham,
          SoLuongNhap,
          DonGiaNhap,
          GiamGia,
          ThanhTien,
          TongSoLuong,
          TienDaTra,
          TongTienHang,
          GiamGiaPhieuNhap,
        } = ct;

        if (MaChiTietNhapHang) {
          await db.ChiTietNhapHang.update(
            {
              MaNguoiTaoPhieu,
              MaChiNhanh,
              MaSanPham,
              SoLuongNhap,
              DonGiaNhap,
              GiamGia,
              ThanhTien,
              TongSoLuong,
              TienDaTra,
              TongTienHang,
              GiamGiaPhieuNhap,
            },
            { where: { MaChiTietNhapHang } }
          );
        } else {
          await db.ChiTietNhapHang.create({
            MaNhapHang,
            MaNguoiTaoPhieu,
            MaChiNhanh,
            MaSanPham,
            SoLuongNhap,
            DonGiaNhap,
            GiamGia,
            ThanhTien,
            TongSoLuong,
            TienDaTra,
            TongTienHang,
            GiamGiaPhieuNhap,
          });
        }
      }
    }

    return res.status(200).json({ message: "Cập nhật phiếu nhập hàng thành công" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Lỗi khi cập nhật phiếu nhập hàng", error });
  }
}

export async function updateGhiChuOnly(req, res) {
  const { MaNhapHang } = req.params;
  const { GhiChu } = req.body;

  if (!MaNhapHang) {
    return res.status(400).json({ message: "Thiếu MaNhapHang trong request" });
  }

  if (typeof GhiChu === "undefined") {
    return res.status(400).json({ message: "Thiếu dữ liệu GhiChu" });
  }

  try {
    const NhapHang = await db.NhapHang.findOne({ where: { MaNhapHang } });

    if (!NhapHang) {
      return res.status(404).json({ message: "Không tìm thấy phiếu nhập hàng" });
    }

    // if (NhapHang.TrangThai !== "Hoàn thành") {
    //   return res.status(400).json({ message: "Chỉ được phép cập nhật Ghi chú khi trạng thái là Hoàn thành" });
    // }

    await db.NhapHang.update({ GhiChu }, { where: { MaNhapHang } });

    return res.status(200).json({ message: "Cập nhật ghi chú thành công" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Lỗi khi cập nhật ghi chú", error });
  }
}

