'use strict';
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class ChiTietXuatHuy extends Model {
    static associate(models) {
      // Liên kết với XuatHuy
      ChiTietXuatHuy.belongsTo(models.XuatHuy, {
        foreignKey: "MaXuatHuy",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });

      // Liên kết với NhanVien
      ChiTietXuatHuy.belongsTo(models.NhanVien, {
        foreignKey: "MaNhanVien",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });

      // Liên kết với SanPham
      ChiTietXuatHuy.belongsTo(models.SanPham, {
        foreignKey: "MaSanPham",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
    }
  }

  ChiTietXuatHuy.init(
    {
      MaChiTietXuatHuy: {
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
      MaXuatHuy: {
        type: DataTypes.STRING,
        allowNull: true,
        references: {
          model: "XuatHuy",
          key: "MaXuatHuy",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      MaNhanVien: {
        type: DataTypes.STRING,
        allowNull: true,
        references: {
          model: "NhanVien",
          key: "MaNhanVien",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      MaSanPham: {
        type: DataTypes.STRING,
        allowNull: true,
        references: {
          model: "SanPham",
          key: "MaSanPham",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      SLHuy: {
        type: DataTypes.DECIMAL,
        allowNull: true,
      },
      GiaTriHuy: {
        type: DataTypes.DECIMAL,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "ChiTietXuatHuy",
      tableName: "ChiTietXuatHuy",
      timestamps: false,
      freezeTableName: true,
      charset: "utf8mb4",
      collate: "utf8mb4_unicode_ci",
    }
  );

  return ChiTietXuatHuy;
};
