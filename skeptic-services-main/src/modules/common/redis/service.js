const redis = require('redis');
const logger = require('../../../logger');

let redisClient;

const init = async () => {
  const redisHost = process.env.REDIS_HOST;
  if (!redisHost) {
    logger.error('REDIS_HOST is not set');
    process.exit(1);
    return;
  }
  redisClient = redis.createClient({
    socket: {
      host: redisHost
    }
  });
  redisClient.on('error', (err) => {
    logger.error(err);
  });
  await redisClient.connect();
  logger.info('redis client initialized');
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
  // logger.verbose(results);
  return results[0];
}

const getAndTouch = async (key, timeoutSeconds) => {
  let results = await redisClient
    .multi()
    .get(key)
    .expire(key, timeoutSeconds)
    .exec();
  // logger.verbose(results);
  return results[0];
}

const del = async(key) => {
  await redisClient
    .multi()
    .del(key)
    .exec();
}

module.exports = {
  service: {
    init,
    setAndTouch,
    get,
    getAndTouch,
    del,
  }
}
