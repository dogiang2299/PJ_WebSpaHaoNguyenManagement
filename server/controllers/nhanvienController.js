import { Sequelize } from "sequelize"
import db from "../models"

const { Op } = Sequelize

export async function getAll(req, res) {
    const nhanVien = await db.NhanVien.findAll()
    res.status(200).json({
        message: 'Lấy danh sách nhân viên thành công!',
        data: nhanVien
    })
}

export async function getByID(req, res) {
    const { MaNhanVien } = req.params
    const nhanVien = await db.NhanVien.findByPk(MaNhanVien)

    if (!nhanVien) {
        return res.status(404).json({
            message: 'Không tìm thấy nhân viên'
        })
    }

    res.status(200).json({
        message: 'Lấy thông tin nhân viên thành công!',
        data: nhanVien
    })
}

export async function create(req, res) {
    const nhanVien = await db.NhanVien.create(req.body)

    return res.status(201).json({
        message: 'Tạo nhân viên thành công!',
        data: nhanVien
    })
}

export async function deleteByID(req, res) {
    const { MaNhanVien } = req.params
    const nhanVien = await db.NhanVien.findByPk(MaNhanVien)

    if (!nhanVien) {
        return res.status(404).json({
            message: 'Không tìm thấy nhân viên để xóa!'
        })
    }

    await nhanVien.destroy()
    return res.status(200).json({
        message: 'Xóa nhân viên thành công!'
    })
}

export async function update(req, res) {
    const { MaNhanVien } = req.params

    const [updated] = await db.NhanVien.update(req.body, {
        where: { MaNhanVien }
    })

    if (updated > 0) {
        const nhanVien = await db.NhanVien.findOne({ where: { MaNhanVien } })

        return res.status(200).json({
            message: 'Cập nhật nhân viên thành công!',
            data: nhanVien
        })
    }

    return res.status(404).json({
        message: 'Không tìm thấy nhân viên để cập nhật!'
    })
}
