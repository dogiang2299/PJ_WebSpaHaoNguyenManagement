import { Sequelize } from "sequelize";
import db from "../models";

const { Op } = Sequelize;

export async function getAll(req, res) {
    const { id } = req.params;

    try {
        const chiTietHoaDon = await db.ChiTietHoaDon.findAll({
            where: {
                MaHoaDon: id
            }
        });
        console.log("🔥 Dữ liệu tìm được:", chiTietHoaDon);

        res.status(200).json({
            message: "Lấy chi tiết hóa đơn thành công!",
            data: chiTietHoaDon
        });
    } catch (err) {
        res.status(500).json({
            message: "Lỗi server khi lấy chi tiết hóa đơn!",
            error: err
        });
    }
}


export async function getByID(req, res) {
    const { id } = req.params;
    const chiTietHoaDon = await db.ChiTietHoaDon.findByPk(id);

    if (!chiTietHoaDon) {
        return res.status(404).json({
            message: 'Không tìm thấy chi tiết hóa đơn'
        });
    }

    res.status(200).json({
        message: 'Lấy thông tin thành công!',
        data: chiTietHoaDon
    });
}

export async function create(req, res) {
    const chiTietHoaDon = await db.ChiTietHoaDon.create(req.body);

    return res.status(201).json({
        message: 'Tạo chi tiết hóa đơn thành công!',
        data: chiTietHoaDon
    });
}

export async function deleteByID(req, res) {
    const { id } = req.params;
    const chiTietHoaDon = await db.ChiTietHoaDon.findByPk(id);

    if (!chiTietHoaDon) {
        return res.status(404).json({
            message: 'Không tìm thấy chi tiết hóa đơn để xóa!'
        });
    }

    await chiTietHoaDon.destroy();
    return res.status(200).json({
        message: 'Xóa chi tiết hóa đơn thành công!'
    });
}

export async function update(req, res) {
    const { MaChiTietHoaDon } = req.params;

    const [updated] = await db.ChiTietHoaDon.update(req.body, {
        where: { MaChiTietHoaDon }
    });

    if (updated > 0) {
        const chiTietHoaDon = await db.ChiTietHoaDon.findOne({ where: { MaChiTietHoaDon } });

        return res.status(200).json({
            message: 'Cập nhật chi tiết hóa đơn thành công!',
            data: chiTietHoaDon
        });
    }

    return res.status(404).json({
        message: 'Không tìm thấy chi tiết hóa đơn để cập nhật!'
    });
}