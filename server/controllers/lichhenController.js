import { Sequelize } from "sequelize"
import db from "../models"
const { KhachHang, LichHen, ChiTietLichHen, sequelize } = require('../models');
import insertLichHenSpaRequest from "../dtos/requests/insertLichHenSpaRequest";
import updateLichHenSpaRequest from "../dtos/requests/updateLichHenSpaRequest";
const { Op } = Sequelize

export async function getAll(req, res) {
    const lichHen = await db.LichHen.findAll()
    res.status(200).json({
        message: 'Lấy danh sách lịch hẹn thành công!',
        data: lichHen
    })
}

// Trong controller get lịch hẹn theo ID (ví dụ: your-backend-controller.js)
export async function getById(req, res) {
    const { MaLichHen } = req.params;
    try {
        const lichHen = await db.LichHen.findOne({
            where: { MaLichHen },
            include: [
                {
                    model: db.KhachHang,
                    as: 'clientInfo',
                    attributes: ['MaKhachHang', 'TenKhachHang', 'SDT']
                },
                {
                    model: db.ChiTietLichHen,
                    as: 'rawServiceDetails',
                    attributes: [
                        'MaChiTiet',
                        'MaDichVu',
                        'MaNhanVien',
                        'MaPhong',
                        'MaGiuong',
                        'ThoiGianBatDau',
                        'ThoiGianKetThuc',
                        'SoLuong'
                    ],
                    include: [
                        {
                            model: db.DichVu,
                            as: 'DichVuInfo', // <-- Giữ nguyên alias này
                            attributes: ['TenDichVu', 'ThoiGianThucHien', 'DonGiaDichVu'] // <-- BẮT BUỘC CÓ DONGIADICHVU!
                        },
                      
                        {
                            model: db.NhanVien,
                            as: 'NhanVienInfo',
                            attributes: ['TenNhanVien']
                        },
                        {
                            model: db.Phong,
                            as: 'PhongInfo',
                            attributes: ['TenPhong']
                        },
                        {
                            model: db.Giuong,
                            as: 'GiuongInfo',
                            attributes: ['TenGiuong']
                        }
                    ]
                }
            ]
        });

        if (!lichHen) {
            return res.status(404).json({ message: 'Lịch hẹn không tìm thấy.' });
        }

        const formattedLichHen = {
            ...lichHen.toJSON(),
            clientInfo: lichHen.clientInfo ? lichHen.clientInfo.toJSON() : null,
            rawServiceDetails: lichHen.rawServiceDetails.map(detail => ({
                MaChiTiet: detail.MaChiTiet,
                MaDichVu: detail.MaDichVu,
                // BỎ ĐI NẾU KHÔNG CÓ CỘT NÀY TRONG DB:
                // MaSanPham: detail.MaSanPham,
                SoLuong: detail.SoLuong || 1,
                MaNhanVien: detail.MaNhanVien || "",
                MaPhong: detail.MaPhong || null,
                MaGiuong: detail.MaGiuong || null,
                ThoiGianBatDau: detail.ThoiGianBatDau || null,
                ThoiGianKetThuc: detail.ThoiGianKetThuc || null,

                DichVuInfo: detail.DichVuInfo ? detail.DichVuInfo.toJSON() : null,
                // BỎ ĐI KHỐI NÀY:
                // SanPhamInfo: detail.SanPhamInfo ? detail.SanPhamInfo.toJSON() : null,
                NhanVienInfo: detail.NhanVienInfo ? detail.NhanVienInfo.toJSON() : null,
                PhongInfo: detail.PhongInfo ? detail.PhongInfo.toJSON() : null,
                GiuongInfo: detail.GiuongInfo ? detail.GiuongInfo.toJSON() : null,
            }))
        };


        res.status(200).json({
            message: 'Lấy thông tin lịch hẹn thành công!',
            data: formattedLichHen
        });

    } catch (error) {
        console.error("Lỗi khi lấy lịch hẹn theo ID:", error);
        res.status(500).json({
            message: 'Lỗi server khi lấy lịch hẹn.',
            error: error.message
        });
    }
}
export async function create(req, res) {
  // Lấy tất cả các trường cần thiết từ req.body
  // MaKhachHang giờ đây có thể có hoặc không tùy payload từ frontend
  const {
    MaKhachHang, 
    TenKhachHang,
    SDT,
    MaChiNhanh,
    NgayHen,
    GioHen,
    TrangThai,
    GhiChu,
    ChiTiet,
  } = req.body;

  // Validate toàn bộ req.body với schema đã được cập nhật
  const { error } = insertLichHenSpaRequest.validate(req.body);
  if (error) {
    console.error("Validation Error Details:", error.details); 
    return res.status(400).json({ 
        message: "Validation Error: " + error.details.map(d => d.message).join(', '),
        errors: error.details 
    });
  }

  const t = await sequelize.transaction(); // Bắt đầu transaction

  try {
    let finalMaKhachHang; // Biến để lưu MaKhachHang cuối cùng sẽ dùng cho lịch hẹn

    // Logic xử lý khách hàng:
    // Có 2 luồng chính:
    // 1. MaKhachHang được cung cấp (người dùng chọn khách hàng hiện có từ danh sách)
    // 2. MaKhachHang KHÔNG được cung cấp (tạo mới hoặc tìm khách hàng theo SDT - cho đặt online/thêm mới)

    if (MaKhachHang) {
      // TRƯỜNG HỢP 1: MaKhachHang được cung cấp (Khách hàng đã có sẵn)
      const existingCustomerById = await KhachHang.findOne({
        where: { MaKhachHang: MaKhachHang },
        transaction: t
      });

      if (!existingCustomerById) {
        await t.rollback();
        return res.status(404).json({
          message: 'Mã khách hàng không hợp lệ hoặc không tồn tại.',
          error: 'Customer Not Found'
        });
      }
      finalMaKhachHang = MaKhachHang; // Sử dụng MaKhachHang đã được cung cấp

      // TÙY CHỌN: Cập nhật thông tin khách hàng nếu người dùng có thay đổi tên/SDT
      // Mặc dù MaKhachHang được chọn, nhưng có thể frontend gửi kèm TenKhachHang/SDT đã sửa
      // if (existingCustomerById.TenKhachHang !== TenKhachHang || existingCustomerById.SDT !== SDT) {
      //     await existingCustomerById.update({ TenKhachHang, SDT }, { transaction: t });
      // }

    } else {
      // TRƯỜNG HỢP 2: MaKhachHang KHÔNG được cung cấp
      // Đây có thể là tạo khách hàng mới HOẶC khách hàng đặt online chỉ với Tên/SDT
      const existingKhachHangByPhone = await KhachHang.findOne({ where: { SDT }, transaction: t });

      if (existingKhachHangByPhone) {
        // Nếu số điện thoại đã tồn tại, dùng MaKhachHang của khách hàng đó.
        // Đây là cách xử lý cho trường hợp khách hàng đặt online chỉ cung cấp Tên/SDT,
        // hoặc khi thêm mới mà SDT trùng với khách hàng đã có.
        finalMaKhachHang = existingKhachHangByPhone.MaKhachHang;
        
        // TÙY CHỌN: Cập nhật tên nếu có sự không khớp (ví dụ: người dùng gõ lại tên)
        // if (existingKhachHangByPhone.TenKhachHang !== TenKhachHang) {
        //     await existingKhachHangByPhone.update({ TenKhachHang }, { transaction: t });
        // }
      } else {
        // Nếu số điện thoại chưa tồn tại, tạo khách hàng mới hoàn toàn.
        const newKhachHang = await KhachHang.create({
          TenKhachHang,
          SDT,
          // Thêm các trường mặc định khác nếu cần cho khách hàng mới (Email, DiaChi, vv.)
        }, { transaction: t });
        finalMaKhachHang = newKhachHang.MaKhachHang;
      }
    }

    // --- TIẾN HÀNH TẠO LỊCH HẸN BẰNG finalMaKhachHang ĐÃ XÁC ĐỊNH ---
    const lichHen = await LichHen.create({
      MaKhachHang: finalMaKhachHang, // Dùng MaKhachHang đã xác định
      MaChiNhanh,
      NgayHen,
      GioHen,
      TrangThai,
      GhiChu,
    }, { transaction: t });

    // Tạo chi tiết lịch hẹn
    for (const ct of ChiTiet) {
      await ChiTietLichHen.create({
        MaLichHen: lichHen.MaLichHen,
        MaDichVu: ct.MaDichVu,
        MaNhanVien: ct.MaNhanVien || null,
        MaPhong: ct.MaPhong || null,
        MaGiuong: ct.MaGiuong || null,
        // Đảm bảo null nếu không có giá trị từ frontend
        ThoiGianBatDau: ct.ThoiGianBatDau || null, 
        ThoiGianKetThuc: ct.ThoiGianKetThuc || null, 
        // Đảm bảo là số nguyên, mặc định là 1 nếu NaN (do parseInt của null/undefined)
        SoLuong: parseInt(ct.SoLuong, 10) || 1, 
      }, { transaction: t });
    }

    await t.commit(); // Hoàn tất transaction
    return res.status(201).json({ message: "Đặt lịch thành công!", data: lichHen });

  } catch (err) {
    await t.rollback(); // Rollback transaction nếu có lỗi
    console.error("Error in create appointment:", err); // Log lỗi chi tiết ở backend
    let errorMessage = "Lỗi khi đặt lịch";

    if (err.name === 'SequelizeValidationError') {
      errorMessage = err.errors.map(e => e.message).join(', ');
    } else if (err.name === 'SequelizeUniqueConstraintError') {
      // Cần kiểm tra kỹ err.fields để biết trường nào bị trùng lặp
      if (err.fields && err.fields.SDT) { // Ví dụ: lỗi trùng lặp SDT
          errorMessage = 'Số điện thoại này đã tồn tại trong hệ thống. Vui lòng sử dụng số điện thoại khác hoặc chọn khách hàng hiện có.';
      } else {
          errorMessage = "Dữ liệu bị trùng lặp: " + err.message;
      }
    } else if (err.isJoi) { // Trường hợp lỗi Joi thoát ra khỏi khối try/catch ban đầu
        errorMessage = "Dữ liệu gửi lên không hợp lệ: " + err.details.map(d => d.message).join(', ');
    }
    return res.status(500).json({ error: errorMessage });
  }
}
export async function deleteByID(req, res) {
    const { MaLichHen } = req.params
    const lichHen = await db.LichHen.findByPk(MaLichHen)

    if (!lichHen) {
        return res.status(404).json({
            message: 'Không tìm thấy lịch hẹn để xóa!'
        })
    }

    await lichHen.destroy()
    return res.status(200).json({
        message: 'Xóa lịch hẹn thành công!'
    })
}
// File controller của bạn (ví dụ: controllers/LichHenController.js)

