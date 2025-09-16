"use strict";
const { Sequelize, DataTypes, Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class KiemKho extends Model {
    static associate(models) {
      KiemKho.belongsTo(models.ChiNhanh , {
        foreignKey: "MaChiNhanh",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
       KiemKho.belongsTo(models.NhanVien, {
        foreignKey: "MaNhanVien",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
      
    }
  }
  KiemKho.init(
    {
      MaKiemKho: { //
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
      ThoiGianThucHienKiemKho: { //
        type: DataTypes.DATE,
        allowNull: true,
        defaultValue: DataTypes.NOW
      },
      NgayCanBangKho: { //
        type: DataTypes.DATE,
        allowNull: true,
        defaultValue: Sequelize.literal('CURRENT_DATE')
    }
    ,
      MaNhanVien:{ //
        type: DataTypes.STRING ,
        allowNull: true,
        references: {
          model: "NhanVien",
          key: "MaNhanVien",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      MaChiNhanh:{ //
        type: DataTypes.STRING ,
        allowNull: true,
        references: {
          model: "ChiNhanh",
          key: "MaChiNhanh",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      TongChenhLech: { //
        type: DataTypes.DECIMAL(15,0),
        allowNull: true,
      }, 
      SoLuongLechTang: { //
        type: DataTypes.DECIMAL(15,0),
        allowNull: true,
      }, 
      SoLuongLechGiam: { //
        type: DataTypes.DECIMAL(15,0),
        allowNull: true,
      }, 
      GhiChu: { //
        type: DataTypes.STRING,
        allowNull: true,
      },
      TrangThaiKiemKho : { //
        type: DataTypes.ENUM('Phiếu tạm','Đã cân bằng kho','Đã hủy'),
        allowNull: true,
      },
      
    },
    {
      sequelize,
      modelName: "KiemKho",
      tableName: "KiemKho",
      timestamps: false,
      freezeTableName: true,
    }
  );
  
  return KiemKho;
};
