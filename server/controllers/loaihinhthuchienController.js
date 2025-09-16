import { Sequelize } from "sequelize"
import db from "../models"

const { Op } = Sequelize

export async function getAll(req, res) {
    const loaiHinhThucHien = await db.LoaiHinhThucHien.findAll()
    res.status(200).json({
        message: 'Lấy danh sách loại hình thực hiện thành công!',
        data: loaiHinhThucHien
    })
}

export async function getByID(req, res) {
    const { MaLoaiHinhThucHien } = req.params
    const loaiHinhThucHien = await db.LoaiHinhThucHien.findByPk(MaLoaiHinhThucHien)

    if (!loaiHinhThucHien) {
        return res.status(404).json({
            message: 'Không tìm thấy loại hình thực hiện'
        })
    }

    res.status(200).json({
        message: 'Lấy thông tin loại hình thực hiện thành công!',
        data: loaiHinhThucHien
    })
}

export async function create(req, res) {
    const loaiHinhThucHien = await db.LoaiHinhThucHien.create(req.body)

    return res.status(201).json({
        message: 'Tạo loại hình thực hiện thành công!',
        data: loaiHinhThucHien
    })
}

export async function deleteByID(req, res) {
    const { MaLoaiHinhThucHien } = req.params
    const loaiHinhThucHien = await db.LoaiHinhThucHien.findByPk(MaLoaiHinhThucHien)

    if (!loaiHinhThucHien) {
        return res.status(404).json({
            message: 'Không tìm thấy loại hình thực hiện để xóa!'
        })
    }

    await loaiHinhThucHien.destroy()
    return res.status(200).json({
        message: 'Xóa loại hình thực hiện thành công!'
    })
}

export async function update(req, res) {
    const { MaLoaiHinhThucHien } = req.params

    const [updated] = await db.LoaiHinhThucHien.update(req.body, {
        where: { MaLoaiHinhThucHien }
    })

    if (updated > 0) {
        const loaiHinhThucHien = await db.LoaiHinhThucHien.findOne({ where: { MaLoaiHinhThucHien } })

        return res.status(200).json({
            message: 'Cập nhật loại hình thực hiện thành công!',
            data: loaiHinhThucHien
        })
    }

    return res.status(404).json({
        message: 'Không tìm thấy loại hình thực hiện để cập nhật!'
    })
}
