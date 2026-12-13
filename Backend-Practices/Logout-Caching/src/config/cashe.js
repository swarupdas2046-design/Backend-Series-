import Redis from 'ioredis'

const cacheInstance = new Redis({
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT,
    password: process.env.REDIS_PASSWORD,
    // db: 0, // Use the default database (0)
})

export default cacheInstance