'use strict';
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class TinTuc extends Model {
    static associate(models) {
      TinTuc.belongsTo(models.LoaiTinTuc, {
        foreignKey: "MaLoaiTinTuc",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
       
    }
  }
  TinTuc.init(
    {
      MaTinTuc: {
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
      TenTinTuc: {
        type: DataTypes.STRING(300),
        allowNull: true,
      },
    
      MaLoaiTinTuc: {
        type: DataTypes.STRING ,
        allowNull: true,
        references: {
          model: "LoaiTinTuc",
          key: "MaLoaiTinTuc",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      NoiDungTinTuc: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      HinhAnhTinTuc: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      NgayDang: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      TrangThai: {
        type: DataTypes.ENUM('Hiển thị', 'Nháp'),
        defaultValue: 'Hiển thị',
      },
    },
    {
      sequelize,
      modelName: "TinTuc",
      tableName: "TinTuc",
      timestamps: false,
      freezeTableName: true,
    }
  );
  return TinTuc;
};
