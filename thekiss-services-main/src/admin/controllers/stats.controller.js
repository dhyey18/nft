const { createResponse } = require('../../helpers');
const { getSortedTopAmbassadors, getAmbassadorsSales } = require('../services/ambassadors.service');
const { getProfilesCount } = require('../services/profiles.service');
const { getAllTimeCryptoSalesAmount, getAllTimeSalesCount, getAllTimeFiatSalesAmount, getMonthlyPaymentCount } = require('../services/stats.service');

const getAllTimeUsers = async (req, res) => {
  const count = await getProfilesCount();
  res.json(createResponse(true, {all_time_users: count}));
};

const getAllTimeSales = async (req, res) => {
  const count = await getAllTimeSalesCount();
  res.json(createResponse(true, {all_time_sales_count: count}));
};

const getAllTimeCryptoSales = async (req, res) => {
  const amount = await getAllTimeCryptoSalesAmount();
  res.json(createResponse(true, {all_time_crypto_sales: amount}));
};

const getAllTimeFiatSales = async (req, res) => {
  const amount = await getAllTimeFiatSalesAmount();
  res.json(createResponse(true, {all_time_fiat_sales: amount}));
};

const getTopAmbassadors = async (req, res) => {
  const ambassadors = await getSortedTopAmbassadors();
  res.json(createResponse(true, {top_ambassadors: ambassadors}));
};

const getFiatVsCryptoSaleCounts = async (req, res) => {
  const fiat = await getAllTimeSalesCount({type: 'fiat'});
  const crypto = await getAllTimeSalesCount({type: 'crypto'});

  res.json(createResponse(true, {
    fiat_sales_count: fiat,
    crypto_sales_count: crypto,
  }));
};

const getMonthlyPayments = async (req, res) => {
  const year = req.query.year;
  if (String(year).length !== 4) {
    const err = new Error('Year should be 4 digits.');
    err.status = 400;
    throw err;
  }
  const fiat = await getMonthlyPaymentCount(year, 'fiat');
  const crypto = await getMonthlyPaymentCount(year, 'crypto');

  res.json(createResponse(true, {
    monthly_fiat_payments: fiat,
    monthly_crypto_payments: crypto
  }));
};

const getDashboardStats = async (req, res) => {
  const all_time_users = await getProfilesCount();
  const top_ambassadors = await getSortedTopAmbassadors();
  const all_time_sales_count = await getAllTimeSalesCount();
  const all_time_fiat_sales = await getAllTimeFiatSalesAmount();
  const all_time_crypto_sales = await getAllTimeCryptoSalesAmount();
  const fiat_sales_count = await getAllTimeSalesCount({type: 'fiat'});
  const crypto_sales_count = await getAllTimeSalesCount({type: 'crypto'});

  const monthly_fiat_payments = await getMonthlyPaymentCount(new Date().getFullYear(), 'fiat');
  const monthly_crypto_payments = await getMonthlyPaymentCount(new Date().getFullYear(), 'crypto');

  const stats = {
    all_time_users,
    top_ambassadors,
    fiat_sales_count,
    crypto_sales_count,
    all_time_fiat_sales,
    all_time_sales_count,
    all_time_crypto_sales,
    monthly_payments: {
      fiat: monthly_fiat_payments,
      crypto: monthly_crypto_payments,
    }
  };

  res.json(createResponse(true, stats));
};

const getAmbassadorsStats = async (req, res) => {
  const refCode = req?.query?.referral_code;
  const all_time_sales_count = await getAllTimeSalesCount();
  const all_time_fiat_sales = await getAllTimeFiatSalesAmount();
  const all_time_crypto_sales = await getAllTimeCryptoSalesAmount();
  const all_time_ambassador_sales = await getAmbassadorsSales({refCode});
  const all_time_ambassador_fiat_sales = await getAmbassadorsSales({type: 'fiat', refCode});
  const all_time_ambassador_crypto_sales = await getAmbassadorsSales({type: 'crypto', refCode});

  res.json(createResponse(true, {
    all_time_sales_count,
    all_time_fiat_sales,
    all_time_crypto_sales,
    all_time_ambassador_sales,
    all_time_ambassador_fiat_sales,
    all_time_ambassador_crypto_sales,
  }));
}



const adminStatsController = {
  getAllTimeUsers,
  getAllTimeSales,
  getDashboardStats,
  getTopAmbassadors,
  getMonthlyPayments,
  getAmbassadorsStats,
  getAllTimeFiatSales,
  getAllTimeCryptoSales,
  getFiatVsCryptoSaleCounts,
};

module.exports = adminStatsController;