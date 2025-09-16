import { Sequelize } from "sequelize";
import db from "../models";

const { Op } = Sequelize;

export async function getAll(req, res) {
    const { id } = req.params;

    try {
        const kiemKhoGanDay = await db.kiemKhoGanDay.findAll({
            where: {
                MaKiemKho: id
            }
        });

        res.status(200).json({
            message: "Lấy lịch sử kiểm kho thành công!",
            data: kiemKhoGanDay
        });
    } catch (err) {
        res.status(500).json({
            message: "Lỗi server khi lấy lịch sử kiểm kho!",
            error: err
        });
    }
}


export async function getByID(req, res) {
    const { id } = req.params;
    const kiemKhoGanDay = await db.kiemKhoGanDay.findByPk(id);

    if (!kiemKhoGanDay) {
        return res.status(404).json({
            message: 'Không tìm thấy lịch sử kiểm kho'
        });
    }

    res.status(200).json({
        message: 'Lấy thông tin thành công!',
        data: kiemKhoGanDay
    });
}

export async function create(req, res) {
    const kiemKhoGanDay = await db.kiemKhoGanDay.create(req.body);

    return res.status(201).json({
        message: 'Tạo lịch sử kiểm kho thành công!',
        data: kiemKhoGanDay
    });
}

export async function deleteByID(req, res) {
    const { id } = req.params;
    const kiemKhoGanDay = await db.kiemKhoGanDay.findByPk(id);

    if (!kiemKhoGanDay) {
        return res.status(404).json({
            message: 'Không tìm thấy lịch sử kiểm kho để xóa!'
        });
    }

    await kiemKhoGanDay.destroy();
    return res.status(200).json({
        message: 'Xóa lịch sử kiểm kho thành công!'
    });
}

export async function update(req, res) {
    const { MaChiTietHoaDon } = req.params;

    const [updated] = await db.kiemKhoGanDay.update(req.body, {
        where: { MaChiTietHoaDon }
    });

    if (updated > 0) {
        const kiemKhoGanDay = await db.kiemKhoGanDay.findOne({ where: { MaChiTietHoaDon } });

        return res.status(200).json({
            message: 'Cập nhật lịch sử kiểm kho thành công!',
            data: kiemKhoGanDay
        });
    }

    return res.status(404).json({
        message: 'Không tìm thấy lịch sử kiểm kho để cập nhật!'
    });
}