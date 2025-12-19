module.exports = {

    sendSms: (job) => {

        console.log('SMS Sending.... on', job.data.phoneNo)
        console.log('SMS Sended')
        // throw new Error(" error in Sending SMS ");
        return job.data

    }
} 