export async function update(req, res) {
    const MaLichHen = req.params.MaLichHen; // Lấy MaLichHen từ URL params

    const t = await sequelize.transaction(); // Bắt đầu transaction

    try {
        const {
            MaKhachHang,    // Nhận MaKhachHang từ frontend (có thể là null, undefined, hoặc chuỗi rỗng)
            TenKhachHang,
            SDT,
            MaChiNhanh,
            NgayHen,
            GioHen,
            TrangThai,
            GhiChu,
            ChiTiet,        // Mảng các chi tiết dịch vụ/sản phẩm
        } = req.body;

        // Kiểm tra lịch hẹn có tồn tại không
        const existingLichHen = await LichHen.findByPk(MaLichHen, { transaction: t });
        if (!existingLichHen) {
            await t.rollback();
            return res.status(404).json({ message: 'Không tìm thấy lịch hẹn để cập nhật.' });
        }

        // BIẾN MỚI: Giá trị MaKhachHang thực sự sẽ được lưu vào bảng LichHen
        let maKhachHangDeLuuVaoLichHen = MaKhachHang;

        // 2. Xử lý thông tin khách hàng: Chỉ tìm kiếm và cập nhật nếu MaKhachHang được cung cấp
        let khachHangToUpdate = null;
        if (MaKhachHang) { // Nếu MaKhachHang được gửi lên (không phải null, undefined, hay rỗng)
            khachHangToUpdate = await KhachHang.findByPk(MaKhachHang, { transaction: t });

            if (!khachHangToUpdate) {
                // Nếu MaKhachHang được cung cấp nhưng không tìm thấy trong DB, đây là lỗi
                await t.rollback();
                return res.status(400).json({ message: 'Mã Khách hàng được cung cấp không tồn tại trong hệ thống.' });
            }

            // Nếu tìm thấy khách hàng, cập nhật thông tin TenKhachHang và SDT nếu chúng khác biệt
            if (khachHangToUpdate.TenKhachHang !== TenKhachHang || khachHangToUpdate.SDT !== SDT) {
                await khachHangToUpdate.update({ TenKhachHang, SDT }, { transaction: t });
            }
            // maKhachHangDeLuuVaoLichHen vẫn giữ nguyên là MaKhachHang từ req.body
        } else {
            // Nếu MaKhachHang từ req.body là null, undefined hoặc chuỗi rỗng,
            // thì đặt giá trị này thành null để lưu vào DB (cho trường hợp khách lẻ)
            maKhachHangDeLuuVaoLichHen = null;
        }

        // 3. Cập nhật thông tin chính của LichHen
        const [updatedLichHenCount] = await LichHen.update({
            MaKhachHang: maKhachHangDeLuuVaoLichHen, // <-- Dùng giá trị đã xử lý
            MaChiNhanh,
            NgayHen,
            GioHen,
            TrangThai,
            GhiChu,
        }, {
            where: { MaLichHen },
            transaction: t
        });

        console.log("Backend DEBUG: Giá trị của updatedLichHenCount sau LichHen.update():", updatedLichHenCount);

        // 4. Xử lý cập nhật, thêm mới và xóa ChiTietLichHen (GIỮ NGUYÊN)
        const existingDetailsInDb = await ChiTietLichHen.findAll({
            where: { MaLichHen },
            attributes: ['MaChiTiet', 'MaDichVu', 'MaNhanVien', 'MaPhong', 'MaGiuong', 'ThoiGianBatDau', 'ThoiGianKetThuc', 'SoLuong'],
            transaction: t
        });
        const existingDetailIdsInDb = new Set(existingDetailsInDb.map(d => d.MaChiTiet));
        console.log("Backend DEBUG: Chi tiết hiện có trong DB (IDs):", Array.from(existingDetailIdsInDb));

        const incomingDetailIds = new Set();
        const detailsToUpdate = [];
        const detailsToCreate = [];

        if (ChiTiet && Array.isArray(ChiTiet)) {
            for (const ct of ChiTiet) {
                const parsedMaChiTiet = Number(ct.MaChiTiet);
                if (ct.MaChiTiet && !isNaN(parsedMaChiTiet) && existingDetailIdsInDb.has(parsedMaChiTiet)) {
                    incomingDetailIds.add(parsedMaChiTiet);
                    detailsToUpdate.push(ct);
                } else {
                    detailsToCreate.push(ct);
                }
            }
        }
        
        console.log("Backend DEBUG: Chi tiết cần cập nhật (MaChiTiet):", detailsToUpdate.map(d => d.MaChiTiet));
        console.log("Backend DEBUG: Chi tiết cần tạo mới (MaDichVu):", detailsToCreate.map(d => d.MaDichVu));

        const detailsToDelete = Array.from(existingDetailIdsInDb).filter(
            id => !incomingDetailIds.has(id)
        );

        if (detailsToDelete.length > 0) {
            console.log("Backend DEBUG: Đang xóa các chi tiết (IDs):", detailsToDelete);
            await ChiTietLichHen.destroy({
                where: {
                    MaChiTiet: detailsToDelete,
                    MaLichHen: MaLichHen
                },
                transaction: t
            });
            console.log(`Backend DEBUG: Xóa thành công ${detailsToDelete.length} chi tiết.`);
        }

        for (const ct of detailsToUpdate) {
            const parsedMaChiTiet = Number(ct.MaChiTiet);
            console.log("Backend DEBUG: Đang cập nhật chi tiết MaChiTiet:", parsedMaChiTiet);
            
            await ChiTietLichHen.update({
                MaDichVu: ct.MaDichVu,
                MaNhanVien: ct.MaNhanVien || null,
                MaPhong: ct.MaPhong || null,
                MaGiuong: ct.MaGiuong || null,
                ThoiGianBatDau: ct.ThoiGianBatDau,
                ThoiGianKetThuc: ct.ThoiGianKetThuc,
                SoLuong: parseInt(ct.SoLuong, 10),
            }, {
                where: { MaChiTiet: parsedMaChiTiet, MaLichHen },
                transaction: t
            });
            console.log(`Backend DEBUG: Cập nhật chi tiết ${parsedMaChiTiet} thành công.`);
        }

        for (const ct of detailsToCreate) {
            console.log("Backend DEBUG: Đang tạo mới chi tiết MaDichVu:", ct.MaDichVu);
            await ChiTietLichHen.create({
                MaLichHen: MaLichHen,
                MaDichVu: ct.MaDichVu,
                MaNhanVien: ct.MaNhanVien || null,
                MaPhong: ct.MaPhong || null,
                MaGiuong: ct.MaGiuong || null,
                ThoiGianBatDau: ct.ThoiGianBatDau,
                ThoiGianKetThuc: ct.ThoiGianKetThuc,
                SoLuong: parseInt(ct.SoLuong, 10),
            }, { transaction: t });
            console.log(`Backend DEBUG: Tạo mới chi tiết ${ct.MaDichVu} thành công.`);
        }

        await t.commit(); // Hoàn tất transaction

        // Lấy lại lịch hẹn đã cập nhật để gửi về frontend
        const updatedAppointment = await LichHen.findByPk(MaLichHen, {
            include: [
                { model: ChiTietLichHen, as: 'rawServiceDetails' },
                { model: KhachHang, as: 'clientInfo', attributes: ['MaKhachHang', 'TenKhachHang', 'SDT'] }
            ]
        });

        return res.status(200).json({
            message: 'Cập nhật lịch hẹn thành công!',
            data: updatedAppointment
        });

    } catch (error) {
        await t.rollback(); // Rollback nếu có bất kỳ lỗi nào
        console.error("Lỗi khi cập nhật lịch hẹn (Backend):", error);
        let errorMessage = 'Đã xảy ra lỗi khi cập nhật lịch hẹn.';
        if (error.name === 'SequelizeValidationError') {
            errorMessage = error.errors.map(err => err.message).join(', ');
        } else if (error.name === 'SequelizeForeignKeyConstraintError') {
             errorMessage = 'Lỗi ràng buộc khóa ngoại: ' + error.message;
        }
        return res.status(500).json({
            message: errorMessage,
            error: error.message,
            stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
        });
    }
}