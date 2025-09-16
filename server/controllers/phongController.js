import { Sequelize } from "sequelize"
import db from "../models"

const { Op } = Sequelize

export async function getAll(req, res) {
    const phong = await db.Phong.findAll()
    res.status(200).json({
        message: 'Lấy danh sách phòng thành công!',
        data: phong
    })
}

export async function getByID(req, res) {
    const { MaPhong } = req.params
    const phong = await db.Phong.findByPk(MaPhong)

    if (!phong) {
        return res.status(404).json({
            message: 'Không tìm thấy phòng'
        })
    }

    res.status(200).json({
        message: 'Lấy thông tin phòng thành công!',
        data: phong
    })
}

export async function create(req, res) {
    const phong = await db.Phong.create(req.body)

    return res.status(201).json({
        message: 'Tạo phòng thành công!',
        data: phong
    })
}

export async function deleteByID(req, res) {
    const { MaPhong } = req.params
    const phong = await db.Phong.findByPk(MaPhong)

    if (!phong) {
        return res.status(404).json({
            message: 'Không tìm thấy phòng để xóa!'
        })
    }

    await phong.destroy()
    return res.status(200).json({
        message: 'Xóa phòng thành công!'
    })
}

export async function update(req, res) {
    const { MaPhong } = req.params

    const [updated] = await db.Phong.update(req.body, {
        where: { MaPhong }
    })

    if (updated > 0) {
        const phong = await db.Phong.findOne({ where: { MaPhong } })

        return res.status(200).json({
            message: 'Cập nhật phòng thành công!',
            data: phong
        })
    }

    return res.status(404).json({
        message: 'Không tìm thấy phòng để cập nhật!'
    })
}
