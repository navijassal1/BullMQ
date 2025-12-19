const jwt = require('jsonwebtoken')

const { unauthorized } = require("../helper/helper")
const { userModel, userDevicesModel } = require('../model/index-model')
module.exports = {

    // Generate Access Token
    /**
     * 
     * @param {getting from login service} user 
     * @returns 
     */
    generateAccessToken: async (user) => {
        // Make a payload
        const payload = {
            id: user.id,
            email: user.email
        }
        // Generate Token
        const accessToken = await jwt.sign(payload, process.env.jwtSecretKey, { expiresIn: process.env.accessTokenLife })
        return accessToken
    },

    // Generate Refresh Token
    /**
     * 
     * @param {getting from login service} user 
     * @returns 
     */
    generateRefreshToken: async (user) => {
        // Make a payload
        const payload = {
            id: user.id,
            email: user.email
        }
         // Generate Token
        const refreshToken = await jwt.sign(payload, process.env.jwtSecretKey, { expiresIn: process.env.refreshTokenLife })
        
        return refreshToken
    },

    // Verify User Token
    verifyToken: async (req, res, next) => {
        try {
            // Get token from user request and validate it
            const authorization = req.headers.authorization;
            if (!authorization || !authorization.startsWith("Bearer")) {
                return unauthorized(res)
            }
            // Split Token from Whole String
            const userToken = authorization.split(' ')[1]
            
            // Verify token in valid or not
            const payload = await jwt.verify(userToken, process.env.jwtSecretKey)
            if (!payload) {
                return unauthorized(res)
            }

            // find Token in User Devices Model 
            const logedIN = await userDevicesModel.findOne({
                where: {
                    user_id: payload.id,
                    access_token: userToken
                },
                attributes: {
                    exclude: ['createdAt', 'updatedAt', 'deletedAt']
                },
                raw: true
            })

            if (!logedIN) {
                return unauthorized(res)
            }
            // If user Login then give Access to User 
            const userData = await userModel.findOne({
                where: {
                    id: logedIN.user_id
                },
                attributes: {
                    exclude: ['password', 'createdAt', 'updatedAt', 'deletedAt']
                },
                raw: true
            })
            // push user data is req
            req.user = userData
            next()
        } catch (error) {
            if (error.name === "JsonWebTokenError") {
                return unauthorized(res)
            }
            if (error.name == "TokenExpiredError") {
                return unauthorized(res);
            }
            return unauthorized(res);
        }
    },

}