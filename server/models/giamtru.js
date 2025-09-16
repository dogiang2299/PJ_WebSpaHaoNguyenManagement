'use strict';
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class GiamTru extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  GiamTru.init({
    MaGiamTru: {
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
    TenGiamTru: {
      type: DataTypes.STRING,
      allowNull:true
    },
    DonViGiamTru: {
      type: DataTypes.STRING,
      allowNull:true
    },
    TheoSoLan: DataTypes.DECIMAL(18,2),
    KhoanGiamTru: DataTypes.DECIMAL(18,2)
  }, {
    sequelize,
    modelName: 'GiamTru',
    tableName: 'GiamTru',
    timestamps: false,
    freezeTableName: true
  });
  return GiamTru;
};