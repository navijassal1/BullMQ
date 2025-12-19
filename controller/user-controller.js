// Internal Modules

const { response, HTTPRESPONSE } = require('../helper/helper')
const userServices = require("../services/user-services")
module.exports = {
    /**
     * 
     * @param {body : from user} req 
     * @param {*} res 
     * @param {*} next 
     * @returns 
     */
    userSignUp: async (req, res, next) => {

        const result = await userServices.userSignUpService({ reqBody: req.body })
        if (!result.success) {
            return response(res, result.success, HTTPRESPONSE.badRequest, "User Not Created")
        }
        return response(res, result.success, HTTPRESPONSE.created, "User SignUp Successfully")
    },
    /**
     * 
     * @param {userLogin:from middleware,body:from user} req 
     * @param {*} res 
     * @param {*} next 
     * @returns 
     */
    userLogin: async (req, res, next) => {
        const result = await userServices.userLoginService({ user: req.userLogin, reqBody: req.body })
        if (!result.success) {
            return response(res, result.success, HTTPRESPONSE.badRequest, "User Not Created")
        }
        return response(res, result.success, HTTPRESPONSE.success, "User Login Successfully", result.data)
    },
    /**
     * 
     * @param {from middleware} req 
     * @param {return user details} res 
     * @param {*} next 
     * @returns 
     */
    userDetails: async (req, res, next) => {

        const user = req.user
        return response(res, true, HTTPRESPONSE.success, "User Details", user)
    }
}