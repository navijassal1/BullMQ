const userModel = require("./user-model");
const userDevicesModel = require("./user-devices-model");
const orderModel = require("./order-model");


async function syncModels() {
  try {
    await userModel.sync({ force: true });
    await userDevicesModel.sync({ force: true });
    await orderModel.sync({ force: true });
    
    console.log("User Model synced successfully!");

  } catch (error) {
    console.log(error);
  }
}

// syncModels();


module.exports = {  
  userModel,
  userDevicesModel,
  orderModel
};
