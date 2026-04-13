const https = require('https');
const redisService = require('./redis.service');
const { getLogger } = require('./logger.service');

// Fallback ETH/EUR rate when external APIs are unavailable
const FALLBACK_ETH_EUR_RATE = 2500;
const FALLBACK_ETH_USD_RATE = 2700;

const init = async () => {
  getLogger().info('quote service initialized');
};

const _fetchCoinGecko = (crypto, queryDate) => new Promise((resolve, reject) => {
  const path = queryDate
    ? `/api/v3/coins/${crypto}/history?date=${queryDate}&localization=false`
    : `/api/v3/simple/price?ids=${crypto}&vs_currencies=eur,usd`;
  const options = {
    hostname: 'api.coingecko.com',
    path,
    headers: {
      'User-Agent': 'TheKissNFT/1.0 (local-dev)',
      'Accept': 'application/json',
    },
  };
  const req = https.get(options, (res) => {
    let data = '';
    res.on('data', (chunk) => { data += chunk; });
    res.on('end', () => {
      try { resolve(JSON.parse(data)); }
      catch (e) { reject(e); }
    });
  });
  req.on('error', reject);
  req.setTimeout(8000, () => { req.destroy(); reject(new Error('timeout')); });
});

const getQuote = async ({crypto, fiat, at}) => {
  let queryDate;
  let fiatCacheKey = `${crypto}_${fiat}`;
  let usdCacheKey = `${crypto}_usd`;
  if (at) {
    const date = new Date(at * 1000);
    queryDate = `${date.getDate()}-${date.getMonth() + 1}-${date.getFullYear()}`;
    fiatCacheKey = `${fiatCacheKey}_${queryDate}`;
    usdCacheKey = `${usdCacheKey}_${queryDate}`;
  }

  // Return cached value if available
  const cached = await redisService.get(fiatCacheKey);
  if (cached) {
    return { quote: parseFloat(cached), hit: true };
  }

  // Try CoinGecko with proper User-Agent
  try {
    const data = await _fetchCoinGecko(crypto, queryDate);
    let fiatQuote, usdQuote;
    if (queryDate) {
      fiatQuote = data?.market_data?.current_price?.[fiat];
      usdQuote = data?.market_data?.current_price?.['usd'];
    } else {
      fiatQuote = data?.[crypto]?.[fiat];
      usdQuote = data?.[crypto]?.['usd'];
    }
    if (fiatQuote) {
      await redisService.set(fiatCacheKey, fiatQuote);
      await redisService.set(usdCacheKey, usdQuote);
      getLogger().verbose(`CoinGecko MISS: ${fiatCacheKey} > ${fiatQuote}`);
      return { quote: fiatQuote, hit: false };
    }
  } catch (e) {
    getLogger().warn(`CoinGecko unavailable (${e.message}) — using fallback rate`);
  }

  // Fallback: hardcoded rate for local dev
  const fallback = fiat === 'usd' ? FALLBACK_ETH_USD_RATE : FALLBACK_ETH_EUR_RATE;
  getLogger().warn(`Using fallback ${crypto}/${fiat} rate: ${fallback}`);
  return { quote: fallback, hit: false };
};

const fillCache = async () => {
  const date = new Date('2022-02-01');
  for (let i = 1; i <= 200;) {
    try {
      const { hit } = await getQuote({
        crypto: 'ethereum',
        fiat: 'eur',
        at: date.getTime() / 1000,
      });
      if (!hit) {
        await new Promise((resolve) => setTimeout(resolve, 1500));
      }
      date.setDate(date.getDate() + 1);
      i += 1;
    } catch (e) {
      getLogger().error(e);
      getLogger().info('waiting for 60 seconds ...');
      await new Promise((resolve) => setTimeout(resolve, 60 * 1000));
    }
  }
  getLogger().info('quote cache is populated');
};

const quoteService = {
  init,
  fillCache,
  getQuote,
};

module.exports = quoteService;
