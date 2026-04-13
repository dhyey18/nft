const axios = require('axios');

const { getLogger } = require('./logger.service');

let privateKey;
let selfReturnBaseUrl;

const init = async () => {
  privateKey = process.env.UNZER_PRIVATE_KEY;
  if (!privateKey) {
    getLogger().error('UNZER_PRIVATE_KEY is not set');
    process.exit(1);
  }
  selfReturnBaseUrl = process.env.SELF_RETURN_BASE_URL;
  if (!selfReturnBaseUrl) {
    getLogger().error('SELF_RETURN_BASE_URL is not set');
    process.exit(1);
  }
  getLogger().info('unzer service initialized');
};

const createCustomer = (firstName, lastName, email) => {
  return new Promise((resolve, reject) => {
    axios
      .post('https://api.unzer.com/v1/customers', {
        firstname: firstName,
        lastname: lastName,
        email: email,
      }, {
        auth: {
          username: privateKey,
          password: ''
        }
      }).then((resp) => {
        // console.log(resp.data);
        resolve({
          id: resp.data.id,
        });
      }).catch((errorResp) => {
        getLogger().error(errorResp);
        if (errorResp?.data) {
          getLogger().error(errorResp.data);
          if (errorResp.data?.errors) {
            getLogger().error(errorResp.data.errors);
          }
        }
        reject(errorResp);
      });
  });
};

const charge = (price, currency, orderId, paymentMethodId, customerId, returnToken) => {
  return new Promise((resolve, reject) => {
    axios
      .post('https://api.unzer.com/v1/payments/charges', {
        amount: price,
        currency: currency,
        returnUrl: `${selfReturnBaseUrl}/arteq/thekiss/v1/payment/confirm-fiat?order_id=${orderId}&return_token=${returnToken}`,
        orderId: orderId,
        resources: {
          typeId: paymentMethodId,
          customerId: customerId,
        }
      }, {
        auth: {
          username: privateKey,
          password: ''
        }
      }).then((resp) => {
        if (orderId !== resp.data.orderId) {
          getLogger().error(resp.data);
          reject('wrong order id');
          return;
        }
        if (!resp.data.isPending) {
          getLogger().error(resp.data);
          reject('unexpected result');
          return;
        }
        if (resp.data.isError) {
          getLogger().error(resp.data);
          reject('error occurred');
          return;
        }
        // console.log(resp.data);
        resolve({
          id: resp.data.id,
          order_id: orderId,
          payment_ts: Math.floor(new Date(resp.data.date).getTime() / 1000),
          redirect_url: resp.data.redirectUrl,
          message_customer: resp.data.message.customer,
          message_merchant: resp.data.message.merchant,
          reference: resp.data.paymentReference,
        });
      }).catch((errorResp) => {
        console.log({
          unzerErrResp:
            JSON.stringify(errorResp.response.data, null, 2) });
        getLogger().error(errorResp);
        if (errorResp?.data) {
          getLogger().error(errorResp.data);
          if (errorResp.data?.errors) {
            getLogger().error(errorResp.data.errors);
          }
        }
        reject('Something went wrong with your payment request!');
      });
  });
};

const checkChargeStatus = (orderId) => {
  return new Promise((resolve, reject) => {
    axios
      .get(`https://api.unzer.com/v1/payments/charges/${orderId}`, {
        auth: {
          username: privateKey,
          password: ''
        }
      }).then((resp) => {
        // console.log(resp.data);
        let status = 3;
        if (resp.data.isSuccess) {
          status = 2;
        } else if (resp.data.isPending) {
          status = 1;
        }
        resolve({
          date: resp.data.date,
          success: resp.data.isSuccess,
          message: resp.data.message.customer,
          status,
        });
      }).catch((errorResp) => {
        getLogger().error(errorResp);
        if (errorResp?.data) {
          getLogger().error(errorResp.data);
          if (errorResp.data?.errors) {
            getLogger().error(errorResp.data.errors);
          }
        }
        reject(errorResp);
      });
  });
};

const unzerService = {
  init,
  createCustomer,
  charge,
  checkChargeStatus,
};

module.exports = unzerService;
