'use strict';
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class SanPham extends Model {
    static associate(models) {
      SanPham.belongsTo(models.DanhMucSanPham  , {
        foreignKey: "MaDanhMucSanPham",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
      
       
    }
  }
  SanPham.init(
    {
      MaSanPham: { //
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
      TenSanPham: {//
        type: DataTypes.STRING,
        allowNull: true,
      },
      HinhAnhSanPham: {//
        type: DataTypes.TEXT,
        allowNull: true,
      },
      
      GiaNhap: {//
        type: DataTypes.DECIMAL ,
        allowNull: true,
      },
      GiaBan: {//
        type: DataTypes.DECIMAL ,
        allowNull: true,
      },
      GiaUuDaiThuongMai: {//
        type: DataTypes.DECIMAL ,
        allowNull: true,
      },
      SoLuongTonKho: {//
        type: DataTypes.DECIMAL ,
        allowNull: true,
      },
      TrongLuongSanPham: {//
        type: DataTypes.DECIMAL ,
        allowNull: true,
      },
      NhanHieuXuatXu: {//
        type: DataTypes.STRING(200),
        allowNull: true,
      },
     
      MoTaSanPham: {//
        type: DataTypes.TEXT,
        allowNull: true,
      },
      GhiChu: {//
        type: DataTypes.STRING,
        allowNull: true,
      },
      MaDanhMucSanPham: {//
        type: DataTypes.STRING ,
        allowNull: true,
        references: {
          model: "DanhMucSanPham",
          key: "MaDanhMucSanPham",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      DinhMucTonItNhat: {//
        type: DataTypes.DECIMAL ,
        allowNull: true,
      },
      DinhMucTonNhieuNhat: {//
        type: DataTypes.DECIMAL ,
        allowNull: true,
      },
      NgayTaoSanPham: {//
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      NgayCapNhatSanPham: {//
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      DonViSanPham: {//
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      TrangThai: {
  type: DataTypes.STRING,
  allowNull: true
}

    },
    {
      sequelize,
      modelName: "SanPham",
      tableName: "SanPham",
      timestamps: false,
      freezeTableName: true,
    }
  );
 
    return SanPham;
};
