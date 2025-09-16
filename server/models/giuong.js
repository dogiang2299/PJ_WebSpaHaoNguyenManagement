'use strict';
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Giuong extends Model {
    static associate(models) {
      Giuong.belongsTo(models.Phong , {
        foreignKey: "MaPhong",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
       
    }
  }
  Giuong.init(
    {
      MaGiuong: {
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
      TenGiuong: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      TrangThai: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      MaPhong:{
        type: DataTypes.STRING ,
        allowNull: true,
        references: {
          model: "Phong",
          key: "MaPhong",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
     
    },
    {
      sequelize,
      modelName: "Giuong",
      tableName: "Giuong",
      timestamps: false,
      freezeTableName: true,
    }
  );
  return Giuong;
};
