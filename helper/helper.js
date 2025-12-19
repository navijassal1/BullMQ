

module.exports = {
    /**
     * 
     * @param {*} res 
     * @param {true,false} success 
     * @param {like 200.201,400,500} status 
     * @param {custom user Message} message 
     * @param {return if data available otherWise {} } data 
     * @returns 
     */
    response: (res, success, status, message, data = {}) => {
        console.log(success, status, message, data)
        return res.status(status).json({
            success: success,
            message: message,
            data: data
        })
    },
    /**
     * 
     * @param {*} res 
     * @returns 
     */
    unauthorized: (res) => {
        return res.status(401).json({
            message: "Unauthorized"
        })
    },

    /**
     * http resposnes 
     */
    HTTPRESPONSE: {
        success: 200,
        created: 201,
        conflict: 409,
        unprocessable: 422,
        serverError: 500,
        badRequest: 400,
        unAuthorized: 401,
        notFound: 404,
    },
    
}