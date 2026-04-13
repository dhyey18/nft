const axios = require('axios');
const redisService = require('../../services/redis.service');
const skepticService = require('../../services/skeptic.service');
const { getLogger } = require('../../services/logger.service');

const memoryCache = {};
let lastMemoryCacheUpdateTs = 0;
const memoryCacheExpireTimeoutSeconds = 15 * 60;

const moralisApiURL = 'https://deep-index.moralis.io/api/v2';
const moralisApiKey = 'CzD8zGkIxD3y2Wn088vNVlCu38O6ESCGfJaqzLaMvJNLVtStahYY5TdFBuMqYDyw';
const collection = '0x54442d0a5849ac1cfedd78f892154328f2c5b238';

const init = async () => {
  await populateMemoryCache();
  getLogger().info('tokens service (admin) initialized');
};

// TODO(kam): move to common
const now = () => {
  return Math.floor(new Date().getTime() / 1000);
};

const generateTokenKey = (contract, tokenId) => {
  return `token-${contract.toLowerCase()}-${tokenId}`;
};

const populateRedisCache = async (tokenId, emailsMap, overrideDelay) => {
  let initialDelay = Math.floor(Math.random() * 10) * 1000 + 3 * 1000;
  if (overrideDelay) {
    initialDelay = overrideDelay;
  }
  // getLogger().debug(`initial delay before reading token [${tokenId}]: ${initialDelay} ms`);
  await new Promise((resolve) => setTimeout(resolve, initialDelay));
  const tokenKey = generateTokenKey(collection, tokenId);
  let value = await redisService.get(tokenKey);
  if (!value) {
    let cont = true;
    while (cont) {
      // getLogger().debug(`trying to read the info of token [${tokenId}] ...`);
      try {
        const resp = await axios.get(
          `${moralisApiURL}/nft/${collection}/${tokenId}?chain=eth&format=decimal`,
          {
            headers: {
              'X-API-Key': moralisApiKey,
            },
          }
        );
        const tokenInfo = resp.data;
        if (emailsMap) {
          tokenInfo.email = emailsMap[resp.data.owner_of.toLowerCase()];
        }
        value = JSON.stringify(tokenInfo, null, 2);
        await redisService.set(tokenKey, value);
        getLogger().debug(`entry ${tokenKey} got populated`);
        cont = false;
      } catch (e) {
        console.log('error while reading from moralis', e.response.status);
        await new Promise((resolve) => setTimeout(resolve, 10 * 1000));
      }
    }
  }
  return value;
};

const populateMemoryCache = async () => {
  if ((now() - lastMemoryCacheUpdateTs) < memoryCacheExpireTimeoutSeconds) {
    return;
  }
  await skepticService.getReportOfAllProfiles();
  try {
    const emailsMap =
      skepticService.profilesCache.get(skepticService.PROFILES_EMAILS_MAP_CACHE_KEY);
    const promises = [];
    for (let i = 0; i <= 10000; i++) {
      promises.push(populateRedisCache(i, emailsMap));
    }
    const startTs = now();
    const results = await Promise.all(promises);
    results.forEach((result) => {
      const tokenInfo = JSON.parse(result);
      memoryCache[tokenInfo.token_id] = tokenInfo;
    });
    const delta = now() - startTs;
    lastMemoryCacheUpdateTs = now();
    getLogger().debug(`memory cache is populated. it took: ${delta} seconds`);
  } catch (e) {
    console.log('error while populating the memory', e);
  }
};

const getTokens = async () => {
  await populateMemoryCache();
  return Object.values(memoryCache);
};

const syncToken = async(tokenId, overrideDelay) => {
  try {
    const emailsMap =
      skepticService.profilesCache.get(skepticService.PROFILES_EMAILS_MAP_CACHE_KEY);
    try {
      // resync token's metadata
      await axios.get(
        `${moralisApiURL}/nft/${collection}/${tokenId}/metadata/resync?chain=eth`,
        {
          headers: {
            'X-API-Key': moralisApiKey,
          },
        }
      );
      getLogger().info('token resync request is sent');
    } catch (e) {
      getLogger().warn(e);
    }
    try {
      // initiate a metadata refresh for an entire NFT collection.
      await axios.put(
        `${moralisApiURL}/nft/${collection}/sync?chain=eth`,
        {},
        {
          headers: {
            'X-API-Key': moralisApiKey,
          },
        }
      );
      getLogger().info('collection sync request is sent');
    } catch (e) {
      getLogger().warn(e);
    }
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const tokenKey = generateTokenKey(collection, tokenId);
    await redisService.del(tokenKey);
    const tokenInfo = JSON.parse(await populateRedisCache(tokenId, emailsMap, overrideDelay));
    memoryCache[tokenInfo.token_id] = tokenInfo;
  } catch (e) {
    console.error('error when syncing token', e);
  }
};

module.exports = {
  init,
  getTokens,
  syncToken,
};
