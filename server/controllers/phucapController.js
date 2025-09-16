import { Sequelize } from "sequelize"
import db from "../models"

const { Op } = Sequelize

export async function getAll(req, res) {
    const phuCap = await db.PhuCap.findAll()
    res.status(200).json({
        message: 'Lấy danh sách phụ cấp thành công!',
        data: phuCap
    })
}

export async function getByID(req, res) {
    const { MaPhuCap } = req.params
    const phuCap = await db.PhuCap.findByPk(MaPhuCap)

    if (!phuCap) {
        return res.status(404).json({
            message: 'Không tìm thấy phụ cấp'
        })
    }

    res.status(200).json({
        message: 'Lấy thông tin phụ cấp thành công!',
        data: phuCap
    })
}

export async function create(req, res) {
    const phuCap = await db.PhuCap.create(req.body)

    return res.status(201).json({
        message: 'Tạo phụ cấp thành công!',
        data: phuCap
    })
}

export async function deleteByID(req, res) {
    const { MaPhuCap } = req.params
    const phuCap = await db.PhuCap.findByPk(MaPhuCap)

    if (!phuCap) {
        return res.status(404).json({
            message: 'Không tìm thấy phụ cấp để xóa!'
        })
    }

    await phuCap.destroy()
    return res.status(200).json({
        message: 'Xóa phụ cấp thành công!'
    })
}

export async function update(req, res) {
    const { MaPhuCap } = req.params

    const [updated] = await db.PhuCap.update(req.body, {
        where: { MaPhuCap }
    })

    if (updated > 0) {
        const phuCap = await db.PhuCap.findOne({ where: { MaPhuCap } })

        return res.status(200).json({
            message: 'Cập nhật phụ cấp thành công!',
            data: phuCap
        })
    }

    return res.status(404).json({
        message: 'Không tìm thấy phụ cấp để cập nhật!'
    })
}
