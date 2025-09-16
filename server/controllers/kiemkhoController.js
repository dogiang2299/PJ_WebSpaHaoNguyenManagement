import { Sequelize } from "sequelize"
import db from "../models"

const { Op } = Sequelize

export async function getAll(req, res) {
    const kiemKho = await db.KiemKho.findAll()
    res.status(200).json({
        message: 'Lấy danh sách kiểm kho thành công!',
        data: kiemKho
    })
}

export async function getByID(req, res) {
    const { MaKiemKho } = req.params
    const kiemKho = await db.KiemKho.findByPk(MaKiemKho)

    if (!kiemKho) {
        return res.status(404).json({
            message: 'Không tìm thấy kiểm kho'
        })
    }

    res.status(200).json({
        message: 'Lấy thông tin kiểm kho thành công!',
        data: kiemKho
    })
}

export async function create(req, res) {
    const kiemKho = await db.KiemKho.create(req.body)

    return res.status(201).json({
        message: 'Tạo kiểm kho thành công!',
        data: kiemKho
    })
}

export async function deleteByID(req, res) {
    const { MaKiemKho } = req.params
    const kiemKho = await db.KiemKho.findByPk(MaKiemKho)

    if (!kiemKho) {
        return res.status(404).json({
            message: 'Không tìm thấy kiểm kho để xóa!'
        })
    }

    await kiemKho.destroy()
    return res.status(200).json({
        message: 'Xóa kiểm kho thành công!'
    })
}

export async function update(req, res) {
    const { MaKiemKho } = req.params

    const [updated] = await db.KiemKho.update(req.body, {
        where: { MaKiemKho }
    })

    if (updated > 0) {
        const kiemKho = await db.KiemKho.findOne({ where: { MaKiemKho } })

        return res.status(200).json({
            message: 'Cập nhật kiểm kho thành công!',
            data: kiemKho
        })
    }

    return res.status(404).json({
        message: 'Không tìm thấy kiểm kho để cập nhật!'
    })
}
