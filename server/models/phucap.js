'use strict';
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class PhuCap extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  PhuCap.init({
    MaPhuCap: {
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
    TenPhuCap: {
      type: DataTypes.STRING,
      allowNull:true
    },
    PhuCapThuHuong: DataTypes.DECIMAL(18,2),
    DonViPhuCap: { 
      type: DataTypes.STRING,
      validate: { isIn: [['VND', '%']] } // CHECK constraint
    }
  }, {
    sequelize,
    modelName: 'PhuCap',
    tableName: "PhuCap",
      timestamps: false,
      freezeTableName: true,
  });
  return PhuCap;
};