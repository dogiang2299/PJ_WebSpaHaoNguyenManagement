import { Sequelize } from "sequelize"
import db from "../models"

const { Op } = Sequelize

export async function getAll(req, res) {
    const nhaCungCap = await db.NhaCungCap.findAll()
    res.status(200).json({
        message: 'Lấy danh sách nhà cung cấp thành công!',
        data: nhaCungCap
    })
}

export async function getByID(req, res) {
    const { MaNhaCungCap } = req.params
    const nhaCungCap = await db.NhaCungCap.findByPk(MaNhaCungCap)

    if (!nhaCungCap) {
        return res.status(404).json({
            message: 'Không tìm thấy nhà cung cấp'
        })
    }

    res.status(200).json({
        message: 'Lấy thông tin nhà cung cấp thành công!',
        data: nhaCungCap
    })
}

export async function create(req, res) {
    const nhaCungCap = await db.NhaCungCap.create(req.body)

    return res.status(201).json({
        message: 'Tạo nhà cung cấp thành công!',
        data: nhaCungCap
    })
}

export async function deleteByID(req, res) {
    const { MaNhaCungCap } = req.params
    const nhaCungCap = await db.NhaCungCap.findByPk(MaNhaCungCap)

    if (!nhaCungCap) {
        return res.status(404).json({
            message: 'Không tìm thấy nhà cung cấp để xóa!'
        })
    }

    await nhaCungCap.destroy()
    return res.status(200).json({
        message: 'Xóa nhà cung cấp thành công!'
    })
}

export async function update(req, res) {
    const { MaNhaCungCap } = req.params

    const [updated] = await db.NhaCungCap.update(req.body, {
        where: { MaNhaCungCap }
    })

    if (updated > 0) {
        const nhaCungCap = await db.NhaCungCap.findOne({ where: { MaNhaCungCap } })

        return res.status(200).json({
            message: 'Cập nhật nhà cung cấp thành công!',
            data: nhaCungCap
        })
    }

    return res.status(404).json({
        message: 'Không tìm thấy nhà cung cấp để cập nhật!'
    })
}
