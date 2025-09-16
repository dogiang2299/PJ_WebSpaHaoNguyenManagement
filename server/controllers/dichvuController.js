import { Sequelize } from "sequelize";
import db from "../models";

const { Op } = Sequelize;

export async function getAll(req, res) {
    const dichVu = await db.DichVu.findAll();
    res.status(200).json({
        message: 'Lấy danh sách dịch vụ thành công!',
        data: dichVu
    });
}

export async function getByID(req, res) {
    const { MaDichVu } = req.params;
    const dichVu = await db.DichVu.findByPk(MaDichVu);

    if (!dichVu) {
        return res.status(404).json({
            message: 'Không tìm thấy dịch vụ'
        });
    }

    res.status(200).json({
        message: 'Lấy thông tin thành công!',
        data: dichVu
    });
}

export async function create(req, res) {
    const dichVu = await db.DichVu.create(req.body);

    return res.status(201).json({
        message: 'Tạo dịch vụ thành công!',
        data: dichVu
    });
}

export async function deleteByID(req, res) {
    const { MaDichVu } = req.params;
    const dichVu = await db.DichVu.findByPk(MaDichVu);

    if (!dichVu) {
        return res.status(404).json({
            message: 'Không tìm thấy dịch vụ để xóa!'
        });
    }

    await dichVu.destroy();
    return res.status(200).json({
        message: 'Xóa dịch vụ thành công!'
    });
}

export async function update(req, res) {
    const { MaDichVu } = req.params;

    const [updated] = await db.DichVu.update(req.body, {
        where: { MaDichVu }
    });

    if (updated > 0) {
        const dichVu = await db.DichVu.findOne({ where: { MaDichVu } });

        return res.status(200).json({
            message: 'Cập nhật dịch vụ thành công!',
            data: dichVu
        });
    }

    return res.status(404).json({
        message: 'Không tìm thấy dịch vụ để cập nhật!'
    });
}