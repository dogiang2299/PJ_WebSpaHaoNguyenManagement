'use strict';
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class ChiTietDonTra extends Model {
    static associate(models) {
      // Liên kết với bảng TraHang
      ChiTietDonTra.belongsTo(models.TraHang, {
        foreignKey: "MaTraHang",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
      // Liên kết với bảng SanPham
      ChiTietDonTra.belongsTo(models.SanPham, {
        foreignKey: "MaSanPham",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
    }
  }

  ChiTietDonTra.init(
    {
      MaChiTietDonTra: {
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
      MaTraHang: {
        type: DataTypes.STRING(6),
        allowNull: true,
      },
      MaSanPham: {
        type: DataTypes.STRING(6),
        allowNull: true,
      },
      SoLuongSPKhachTra: {
        type: DataTypes.DECIMAL(18, 0),
        allowNull: true,
      },
      DonGia: {
        type: DataTypes.DECIMAL(18, 2),
        allowNull: true,
      },
      ThanhTien: {
        type: DataTypes.DECIMAL(18, 2),
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "ChiTietDonTra",
      tableName: "ChiTietDonTra",
      timestamps: false,
      freezeTableName: true,
    }
  );

  return ChiTietDonTra;
};
