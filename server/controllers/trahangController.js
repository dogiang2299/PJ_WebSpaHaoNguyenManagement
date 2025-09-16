import { Sequelize } from "sequelize";
import db from "../models";
import insertTraHangSpaRequest from "../dtos/requests/insertTraHangSpaRequest.js";
const { TraHang, ChiTietDonTra, SanPham, sequelize } = require('../models');

export async function getAll(req, res) {
    const TraHang = await db.TraHang.findAll()
    res.status(200).json({
        message: 'Lấy danh sách hóa đơn trả hàng thành công!',
        data: TraHang
    })
}

export async function getByID(req, res) {
    const { MaTraHang } = req.params
    const TraHang = await db.TraHang.findByPk(MaTraHang)

    if (!TraHang) {
        return res.status(404).json({
            message: 'Không tìm thấy hóa đơn trả hàng'
        })
    }

    res.status(200).json({
        message: 'Lấy thông tin hóa đơn trả hàng thành công!',
        data: TraHang
    })
}

export async function create(req, res) {
  /* 1. VALIDATE INPUT */
  const { error } = insertTraHangSpaRequest.validate(req.body);
  if (error) {
    return res.status(400).json({
      message: "Validation Error",
      error: error.details.map((e) => e.message).join(", "),
    });
  }

  /* 2. GIẢI NÉN DỮ LIỆU */
  const {
    MaKhachHang,
    MaChiNhanh,
    MaNhanVien,
    GhiChu,
    GiamGiaTraHang = 0,
    DaTraKhach = 0,
    PhiTraHang = 0,
    ChiTiet, // Mảng chi tiết trả hàng
  } = req.body;

  let TongSoLuong = 0;
  let TongTienHang = 0;

  const t = await sequelize.transaction();
  try {
    /* 3. TẠO PHIẾU TRẢ HÀNG (header) */
    const phieu = await TraHang.create(
      {
        MaKhachHang,
        MaChiNhanh,
        MaNhanVien,
        ThoiGianTraDon: new Date(),
        GhiChu,
        TrangThai: "Đã trả",
      },
      { transaction: t }
    );

    /* 4. DUYỆT CHI TIẾT TRẢ HÀNG */
    for (const item of ChiTiet) {
      const { MaSanPham, SoLuongSPKhachTra, DonGia } = item;

      if (!MaSanPham || !SoLuongSPKhachTra || !DonGia)
        throw new Error("Chi tiết trả hàng thiếu dữ liệu bắt buộc.");

      const ThanhTien = SoLuongSPKhachTra * DonGia;

      TongSoLuong += SoLuongSPKhachTra;
      TongTienHang += ThanhTien;

      await ChiTietDonTra.create(
        {
          MaTraHang: phieu.MaTraHang,
          MaSanPham,
          SoLuongSPKhachTra,
          DonGia,
          ThanhTien,
        },
        { transaction: t }
      );

      // Cộng tồn kho sản phẩm vì hàng được trả về
      const sp = await SanPham.findByPk(MaSanPham, { transaction: t });
      if (!sp) throw new Error(`Sản phẩm ${MaSanPham} không tồn tại`);
      sp.SoLuongTonKho += SoLuongSPKhachTra;
      await sp.save({ transaction: t });
    }

    /* 5. TÍNH TOÁN TỔNG CỘNG */
    const TongSauGiamGia = TongTienHang - GiamGiaTraHang;
    const CanTraKhach = TongSauGiamGia + PhiTraHang;
    const TinhVaoCongNo = CanTraKhach - DaTraKhach;

    /* 6. CẬP NHẬT PHIẾU VỚI GIÁ TRỊ CHUẨN */
    await phieu.update(
      {
        TongTienHang,
        GiamGiaTraHang,
        TongSauGiamGia,
        PhiTraHang,
        CanTraKhach,
        DaTraKhach,
        TrangThai: "Đã trả",
      },
      { transaction: t }
    );

    await t.commit();

    return res.status(201).json({
      message: "Tạo phiếu trả hàng thành công!",
      data: {
        MaTraHang: phieu.MaTraHang,
        TinhVaoCongNo,
      },
    });
  } catch (err) {
    await t.rollback();
    return res.status(500).json({
      message: "Lỗi khi tạo phiếu trả hàng",
      error: err.message,
    });
  }
}

export async function deleteByID(req, res) {
    const { MaTraHang } = req.params
    const TraHang = await db.TraHang.findByPk(MaTraHang)

    if (!TraHang) {
        return res.status(404).json({
            message: 'Không tìm thấy hóa đơn trả hàng để xóa!'
        })
    }

    await TraHang.destroy()
    return res.status(200).json({
        message: 'Xóa hóa đơn trả hàng thành công!'
    })
}

export async function update(req, res) {
    const { MaTraHang } = req.params

    const [updated] = await db.TraHang.update(req.body, {
        where: { MaTraHang }
    })

    if (updated > 0) {
        const TraHang = await db.TraHang.findOne({ where: { MaTraHang } })

        return res.status(200).json({
            message: 'Cập nhật hóa đơn trả hàng thành công!',
            data: TraHang
        })
    }

    return res.status(404).json({
        message: 'Không tìm thấy hóa đơn trả hàng để cập nhật!'
    })
}

export async function updateGhiChuOnly(req, res) {
  const { MaTraHang } = req.params;
  const { GhiChu } = req.body;

  if (!MaTraHang) {
    return res.status(400).json({ message: "Thiếu MaTraHang trong request" });
  }

  if (typeof GhiChu === "undefined") {
    return res.status(400).json({ message: "Thiếu dữ liệu GhiChu" });
  }

  try {
    const TraHang = await db.TraHang.findOne({ where: { MaTraHang } });

    if (!TraHang) {
      return res.status(404).json({ message: "Không tìm thấy phiếu trả hàng" });
    }

    // if (TraHang.TrangThai !== "Hoàn thành") {
    //   return res.status(400).json({ message: "Chỉ được phép cập nhật Ghi chú khi trạng thái là Hoàn thành" });
    // }

    await db.TraHang.update({ GhiChu }, { where: { MaTraHang } });

    return res.status(200).json({ message: "Cập nhật ghi chú thành công" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Lỗi khi cập nhật ghi chú", error });
  }
}