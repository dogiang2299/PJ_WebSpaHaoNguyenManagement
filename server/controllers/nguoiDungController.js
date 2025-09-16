import { Sequelize } from "sequelize";
import db from "../models";
import dotenv from 'dotenv';
dotenv.config(); 
const { Op } = Sequelize;
import UserRole from "../constants/UserRole";
import argon2 from "argon2";

import jwt from "jsonwebtoken"; 
import insertNguoiDungRequest from "../dtos/requests/insertNguoiDungRequest";
import ResponseUser from "../dtos/response/ResponseUser";
import asyncHandler from "../middlewares/asyncHandler";
export async function getAll(req, res) {
    const nguoiDung = await db.NguoiDung.findAll();
    res.status(200).json({
        message: "Lấy danh sách người dùng thành công!",
        data: nguoiDung,
    });
}

export async function getByID(req, res) {
    const { id } = req.params;
    const nguoiDung = await db.NguoiDung.findByPk(id);

    if (!nguoiDung) {
        return res.status(404).json({
            message: "Không tìm thấy người dùng!",
        });
    }

    res.status(200).json({
        message: "Lấy thông tin người dùng thành công!",
        data: nguoiDung,
    });
}

export const registerUser = asyncHandler(async (req, res) => {
    // Lấy dữ liệu từ request body
    const { TenDangNhap, MatKhau, Email, QuyenHan = UserRole.EMPLOYEE } = req.body;
    // Kiểm tra email có tồn tại không?
    const existingUser = await db.NguoiDung.findOne({ where: { Email: req.body.Email } });
    console.log("📌 Kiểm tra email:", existingUser ? "Email đã tồn tại" : "Email chưa tồn tại");
    
    if (existingUser) {
        return res.status(409).json({ message: "Email đã tồn tại nhé babee!" });
    }

    // Kiểm tra dữ liệu đầu vào
    const { error, value } = insertNguoiDungRequest.validate(req.body);
    if (error) {
        return res.status(400).json({
            message: "Dữ liệu không hợp lệ!",
            errors: error.details.map((err) => err.message),
        });
    }

    // Mã hóa mật khẩu
    const hashedPassword = await argon2.hash(req.body.MatKhau);

    // Tạo người dùng
    const nguoiDung = await db.NguoiDung.create({
        ...req.body,
        Email,
        QuyenHan: UserRole.EMPLOYEE,
        MatKhau: hashedPassword, // Gán mật khẩu đã mã hóa
    });

    // Trả về kết quả
    return res.status(201).json({
        message: "Đăng ký người dùng thành công!",
        data: new ResponseUser(nguoiDung),
    });
});

// export async function deleteByID(req, res) {
//     const { id } = req.params;
//     const nguoiDung = await db.NguoiDung.findByPk(id);

//     if (!nguoiDung) {
//         return res.status(404).json({
//             message: "Không tìm thấy người dùng để xóa!",
//         });
//     }

//     await nguoiDung.destroy();
//     return res.status(200).json({
//         message: "Xóa thông tin người dùng thành công!",
//     });
// }

export const loginUser = asyncHandler(async (req, res) => {
    const { Email, MatKhau } = req.body; // MatKhau là mật khẩu thô người dùng nhập vào

    // Kiểm tra xem email có tồn tại trong cơ sở dữ liệu không
    const existingUser = await db.NguoiDung.findOne({ where: { Email } });
    console.log("📌 Kiểm tra email:", existingUser ? "Email tồn tại" : "Email không tồn tại");

    if (!existingUser) {
        return res.status(404).json({ message: "Email không tồn tại!" });
    }

    // Kiểm tra mật khẩu thô (MatKhau) so với mật khẩu đã mã hóa trong cơ sở dữ liệu
    const isPasswordValid = await argon2.verify(existingUser.MatKhau, MatKhau);
    if (!isPasswordValid) {
        return res.status(401).json({ message: "Sai mật khẩu rồi nhé babee!" });
    }

    // Tạo token JWT nếu mật khẩu đúng
    const token = jwt.sign(
        { MaNguoiDung: existingUser.MaNguoiDung, Email: existingUser.Email, QuyenHan: existingUser.QuyenHan },
        process.env.JWT_SECRET || "default-secret", 
        { expiresIn: "7d" }
    );

    // Trả về kết quả
    return res.status(200).json({
        message: "Đăng nhập thành công!",
        data: {
            token,
            user: existingUser, // trả về thông tin người dùng
        },
    });
});
// export async function update(req, res) {
//     const { MaNguoiDung } = req.params;

//     const [updated] = await db.NguoiDung.update(req.body, {
//         where: { MaNguoiDung },
//     });

//     if (updated > 0) {
//         const nguoiDung = await db.NguoiDung.findOne({ where: { MaNguoiDung } });

//         return res.status(200).json({
//             message: "Cập nhật thông tin người dùng thành công!",
//             data: nguoiDung,
//         });
//     } else {
//         return res.status(404).json({
//             message: "Không tìm thấy người dùng để cập nhật!",
//         });
//     }
// }
