import { Sequelize } from "sequelize"
import db from "../models"

const { Op } = Sequelize

export async function getAll(req, res) {
    const khachHang = await db.KhachHang.findAll()
    res.status(200).json({
        message: 'Lấy danh sách khách hàng thành công!',
        data: khachHang
    })
}

export async function getByID(req, res) {
    const { MaKhachHang } = req.params
    const khachHang = await db.KhachHang.findByPk(MaKhachHang)

    if (!khachHang) {
        return res.status(404).json({
            message: 'Không tìm thấy khách hàng'
        })
    }

    res.status(200).json({
        message: 'Lấy thông tin khách hàng thành công!',
        data: khachHang
    })
}

export async function create(req, res) {
    const khachHang = await db.KhachHang.create(req.body)

    return res.status(201).json({
        message: 'Tạo khách hàng thành công!',
        data: khachHang
    })
}

export async function deleteByID(req, res) {
    const { MaKhachHang } = req.params
    const khachHang = await db.KhachHang.findByPk(MaKhachHang)

    if (!khachHang) {
        return res.status(404).json({
            message: 'Không tìm thấy khách hàng để xóa!'
        })
    }

    await khachHang.destroy()
    return res.status(200).json({
        message: 'Xóa khách hàng thành công!'
    })
}

export async function update(req, res) {
    const { MaKhachHang } = req.params

    const [updated] = await db.KhachHang.update(req.body, {
        where: { MaKhachHang }
    })

    if (updated > 0) {
        const khachHang = await db.KhachHang.findOne({ where: { MaKhachHang } })

        return res.status(200).json({
            message: 'Cập nhật khách hàng thành công!',
            data: khachHang
        })
    }

    return res.status(404).json({
        message: 'Không tìm thấy khách hàng để cập nhật!'
    })
}
