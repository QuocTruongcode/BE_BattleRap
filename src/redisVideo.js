// redisBig.js
const Redis = require('ioredis');

const redisVideo = new Redis({
    host: '127.0.0.1',
    port: 6379,
    commandTimeout: 300,        // Redis treo quá 300ms thì bỏ cache, xuống DB

    maxRetriesPerRequest: 1,
    enableOfflineQueue: false,
    retryStrategy: (times) => Math.min(times * 200, 3000), // tự kết nối lại, tối đa 3s/lần

});
redisVideo.on('error', () => { });

module.exports = redisVideo;