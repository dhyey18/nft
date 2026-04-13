const axios = require('axios');

const redisService = require('./redis.service');
const { getLogger } = require('./logger.service');

const EX_RATE_EXPIRY_SECONDS = 5 * 60;

let cmcApiKey;

const init = async () => {
  cmcApiKey = process.env.CMC_API_KEY;
  if (!cmcApiKey) {
    getLogger().error('CMC_API_KEY is not set');
    process.exit(1);
  }
  getLogger().info('cmc service initialized');
};

const getETHEUR = () => {
  return new Promise(async (resolve) => {
    const redisKey = 'cmcQuote-ETHEUR';
    const quote = await redisService.get(redisKey);
    if (quote) {
      getLogger().verbose(quote);
      resolve(parseFloat(quote));
      return;
    }
    axios
      .get(
        'https://pro-api.coinmarketcap.com/v1/cryptocurrency/quotes/latest?symbol=ETH&convert=EUR',
        {
          headers: {
            'Accepts': 'application/json',
            'X-CMC_PRO_API_KEY': cmcApiKey,
          }
        }
      ).then(async (resp) => {
        const exRate = Math.floor(resp.data.data.ETH.quote.EUR.price);
        getLogger().verbose(`new ETH-EUR exchange rate: ${exRate}`);
        await redisService.setAndTouch(redisKey, `${exRate}`, EX_RATE_EXPIRY_SECONDS);
        resolve(exRate);
      });
  });
};

const cmcService = {
  init,
  getETHEUR,
};

module.exports = cmcService;
