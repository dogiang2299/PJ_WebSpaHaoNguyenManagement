import { Sequelize } from "sequelize";
import db from "../models";

const { Op } = Sequelize;

export async function getAll(req, res) {
    const danhMucSanPham = await db.DanhMucSanPham.findAll();
    res.status(200).json({
        message: 'Lấy danh sách danh mục sản phẩm thành công!',
        data: danhMucSanPham
    });
}

export async function getByID(req, res) {
    const { MaDanhMucSanPham } = req.params;
    const danhMucSanPham = await db.DanhMucSanPham.findByPk(MaDanhMucSanPham);

    if (!danhMucSanPham) {
        return res.status(404).json({
            message: 'Không tìm thấy danh mục sản phẩm'
        });
    }

    res.status(200).json({
        message: 'Lấy thông tin thành công!',
        data: danhMucSanPham
    });
}

export async function create(req, res) {
    const danhMucSanPham = await db.DanhMucSanPham.create(req.body);

    return res.status(201).json({
        message: 'Tạo danh mục sản phẩm thành công!',
        data: danhMucSanPham
    });
}

export async function deleteByID(req, res) {
    const { MaDanhMucSanPham } = req.params;
    const danhMucSanPham = await db.DanhMucSanPham.findByPk(MaDanhMucSanPham);

    if (!danhMucSanPham) {
        return res.status(404).json({
            message: 'Không tìm thấy danh mục sản phẩm để xóa!'
        });
    }

    await danhMucSanPham.destroy();
    return res.status(200).json({
        message: 'Xóa danh mục sản phẩm thành công!'
    });
}

export async function update(req, res) {
    const { MaDanhMucSanPham } = req.params;

    const [updated] = await db.DanhMucSanPham.update(req.body, {
        where: { MaDanhMucSanPham }
    });

    if (updated > 0) {
        const danhMucSanPham = await db.DanhMucSanPham.findOne({ where: { MaDanhMucSanPham } });

        return res.status(200).json({
            message: 'Cập nhật danh mục sản phẩm thành công!',
            data: danhMucSanPham
        });
    }

    return res.status(404).json({
        message: 'Không tìm thấy danh mục sản phẩm để cập nhật!'
    });
}
