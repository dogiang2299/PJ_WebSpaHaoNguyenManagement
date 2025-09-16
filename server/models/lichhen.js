"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class LichHen extends Model {
    static associate(models) {
      LichHen.belongsTo(models.ChiNhanh, {
        foreignKey: "MaChiNhanh",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
    });
    LichHen.belongsTo(models.KhachHang, {
        foreignKey: "MaKhachHang",
        as: "clientInfo", // <--- Đảm bảo có dòng này!
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
    });
    LichHen.hasMany(models.ChiTietLichHen, { // <--- Đảm bảo có dòng này nếu bạn muốn lấy rawServiceDetails
        foreignKey: "MaLichHen",
        as: "rawServiceDetails", // <--- Đảm bảo có dòng này!
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
    });
    }
  }

  LichHen.init(
    {
      MaLichHen: {
        type: DataTypes.STRING(6),
        primaryKey: true,
        allowNull: false,
        defaultValue: () => {
          return Array(6)
            .fill()
            .map(() =>
              String.fromCharCode(65 + Math.floor(Math.random() * 26))
            )
            .join("");
        },
      },
      MaChiNhanh: {
        type: DataTypes.STRING(6),
        allowNull: false,
        references: {
          model: "ChiNhanh",
          key: "MaChiNhanh",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
       MaKhachHang: {
        type: DataTypes.STRING(6),
        allowNull: true,
        references: {
          model: "KhachHang",
          key: "MaKhachHang",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      NgayHen: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      GioHen: {
        type: DataTypes.TIME,
        allowNull: false,
      },
      TrangThai: {
        type: DataTypes.ENUM(
          "Chờ xác nhận",
          "Chưa tới",
          "Đang sử dụng",
          "Đã hoàn thành",
          "Đã hủy"
        ),
        defaultValue: "Chờ xác nhận",
      },
      NgayTao: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      GhiChu: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "LichHen",
      tableName: "LichHen",
      timestamps: false,
      freezeTableName: true,
    }
  );

  return LichHen;
};
