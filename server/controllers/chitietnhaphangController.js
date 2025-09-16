import { Sequelize } from "sequelize";
import db from "../models";

const { Op } = Sequelize;

export async function getAll(req, res) {
    const { id } = req.params;

    try {
        const chiTiet = await db.ChiTietNhapHang.findAll({
            where: {
                MaNhapHang: id
            }
        });

        res.status(200).json({
            message: "Lấy chi tiết phiếu nhập hàng thành công!",
            data: chiTiet
        });
    } catch (err) {
        res.status(500).json({
            message: "Lỗi server khi lấy chi tiết phiếu nhập hàng!",
            error: err
        });
    }
}


export async function getByID(req, res) {
    const { id } = req.params;
    const chiTietNhapHang = await db.ChiTietNhapHang.findByPk(id);

    if (!chiTietNhapHang) {
        return res.status(404).json({
            message: 'Không tìm thấy chi tiết nhập hàng'
        });
    }

    res.status(200).json({
        message: 'Lấy thông tin thành công!',
        data: chiTietNhapHang
    });
}

export async function create(req, res) {
    const chiTietNhapHang = await db.ChiTietNhapHang.create(req.body);
    return res.status(201).json({
        message: 'Tạo chi tiết nhập hàng thành công!',
        data: chiTietNhapHang
    });
}

export async function deleteByID(req, res) {
    const { MaChiTietNhapHang } = req.params;
    const chiTietNhapHang = await db.ChiTietNhapHang.findByPk(MaChiTietNhapHang);

    if (!chiTietNhapHang) {
        return res.status(404).json({
            message: 'Không tìm thấy chi tiết nhập hàng để xóa!'
        });
    }

    await chiTietNhapHang.destroy();
    return res.status(200).json({
        message: 'Xóa chi tiết nhập hàng thành công!'
    });
}

export async function update(req, res) {
    const { MaChiTietNhapHang } = req.params;

    const [updated] = await db.ChiTietNhapHang.update(req.body, {
        where: { MaChiTietNhapHang }
    });

    if (updated > 0) {
        const chiTietNhapHang = await db.ChiTietNhapHang.findOne({ where: { MaChiTietNhapHang } });
        return res.status(200).json({
            message: 'Cập nhật chi tiết nhập hàng thành công!',
            data: chiTietNhapHang
        });
    }

    return res.status(404).json({
        message: 'Không tìm thấy chi tiết nhập hàng để cập nhật!'
    });
}
