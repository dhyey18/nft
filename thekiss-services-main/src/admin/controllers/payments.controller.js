const { validationResult } = require('express-validator');
const { createResponse } = require('../../helpers');
const paymentsService = require('../services/payment.service');
const statisticsService = require('../../services/statistics.service');
const { getLogger } = require('../../services/logger.service');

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

const getPayments = async (req, resp) => {
  const paymentTsFrom = req.query?.['payment_ts^'];
  const paymentTsTo = req.query?.['payment_ts$'];
  const referralCode = req.query?.referral_code;
  const type = req.query?.type;
  const fiatStatus = req.query?.fiat_status;
  const sortField = req.query?.sort_field;
  const sortType = req.query?.sort_type;
  const orderId = req.query?.order_id;
  const email = req.query?.email;
  const walletAddress = req.query?.wallet_address;
  const {results, rowCount} = await paymentsService.getPayments({
    paymentTsFrom,
    paymentTsTo,
    referralCode,
    type,
    fiatStatus,
    sortField,
    sortType,
    orderId,
    email,
    walletAddress,
    pageNumber: req.query?.page_number,
    pageLimit: req.query?.page_limit,
  });
  if (req.query?.export) {
    if (req.query.export === 'csv') {
      resp.statusCode = 200;
      resp.attachment(`thekiss-payments${paymentTsFrom ? `-from_${new Date(parseInt(paymentTsFrom)).toUTCString()}` : ''}${paymentTsTo ? `-to_${new Date(parseInt(paymentTsTo)).toUTCString()}` : ''}-generated_at_${new Date().toUTCString()}.csv`);
      resp.setHeader('Content-Type', 'text/csv');
      resp.write('"#","Payment Date (UTC)","Order ID","Referral Code","Wallet Address","Email","Type","Nr Tokens","Crypto Price (ETH)","Fiat Price (EUR)","Fiat Status","Crypto Tx Hash","Fiat Mint Tx","RR Agreed?"\r\n');
      let ctr = 1;
      results.forEach((row) => {
        resp.write(
          `"${ctr}","${new Date(parseInt(row.payment_ts) * 1000).toUTCString()}","${row.order_id}","${row.referral_code}","${row.wallet_address}","${row.email}","${row.type}","${row.nr_tokens}","${row.type === 'crypto' ? row.price : ''}","${row.type === 'fiat' ? row.price : ''}",${row.fiat_status == 1 ? 'Pending' : (row.fiat_status == 2 ? 'Success' : 'Failed')},${row.crypto_tx_hash},${row.mint_tx},${row.rr_agreed}\r\n`);
        ctr += 1;
      });
      resp.end();
    } else {
      resp.sendStatus(400);
    }
  } else {
    resp.json(createResponse(true, { results, total_rows: rowCount }));
  }
};

const getPaymentsSummary = async (req, resp) => {
  try {
    const startTs = getTs(req.query.start, false); // inclusive
    const endTs = getTs(req.query.end, true); // inclusive
    const useInsertTime = Boolean(req.query.use_insert_time);

    const onChainPayments =
      await statisticsService.getOnChainPaymentsSummary({startTs, endTs });
    const offChainPayments =
      await statisticsService.getPayments2({ startTs, endTs, useInsertTime });

    const paymentsSummary = {
      generatedAt: new Date().toString(),
      startTs,
      endTs,
      start: (startTs > 0 ? new Date(startTs * 1000).toString() : 'No start Time'),
      end: (endTs > 0 ? new Date(endTs * 1000).toString() : 'No End Time'),
      onChain: onChainPayments,
      offChain: offChainPayments,
    };
    resp.setHeader('Content-Type', 'application/json');
    resp.send(JSON.stringify(paymentsSummary, null, 2));
  } catch (e) {
    getLogger().error(e);
    resp.sendStatus(500);
  }
};

const updateMintTx = async (req, resp) => {
  const {errors} = validationResult(req);
  if (!errors.length) {
    try {
      await paymentsService.updateMintTx(
        req.body.order_id,
        req.body.tx_hash,
      );
      resp.json('ok');
    } catch (err) {
      console.log(err);
      if (err.status) {
        resp.sendStatus(err.status);
      } else {
        resp.sendStatus(500);
      }
    }
  } else {
    resp.status(422).json(
      createResponse(false, errors.map(
        ({msg, param}) => ({key: param, message: msg})), 'Invalid input(s)'));
  }
};

module.exports = {
  getPayments,
  getPaymentsSummary,
  updateMintTx,
};
