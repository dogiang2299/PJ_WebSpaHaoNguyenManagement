import { Sequelize } from "sequelize";
import db from "../models";

export const createOrImport = async (req, res) => {
  if (req.file) {
    // Trường hợp import từ file Excel
    const workbook = xlsx.read(req.file.buffer, { type: 'buffer' });
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = xlsx.utils.sheet_to_json(sheet, { defval: '' });
    console.log(Object.keys(data[0]));
        console.log('Import sản phẩm:', data);
    return res.json({ message: 'Import thành công', data });
  }

  // Trường hợp tạo sản phẩm từ JSON (POST thường)
  const newProduct = req.body;
  console.log('Tạo sản phẩm mới:', newProduct);
  // Gọi service lưu vào DB ở đây nếu có
  return res.json({ message: 'Tạo sản phẩm thành công', data: newProduct });
};



export async function getAll(req, res) {
    const SanPham = await db.SanPham.findAll();
    res.status(200).json({
        message: 'Lấy danh sách sản phẩm thành công!',
        data: SanPham
    });
}

export async function getByID(req, res) {
    const { id } = req.params;
    const SanPham = await db.SanPham.findByPk(id); // sử dụng thay câu truy vấn
    if (!SanPham) {
        return res.status(404).json({
            message: 'Không tìm thấy sản phẩm'
        });
    }
    res.status(200).json({
        message: 'Lấy thông tin sản phẩm thành công!',
        data: SanPham
    });
}

// Trong controller create
export async function create(req, res) {
  try {
    console.log("📥 Dữ liệu gửi lên:", req.body);
    const SanPham = await db.SanPham.create(req.body); // <-- Có thể lỗi xảy ra sau dòng này nếu có transaction
    console.log("✅ Sản phẩm đã tạo:", SanPham.toJSON());
    console.log("✅ Sản phẩm đã tạo (bao gồm MaSanPham):", SanPham.toJSON()); // THAY ĐỔI Ở ĐÂY
    return res.status(201).json({
      message: 'Tạo sản phẩm thành công!',
      data: SanPham
    });
  } catch (error) {
    console.error("❌ Lỗi tạo sản phẩm:", error);
    return res.status(500).json({
      message: 'Tạo sản phẩm thất bại!',
      error: error.message,
      chiTiet: error
    });
  }
}


  
  export async function deleteByID(req, res) {
    const { MaSanPham } = req.params;

    // Kiểm tra giá trị MaSanPham
    console.log("Mã sản phẩm từ request:", MaSanPham);

    if (!MaSanPham) {
        return res.status(400).json({ message: "Thiếu MaSanPham trong request" });
    }


        const deleted = await db.SanPham.destroy({
            where: { MaSanPham }
        });

        // Kiểm tra kết quả
        console.log("Số sản phẩm bị xóa:", deleted);

        if (deleted > 0) {
            return res.status(200).json({ message: 'Sản phẩm đã được xóa thành công!' });
        } else {
            return res.status(404).json({ message: 'Không tìm thấy sản phẩm để xóa!' });
        }
}



export async function update(req, res) {
    const { MaSanPham } = req.body;  // Lấy MaSanPham từ body thay vì params

    if (!MaSanPham) {
        return res.status(400).json({ message: "Thiếu MaSanPham trong request" });
    }

    const [updated] = await db.SanPham.update(req.body, {
        where: { MaSanPham }
    });

    if (updated > 0) {
        // Lấy lại dữ liệu sản phẩm mới cập nhật
        const sanPham = await db.SanPham.findOne({ where: { MaSanPham } });

        return res.status(200).json({
            message: 'Cập nhật thông tin sản phẩm thành công!',
            data: sanPham
        });
    } else {
        return res.status(404).json({
            message: 'Không tìm thấy sản phẩm để cập nhật!'
        });
    }
}
