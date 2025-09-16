'use strict';
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class DichVu extends Model {
    static associate(models) {
      // chi nhánh
      DichVu.belongsTo(models.DanhMucDichVu, {
        foreignKey: "MaDanhMucDichVu",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
    }
  }
  DichVu.init(
    {
      MaDichVu: {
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
      TenDichVu:{
        type: DataTypes.STRING ,
        allowNull: false,
      },
      // mã nhập hàng
      MaDanhMucDichVu: {
        type: DataTypes.STRING ,
        allowNull: true,
        references: {
          model: "DanhMucDichVu",
          key: "MaDanhMucDichVu",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      DonGiaDichVu: {
        type: DataTypes.DECIMAL ,
        allowNull: true,
      },
      // số lượng khách mua
      ThoiGianThucHien: {
        type: DataTypes.DECIMAL ,
        allowNull: true,
      },

      NgayTaoDichVu: {
        type: DataTypes.DATE,
        allowNull: true,
      },
    

      HinhAnhDichVu: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      // số lượng khách mua
      VideoDichVu: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      MoTaDichVu: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      // ghi chú
      GhiChu: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "DichVu",
      tableName: "DichVu",
      timestamps: false,
      freezeTableName: true,
    }
  );
  return DichVu;
};
