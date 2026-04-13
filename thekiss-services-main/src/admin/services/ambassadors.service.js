const NodeCache = require('node-cache');
const { sumBy } = require('../../helpers');
const { getCachedPayments } = require('./payment.service');

const FIVE_MINUTES = 5 * 60;
const ambassadorsCache = new NodeCache({ stdTTL: FIVE_MINUTES, checkperiod: 0 });

const Ambassadors = [
  {
    name: 'T-Monet',
    referral_code: 'SEMVGKRSE',
  },
];

const getAmbassadorsSales = async ({refCode, type}) => {
  const uniqueCacheKey = `ambassadors-stats-${refCode}-${type}`;

  if (!ambassadorsCache.has(uniqueCacheKey)) {
    const payments = await getCachedPayments({ type, fiatStatus: '2' });
    const ambassadors =
      Ambassadors
        .slice()
        .filter(ambassador => {
          if (!refCode) {
            return true;
          }
          return ambassador.referral_code === refCode;
        })
        .map(ambassador => {
          const ambassadorPayments = payments.filter(payment => payment.referral_code === ambassador.referral_code)
          ambassador.sales = sumBy(
            ambassadorPayments,
            type === 'crypto' || type === 'fiat' ? 'price' : 'nr_tokens'
          );
          return ambassador;
        });

    ambassadorsCache.set(uniqueCacheKey, sumBy(ambassadors, 'sales'));
  }

  return ambassadorsCache.get(uniqueCacheKey);
}


const getSortedTopAmbassadors = async (count) => {
  const payments = await getCachedPayments();
  const ambassadors =
    Ambassadors
      .slice()
      .map(ambassador => {
        const ambassadorPayments = payments.filter(payment => payment.referralCode === ambassador.referral_code);
        ambassador.sales_count = sumBy(ambassadorPayments, 'nr_tokens');
        return ambassador;
      });

  return (
    ambassadors
      .sort((a, b) => a.sales_count > b.sales_count ? 1 : -1)
      .slice(0, count)
  );
};

const ambassadorsService = {
  getAmbassadorsSales,
  getSortedTopAmbassadors,
};

module.exports = ambassadorsService;
