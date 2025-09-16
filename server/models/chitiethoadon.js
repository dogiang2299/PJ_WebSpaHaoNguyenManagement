'use strict';
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class ChiTietHoaDon extends Model {
    static associate(models) {
      // dichvu
      ChiTietHoaDon.belongsTo(models.DichVu, {
        foreignKey: "MaDichVu",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
      // hóa đơn
      ChiTietHoaDon.belongsTo(models.HoaDon, {
        foreignKey: "MaHoaDon",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
      // sản phẩm
      ChiTietHoaDon.belongsTo(models.SanPham, {
        foreignKey: "MaSanPham",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
    }
  }
  ChiTietHoaDon.init(
    {
      MaChiTietHoaDon: {
        type: DataTypes.STRING(6),
        allowNull: false,
        primaryKey: true,
        defaultValue: () => {
          return Array(6)
            .fill()
            .map(() => String.fromCharCode(65 + Math.floor(Math.random() * 26)))
            .join("");
        },
      },
      // mã hóa đơn
      MaHoaDon: {
        type: DataTypes.STRING,
        allowNull: true,
        references: {
          model: "HoaDon",
          key: "MaHoaDon",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },

      // kênh thực hiện
      KenhThucHien: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      // mã sản phẩm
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
     
      // số lượng khách mua
      SoLuongDonKhachMuaVaSuDung: {
        type: DataTypes.DECIMAL(18, 2),
        allowNull: true,
      },

      // mã dịch vụ
      MaDichVu: {
        type: DataTypes.STRING,
        allowNull: true,
        references: {
          model: "DichVu",
          key: "MaDichVu",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
     
      // số lượng dịch vụ khách mua
      SoLuongDichVuKhachMuaVaSuDung: {
        type: DataTypes.DECIMAL(18, 2),
        allowNull: true,
      },
      
    },
    {
      sequelize,
      modelName: "ChiTietHoaDon",
      tableName: "ChiTietHoaDon",
      timestamps: false,
      freezeTableName: true,
    }
  );
  return ChiTietHoaDon;
};
