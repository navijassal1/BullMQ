const userRouter = require("express").Router()
const userController = require("../controller/user-controller")
const { signUpValidation, loginValidation } = require("../validators/user-vaildations")

// Global validaiton results for all input validation 
const { validationResults } = require("../utils/utils")

const { verifyToken } = require('../middleware/auth')//verify user 

// SignUp Route
/**
 * This is sign up Route 
 * checks user email ,username is unique and password is strong
 */
userRouter.post("/signup", signUpValidation, validationResults, userController.userSignUp)

// Login Route
/**
 * This is login router Ensure that user is valid and give access to user 
 * checks userDevice Already login or not 
 */
userRouter.post("/login", loginValidation, validationResults, userController.userLogin)

// Protected Routes
userRouter.use(verifyToken)

// User Details Route
/**
 * get Details from VerifyToken and response accordingly
 */
userRouter.post("/user-details", userController.userDetails)



module.exports = userRouter