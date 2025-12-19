const { response, HTTPRESPONSE } = require('../helper/helper')

const orderServices=require("../services/order-services")
module.exports = {
    /**
     * 
     * @param {getting from verify token middleware} reqUser 
     * @param {getting from user} reqBody 
     * @param {*} next 
     * @returns 
     */
    orderPlacement: (req, res, next) => {
        
        const result= orderServices.orderPlacementService({reqUser:req.user,reqBody:req.body})
        if(!result.success){
            return response(res,result.success,HTTPRESPONSE.badRequest,"Order Not Placed Successfully")
        }
        return response(res,result.success,HTTPRESPONSE.success,"Order Placed Successfully")
    },
}