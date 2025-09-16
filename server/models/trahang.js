'use strict';
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class TraHang extends Model {
    static associate(models) {
      // Khách hàng
      TraHang.belongsTo(models.KhachHang, {
        foreignKey: "MaKhachHang",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
      // Chi nhánh
      TraHang.belongsTo(models.ChiNhanh, {
        foreignKey: "MaChiNhanh",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
      // Nhân viên
      TraHang.belongsTo(models.NhanVien, {
        foreignKey: "MaNhanVien",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
    }
  }

  TraHang.init(
    {
      MaTraHang: {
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
      ThoiGianTraDon: {
    type: DataTypes.DATE,
        defaultValue: DataTypes.NOW, // <-- Sửa lại thành DataTypes.NOW
    },
      MaChiNhanh: {
        type: DataTypes.STRING(6),
        allowNull: true,
      },
      MaNhanVien: {
        type: DataTypes.STRING(6),
        allowNull: true,
      },
      MaKhachHang: {
        type: DataTypes.STRING(6),
        allowNull: true,
      },
      TongTienHang: {
        type: DataTypes.DECIMAL(18, 2),
        allowNull: true,
      },
      GiamGiaTraHang: {
        type: DataTypes.DECIMAL(18, 2),
        allowNull: true,
      },
      TongSauGiamGia: {
        type: DataTypes.DECIMAL(18, 2),
        allowNull: true,
      },
      PhiTraHang: {
        type: DataTypes.DECIMAL(18, 2),
        allowNull: true,
      },
      CanTraKhach: {
        type: DataTypes.DECIMAL(18, 2),
        allowNull: true,
      },
      DaTraKhach: {
        type: DataTypes.DECIMAL(18, 2),
        allowNull: true,
      },
      GhiChu: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      TrangThai: {
        type: DataTypes.ENUM("Đã trả", "Đã hủy"),
        allowNull: true,
        defaultValue: "Đã trả",
      },
    },
    {
      sequelize,
      modelName: "TraHang",
      tableName: "TraHang",
      timestamps: false,
      freezeTableName: true,
    }
  );

  return TraHang;
};
