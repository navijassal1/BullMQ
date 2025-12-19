module.exports = {

    sendEmail: (job) => {


        console.log('sending.... email to', job.data.to)
        throw new Error(" error in Sending Email ");
        console.log('email Sended')

        return job.data

    }
} 