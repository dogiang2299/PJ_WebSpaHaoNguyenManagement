import { Sequelize } from "sequelize"
import db from "../models"

const { Op } = Sequelize

export async function getAll(req, res) {
    const giamTru = await db.GiamTru.findAll()
    res.status(200).json({
        message: 'Lấy danh sách giảm trừ thành công!',
        data: giamTru
    })
}

export async function getByID(req, res) {
    const { MaGiamTru } = req.params
    const giamTru = await db.GiamTru.findByPk(MaGiamTru)

    if (!giamTru) {
        return res.status(404).json({
            message: 'Không tìm thấy giảm trừ'
        })
    }

    res.status(200).json({
        message: 'Lấy thông tin thành công!',
        data: giamTru
    })
}

export async function create(req, res) {
    const giamTru = await db.GiamTru.create(req.body)

    return res.status(201).json({
        message: 'Tạo giảm trừ thành công!',
        data: giamTru
    })
}

export async function deleteByID(req, res) {
    const { MaGiamTru } = req.params
    const giamTru = await db.GiamTru.findByPk(MaGiamTru)

    if (!giamTru) {
        return res.status(404).json({
            message: 'Không tìm thấy giảm trừ để xóa!'
        })
    }

    await giamTru.destroy()
    return res.status(200).json({
        message: 'Xóa giảm trừ thành công!'
    })
}

export async function update(req, res) {
    const { MaGiamTru } = req.params

    const [updated] = await db.GiamTru.update(req.body, {
        where: { MaGiamTru }
    })

    if (updated > 0) {
        const giamTru = await db.GiamTru.findOne({ where: { MaGiamTru } })

        return res.status(200).json({
            message: 'Cập nhật giảm trừ thành công!',
            data: giamTru
        })
    }

    return res.status(404).json({
        message: 'Không tìm thấy giảm trừ để cập nhật!'
    })
}
