//External Module
const { body } = require("express-validator")
const bcrypt = require("bcrypt")
//Internal Module
const { userModel } = require("../model/index-model")

// Reserved Keywords
const RESERVED = [
    "admin",
    "root",
    "system",
    "support",
    "contact",
    "help",
    "security",
    "api",
    "null",
    "owner",
    "test",
    "me",
];

module.exports = {

    // SignUp Validation
    signUpValidation: [
        // first_name
        body("first_name")
            .notEmpty()
            .withMessage("First name is required")
            .bail()

            .isLength({ min: 3, max: 25 })
            .withMessage("invalid length of First Name")

            .matches(/^[a-zA-Z][a-zA-Z\s.'-]*$/)
            .withMessage(
                "First name must start with a letter and contain only letters, spaces, hyphens"
            )
            .bail(),
        // last_name
        body("last_name")
            .notEmpty()
            .withMessage("Last name is required")
            .bail()

            .isLength({ min: 3, max: 25 })
            .withMessage("invalid length of Last Name")
            .bail()

            .matches(/^[a-zA-Z][a-zA-Z\s.'-]*$/)
            .withMessage(
                "Last name must start with a letter and contain only letters, spaces, hyphens"
            )
            .bail(),

        // username
        body("username")
            .notEmpty()
            .withMessage("Username Must Required")
            .bail()
            .isLength({ min: 3, max: 20 })
            .withMessage("Username must be 3–20 characters long")
            .matches(/^[a-z0-9]+([._-]?[a-z0-9]+)*$/)
            .withMessage(
                "Only letters, numbers, and (._-) without consecutive or trailing special characters"
            )
            .bail()
            // custom validation Ensure that username is not Reserved Name like (admin,root)
            .custom((value,) => {
                console.log('eeeeee')
                if (RESERVED.includes(value)) {
                    throw ({ code: "BADREQUEST", message: "User Name not Valid" })
                }
                return true
            })
            .bail()
            // custom validation Ensure that username is Unique not used by any other User
            .custom(async (value) => {
     
                const uesrnameExists = await userModel.findOne({
                    where: {
                        slug: value
                    }, raw: true
                })
                if (uesrnameExists) {
                    throw ({ code: "BADREQUEST", message: "User Name Already Exists" })
                }
                return true
            })
        ,

        // Email
        body("email")
            .trim()
            .notEmpty()
            .withMessage("Email is required")
            .bail()
            .isLength({ min: 6, max: 320 })
            .withMessage("Email must be between 6 and 254 characters")
            .bail()

            .isEmail()
            .withMessage("Please Enter a valid Email address")
            .bail()
            // custom validation Ensure that Email is Unique not used by any other User
            .custom(async (value, { req }) => {
                const emailExists = await userModel.findOne({ where: { email: value }, raw: true })

                if (emailExists) {
                    throw ({ code: 'UNPROCESSABLE', message: 'Email Already Exists' })
                }
                else {
                    return true
                }
            }),

        // Password
        body("password")
            .trim()
            .notEmpty()
            .withMessage("Password Is Required")
            .bail()

            .isLength({ min: 8, max: 32 })
            .withMessage("Password length Invalid")

            .isStrongPassword({
                minLength: 8,
                minUppercase: 1,
                minLowercase: 1,
                minNumbers: 1,
                minSymbols: 1
            })
            .withMessage("Set Strong Password With Min 1 number,1 Special character,1 UpperCase")
            .bail()
        ,

        body("confirm_password")
            .notEmpty()
            .withMessage("confirm_password is required")
            .bail()
            .trim()
            .bail()
            // custom validation Ensure that password is matched with confirm password
            .custom((value, { req }) => {
                if (value !== req.body.password) {
                    throw {
                        code: "INVALID",
                        message: "Confirm Password Mismatch",
                    };
                } else {
                    return true;
                }
            })
            .bail(),
        ,
    ],

    // Login Validation
    loginValidation: [

        // Email
        body("email")
            .trim()
            .notEmpty()
            .withMessage("Email is required")
            .bail()
            .isLength({ min: 6, max: 320 })
            .withMessage("Email must be between 6 and 254 characters")
            .bail()

            .isEmail()
            .withMessage("Please Enter a valid Email address")
            .bail()
            // custom validation Ensure that User is Exists and Password is corrected
            .custom(async (value, { req }) => {
                const { password } = req.body
                console.log(password, 'in login')
                const user = await userModel.findOne({ where: { email: value }, raw: true, attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] } })

                if (!user) {
                    throw ({ code: 'NOT_FOUND', message: 'User Not Found' })
                }
                const correctPassword = await bcrypt.compare(password, user.password)
                if (!correctPassword) {
                    throw ({ code: "INVALID", message: "Incorrect Password" })
                }

                req.userLogin = user
                return true

            }),
        // Password
        body("password")
            .notEmpty()
            .withMessage("Password is required")
            .bail()

            .isLength({ min: 8, max: 32 })
            .withMessage("Password length minimum 8 characters")
            .bail()

            .trim(),
        // Device_ID
        body("device_id")
            .notEmpty()
            .withMessage("Device ID required")
            .bail()
            .isString()
            .withMessage("Enter device ID in String")
            .bail()
            .trim(),
        // Device_Type
        body("device_type")
            .notEmpty()
            .withMessage("Device Type required")
            .bail()
            .isString()
            .withMessage("Enter device Type in String")
            .bail()
            .trim(),
    ],

}
