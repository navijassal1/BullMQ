const { Queue } = require('bullmq')

//Import Redis Instance For Connection
const redis = require("../clients/redis")

// Create a queue with name --> sendEmailQueue
const sendOrderConfirmationQueue = new Queue('sendOrderConfirmationQueue', {
    connection: redis,
    // Default For All Jobs
    defaultJobOptions: {
        removeOnComplete: true,
        removeOnFail: true, //if you use retry job don't use removes if you want to fetch details of failed job in failed event
    }
})

/**
 * getting from orderServices
 * @param {*} productId 
 * @param {*} user 
 * @returns 
 */
function sendEmailJob(productId, user) {

    sendOrderConfirmationQueue.add('OrderConfirmationEmail', {
        to: user.email,
        from: "amazon@gmail.com",
        subject: 'order Placed successfully',
        body: `Thanku ${user.first_name} here are order details your product is ${productId}  `
    }, {
        // repeat: {
        //     pattern: "*/10 * * * * *" 
        // }, //repeat is used for run this Job after setInterval

        // delay: 4000, //delay is used for run this Job after delay but only once

        // attempts: 3,
        // backoff: 5000, //after 5s delay retry again 

        // only Works For this Job
        removeOnComplete: true, removeOnFail: true
    });
}

function sendSmsJob(productId, user) {
    return sendOrderConfirmationQueue.add('OrderConfirmationSMS', {
        Title: 'Order Confirmed',
        phoneNo: 9595959595,
        from: "amazon@gmail.com",
        smsBody: `${user.first_name} Thanku for Order here is your order details your product is ${productId}  `
    }, {
        // repeat: {
        //     pattern: "*/10 * * * * *" 
        // }, //repeat is used for run this Job after setInterval

        // delay: 2000, //delay is used for run this Job after delay but only once

        // attempts:5,
        // backoff:5000, //after 5s delay retry again 

        // only Works For this Job
        removeOnComplete: true, removeOnFail: true
    });
}

console.log('QueueEvents listener started for:', sendOrderConfirmationQueue.name);

module.exports = { sendEmailJob, sendSmsJob }