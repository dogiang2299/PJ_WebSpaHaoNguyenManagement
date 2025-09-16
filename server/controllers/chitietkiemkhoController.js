import { Sequelize } from "sequelize";
import db from "../models";

const { Op } = Sequelize;

// Lấy danh sách chi tiết kiểm kho   theo mã kiểm kho
export async function getAll(req, res) {
    const { id } = req.params;

    try {
        const chiTiet = await db.ChiTietKiemKho.findAll({
            where: {
                MaKiemKho: id
            }
        });

        res.status(200).json({
            message: "Lấy chi tiết kiểm kho   thành công!",
            data: chiTiet
        });
    } catch (err) {
        res.status(500).json({
            message: "Lỗi server khi lấy chi tiết kiểm kho  !",
            error: err
        });
    }
}

// Lấy một chi tiết kiểm kho   theo ID
export async function getByID(req, res) {
    const { id } = req.params;

    try {
        const chiTiet = await db.ChiTietKiemKho.findByPk(id);

        if (!chiTiet) {
            return res.status(404).json({
                message: 'Không tìm thấy chi tiết kiểm kho  '
            });
        }

        res.status(200).json({
            message: 'Lấy thông tin chi tiết thành công!',
            data: chiTiet
        });
    } catch (err) {
        res.status(500).json({
            message: 'Lỗi server khi lấy thông tin chi tiết kiểm kho  !',
            error: err
        });
    }
}

// Tạo mới chi tiết kiểm kho  
export async function create(req, res) {
    try {
        const chiTiet = await db.ChiTietKiemKho.create(req.body);

        return res.status(201).json({
            message: 'Tạo chi tiết kiểm kho thành công!',
            data: chiTiet
        });
    } catch (err) {
        res.status(500).json({
            message: 'Lỗi server khi tạo chi tiết kiểm kho  !',
            error: err
        });
    }
}

// Xóa chi tiết kiểm kho   theo ID
export async function deleteByID(req, res) {
    const { id } = req.params;

    try {
        const chiTiet = await db.ChiTietKiemKho.findByPk(id);

        if (!chiTiet) {
            return res.status(404).json({
                message: 'Không tìm thấy chi tiết kiểm kho   để xóa!'
            });
        }

        await chiTiet.destroy();

        return res.status(200).json({
            message: 'Xóa chi tiết kiểm kho   thành công!'
        });
    } catch (err) {
        res.status(500).json({
            message: 'Lỗi server khi xóa chi tiết kiểm kho  !',
            error: err
        });
    }
}

// Cập nhật chi tiết kiểm kho  
export async function update(req, res) {
    const { MaChiTietKiemKho } = req.params;

    try {
        const [updated] = await db.ChiTietKiemKho.update(req.body, {
            where: { MaChiTietKiemKho }
        });

        if (updated > 0) {
            const chiTiet = await db.ChiTietKiemKho.findOne({ where: { MaChiTietKiemKho } });

            return res.status(200).json({
                message: 'Cập nhật chi tiết kiểm kho   thành công!',
                data: chiTiet
            });
        }

        return res.status(404).json({
            message: 'Không tìm thấy chi tiết kiểm kho   để cập nhật!'
        });
    } catch (err) {
        res.status(500).json({
            message: 'Lỗi server khi cập nhật chi tiết kiểm kho  !',
            error: err
        });
    }
}
