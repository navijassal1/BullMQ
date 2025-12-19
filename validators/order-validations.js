//External Module
const { body } = require("express-validator")

module.exports = {
    // Order placement validation
    orderValidation: [
        // product_id
        body("product_id")
            .notEmpty()
            .withMessage("Product ID is required")
            .bail()
            // custom validation for product id only integer
            .custom((value, { req }) => {
                // Check if the data type is explicitly 'number'
                if (typeof value !== 'number') {
                    throw new Error('Product ID must be provided as a number type, not a string');
                }
                // If it's a number, ensure it's also an integer (no decimals)
                if (!Number.isInteger(value)) {
                    throw new Error('Product ID must be an integer');
                }
                return true; // Validation passes
            })
            .bail()
    ],

}
