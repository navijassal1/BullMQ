const path = require('path')
// Import .env file because worker runs seperate from app.js
console.log(path.resolve(__dirname, "..", '.env'))
require('dotenv').config({ path: path.resolve(__dirname, "..", '.env') });

const redis = require('../clients/redis')

const { Queue, FlowProducer } = require('bullmq')

const parentQueue = new Queue('parentQueue')
const ChildQueue = new Queue('ChildQueue')

const flowProducer = new FlowProducer({ connection: redis })

const flowCreation = async () => {
    try {
        const flow = await flowProducer.add({
            name: 'parent',
            queueName: 'parentQueue',
            data: { name: 'second parent Queue', phoneNo: 9595959595 },
            children: [
                {
                    name: 'child',
                    queueName: 'ChildQueue',
                    data: { name: 'first Child Queue', phoneNo: 9595959595 },
                },
            ],
        });
        console.log('Flow producer jobs created');
    } catch (err) {
        console.error('FlowProducer error:', err);
    } finally {
        // keep alive for a few seconds to ensure FlowProducer finishes Redis updates
        setTimeout(() => process.exit(0), 2000);
    }
};
flowCreation();
// Keep process alive for a few seconds to let FlowProducer finish
setTimeout(() => process.exit(0), 2000);