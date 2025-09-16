import { Sequelize } from "sequelize";
import db from "../models";

const { Op } = Sequelize;
export async function getAll(req, res) {
    const danhMucDichVu = await db.DanhMucDichVu.findAll();
    res.status(200).json({
        message: 'Lấy danh sách danh mục dịch vụ thành công!',
        data: danhMucDichVu
    });
}

export async function getByID(req, res) {
    const { MaDanhMucDichVu } = req.params;
    const danhMucDichVu = await db.DanhMucDichVu.findByPk(MaDanhMucDichVu);

    if (!danhMucDichVu) {
        return res.status(404).json({
            message: 'Không tìm thấy danh mục dịch vụ'
        });
    }

    res.status(200).json({
        message: 'Lấy thông tin thành công!',
        data: danhMucDichVu
    });
}

export async function create(req, res) {
    const danhMucDichVu = await db.DanhMucDichVu.create(req.body);
    return res.status(201).json({
        message: 'Tạo danh mục dịch vụ thành công!',
        data: danhMucDichVu
    });
}

export async function deleteByID(req, res) {
    const { MaDanhMucDichVu } = req.params;
    const danhMucDichVu = await db.DanhMucDichVu.findByPk(MaDanhMucDichVu);

    if (!danhMucDichVu) {
        return res.status(404).json({
            message: 'Không tìm thấy danh mục dịch vụ để xóa!'
        });
    }

    await danhMucDichVu.destroy();
    return res.status(200).json({
        message: 'Xóa danh mục dịch vụ thành công!'
    });
}

export async function update(req, res) {
    const { MaDanhMucDichVu } = req.params;

    const [updated] = await db.DanhMucDichVu.update(req.body, {
        where: { MaDanhMucDichVu }
    });

    if (updated > 0) {
        const danhMucDichVu = await db.DanhMucDichVu.findOne({ where: { MaDanhMucDichVu } });
        return res.status(200).json({
            message: 'Cập nhật danh mục dịch vụ thành công!',
            data: danhMucDichVu
        });
    }

    return res.status(404).json({
        message: 'Không tìm thấy danh mục dịch vụ để cập nhật!'
    });
}
