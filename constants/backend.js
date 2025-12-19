require('dotenv').config()

module.exports = {

   ENV: process.env,

   REDIS: {
      HOST: process.env.redisHost,
      PORT: process.env.redisPort,
   },

   TYPES: {
      ORDERCONFIRMATIONEMAIL: "OrderConfirmationEmail",
      ORDERCONFIRMATIONSMS: "OrderConfirmationSMS"
   }

}
