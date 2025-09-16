import { Sequelize } from "sequelize"
import db from "../models"

const { Op } = Sequelize

export async function getAll(req, res) {
    const thuong = await db.Thuong.findAll()
    res.status(200).json({
        message: 'Lấy danh sách thưởng thành công!',
        data: thuong
    })
}

export async function getByID(req, res) {
    const { MaThuong } = req.params
    const thuong = await db.Thuong.findByPk(MaThuong)

    if (!thuong) {
        return res.status(404).json({
            message: 'Không tìm thấy thưởng'
        })
    }

    res.status(200).json({
        message: 'Lấy thông tin thưởng thành công!',
        data: thuong
    })
}

export async function create(req, res) {
    const thuong = await db.Thuong.create(req.body)

    return res.status(201).json({
        message: 'Tạo thưởng thành công!',
        data: thuong
    })
}

export async function deleteByID(req, res) {
    const { MaThuong } = req.params
    const thuong = await db.Thuong.findByPk(MaThuong)

    if (!thuong) {
        return res.status(404).json({
            message: 'Không tìm thấy thưởng để xóa!'
        })
    }

    await thuong.destroy()
    return res.status(200).json({
        message: 'Xóa thưởng thành công!'
    })
}

export async function update(req, res) {
    const { MaThuong } = req.params

    const [updated] = await db.Thuong.update(req.body, {
        where: { MaThuong }
    })

    if (updated > 0) {
        const thuong = await db.Thuong.findOne({ where: { MaThuong } })

        return res.status(200).json({
            message: 'Cập nhật thưởng thành công!',
            data: thuong
        })
    }

    return res.status(404).json({
        message: 'Không tìm thấy thưởng để cập nhật!'
    })
}
