import { Sequelize } from "sequelize"
import db from "../models"

const { Op } = Sequelize

export async function getAll(req, res) {
    const { id } = req.params;
    
        try {
            const chiTiet = await db.ChiTietLichHen.findAll({
                where: {
                    MaLichHen: id
                }
            });
    
            res.status(200).json({
                message: "Lấy chi tiết lịch hẹn thành công!",
                data: chiTiet
            });
        } catch (err) {
            res.status(500).json({
                message: "Lỗi server khi lấy chi tiết lịch hẹn!",
                error: err
            });
        }
}

export async function getByID(req, res) {
    const { MaChiTietLichHen } = req.params
    const ChiTietLichHen = await db.ChiTietLichHen.findByPk(MaChiTietLichHen)

    if (!ChiTietLichHen) {
        return res.status(404).json({
            message: 'Không tìm thấy chi tiết lịch hẹn'
        })
    }

    res.status(200).json({
        message: 'Lấy thông tin chi tiết lịch hẹn thành công!',
        data: ChiTietLichHen
    })
}

export async function create(req, res) {
    const ChiTietLichHen = await db.ChiTietLichHen.create(req.body)

    return res.status(201).json({
        message: 'Tạo chi tiết lịch hẹn thành công!',
        data: ChiTietLichHen
    })
}

export async function deleteByID(req, res) {
    const { MaChiTietLichHen } = req.params
    const ChiTietLichHen = await db.ChiTietLichHen.findByPk(MaChiTietLichHen)

    if (!ChiTietLichHen) {
        return res.status(404).json({
            message: 'Không tìm thấy chi tiết lịch hẹn để xóa!'
        })
    }

    await ChiTietLichHen.destroy()
    return res.status(200).json({
        message: 'Xóa chi tiết lịch hẹn thành công!'
    })
}

export async function update(req, res) {
    const { MaChiTietLichHen } = req.params

    const [updated] = await db.ChiTietLichHen.update(req.body, {
        where: { MaChiTietLichHen }
    })

    if (updated > 0) {
        const ChiTietLichHen = await db.ChiTietLichHen.findOne({ where: { MaChiTietLichHen } })

        return res.status(200).json({
            message: 'Cập nhật chi tiết lịch hẹn thành công!',
            data: ChiTietLichHen
        })
    }

    return res.status(404).json({
        message: 'Không tìm thấy chi tiết lịch hẹn để cập nhật!'
    })
}
