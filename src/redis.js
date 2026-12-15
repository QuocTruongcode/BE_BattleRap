const Redis = require('ioredis');

const redis = new Redis({
    host: '127.0.0.1',
    port: 6379,
    commandTimeout: 300,        // Redis treo quá 300ms thì bỏ cache, xuống DB
    maxRetriesPerRequest: 1,
    enableOfflineQueue: false,  // mất kết nối thì lỗi ngay, không xếp hàng
    retryStrategy: (times) => Math.min(times * 200, 3000), // tự kết nối lại, tối đa 3s/lần
});
redis.on('error', () => { });

module.exports = redis;