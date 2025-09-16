'use strict';
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Thuong extends Model {
    static associate(models) {
      Thuong.belongsTo(models.LoaiThuong, {
        foreignKey: "MaLoaiThuong",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
      Thuong.belongsTo(models.LoaiHinhThucHien, {
        foreignKey: "MaLoaiHinhThucHien",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
       
    }
  }
  Thuong.init(
    {
      MaThuong: {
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
      TenThuong: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      DonViThuong: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
     
      DoanhThuThuan: {
        type: DataTypes.DECIMAL ,
        allowNull: true,
      },
      
      MaLoaiHinhThucHien: {
        type: DataTypes.STRING ,
        allowNull: true,
        references: {
          model: "LoaiHinhThucHien",
          key: "MaLoaiHinhThucHien",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      
      MaLoaiThuong: {
        type: DataTypes.STRING ,
        allowNull: true,
        references: {
          model: "LoaiThuong",
          key: "MaLoaiThuong ",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      }
    },
    {
      sequelize,
      modelName: "Thuong",
      tableName: "Thuong",
      timestamps: false,
      freezeTableName: true,
    }
  );
  return Thuong;
};
