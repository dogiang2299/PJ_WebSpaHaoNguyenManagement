import { Sequelize } from "sequelize";
import db from "../models";
import insertXuatHuySpaRequest from "../dtos/requests/insertXuatHuySpaRequest.js";
const { XuatHuy, ChiTietXuatHuy, SanPham, sequelize } = require('../models');
// Lấy tất cả các phiếu xuất hủy
export async function getAll(req, res) {
    try {
        const danhSachXuatHuy = await db.XuatHuy.findAll();
        res.status(200).json({
            message: 'Lấy danh sách phiếu xuất hủy thành công!',
            data: danhSachXuatHuy
        });
    } catch (error) {
        res.status(500).json({ message: "Lỗi server khi lấy danh sách xuất hủy", error });
    }
}

// Lấy phiếu xuất hủy theo ID
export async function getByID(req, res) {
    const { id } = req.params;
    try {
        const xuatHuy = await db.XuatHuy.findByPk(id);
        if (!xuatHuy) {
            return res.status(404).json({
                message: 'Không tìm thấy phiếu xuất hủy'
            });
        }
        res.status(200).json({
            message: 'Lấy thông tin phiếu xuất hủy thành công!',
            data: xuatHuy
        });
    } catch (error) {
        res.status(500).json({ message: "Lỗi server khi lấy phiếu xuất hủy", error });
    }
}

export async function create(req, res) {
    const { error } = insertXuatHuySpaRequest.validate(req.body);
  if (error) {
    return res.status(400).json({
      message: "Validation Error hí hí lỗi nhé",
      error: error.details.map((e) => e.message).join(", "),
    });
  }
  const t = await sequelize.transaction();

  try {
    const {
      ThoiGianXuatHuy,
      MaChiNhanh,
      TongGiaTriHuy,
      GhiChu,
      TrangThai,
      ChiTiet = []
    } = req.body;

    if (!Array.isArray(ChiTiet) || ChiTiet.length === 0) {
      await t.rollback();
      return res.status(400).json({ message: 'ChiTiet phải là mảng và không được rỗng' });
    }

    // Tạo phiếu xuất hủy
    const phieu = await XuatHuy.create({
      ThoiGianXuatHuy,
      MaChiNhanh,
      TongGiaTriHuy,
      GhiChu,
      TrangThai
    }, { transaction: t });

    for (const item of ChiTiet) {
      await ChiTietXuatHuy.create({
        MaChiTietXuatHuy: item.MaChiTietXuatHuy,
        MaXuatHuy: phieu.MaXuatHuy,
        MaNhanVien: item.MaNhanVien,
        MaSanPham: item.MaSanPham,
        SLHuy: item.SLHuy,
        GiaTriHuy: item.GiaTriHuy
      }, { transaction: t });

      const sp = await SanPham.findByPk(item.MaSanPham, { transaction: t });
      if (!sp) throw new Error('Sản phẩm không tồn tại');
      if (sp.SoLuongTonKho < item.SLHuy) throw new Error('Không đủ hàng để hủy');

      sp.SoLuongTonKho -= item.SLHuy;
      await sp.save({ transaction: t });
    }

    await t.commit();
    res.status(201).json({ message: 'Tạo phiếu xuất hủy thành công' });

  } catch (error) {
    await t.rollback();
    res.status(500).json({ message: 'Lỗi khi tạo phiếu xuất hủy', error: error.message });
  }
}

// Xóa phiếu xuất hủy theo mã
export async function deleteByID(req, res) {
    const { MaXuatHuy } = req.params
        const XuatHuy = await db.XuatHuy.findByPk(MaXuatHuy)
    
        if (!XuatHuy) {
            return res.status(404).json({
                message: 'Không tìm thấy hóa đơn trả hàng để xóa!'
            })
        }
    
        await XuatHuy.destroy()
        return res.status(200).json({
            message: 'Xóa hóa đơn trả hàng thành công!'
        })
}

export async function updateTam(req, res) {
  const { MaXuatHuy } = req.params;
  const data = req.body;

  if (!MaXuatHuy) {
    return res.status(400).json({ message: "Thiếu MaXuatHuy trong request" });
  }

  try {
    const xuatHuy = await db.XuatHuy.findOne({ where: { MaXuatHuy } });

    if (!xuatHuy) {
      return res.status(404).json({ message: "Không tìm thấy phiếu xuất hủy" });
    }

    if (xuatHuy.TrangThai !== "Phiếu tạm") {
      return res.status(400).json({ message: "Chỉ được phép cập nhật đầy đủ khi trạng thái là Phiếu tạm" });
    }

    const { ThoiGianXuatHuy, MaChiNhanh, GiaTriHuy, GhiChu, TrangThai, ChiTiet } = data;

    // Cập nhật phiếu chính
    await db.XuatHuy.update(
      {
        ThoiGianXuatHuy,
        MaChiNhanh,
        GiaTriHuy,
        GhiChu,
        TrangThai,
      },
      { where: { MaXuatHuy } }
    );

    // Cập nhật chi tiết
    if (Array.isArray(ChiTiet)) {
      for (const ct of ChiTiet) {
        const { MaChiTietXuatHuy, MaSanPham, SLHuy, GiaTriHuy, MaNhanVien } = ct;

        if (MaChiTietXuatHuy) {
          await db.ChiTietXuatHuy.update(
            { MaSanPham, SLHuy, GiaTriHuy, MaNhanVien },
            { where: { MaChiTietXuatHuy } }
          );
        } else {
          await db.ChiTietXuatHuy.create({
            MaXuatHuy,
            MaSanPham,
            SLHuy,
            GiaTriHuy,
            MaNhanVien,
          });
        }
      }
    }

    return res.status(200).json({ message: "Cập nhật phiếu thành công" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Lỗi khi cập nhật phiếu xuất hủy", error });
  }
}

export async function updateGhiChuOnly(req, res) {
  const { MaXuatHuy } = req.params;
  const { GhiChu } = req.body;

  if (!MaXuatHuy) {
    return res.status(400).json({ message: "Thiếu MaXuatHuy trong request" });
  }

  if (typeof GhiChu === "undefined") {
    return res.status(400).json({ message: "Thiếu dữ liệu GhiChu" });
  }

  try {
    const xuatHuy = await db.XuatHuy.findOne({ where: { MaXuatHuy } });

    if (!xuatHuy) {
      return res.status(404).json({ message: "Không tìm thấy phiếu xuất hủy" });
    }

    // if (xuatHuy.TrangThai !== "Hoàn thành") {
    //   return res.status(400).json({ message: "Chỉ được phép cập nhật Ghi chú khi trạng thái là Hoàn thành" });
    // }

    await db.XuatHuy.update({ GhiChu }, { where: { MaXuatHuy } });

    return res.status(200).json({ message: "Cập nhật ghi chú thành công" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Lỗi khi cập nhật ghi chú", error });
  }
}

