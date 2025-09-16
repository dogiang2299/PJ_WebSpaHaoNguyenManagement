import { Sequelize } from "sequelize"
import db from "../models"

const { Op } = Sequelize

export async function getAll(req, res) {
    const hoaDon = await db.HoaDon.findAll()
    res.status(200).json({
        message: 'Lấy danh sách hóa đơn thành công!',
        data: hoaDon
    })
}

export async function getByID(req, res) {
    const { MaHoaDon } = req.params
    const hoaDon = await db.HoaDon.findByPk(MaHoaDon)

    if (!hoaDon) {
        return res.status(404).json({
            message: 'Không tìm thấy hóa đơn'
        })
    }

    res.status(200).json({
        message: 'Lấy thông tin hóa đơn thành công!',
        data: hoaDon
    })
}

export async function create(req, res) {
    // Tạo hóa đơn
    const hoaDon = await db.HoaDon.create(req.body);
    console.log("🔥 Mã hóa đơn vừa tạo:", hoaDon.MaHoaDon);
    // Trả về phản hồi sau khi hoàn tất
    return res.status(201).json({
        message: 'Tạo hóa đơn thành công!',
        data: hoaDon,
    });
}


export async function deleteByID(req, res) {
    const { MaHoaDon } = req.params
    const hoaDon = await db.HoaDon.findByPk(MaHoaDon)

    if (!hoaDon) {
        return res.status(404).json({
            message: 'Không tìm thấy hóa đơn để xóa!'
        })
    }

    await hoaDon.destroy()
    return res.status(200).json({
        message: 'Xóa hóa đơn thành công!'
    })
}

export async function update(req, res) {
    const { MaHoaDon } = req.params

    const [updated] = await db.HoaDon.update(req.body, {
        where: { MaHoaDon }
    })

    if (updated > 0) {
        const hoaDon = await db.HoaDon.findOne({ where: { MaHoaDon } })

        return res.status(200).json({
            message: 'Cập nhật hóa đơn thành công!',
            data: hoaDon
        })
    }

    return res.status(404).json({
        message: 'Không tìm thấy hóa đơn để cập nhật!'
    })
}
export async function updateGhiChuOnly(req, res) {
  const { MaHoaDon } = req.params;
  const { GhiChu } = req.body;

  if (!MaHoaDon) {
    return res.status(400).json({ message: "Thiếu MaHoaDon trong request" });
  }

  if (typeof GhiChu === "undefined") {
    return res.status(400).json({ message: "Thiếu dữ liệu GhiChu" });
  }

  try {
    const HoaDon = await db.HoaDon.findOne({ where: { MaHoaDon } });

    if (!HoaDon) {
      return res.status(404).json({ message: "Không tìm thấy phiếu hóa đơn" });
    }

    // if (HoaDon.TrangThai !== "Hoàn thành") {
    //   return res.status(400).json({ message: "Chỉ được phép cập nhật Ghi chú khi trạng thái là Hoàn thành" });
    // }

    await db.HoaDon.update({ GhiChu }, { where: { MaHoaDon } });

    return res.status(200).json({ message: "Cập nhật ghi chú thành công" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Lỗi khi cập nhật ghi chú", error });
  }
}
