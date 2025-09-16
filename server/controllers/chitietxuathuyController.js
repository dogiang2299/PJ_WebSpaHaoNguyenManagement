import { Sequelize } from "sequelize";
import db from "../models";

const { Op } = Sequelize;

// Lấy tất cả chi tiết theo mã phiếu xuất hủy
export async function getAll(req, res) {
    const { id } = req.params;

    try {
        const chiTiet = await db.ChiTietXuatHuy.findAll({
            where: {
                MaXuatHuy: id
            }
        });

        res.status(200).json({
            message: "Lấy chi tiết phiếu xuất hủy thành công!",
            data: chiTiet
        });
    } catch (err) {
        res.status(500).json({
            message: "Lỗi server khi lấy chi tiết phiếu xuất hủy!",
            error: err
        });
    }
}

// Lấy chi tiết theo ID
export async function getByID(req, res) {
    const { id } = req.params;

    try {
        const chiTiet = await db.ChiTietXuatHuy.findByPk(id);

        if (!chiTiet) {
            return res.status(404).json({
                message: 'Không tìm thấy chi tiết phiếu xuất hủy'
            });
        }

        res.status(200).json({
            message: 'Lấy thông tin chi tiết thành công!',
            data: chiTiet
        });
    } catch (err) {
        res.status(500).json({
            message: 'Lỗi server khi lấy thông tin chi tiết phiếu xuất hủy!',
            error: err
        });
    }
}

// Tạo mới chi tiết phiếu xuất hủy
export async function create(req, res) {
    try {
        const chiTiet = await db.ChiTietXuatHuy.create(req.body);

        return res.status(201).json({
            message: 'Tạo chi tiết phiếu xuất hủy thành công!',
            data: chiTiet
        });
    } catch (err) {
        res.status(500).json({
            message: 'Lỗi server khi tạo chi tiết phiếu xuất hủy!',
            error: err
        });
    }
}

// Xóa chi tiết phiếu xuất hủy theo ID
export async function deleteByID(req, res) {
    const { id } = req.params;

    try {
        const chiTiet = await db.ChiTietXuatHuy.findByPk(id);

        if (!chiTiet) {
            return res.status(404).json({
                message: 'Không tìm thấy chi tiết phiếu xuất hủy để xóa!'
            });
        }

        await chiTiet.destroy();

        return res.status(200).json({
            message: 'Xóa chi tiết phiếu xuất hủy thành công!'
        });
    } catch (err) {
        res.status(500).json({
            message: 'Lỗi server khi xóa chi tiết phiếu xuất hủy!',
            error: err
        });
    }
}

// Cập nhật chi tiết phiếu xuất hủy
export async function update(req, res) {
    const { MaChiTietXuatHuy } = req.params;

    try {
        const [updated] = await db.ChiTietXuatHuy.update(req.body, {
            where: { MaChiTietXuatHuy }
        });

        if (updated > 0) {
            const chiTiet = await db.ChiTietXuatHuy.findOne({ where: { MaChiTietXuatHuy } });

            return res.status(200).json({
                message: 'Cập nhật chi tiết phiếu xuất hủy thành công!',
                data: chiTiet
            });
        }

        return res.status(404).json({
            message: 'Không tìm thấy chi tiết phiếu xuất hủy để cập nhật!'
        });
    } catch (err) {
        res.status(500).json({
            message: 'Lỗi server khi cập nhật chi tiết phiếu xuất hủy!',
            error: err
        });
    }
}
