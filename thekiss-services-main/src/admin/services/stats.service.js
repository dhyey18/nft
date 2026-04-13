const NodeCache = require( 'node-cache' );
const db = require('../../services/db.service');
const { getCachedPayments } = require('./payment.service');
const { sumBy } = require('../../helpers');
const { getPayments } = require('../../services/statistics.service');

const ONE_HOUR_IN_SEC = 1 * 60 * 60;
const statsCache = new NodeCache( { stdTTL: ONE_HOUR_IN_SEC, checkperiod: 0 } );

const CACHE_KEYS = {
  ALL_TIME_SALES_COUNT: 'ALL_TIME_SALES_COUNT',
  MONTHLY_PAYMENT_COUNT: 'MONTHLY_PAYMENT_COUNT',
  ALL_TIME_FIAT_SALES_COUNT: 'ALL_TIME_FIAT_SALES_COUNT',
  ALL_TIME_FIAT_SALES_AMOUNT: 'ALL_TIME_FIAT_SALES_AMOUNT',
  ALL_TIME_CRYPTO_SALES_COUNT: 'ALL_TIME_CRYPTO_SALES_COUNT',
  ALL_TIME_CRYPTO_SALES_AMOUNT: 'ALL_TIME_CRYPTO_SALES_AMOUNT',
};

const getAllTimeSalesCount = async (type) => {
  const uniqueQueryKey = `${CACHE_KEYS.ALL_TIME_SALES_COUNT}-${type ?? ''}`;

  if (!statsCache.has(uniqueQueryKey)) {
    const payments = await getCachedPayments({type, fiatStatus: '2'});
    const nrOfSoldTokens = sumBy(payments, 'nr_tokens');
    statsCache.set(uniqueQueryKey, nrOfSoldTokens);
  }
  return statsCache.get(uniqueQueryKey);
};

const getAllTimeFiatSalesAmount = async () => {
  if (!statsCache.has(CACHE_KEYS.ALL_TIME_FIAT_SALES_COUNT)) {
    const payments = await getCachedPayments({type: 'fiat', fiatStatus: '2'});
    const nrOfSoldTokens = sumBy(payments, 'price');
    statsCache.set(CACHE_KEYS.ALL_TIME_FIAT_SALES_AMOUNT, nrOfSoldTokens);
  }
  return statsCache.get(CACHE_KEYS.ALL_TIME_FIAT_SALES_AMOUNT);
};

const getAllTimeCryptoSalesAmount = async () => {
  if (!statsCache.has(CACHE_KEYS.ALL_TIME_CRYPTO_SALES_COUNT)) {
    const payments = await getCachedPayments({type: 'crypto', fiatStatus: '2'});
    const nrOfSoldTokens = sumBy(payments, 'price');
    statsCache.set(CACHE_KEYS.ALL_TIME_CRYPTO_SALES_AMOUNT, nrOfSoldTokens);
  }
  return statsCache.get(CACHE_KEYS.ALL_TIME_CRYPTO_SALES_AMOUNT);
};
// TODO(Meh): remove unused function (in memory calculation)
// eslint-disable-next-line no-unused-vars
const getMonthlyPaymentCount2 = async (year, type) => {
  const uniqueQueryKey = `${CACHE_KEYS.MONTHLY_PAYMENT_COUNT}-${year}-${type}`;
  if (!statsCache.has(uniqueQueryKey)) {
    const isCurrentYear = new Date().getFullYear() === year;
    const currentMonth = new Date().getMonth();
    const months = [...Array(isCurrentYear ? currentMonth : 12).fill(0)];
    const startOfYearTs = ~~(new Date(`${year}-01-01`).getTime() / 1000);
    const payments = (await getPayments({
      type,
      sortType: 'asc',
      fiatStatus: '2',
      sortField: 'payment_ts',
      paymentTsFrom: startOfYearTs,
    })).slice();
    payments.forEach(payment => {
      const paymentDate = new Date(+payment.payment_ts * 1e3);
      if (paymentDate.getFullYear() !== year) {
        return;
      }
      months[paymentDate.getMonth()] += +payment.nr_tokens;
    });

    statsCache.set(uniqueQueryKey, months);
  }

  return statsCache.get(uniqueQueryKey);
};

const getMonthlyPaymentCount = async (year, type) => {
  const uniqueQueryKey = `${CACHE_KEYS.MONTHLY_PAYMENT_COUNT}-${year}-${type}`;
  if (!statsCache.has(uniqueQueryKey)) {
    const isCurrentYear = new Date().getFullYear() === year;
    const currentMonth = new Date().getMonth();
    const months = [...Array(isCurrentYear ? currentMonth : 12).fill(0)];
    const startOfYearTs = ~~(new Date(`${year}-01-01`).getTime() / 1000);
    const results = await db.tx2(client => client.query(
      `
        SELECT t.mx, SUM((t.quote::json->>'nr_drops_to_pay_for')::float) as nr_tokens
        FROM (
          SELECT
            quote,
            order_id,
            date_trunc('month', (TIMESTAMP 'epoch' + (payment_ts * INTERVAL '1 second'))) AS mx
          FROM
            payments
          GROUP BY
            mx,order_id
        ) t
        JOIN
          payments p ON p.order_id = t.order_id
        WHERE
          payment_ts >= ${startOfYearTs} AND fiat_status = '2' ${typeof type !== 'undefined' ? `AND type = '${type}'` : ''}
        GROUP BY
          t.mx
        ;
      `
    ));

    Object.values(results.rows).forEach(({mx, nr_tokens}) => {
      const date = new Date(mx);
      months[date.getMonth()] = nr_tokens;
    });

    statsCache.set(uniqueQueryKey, months);
  }

  return statsCache.get(uniqueQueryKey);
};

const adminStatsService = {
  getAllTimeSalesCount,
  getMonthlyPaymentCount,
  getAllTimeFiatSalesAmount,
  getAllTimeCryptoSalesAmount,
};

module.exports = adminStatsService;
