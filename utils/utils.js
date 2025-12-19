//External  Module
const { validationResult } = require("express-validator")

// Internal Module
const { HTTPRESPONSE } = require("../helper/helper")

module.exports={
    // Global validaiton results for all input validation 
    validationResults: (req, res, next) => {

        // Get req from api and validate results
        const err = validationResult(req)

        // Ensure that errors are not empty
        if (!err.isEmpty()) {

            const firstError = err.array()[0]
            let status = HTTPRESPONSE.badRequest
            const message = 'Invalid Enteries'

            // Ensure that error is in Object form or not
            if (typeof firstError.msg == "object" && firstError.msg !== null) {

                // Get error code from error and set Status code on the basis of Code
                const errorCode = firstError.msg.code

                switch (errorCode) {
                    case "UNPROCESSABLE":
                        status = HTTPRESPONSE.unprocessable //422
                        break;
                    case "NOT_FOUND":
                        status = HTTPRESPONSE.notFound //404
                        break;
                    case "INVALID":
                        status = HTTPRESPONSE.badRequest //400
                        break;
                    case "BADREQUEST":
                        status = HTTPRESPONSE.badRequest //400
                        break;
                    default:
                        status = HTTPRESPONSE.badRequest //400
                }

            }

            let errors = {}
            err.array().forEach((err) => {
                if (typeof err.msg == "object" && err.msg !== null) {
                    errors[err.path] = err.msg.message
                }
                else {
                    errors[err.path] = err.msg

                }
            });
            return res.status(status).json({
                message,
                errors
            })
        }
        next()

    }
}