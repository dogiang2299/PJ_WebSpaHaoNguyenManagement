import { Sequelize } from "sequelize"
import db from "../models"

const { Op } = Sequelize

export async function getAll(req, res) {
    const loaiThuong = await db.LoaiThuong.findAll()
    res.status(200).json({
        message: 'Lấy danh sách loại thưởng thành công!',
        data: loaiThuong
    })
}

export async function getByID(req, res) {
    const { MaLoaiThuong } = req.params
    const loaiThuong = await db.LoaiThuong.findByPk(MaLoaiThuong)

    if (!loaiThuong) {
        return res.status(404).json({
            message: 'Không tìm thấy loại thưởng'
        })
    }

    res.status(200).json({
        message: 'Lấy thông tin loại thưởng thành công!',
        data: loaiThuong
    })
}

export async function create(req, res) {
    const loaiThuong = await db.LoaiThuong.create(req.body)

    return res.status(201).json({
        message: 'Tạo loại thưởng thành công!',
        data: loaiThuong
    })
}

export async function deleteByID(req, res) {
    const { MaLoaiThuong } = req.params
    const loaiThuong = await db.LoaiThuong.findByPk(MaLoaiThuong)

    if (!loaiThuong) {
        return res.status(404).json({
            message: 'Không tìm thấy loại thưởng để xóa!'
        })
    }

    await loaiThuong.destroy()
    return res.status(200).json({
        message: 'Xóa loại thưởng thành công!'
    })
}

export async function update(req, res) {
    const { MaLoaiThuong } = req.params

    const [updated] = await db.LoaiThuong.update(req.body, {
        where: { MaLoaiThuong }
    })

    if (updated > 0) {
        const loaiThuong = await db.LoaiThuong.findOne({ where: { MaLoaiThuong } })

        return res.status(200).json({
            message: 'Cập nhật loại thưởng thành công!',
            data: loaiThuong
        })
    }

    return res.status(404).json({
        message: 'Không tìm thấy loại thưởng để cập nhật!'
    })
}
