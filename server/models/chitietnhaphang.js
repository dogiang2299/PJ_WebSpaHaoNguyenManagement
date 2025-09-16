'use strict';
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class ChiTietNhapHang extends Model {
    static associate(models) {
     

      // Nhập hàng
      ChiTietNhapHang.belongsTo(models.NhapHang, {
        foreignKey: "MaNhapHang",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });

     

      // Sản phẩm
      ChiTietNhapHang.belongsTo(models.SanPham, {
        foreignKey: "MaSanPham",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
    }
  }

  ChiTietNhapHang.init(
    {
      MaChiTietNhapHang: {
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

      MaNhapHang: {
        type: DataTypes.STRING,
        allowNull: false,
        references: {
          model: "NhapHang",
          key: "MaNhapHang",
        },
      },

      

      MaSanPham: {
        type: DataTypes.STRING,
        allowNull: false,
        references: {
          model: "SanPham",
          key: "MaSanPham",
        },
      },

      SoLuongNhap: {
        type: DataTypes.DECIMAL,
        allowNull: false,
      },

      DonGiaNhap: {
        type: DataTypes.DECIMAL,
        allowNull: false,
      },

      GiamGia: {
        type: DataTypes.DECIMAL,
        allowNull: true,
      },

      ThanhTien: {
        type: DataTypes.DECIMAL,
        allowNull: true,
      }
    },
    {
      sequelize,
      modelName: "ChiTietNhapHang",
      tableName: "ChiTietNhapHang",
      timestamps: false,
      freezeTableName: true,
    }
  );

  return ChiTietNhapHang;
};
