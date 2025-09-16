'use strict';
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class XuatHuy extends Model {
    static associate(models) {
      // Liên kết với ChiNhanh
      XuatHuy.belongsTo(models.ChiNhanh, {
        foreignKey: "MaChiNhanh",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
    }
  }
  XuatHuy.init(
    {
      MaXuatHuy: {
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
      ThoiGianXuatHuy: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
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
      TongGiaTriHuy: {
        type: DataTypes.DECIMAL,
        allowNull: true,
      },
      GhiChu: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      TrangThai: {
        type: DataTypes.ENUM("Phiếu tạm", "Hoàn thành", "Đã hủy"),
        allowNull: false,
        defaultValue: "Hoàn thành",
      },
    },
    {
      sequelize,
      modelName: "XuatHuy",
      tableName: "XuatHuy",
      timestamps: false,
      freezeTableName: true,
    }
  );
  
  return XuatHuy;
};
