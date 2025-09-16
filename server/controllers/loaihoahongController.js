import { Sequelize } from "sequelize"
import db from "../models"

const { Op } = Sequelize

export async function getAll(req, res) {
    const loaiHoaHong = await db.LoaiHoaHong.findAll()
    res.status(200).json({
        message: 'Lấy danh sách loại hoa hồng thành công!',
        data: loaiHoaHong
    })
}

export async function getByID(req, res) {
    const { MaLoaiHoaHong } = req.params
    const loaiHoaHong = await db.LoaiHoaHong.findByPk(MaLoaiHoaHong)

    if (!loaiHoaHong) {
        return res.status(404).json({
            message: 'Không tìm thấy loại hoa hồng'
        })
    }

    res.status(200).json({
        message: 'Lấy thông tin loại hoa hồng thành công!',
        data: loaiHoaHong
    })
}

export async function create(req, res) {
    const loaiHoaHong = await db.LoaiHoaHong.create(req.body)

    return res.status(201).json({
        message: 'Tạo loại hoa hồng thành công!',
        data: loaiHoaHong
    })
}

export async function deleteByID(req, res) {
    const { MaLoaiHoaHong } = req.params
    const loaiHoaHong = await db.LoaiHoaHong.findByPk(MaLoaiHoaHong)

    if (!loaiHoaHong) {
        return res.status(404).json({
            message: 'Không tìm thấy loại hoa hồng để xóa!'
        })
    }

    await loaiHoaHong.destroy()
    return res.status(200).json({
        message: 'Xóa loại hoa hồng thành công!'
    })
}

export async function update(req, res) {
    const { MaLoaiHoaHong } = req.params

    const [updated] = await db.LoaiHoaHong.update(req.body, {
        where: { MaLoaiHoaHong }
    })

    if (updated > 0) {
        const loaiHoaHong = await db.LoaiHoaHong.findOne({ where: { MaLoaiHoaHong } })

        return res.status(200).json({
            message: 'Cập nhật loại hoa hồng thành công!',
            data: loaiHoaHong
        })
    }

    return res.status(404).json({
        message: 'Không tìm thấy loại hoa hồng để cập nhật!'
    })
}
