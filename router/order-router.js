const orderRouter = require("express").Router()
const orderController = require("../controller/order-controller")
const { orderValidation } = require("../validators/order-validations")
const {validationResults}=require("../utils/utils")
const { verifyToken } = require('../middleware/auth')

orderRouter.use(verifyToken)
orderRouter.post("/place-order", orderValidation, validationResults, orderController.orderPlacement)

module.exports = orderRouter