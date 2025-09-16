import { Sequelize } from "sequelize";
import db from "../models";

const { Op } = Sequelize;

export async function getAll(req, res) {
    const { id } = req.params;

    try {
        const ChiTietDonTra = await db.ChiTietDonTra.findAll({
            where: {
                MaTraHang: id
            }
        });
        console.log("🔥 Dữ liệu tìm được:", ChiTietDonTra);

        res.status(200).json({
            message: "Lấy chi tiết hóa đơn trả hàng thành công!",
            data: ChiTietDonTra
        });
    } catch (err) {
        res.status(500).json({
            message: "Lỗi server khi lấy chi tiết hóa đơn trả hàng!",
            error: err
        });
    }
}


export async function getByID(req, res) {
    const { id } = req.params;
    const ChiTietDonTra = await db.ChiTietDonTra.findByPk(id);

    if (!ChiTietDonTra) {
        return res.status(404).json({
            message: 'Không tìm thấy chi tiết hóa đơn trả hàng'
        });
    }

    res.status(200).json({
        message: 'Lấy thông tin thành công!',
        data: ChiTietDonTra
    });
}

export async function create(req, res) {
    const ChiTietDonTra = await db.ChiTietDonTra.create(req.body);

    return res.status(201).json({
        message: 'Tạo chi tiết hóa đơn trả hàng thành công!',
        data: ChiTietDonTra
    });
}

export async function deleteByID(req, res) {
    const { id } = req.params;
    const ChiTietDonTra = await db.ChiTietDonTra.findByPk(id);

    if (!ChiTietDonTra) {
        return res.status(404).json({
            message: 'Không tìm thấy chi tiết hóa đơn trả hàng để xóa!'
        });
    }

    await ChiTietDonTra.destroy();
    return res.status(200).json({
        message: 'Xóa chi tiết hóa đơn trả hàng thành công!'
    });
}

export async function update(req, res) {
    const { MaChiTietDonTra } = req.params;

    const [updated] = await db.ChiTietDonTra.update(req.body, {
        where: { MaChiTietDonTra }
    });

    if (updated > 0) {
        const ChiTietDonTra = await db.ChiTietDonTra.findOne({ where: { MaChiTietDonTra } });

        return res.status(200).json({
            message: 'Cập nhật chi tiết hóa đơn trả hàng thành công!',
            data: ChiTietDonTra
        });
    }

    return res.status(404).json({
        message: 'Không tìm thấy chi tiết hóa đơn trả hàng để cập nhật!'
    });
}