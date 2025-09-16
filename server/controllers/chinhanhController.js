import { Sequelize } from "sequelize"
import db from "../models"

const { Op } = Sequelize

export async function getAll(req, res) {
    const chiNhanh = await db.ChiNhanh.findAll()
    res.status(200).json({
        message: 'Lấy danh sách chi nhánh thành công!',
        data: chiNhanh
    })
}

export async function getByID(req, res) {
    const { id } = req.params
    const chiNhanh = await db.ChiNhanh.findByPk(id)

    if (!chiNhanh) {
        return res.status(404).json({
            message: 'Không tìm thấy chi nhánh'
        })
    }

    res.status(200).json({
        message: 'Lấy thông tin thành công!',
        data: chiNhanh
    })
}

export async function create(req, res) {
    const chiNhanh = await db.ChiNhanh.create(req.body)

    return res.status(201).json({
        message: 'Tạo chi nhánh thành công!',
        data: chiNhanh
    })
}

export async function deleteByID(req, res) {
    const { id } = req.params
    const chiNhanh = await db.ChiNhanh.findByPk(id)

    if (!chiNhanh) {
        return res.status(404).json({
            message: 'Không tìm thấy chi nhánh để xóa!'
        })
    }

    await chiNhanh.destroy()
    return res.status(200).json({
        message: 'Xóa chi nhánh thành công!'
    })
}

export async function update(req, res) {
    const { MaChiNhanh } = req.params

    const [updated] = await db.ChiNhanh.update(req.body, {
        where: { MaChiNhanh }
    })

    if (updated > 0) {
        const chiNhanh = await db.ChiNhanh.findOne({ where: { MaChiNhanh } })

        return res.status(200).json({
            message: 'Cập nhật chi nhánh thành công!',
            data: chiNhanh
        })
    }

    return res.status(404).json({
        message: 'Không tìm thấy chi nhánh để cập nhật!'
    })
}
