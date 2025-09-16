'use strict';
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class NguoiDung extends Model {
    static associate(models) {
      NguoiDung.belongsTo(models.ChiNhanh, {
        foreignKey:'MaChiNhanh',
        onDelete:'CASCADE',
        onUpdate: 'CASCADE'
      })
    }
  }
  NguoiDung.init({
    MaNguoiDung: {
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
    TenDangNhap: {
      type: DataTypes.STRING,
      allowNull:false
    },
    MatKhau: {
      type: DataTypes.STRING,
      allowNull:false
    },
    Email: {
      type: DataTypes.STRING,
      allowNull:false,
      validate: {
        isEmail: true // Đảm bảo Email đúng định dạng
      }
    },
    SDT: {
      type: DataTypes.STRING,
      allowNull:true
    },
    GhiChu: {
      type: DataTypes.STRING,
      allowNull:true
    },
    MaChiNhanh: {
      type: DataTypes.STRING ,
      allowNull:true,
      references: {
        model: 'ChiNhanh',
        key: 'MaChiNhanh'
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE'
    },
    QuyenHan: {
      type: DataTypes.ENUM('Admin', 'Nhân viên'),
      allowNull:false
    },
    NgayTaoTaiKhoan:{
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    } ,
    TrangThai: {
      type: DataTypes.ENUM('Tất cả', 'Đang hoạt động', 'Ngừng hoạt động'),
      allowNull:false
    }
  }, {
    sequelize,
    modelName: 'NguoiDung',
    tableName: 'NguoiDung',
    timestamps: false,
    freezeTableName: true
  });
  return NguoiDung;
};