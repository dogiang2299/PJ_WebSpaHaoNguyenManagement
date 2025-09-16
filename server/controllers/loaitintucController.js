import { Sequelize } from "sequelize"
import db from "../models"

const { Op } = Sequelize

export async function getAll(req, res) {
    const loaiTinTuc = await db.LoaiTinTuc.findAll()
    res.status(200).json({
        message: 'Lấy danh sách loại tin tức thành công!',
        data: loaiTinTuc
    })
}

export async function getByID(req, res) {
    const { MaLoaiTinTuc } = req.params
    const loaiTinTuc = await db.LoaiTinTuc.findByPk(MaLoaiTinTuc)

    if (!loaiTinTuc) {
        return res.status(404).json({
            message: 'Không tìm thấy loại tin tức'
        })
    }

    res.status(200).json({
        message: 'Lấy thông tin loại tin tức thành công!',
        data: loaiTinTuc
    })
}

export async function create(req, res) {
    const loaiTinTuc = await db.LoaiTinTuc.create(req.body)

    return res.status(201).json({
        message: 'Tạo loại tin tức thành công!',
        data: loaiTinTuc
    })
}

export async function deleteByID(req, res) {
    const { MaLoaiTinTuc } = req.params
    const loaiTinTuc = await db.LoaiTinTuc.findByPk(MaLoaiTinTuc)

    if (!loaiTinTuc) {
        return res.status(404).json({
            message: 'Không tìm thấy loại tin tức để xóa!'
        })
    }

    await loaiTinTuc.destroy()
    return res.status(200).json({
        message: 'Xóa loại tin tức thành công!'
    })
}

export async function update(req, res) {
    const { MaLoaiTinTuc } = req.params

    const [updated] = await db.LoaiTinTuc.update(req.body, {
        where: { MaLoaiTinTuc }
    })

    if (updated > 0) {
        const loaiTinTuc = await db.LoaiTinTuc.findOne({ where: { MaLoaiTinTuc } })

        return res.status(200).json({
            message: 'Cập nhật loại tin tức thành công!',
            data: loaiTinTuc
        })
    }

    return res.status(404).json({
        message: 'Không tìm thấy loại tin tức để cập nhật!'
    })
}
