//internal module
const db = require("../config/config");
//external module
const bcrypt = require("bcrypt");

const { Sequelize, sequelize, model, datatype, op } = db;

class orderModel extends model { }

orderModel.init(
  {
    id: {
      type: datatype.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    product_id: {
      type: datatype.INTEGER,
    },
    user_id: {
      type: datatype.INTEGER,
    },
  },
  {
    sequelize,
    tableName: "orders",
    timestamps: true,
    paranoid: true,
    underscored: true
  }
);

module.exports = orderModel;
