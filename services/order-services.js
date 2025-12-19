const { HTTPRESPONSE } = require("../helper/helper")
const { sendEmailJob, sendSmsJob } = require('../scheduler/send-order-confirmaton-job')
const { orderModel } = require('../model/index-model')

module.exports = {
    /**
     * 
     * @param {getting from verify token middleware} reqUser 
     * @param {getting from user} reqBody 
     * @returns object if result promise return completed then return data
     * if result get error then return err
     */

    orderPlacementService: ({ reqUser, reqBody }) => {

        try {
            const { product_id } = reqBody

             sendEmailJob(product_id, reqUser) //add job in Queue For Sending Email
             sendSmsJob(product_id, reqUser) //add job in Queue For Sending Email

            return { success: true };

        } catch (error) {
            return { success: false, message: error.message };
        }
    },
}