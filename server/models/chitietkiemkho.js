'use strict';
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class ChiTietKiemKho extends Model {
    static associate(models) {
     
      ChiTietKiemKho.belongsTo(models.SanPham, {
        foreignKey: "MaSanPham",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
       // hóa đơn
       ChiTietKiemKho.belongsTo(models.KiemKho, {
        foreignKey: "MaKiemKho",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
    }
  }
  ChiTietKiemKho.init(
    {
        MaChiTietHoaDon: { //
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
          // mã hóa đơn
          MaKiemKho: { //
            type: DataTypes.STRING ,
            allowNull: true,
            references: {
              model: "KiemKho",
              key: "MaKiemKho",
            },
            onDelete: "CASCADE",
            onUpdate: "CASCADE",
          },
      MaSanPham:{ //
        type: DataTypes.STRING ,
        allowNull: true,
        references: {
          model: "SanPham",
          key: "MaSanPham",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      SoLuongThucTe: { //
        type: DataTypes.DECIMAL(18,2),
        allowNull: true,
      },
      SoLuongLech: { //
        type: DataTypes.DECIMAL(18,2),
        allowNull: true,
      },
      GiaTriLech: { //
        type: DataTypes.DECIMAL(18,2),
        allowNull: true,
      },
      TongThucTe: { //
        type: DataTypes.DECIMAL(18,2),
        allowNull: true,
      },
      
      TongLechTang: { //
        type: DataTypes.DECIMAL(15,0),
        allowNull: true,
      },
      TongLechGiam: {//
        type: DataTypes.DECIMAL(15,0),
        allowNull: true,
      },
      TongChenhLech: { //
        type: DataTypes.DECIMAL(15,0),
        allowNull: true,
      }
      
    },
    {
      sequelize,
      modelName: "ChiTietKiemKho",
      tableName: "ChiTietKiemKho",
      timestamps: false,
      freezeTableName: true,
    }
  );
  return ChiTietKiemKho;
};
