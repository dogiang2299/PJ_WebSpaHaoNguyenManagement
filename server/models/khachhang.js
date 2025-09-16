'use strict';
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class KhachHang extends Model {
    static associate(models) {
      KhachHang.belongsTo(models.DichVu , {
        foreignKey: "DichVuQuanTam",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
      KhachHang.belongsTo(models.NhanVien , {
        foreignKey: "NhanVienLienHe",
        as: "NhanVienLienHeRef",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
       KhachHang.belongsTo(models.NhanVien , {
        foreignKey: "NhanVienPhuTrach",
        as: "NhanVienPhuTrachRef",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
    }
  }
  KhachHang.init(
    {
      MaKhachHang: {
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
      TenKhachHang: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      SDT:{
        type: DataTypes.STRING,
        allowNull: false,
      },
      DiaChi: {
        type: DataTypes.STRING ,
        allowNull: true,
      },
      KhuVuc: {
        type: DataTypes.STRING ,
        allowNull: true,
      },
      PhuongXa: {
        type: DataTypes.STRING ,
        allowNull: true,
      },
      MaSoThue: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      GioiTinh: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      NguonKhach: {
        type: DataTypes.STRING ,
        allowNull: true,
      },
      Email: {
        type: DataTypes.STRING ,
        allowNull: true,
      },
      Facebook: {
        type: DataTypes.STRING ,
        allowNull: true,
      },
      
      QuocTich: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      SoCMND: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      NhanVienPhuTrach: {
        type: DataTypes.STRING ,
        allowNull: true,
        references: {
            model: "NhanVien",
            key: "MaNhanVien",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      NhanVienLienHe: {
        type: DataTypes.STRING ,
        allowNull: true,
        references: {
          model: "NhanVien",
          key: "MaNhanVien",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      MaGioiThieu: {
        type: DataTypes.STRING ,
        allowNull: true,
      },
      TienSuBenhLyDangMac: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      TienSuMangThaiHoacDiUngThuoc: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      NhuCauHienTai: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      KhaNangTuVanHuongToi: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      NgayTaoKhachHang: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      DichVuQuanTam: {
        type: DataTypes.STRING ,
        allowNull: true,
        references: {
          model: "DichVu",
          key: "MaDichVu",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      TenChuTheNganHang: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      TenNganHang: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      SoTaiKhoan: {
        type: DataTypes.STRING,
        allowNull: true,
      }
    },
    {
      sequelize,
      modelName: "KhachHang",
      tableName: "KhachHang",
      timestamps: false,
      freezeTableName: true,
    }
  );
  return KhachHang;
};
