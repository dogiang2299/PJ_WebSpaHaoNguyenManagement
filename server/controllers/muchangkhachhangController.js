import { Sequelize } from "sequelize"
import db from "../models"

const { Op } = Sequelize

export async function getAll(req, res) {
    const mucHangKhachHang = await db.MucHangKhachHang.findAll()
    res.status(200).json({
        message: 'Lấy danh sách mức hạng khách hàng thành công!',
        data: mucHangKhachHang
    })
}

export async function getByID(req, res) {
    const { MaMucHangKhachHang } = req.params
    const mucHangKhachHang = await db.MucHangKhachHang.findByPk(MaMucHangKhachHang)

    if (!mucHangKhachHang) {
        return res.status(404).json({
            message: 'Không tìm thấy mức hạng khách hàng'
        })
    }

    res.status(200).json({
        message: 'Lấy thông tin mức hạng khách hàng thành công!',
        data: mucHangKhachHang
    })
}

export async function create(req, res) {
    const mucHangKhachHang = await db.MucHangKhachHang.create(req.body)

    return res.status(201).json({
        message: 'Tạo mức hạng khách hàng thành công!',
        data: mucHangKhachHang
    })
}

export async function deleteByID(req, res) {
    const { MaMucHangKhachHang } = req.params
    const mucHangKhachHang = await db.MucHangKhachHang.findByPk(MaMucHangKhachHang)

    if (!mucHangKhachHang) {
        return res.status(404).json({
            message: 'Không tìm thấy mức hạng khách hàng để xóa!'
        })
    }

    await mucHangKhachHang.destroy()
    return res.status(200).json({
        message: 'Xóa mức hạng khách hàng thành công!'
    })
}

export async function update(req, res) {
    const { MaMucHangKhachHang } = req.params

    const [updated] = await db.MucHangKhachHang.update(req.body, {
        where: { MaMucHangKhachHang }
    })

    if (updated > 0) {
        const mucHangKhachHang = await db.MucHangKhachHang.findOne({ where: { MaMucHangKhachHang } })

        return res.status(200).json({
            message: 'Cập nhật mức hạng khách hàng thành công!',
            data: mucHangKhachHang
        })
    }

    return res.status(404).json({
        message: 'Không tìm thấy mức hạng khách hàng để cập nhật!'
    })
}
