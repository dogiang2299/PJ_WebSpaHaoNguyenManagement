"use strict";
const { Sequelize, DataTypes, Model, DATE } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class HoaDon extends Model {
    static associate(models) {
      HoaDon.belongsTo(models.KhachHang, {
        foreignKey: "MaKhachHang",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
      HoaDon.belongsTo(models.ChiNhanh, {
        foreignKey: "MaChiNhanh",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
      HoaDon.belongsTo(models.NhanVien, {
        foreignKey: "MaNguoiTaoPhieu",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
    }
  }

  HoaDon.init(
    {
      MaHoaDon: {
        type: DataTypes.STRING(6),
        allowNull: false,
        primaryKey: true,
        defaultValue: () => {
          return Array(6)
            .fill()
            .map(() =>
              String.fromCharCode(65 + Math.floor(Math.random() * 26))
            )
            .join("");
        },
      },
      ThoiGianTaoDon: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW, // Thời gian tạo đơn mặc định là thời gian hiện tại
      },
      MaKhachHang: {
        type: DataTypes.STRING,
        allowNull: true,
        references: {
          model: "KhachHang",
          key: "MaKhachHang",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      TienHangBanDau: {
        type: DataTypes.DECIMAL,
        allowNull: true,
      },
      GiamGia: {
        type: DataTypes.DECIMAL,
        allowNull: true,
      },
      TongTienSauGiamGia: {
        type: DataTypes.DECIMAL,
        allowNull: true,
      },
      SoTienKhachDaThanhToan: {
        type: DataTypes.DECIMAL,
        allowNull: true,
      },
      MaChiNhanh: {
        type: DataTypes.STRING,
        allowNull: true,
        references: {
          model: "ChiNhanh",
          key: "MaChiNhanh",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      MaNguoiTaoPhieu: {
        type: DataTypes.STRING,
        allowNull: true,
        references: {
          model: "NhanVien",
          key: "MaNhanVien",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      PhuongThucThanhToan: {
        type: DataTypes.STRING,
        allowNull: true,
      },
        // trạng tháithái
      TrangThai: {
        type: DataTypes.ENUM('Hoàn thành', 'Đã hủy'),
        allowNull: true,
      },
      // ghi chú
      GhiChu: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      TrangThaiThanhToan:{
        type: DataTypes.ENUM('Chưa thanh toán','Đã thanh toán','Thanh toán một phần'),
        allowNull: true,
      }
    },
    {
      sequelize,
      modelName: "HoaDon",
      tableName: "HoaDon",
      timestamps: false,
      freezeTableName: true,
    }
  );
  return HoaDon;
};
