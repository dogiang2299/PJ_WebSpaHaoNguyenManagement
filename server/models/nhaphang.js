'use strict';
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class NhapHang extends Model {
    static associate(models) {
      NhapHang.belongsTo(models.NhaCungCap, {
        foreignKey: "MaNhaCungCap",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
       // Chi nhánh
      NhapHang.belongsTo(models.ChiNhanh, {
        foreignKey: "MaChiNhanh",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
       // Nhân viên tạo phiếu
      NhapHang.belongsTo(models.NhanVien, {
        foreignKey: "MaNguoiTaoPhieu",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
      
    }
    
  }

  NhapHang.init(
    {
      MaNhapHang: {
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
      ThoiGianTaoPhieu: {
        type: DataTypes.DATE,
        allowNull: true,
        defaultValue: DataTypes.NOW,
      },
      MaNhaCungCap: {
        type: DataTypes.STRING(6),
        allowNull: true,
        references: {
          model: "NhaCungCap",
          key: "MaNhaCungCap",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      TongSoMatHang: {
        type: DataTypes.DECIMAL ,
        allowNull: true,
      },
      TongSoLuong: {
        type: DataTypes.DECIMAL,
        allowNull: true,
      },
      TongTienHang: {
        type: DataTypes.DECIMAL,
        allowNull: true,
      },
      GiamGiaPhieuNhap: {
        type: DataTypes.DECIMAL ,
        allowNull: true,
      },
      CanTraNCC: {
        type: DataTypes.DECIMAL ,
        allowNull: true,
      },
      TienDaTra: {
        type: DataTypes.DECIMAL,
        allowNull: true,
      },
      TinhVaoCongNo: {
        type: DataTypes.DECIMAL ,
        allowNull: true,
      },
      TrangThai: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      GhiChu: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      MaNguoiTaoPhieu: {
        type: DataTypes.STRING,
        allowNull: false,
        references: {
          model: "NhanVien",
          key: "MaNhanVien",
        },
      },

      MaChiNhanh: {
        type: DataTypes.STRING,
        allowNull: false,
        references: {
          model: "ChiNhanh",
          key: "MaChiNhanh",
        },
      },
    },
    {
      sequelize,
      modelName: "NhapHang",
      tableName: "NhapHang",
      timestamps: false,
      freezeTableName: true,
    }
  );

  return NhapHang;
};
