// const path = require('path')
// // Import .env file because worker runs seperate from app.js
// require('dotenv').config({ path: path.resolve(__dirname, "..", '.env') });

//Import Redis Instance For Connection
const redis = require("../clients/redis")
const { Worker } = require('bullmq');
const { sendEmail } = require("./worker/send-email-worker");
const { sendSms } = require("./worker/send-sms-worker");
const {TYPES}=require("../constants/backend")

const jobs = [
    { tags:TYPES.ORDERCONFIRMATIONEMAIL, work: sendEmail },
    { tags: TYPES.ORDERCONFIRMATIONSMS, work: sendSms }
    
]
// Create Worker for --> sendEmailQueue to process jobs and make results
const worker = new Worker('sendOrderConfirmationQueue', async (job) => {
    try {
        
        const jobExists = jobs.find(j => j.tags === job.name )

        console.log(jobExists, 'inside worker')

        if(jobExists){
            jobExists.work(job)
        }
        
       
    } catch (error) {
        throw error //rethrow so bull mq mark job as failed neither job become always completed
    }
}, { connection: redis, concurrency: 5, limiter: { max: 10 } });

// Trigger when job completed in this Queue
worker.on('completed', (job) => {

    console.log(`Job ${job.id} is Completed =>`) //if job got completed then you got return value in service in job.waitUntilFinished()

});

// Trigger when job is failed in this Queue
worker.on("failed", (job) => {

    console.log(`Job ${job.id} failed:`, "Failed Reason: =>", job.failedReason);

});


console.log('Worker started, listening for jobs...');