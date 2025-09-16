import { Sequelize } from "sequelize"
import db from "../models"
const { Giuong } = require("../models");
const { Op } = Sequelize

export async function getAll(req, res) {
    const giuong = await db.Giuong.findAll()
    res.status(200).json({
        message: 'Lấy danh sách giường thành công!',
        data: giuong
    })
}

export async function getByID(req, res) {
    const { MaGiuong } = req.params
    const giuong = await db.Giuong.findByPk(MaGiuong)

    if (!giuong) {
        return res.status(404).json({
            message: 'Không tìm thấy giường'
        })
    }

    res.status(200).json({
        message: 'Lấy thông tin thành công!',
        data: giuong
    })
}

export async function create(req, res) {
    const giuong = await db.Giuong.create(req.body)

    return res.status(201).json({
        message: 'Tạo giường thành công!',
        data: giuong
    })
}

export async function deleteByID(req, res) {
    const { MaGiuong } = req.params
    const giuong = await db.Giuong.findByPk(MaGiuong)

    if (!giuong) {
        return res.status(404).json({
            message: 'Không tìm thấy giường để xóa!'
        })
    }

    await giuong.destroy()
    return res.status(200).json({
        message: 'Xóa giường thành công!'
    })
}

export async function update(req, res) {
    const { MaGiuong } = req.params

    const [updated] = await db.Giuong.update(req.body, {
        where: { MaGiuong }
    })

    if (updated > 0) {
        const giuong = await db.Giuong.findOne({ where: { MaGiuong } })

        return res.status(200).json({
            message: 'Cập nhật giường thành công!',
            data: giuong
        })
    }

    return res.status(404).json({
        message: 'Không tìm thấy giường để cập nhật!'
    })
}
