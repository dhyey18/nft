const statisticsService = require('../services/statistics.service');
const { getLogger } = require('../services/logger.service');
const { statisticsPaymentTemplate } = require('../templates/statistics-payments.template');

const API_KEY = 'A0E6dzqbXtYeCm1gScYUsxqRKY1yf7SmN38NcTfo';

const VARIABLE = {
  nr_candidates: 'nr_candidates',
  nr_drops: 'nr_drops',
  arteq_max_supply: 'arteq_max_supply',
  arteq_circulating_supply: 'arteq_circulating_supply',
  not_verified_emails: 'not_verified_emails',
  all_emails: 'all_emails'
};

const getTs = (str, eod) => {
  if (!str) {
    return 0;
  }
  try {
    const tokens = str.split('-');
    const year = parseInt(tokens[0]);
    const month = parseInt(tokens[1]) - 1;
    const day = parseInt(tokens[2]);
    return Date.UTC(year, month, day, eod ? 23 : 0, eod ? 59 : 0, eod ? 59 : 0) / 1000;
  } catch (err) {
    getLogger().error(err);
    return 0;
  }
};

const statsController = async (req, res) => {
  getLogger().verbose(req.query);
  if (!req.query?.api_key || req.query.api_key !== API_KEY) {
    res.status(404);
    res.json();
    return;
  }

  if (req.query.variable === VARIABLE.nr_candidates) {
    const value = await statisticsService.countCandidates();
    res.json(value);
    return;
  }
  if (req.query.variable === VARIABLE.nr_drops) {
    const value = await statisticsService.nrDrops();
    res.json(value);
    return;
  }
  if (req.query.variable === VARIABLE.arteq_max_supply) {
    const value = await statisticsService.arteQMaxSupply();
    res.json(value);
    return;
  }
  if (req.query.variable === VARIABLE.arteq_circulating_supply) {
    const value = await statisticsService.arteQCirculatingSupply();
    res.json(value);
    return;
  }

  res.status(404);
  res.json();
  return;
};

const statisticsInfoController = async (req, res) => {
  let records;
  if (req.query.variable === VARIABLE.all_emails) {
    records = await statisticsService.allEmails();
  } else if (req.query.variable === VARIABLE.not_verified_emails) {
    records = await statisticsService.notVerifiedEmails();
  } else {
    res.sendStatus(404);
    return;
  }
  // res.json(records);
  res.statusCode = 200;
  res.attachment(`thekiss-all-emails-${new Date().toISOString()}.csv`);
  res.setHeader('Content-Type', 'text/csv');
  res.write('"#","Email","Crypto Address","Verified","Email Marketing Allowed"\r\n');
  let ctr = 1;
  records.forEach((record) => {
    res.write(`"${ctr}","${record.email}","${record.crypto_address}","${record.email_verified}","${record.email_marketing_allowed}"\r\n`);
    ctr += 1;
  });
  res.end();
};

const statisticsPaymentController = async (req, res) => {
  const payments = await statisticsService.getPayments();
  res.send(statisticsPaymentTemplate({payments}));
};

const statisticsPayment2Controller = async (req, res) => {
  try {
    const startTs = getTs(req.query.start, false); // inclusive
    const endTs = getTs(req.query.end, true); // inclusive
    const useInsertTime = Boolean(req.query.use_insert_time);

    getLogger().verbose(`generating the payments between ${req.query.start} [${startTs}] and ${req.query.end} [${endTs}] (use insert_ts: ${useInsertTime})...`);

    const onChainPayments = await statisticsService.getOnChainPaymentsSummary({ startTs, endTs });
    const offChainPayments = await statisticsService.getPayments2({ startTs, endTs, useInsertTime });

    res.setHeader('Content-Type', 'application/json');
    res.send(JSON.stringify({
      generatedAt: new Date().toString(),
      startTs,
      endTs,
      start: (startTs > 0 ? new Date(startTs * 1000).toString() : 'No start Time'),
      end: (endTs > 0 ? new Date(endTs * 1000).toString() : 'No End Time'),
      onChain: onChainPayments,
      offChain: offChainPayments,
    }, null, 2));
  } catch (err) {
    getLogger().error(err);
    res.setHeader('Content-Type', 'application/json');
    res.send('Something went wrong. Please try again a bit later!');
  }
};

const statisticsFiatPaidWallets = async (req, res) => {
  const records = await statisticsService.getFiatPaidWallets();
  res.statusCode = 200;
  res.attachment(`thekiss-fiat-paid-wallets-${new Date().toISOString()}.csv`);
  res.setHeader('Content-Type', 'text/csv');
  res.write('"nr","order_id","status","method","wallet","tokens", "price"\r\n');
  let ctr = 1;
  records.forEach((record) => {
    res.write(`"${ctr}","${record.id}","${record.status}","${record.method}","${record.wallet}","${record.nrTokens}","${record.price}"\r\n`);
    ctr += 1;
  });
  res.end();
};

const getOnChainPayments = async (req, res) => {
  try {
    const startTs = getTs(req.query.start, false); // inclusive
    const endTs = getTs(req.query.end, true); // inclusive

    getLogger().verbose(`generating the report of on-chain payments between ${req.query.start} [${startTs}] and ${req.query.end} [${endTs}] ...`);

    const records = await statisticsService.getOnChainPayments({ startTs, endTs });

    res.statusCode = 200;
    res.attachment(`thekiss-onchain-payments-${new Date().toISOString()}.csv`);
    res.setHeader('Content-Type', 'text/csv');
    res.write('"#", "Payment Date Time (UTC)","Payment Timestamp","Wallet", "Tx Link", "Price (ETH)"\r\n');
    let ctr = 1;
    records.forEach((record) => {
      res.write(`"${ctr}","${new Date(record.payment_ts * 1000).toISOString()}","${record.payment_ts}","${record.wallet}","https://etherscan.io/tx/${record.txHash}","${record.price_eth}"\r\n`);
      ctr += 1;
    });
    res.end();
    return;
  } catch (err) {
    getLogger().error(err);
    // res.setHeader('Content-Type', 'application/json');
    res.send('Something went wrong. Please try again a bit later!');
  }
};

const statisticsProfiles = async (req, res) => {
  try {
    const profiles = await statisticsService.getProfiles();
    const data = JSON.stringify(profiles, null, 4);
    res.setHeader('Content-disposition', 'attachment; filename= profiles.json');
    res.setHeader('Content-type', 'application/json');
    res.write(data, function (err) {
      if (err) {
        getLogger().error(err);
      }
      res.end();
    });
  } catch (err) {
    getLogger().error(err);
    res.setHeader('Content-Type', 'application/json');
    res.send('Something went wrong. Please try again a bit later!');
  }
};

const statisticsController = {
  statsController,
  statisticsInfoController,
  statisticsPaymentController,
  statisticsPayment2Controller,
  statisticsFiatPaidWallets,
  getOnChainPayments,
  statisticsProfiles,
};

module.exports = statisticsController;
