// External Module
const uuid = require("uuid").v4

// Internal Modules

const { generateAccessToken, generateRefreshToken } = require("../middleware/auth")
const { userModel, userDevicesModel } = require("../model/index-model")

module.exports = {
    userSignUpService: async ({ reqBody }) => {
        const { first_name, last_name, username, email, password } = reqBody

        await userModel.create({
            first_name,
            last_name,
            slug: username,
            email,
            password
        })
        return {
            success: true,
        }
    },

    userLoginService: async ({ user, reqBody }) => {

        const { device_id, device_type } = reqBody

        const accessToken = await generateAccessToken(user)
        const refreshToken = await generateRefreshToken(user)

        const userAlreadyLoginWithDevice = await userDevicesModel.findOne({
            where: {
                user_id: user.id,
                device_id: device_id,
                device_type: device_type
            },
            raw: true
        })
        

        if (userAlreadyLoginWithDevice) {
            await userDevicesModel.update(
                {
                    access_token: accessToken,
                    refresh_token: refreshToken
                }, {

                where: {
                    user_id: user.id,
                    device_id: device_id,
                    device_type: device_type

                }
            })
        }
        else {

            await userDevicesModel.create({
                user_id: user.id,
                access_token: accessToken,
                refresh_token: refreshToken,
                device_id: uuid(),
                device_type: device_type,

            }, {
                where: {
                    user_id: user.id
                }
            })
        }

        delete user.password
        return {
            success: true,
            data:
            {
                ...user,
                accessToken,
                refreshToken
            },

        }
    }
}