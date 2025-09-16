'use strict';
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class ChiTietLichHen extends Model {
    static associate(models) {
      // Quan hệ với LichHen (nếu ChiTietLichHen thuộc về LichHen)
      ChiTietLichHen.belongsTo(models.LichHen, {
        foreignKey: "MaLichHen",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
        as: 'LichHen'
      });

      // Các quan hệ cần thiết để include lồng nhau hoạt động:
      ChiTietLichHen.belongsTo(models.DichVu, {
        foreignKey: "MaDichVu",
        as: "DichVuInfo", // <--- Phải trùng với 'as' trong getById
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
      ChiTietLichHen.belongsTo(models.NhanVien, {
        foreignKey: "MaNhanVien",
        as: "NhanVienInfo", // <--- Phải trùng với 'as' trong getById
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
      ChiTietLichHen.belongsTo(models.Phong, {
        foreignKey: "MaPhong",
        as: "PhongInfo", // <--- Phải trùng với 'as' trong getById
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
      ChiTietLichHen.belongsTo(models.Giuong, {
        foreignKey: "MaGiuong",
        as: "GiuongInfo", // <--- Phải trùng với 'as' trong getById
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
    }
  }

  ChiTietLichHen.init(
    {
      MaChiTiet: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      MaLichHen: {
        type: DataTypes.STRING(6),
        allowNull: false,
        references: {
          model: "LichHen",
          key: "MaLichHen",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      MaDichVu: {
        type: DataTypes.STRING(6),
        allowNull: false,
        references: {
          model: "DichVu",
          key: "MaDichVu",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      MaNhanVien: {
        type: DataTypes.STRING(6),
        allowNull: true,
        references: {
          model: "MaNhanVien",
          key: "NhanVien",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      MaPhong : {
        type: DataTypes.STRING(6),
        allowNull: true,
        references: {
          model: "MaPhong",
          key: "Phong",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      MaGiuong : {
        type: DataTypes.STRING(6),
        allowNull: true,
        references: {
          model: "Giuong",
          key: "MaGiuong",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      ThoiGianBatDau: {
        type: DataTypes.TIME,
        allowNull: true,
      },
      ThoiGianKetThuc: {
        type: DataTypes.TIME,
        allowNull: true,
      },
       SoLuong: {
        type: DataTypes.INTEGER,
        defaultValue: 1,
        allowNull: true,
      }
    },
    {
      sequelize,
      modelName: "ChiTietLichHen",
      tableName: "ChiTietLichHen",
      timestamps: false,
      freezeTableName: true,
    }
  );

  return ChiTietLichHen;
};
