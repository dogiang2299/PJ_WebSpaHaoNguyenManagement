'use strict';
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class NhanVien extends Model {
    static associate(models) {
      NhanVien.belongsTo(models.ChiNhanh , {
        foreignKey: "ChiNhanhLamViec",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
       NhanVien.belongsTo(models.ChiNhanh, {
        foreignKey: "ChiNhanhTraLuong",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
      NhanVien.belongsTo(models.NguoiDung , {
        foreignKey: "TaiKhoanDangNhap",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
      
      NhanVien.belongsTo(models.Thuong, {
        foreignKey: "MaThuong",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
      
      NhanVien.belongsTo(models.PhuCap , {
        foreignKey: "MaPhuCap",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
       NhanVien.belongsTo(models.GiamTru, {
        foreignKey: "MaGiamTru",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
      
    }
  }
  NhanVien.init(
    {
      MaNhanVien: {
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
      TenNhanVien: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      HinhAnhNhanVien: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      SDT: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      ChiNhanhLamViec: {
        type: DataTypes.STRING ,
        allowNull: true,
        references: {
          model: "ChiNhanh",
          key: "MaChiNhanh",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      ChiNhanhTraLuong: {
        type: DataTypes.STRING ,
        allowNull: true,
        references: {
            model: "ChiNhanh",
            key: "MaChiNhanh",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      NgayBatDauLamViec: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      TaiKhoanDangNhap: {
        type: DataTypes.STRING ,
        allowNull: true,
        references: {
          model: "NguoiDung",
          key: "MaNguoiDung",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      GhiChu: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      SoCMND: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      GioiTinh: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      NgaySinh: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      DiaChi: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      KhuVuc: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      PhuongXa: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      Email: {
        type: DataTypes.STRING,
        allowNull: true,
        validate:{
            isEmail:true
        }
      },
      Facebook: {
        type: DataTypes.STRING,
        allowNull: true,
      },

     
      MaThuong: {
        type: DataTypes.STRING ,
        allowNull: true,
        references: {
          model: "Thuong",
          key: "MaThuong",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
     
      MaPhuCap: {
        type: DataTypes.STRING ,
        allowNull: true,
        references: {
          model: "PhuCap",
          key: "MaPhuCap",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      MaGiamTru: {
        type: DataTypes.STRING ,
        allowNull: true,
        references: {
          model: "GiamTru",
          key: "MaGiamTru",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      TrangThaiNhanVien: {
        type: DataTypes.ENUM('Đang làm việc', 'Đã nghỉ việc'),
        allowNull: true,
        defaultValue: 'Đang làm việc',
      }
     
    },
    {
      sequelize,
      modelName: "NhanVien",
      tableName: "NhanVien",
      timestamps: false,
      freezeTableName: true,
    }
  );
  return NhanVien;
};
