const { createClient }  = require('redis');

const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: 'redis-19380.c90.us-east-1-3.ec2.redns.redis-cloud.com',
        port: 19380
    }
});

module.exports = redisClient;



