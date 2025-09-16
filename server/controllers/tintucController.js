import { Sequelize } from "sequelize"
import db from "../models"

const { Op } = Sequelize

export async function getAll(req, res) {
    const tinTuc = await db.TinTuc.findAll()
    res.status(200).json({
        message: 'Lấy danh sách tin tức thành công!',
        data: tinTuc
    })
}

export async function getByID(req, res) {
    const { MaTinTuc } = req.params
    const tinTuc = await db.TinTuc.findByPk(MaTinTuc)

    if (!tinTuc) {
        return res.status(404).json({
            message: 'Không tìm thấy tin tức'
        })
    }

    res.status(200).json({
        message: 'Lấy thông tin tin tức thành công!',
        data: tinTuc
    })
}

export async function create(req, res) {
    const tinTuc = await db.TinTuc.create(req.body)

    return res.status(201).json({
        message: 'Tạo tin tức thành công!',
        data: tinTuc
    })
}

export async function deleteByID(req, res) {
    const { MaTinTuc } = req.params
    const tinTuc = await db.TinTuc.findByPk(MaTinTuc)

    if (!tinTuc) {
        return res.status(404).json({
            message: 'Không tìm thấy tin tức để xóa!'
        })
    }

    await tinTuc.destroy()
    return res.status(200).json({
        message: 'Xóa tin tức thành công!'
    })
}

export async function update(req, res) {
    const { MaTinTuc } = req.params

    const [updated] = await db.TinTuc.update(req.body, {
        where: { MaTinTuc }
    })

    if (updated > 0) {
        const tinTuc = await db.TinTuc.findOne({ where: { MaTinTuc } })

        return res.status(200).json({
            message: 'Cập nhật tin tức thành công!',
            data: tinTuc
        })
    }

    return res.status(404).json({
        message: 'Không tìm thấy tin tức để cập nhật!'
    })
}
