const redis = require('redis');

const { getLogger } = require('./logger.service');

let redisClient;

const init = async () => {
  redisClient = redis.createClient({
    socket: {
      host: process.env.REDIS_HOST || 'redis-service'
    }
  });
  redisClient.on('error', (err) => {
    getLogger().error('redis error: ' + err);
    process.exit(1);
  });
  await redisClient.connect();
  getLogger().info('redis client initialized');
};

const set = async (key, value) => {
  await redisClient
    .multi()
    .set(key, value)
    .exec();
};

const setAndTouch = async (key, value, timeoutSeconds) => {
  await redisClient
    .multi()
    .set(key, value)
    .expire(key, timeoutSeconds)
    .exec();
};

const get = async (key) => {
  let results = await redisClient
    .multi()
    .get(key)
    .exec();
  // getLogger().debug(`redis.get(${key}) > ${results}`);
  return results[0];
};

const getAndTouch = async (key, timeoutSeconds) => {
  let results = await redisClient
    .multi()
    .get(key)
    .expire(key, timeoutSeconds)
    .exec();
  // getLogger().debug(`redis.getAndTouch(${key}, ${timeoutSeconds}) > ${results}`);
  return results[0];
};

const del = async(key) => {
  await redisClient
    .multi()
    .del(key)
    .exec();
};

const redisService = {
  init,
  set,
  setAndTouch,
  get,
  getAndTouch,
  del,
};

module.exports = redisService;
