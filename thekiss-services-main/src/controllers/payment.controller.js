const paymentService = require('../services/payment.service');
const { getLogger } = require('../services/logger.service');

const { createResponse } = require('../helpers');

const getPaymentHistory = async (req, res) => {
  const history = await paymentService.getPaymentHistory(req.session.walletAddress) ?? {};
  res.json(createResponse(true, history));
};

const getPaymentQuote = async (req, res) => {
  const quote = await paymentService.getPaymentQuote(
    req.session.walletAddress,
    req.query.nr_drops,
  ) ?? {};
  res.json(createResponse(true, quote));
};

const payFiat = async (req, res) => {
  let rrAgreed;
  if (req.body.rr_agreed === 'yes' || req.body.rr_agreed === 'no') {
    rrAgreed = (req.body.rr_agreed === 'yes');
  } else {
    res.status(400).json({ error: 'rr_agreed is mandatory' });
    return;
  }
  let referralCode;
  if (req.body.referral_code) {
    referralCode = req.body.referral_code.toUpperCase();
  }
  const result = await paymentService.payFiat(
    req.session.authToken,
    req.session.walletAddress,
    req.body.payment_method_id,
    req.body.method,
    req.body.details,
    req.body.first_name,
    req.body.last_name,
    referralCode,
    rrAgreed,
  ) ?? {};
  if (result.error) {
    getLogger().error(result.error);
    res.sendStatus(result.status ? result.status : 400);
    return;
  }
  res.json(createResponse(true, result));
};

const confirmFiat = async (req, res) => {
  const orderId = req.query.order_id;
  const returnToken = req.query.return_token;
  const result = await paymentService.confirmFiat(
    orderId,
    returnToken,
  );
  res.redirect(301, result.return_url);
};


const submitCryptoTx = async (req, res) => {
  let referralCode;
  if (req.body.referral_code) {
    referralCode = req.body.referral_code.toUpperCase();
  }
  try {
    await paymentService.submitCryptoTx(
      req.session.authToken,
      req.session.walletAddress,
      req.body.tx_hash.toLowerCase(),
      referralCode,
    );
    res.json(createResponse(true));
  } catch(err) {
    getLogger().error(err);
    res.json(createResponse(false, 'Something wend wrong'));
  }
};


const paymentController = {
  getPaymentHistory,
  getPaymentQuote,
  payFiat,
  confirmFiat,
  submitCryptoTx
};

module.exports = paymentController;
