const dbService = require('./db.service');
const onChainService = require('./onchain.service');
const redisService = require('./redis.service');
const unzerService = require('./unzer.service');
const messagingService = require('./messaging.service');
const skepticService = require('./skeptic.service');
const { getLogger } = require('./logger.service');

const QUOTES_VALID_WITHIN_SECONDS = 60 * 60; // seconds

const FIAT_PRICE_PER_TOKEN = 1850;

const FIAT_SERVICE_FEE = 0;

let uiReturnBaseUrl;

const init = async () => {
  uiReturnBaseUrl = process.env.UI_RETURN_BASE_URL;
  if (!uiReturnBaseUrl) {
    getLogger().error('UI_RETURN_BASE_URL is not set');
    process.exit(1);
  }
  getLogger().info('payment service initialized');
};

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// TODO(kam): move to common
const now = () => {
  return Math.floor(new Date().getTime() / 1000);
};

// TODO(kam): move to common
const getRandomInt = (max) => {
  return Math.floor(Math.random() * max);
};

// TODO(kam): move to common
const getRandomString = (len) => {
  const bytesLength = 128;
  return require('crypto')
    .randomBytes(bytesLength)
    .toString('base64')
    .substr(getRandomInt(bytesLength - len), len)
    .replace(new RegExp('\\+', 'g'), 'a')
    .replace(new RegExp('/', 'g'), 'b')
    .replace(new RegExp('=', 'g'), 'c')
    .replace(new RegExp('0', 'g'), 'd')
    .replace(new RegExp('1', 'g'), 'e')
    .replace(new RegExp('o', 'g'), 'f')
    .replace(new RegExp('O', 'g'), 'g')
    .replace(new RegExp('l', 'g'), 'h')
    .replace(new RegExp('L', 'g'), 'k')
    .replace(new RegExp('i', 'g'), 'm')
    .replace(new RegExp('I', 'g'), 'n')
    .replace(new RegExp('j', 'g'), 'p')
    .replace(new RegExp('J', 'g'), 'q');
};

const generateOrderId = (len) => {
  return `p-${getRandomString(len)}`;
};

const getAddressByOrderId = async (client, orderId) => {
  let payments = await client.query(
    'SELECT * FROM payments WHERE order_id = $1',
    [orderId]
  );
  if (payments.rows.length === 0) {
    return null;
  }
  return payments.rows[0].wallet_address;
};

const getArtDropContracts = () => {
  return {
    chain: process.env.CHAIN.toLowerCase(),
    network: process.env.NETWORK.toLowerCase(),
    artDrop: process.env.ART_DROP_CONTRACT.toLowerCase(),
    paymentAdapter: process.env.PAYMENT_ADAPTER_CONTRACT.toLowerCase(),
  };
};

const getPaymentHistory = (address) => {
  return new Promise((resolve) => {
    dbService.tx(async (client) => {
      address = address.toLowerCase();
      const paymentType = {
        crypto: 'crypto',
        fiat: 'fiat',
      };
      const contracts = getArtDropContracts();
      const whitelistedNrTokens = parseInt(
        await onChainService.getWhitelistedNrTokens(contracts.artDrop, address)
      );
      const effectiveWhitelisted = whitelistedNrTokens > 0 ? whitelistedNrTokens : MAX_TOKENS_PER_WALLET;
      let cryptoHistory = await client.query(
        `
        SELECT order_id, crypto_tx_hash, payment_ts, quote
        FROM payments
        WHERE wallet_address = $1 AND type = $2
      `,
        [address, paymentType.crypto]
      );
      let fiatHistory = await client.query(
        `
        SELECT order_id,
               fiat_payment_id,
               fiat_status,
               fiat_reference,
               fiat_status_message,
               payment_ts,
               quote
        FROM payments
        WHERE wallet_address = $1 AND type = $2
      `,
        [address, paymentType.fiat]
      );
      const cryptoPayments = await Promise.all(
        cryptoHistory.rows.map(async (row) => {
          return {
            id: row.order_id,
            payment_ts: row.payment_ts,
            tx_hash: row.crypto_tx_hash,
            status: 1,
            status_message: '',
            quote: JSON.parse(row.quote),
          };
        })
      );
      resolve({
        nr_available_tokens_to_buy: effectiveWhitelisted,
        generated_at: now(),
        crypto_payments: cryptoPayments,
        fiat_payments: fiatHistory.rows.map((row) => {
          return {
            id: row.order_id,
            payment_ts: row.payment_ts,
            fiat_payment_id: row.fiat_payment_id,
            fiat_reference: row.fiat_reference,
            status: row.fiat_status,
            status_message: row.fiat_status_message,
            quote: JSON.parse(row.quote),
          };
        }),
      });
    });
  });
};

const MAX_TOKENS_PER_WALLET = parseInt(process.env.MAX_TOKENS_PER_WALLET || '10', 10);

const getPaymentQuote = async (address, nrDropsToPayFor) => {
  if (!address) {
    throw 'bad input';
  }

  // Whitelist check is disabled — any wallet can buy up to MAX_TOKENS_PER_WALLET.
  if (!nrDropsToPayFor || nrDropsToPayFor < 1) {
    nrDropsToPayFor = 1;
  }
  if (nrDropsToPayFor > MAX_TOKENS_PER_WALLET) {
    nrDropsToPayFor = MAX_TOKENS_PER_WALLET;
  }
  const redisKey = `paymentQuote-${address}`;
  const quoteObjStr = await redisService.get(redisKey);
  if (quoteObjStr) {
    const quote = JSON.parse(quoteObjStr);
    // getLogger().verbose(quote);
    if (quote.nr_drops_to_pay_for === nrDropsToPayFor) {
      return quote;
    }
    getLogger().verbose('re-generating the quote ...');
  }
  const contracts = getArtDropContracts();
  const paymentAdapterQuote = await onChainService.getPaymentAdapterQuote(
    contracts.paymentAdapter,
    '0x0000000000000000000000000000000000000000',
    nrDropsToPayFor,
  );
  const pricePerTokenETH = parseFloat(paymentAdapterQuote.per_token_eth);
  const exchangeFeeETH = parseFloat(paymentAdapterQuote.exchange_fee_eth);
  const exchangeFeeMicroUSD = parseFloat(paymentAdapterQuote.exchange_fee_musd);
  const serviceFeeETH = 0;
  const quote = {
    whitelisted_nr_tokens: MAX_TOKENS_PER_WALLET,
    nr_drops_to_pay_for: nrDropsToPayFor,
    generated_at: now(),
    fiat_currency: 'EUR',
    crypto_currency: process.env.NETWORK === 'sepolia' ? 'Sepolia ETH' : 'ETH',
    crypto_price_per_drop: pricePerTokenETH.toFixed(5),
    fiat_price_per_drop: FIAT_PRICE_PER_TOKEN,
    fiat: {
      total_price_in_crypto: +(
        nrDropsToPayFor * pricePerTokenETH
      ).toFixed(5),
      total_price_in_fiat: +(
        nrDropsToPayFor * FIAT_PRICE_PER_TOKEN
      ).toFixed(2),
    },
    crypto: {
      service_fee_in_crypto: serviceFeeETH,
      service_fee_in_fiat: FIAT_SERVICE_FEE,
      exchange_fee_per_crypto_unit: exchangeFeeETH.toFixed(5),
      crypto_to_fiat_ex_rate: 0,
      total_price_in_crypto: +(
        nrDropsToPayFor * pricePerTokenETH +
        serviceFeeETH +
        exchangeFeeETH
      ).toFixed(5),
      total_price_in_fiat: +(nrDropsToPayFor * FIAT_PRICE_PER_TOKEN +
        FIAT_SERVICE_FEE + (exchangeFeeMicroUSD / 10**6)).toFixed(5),
    },
    valid_until_secs: QUOTES_VALID_WITHIN_SECONDS, // seconds
  };
  getLogger().verbose(quote);
  await redisService.setAndTouch(
    redisKey,
    JSON.stringify(quote),
    QUOTES_VALID_WITHIN_SECONDS
  );
  getLogger().verbose('stored in redis');
  return quote;
};

const payFiat = (
  token,
  address,
  paymentMethodId,
  paymentMethod,
  details,
  firstName,
  lastName,
  referralCode,
  rrAgreed,
) => {
  return new Promise(async (resolve) => {
    try {
      if (referralCode && referralCode.length < 9) {
        resolve({
          status: 401,
          error: 'invalid referral code',
        });
        return;
      }
      const redisKey = `paymentQuote-${address}`;
      const quoteObjStr = await redisService.get(redisKey);
      if (!quoteObjStr) {
        resolve({
          error: 'quote is expired',
        });
        return;
      }
      const quote = JSON.parse(quoteObjStr);
      getLogger().verbose(quote);
      const orderId = generateOrderId(9);
      getLogger().info(`order id is ${orderId}`);

      let result;
      await dbService.tx(async (client) => {
        const profile = await skepticService.getProfile(token);
        if (!profile) {
          resolve({
            status: 401,
            error: 'profile not found',
          });
          return;
        }
        if (!profile.email) {
          resolve({
            status: 401,
            error: 'email is not set',
          });
          return;
        }
        if (referralCode && referralCode.length > 0
          && profile.project_settings.referral_code === referralCode) {
          resolve({
            status: 401,
            error: 'self referral is prohibited',
          });
          return;
        }
        details.firstName = firstName;
        details.lastName = lastName;
        details.email = profile.email;
        details.referralCode = referralCode && referralCode.length > 0 ? referralCode : '-';
        details.rrAgreed = rrAgreed ? 'yes' : 'no';
        const customer = await unzerService.createCustomer(
          firstName,
          lastName,
          profile.email,
        );
        const returnToken = getRandomString(32);
        await redisService.setAndTouch(
          `paymentReturn-${returnToken}`,
          token,
          3600, // 1 hour
        );
        result = await unzerService.charge(
          quote.fiat.total_price_in_fiat,
          'EUR',
          orderId,
          paymentMethodId,
          customer.id,
          returnToken
        );
        details.method = paymentMethod;
        // console.log(result);
        const nowTs = now();
        await client.query(
          `INSERT INTO payments (
            order_id,
            wallet_address,
            chain,
            type,
            quote,
            fiat_payment_id,
            fiat_reference,
            fiat_payment_details,
            fiat_status,
            fiat_status_message,
            payment_ts,
            referral_code,
            insert_ts,
            last_update_ts
          ) VALUES (
            $1,
            $2,
            $3,
            'fiat',
            $4,
            $5,
            $6,
            $7,
            $8,
            $9,
            $10,
            $11,
            $12,
            $13
          )`,
          [
            orderId,
            address.toLowerCase(),
            process.env.CHAIN,
            quoteObjStr,
            result.id,
            result.reference,
            JSON.stringify(details),
            1, // pending
            'Transaction is pending',
            result.payment_ts,
            referralCode,
            nowTs,
            nowTs,
          ]
        );
      });
      resolve({
        redirect_url: result.redirect_url,
      });
    } catch (err) {
      resolve({
        error: err
      });
    }
  });
};

const confirmFiat = (orderId, returnToken) => {
  return new Promise(async (resolve) => {
    const returnTokenRedisKey = `paymentReturn-${returnToken}`;
    const token = await redisService.get(returnTokenRedisKey);
    if (!token) {
      resolve({
        error: 'return token is expired',
      });
      return;
    }
    await redisService.del(returnTokenRedisKey);
    const result = await unzerService.checkChargeStatus(orderId);
    const nowTs = now();
    await dbService.tx(async (client) => {
      await client.query(
        `UPDATE payments
        SET
        fiat_status = $1,
        fiat_status_message = $2,
        last_update_ts = $3
        WHERE order_id = $4`,
        [
          result.success ? 2 : 3,
          result.success ? 'Transaion was successful' : 'Transaction failed',
          nowTs,
          orderId,
        ]
      );
      const payments = await client.query(
        `
          SELECT quote,
                 fiat_payment_details as details,
                 wallet_address
          FROM payments
          WHERE order_id = $1
        `,
        [
          orderId
        ]
      );
      if (payments.rows.length > 0) {
        const payment = payments.rows[0];
        const details = JSON.parse(payment.details);
        const quote = JSON.parse(payment.quote);
        const orderAddress = await getAddressByOrderId(client, orderId);
        const address = (await skepticService.getCryptoAddressByToken(token)).address;
        await delay(500);
        if (address.toLowerCase() === orderAddress.toLowerCase()) {
          const profile = await skepticService.getProfile(token);
          if (profile && profile.email) {
            const emailValues = {
              firstName: details.firstName,
              lastName: details.lastName,
              email: details.email,
              referralCode: details.referralCode,
              date: `${result.date} GMT`,
              orderId,
              walletAddress: payment.wallet_address,
              nrTokens: quote.nr_drops_to_pay_for,
              price: `${quote.fiat.total_price_in_fiat} ${quote.fiat_currency}`,
              paymentMethod: `${details.method.toUpperCase()}${details.card ? ` - ${details.card}` : ''}${details.brand ? ` (${details.brand})` : ''}`,
              rrAgreed: details.rrAgreed === 'yes' ? 'Yes' : 'No',
            };
            try {
              if (result.success) {
                await messagingService.sendTemplatedEmail({
                  from: 'The Kiss NFT <support@thekiss.art>',
                  tos: [
                    profile.email
                  ],
                  bccs: [
                    'thekiss@belvedere.at'
                  ],
                  template: 'YourPaymentWasSuccessfullyReceivedV2',
                  data: emailValues,
                });
              } else {
                await messagingService.sendTemplatedEmail({
                  from: 'The Kiss NFT <support@thekiss.art>',
                  tos: [
                    profile.email
                  ],
                  bccs: [
                    'thekiss@belvedere.at'
                  ],
                  template: 'SomethingWentWrongWithYourPayment',
                  data: emailValues,
                });
              }
            } catch (err) {
              getLogger().error(err);
            }
          } else {
            getLogger().error('no profile or email is set', profile);
          }
        } else {
          getLogger().error('order address mismatch', address, orderAddress);
        }
      } else {
        getLogger().error('payment record is not found', orderId);
      }
    });
    resolve({
      return_url: `${uiReturnBaseUrl}/?fiat_payment_success=${
        result.success ? 'true' : 'false'
      }`,
    });
  });
};

const submitCryptoTx = (token, address, txHash, referralCode) => {
  return new Promise(async (resolve, reject) => {
    const redisKey = `paymentQuote-${address}`;
    const quoteObjStr = await redisService.get(redisKey);
    if (!quoteObjStr) {
      resolve({
        error: 'quote is expired',
      });
      return;
    }
    const quote = JSON.parse(quoteObjStr);
    getLogger().verbose(quote);
    const orderId = generateOrderId(8);
    getLogger().info(`order id is ${orderId}`);
    const profile = await skepticService.getProfile(token);
    if (profile && referralCode && referralCode.length > 0
      && profile.project_settings.referral_code === referralCode) {
      getLogger().warn('self referral is prohibited');
      referralCode = '';
    }
    const nowTs = now();
    await dbService.tx(async (client) => {
      try {
        await client.query(
          `INSERT INTO payments (
              order_id,
              wallet_address,
              chain,
              type,
              quote,
              crypto_tx_hash,
              payment_ts,
              referral_code,
              insert_ts,
              last_update_ts
            ) VALUES (
              $1,
              $2,
              $3,
              'crypto',
              $4,
              $5,
              $6,
              $7,
              $8,
              $9
            )`,
          [
            orderId,
            address.toLowerCase(),
            process.env.CHAIN,
            quoteObjStr,
            txHash,
            nowTs,
            referralCode,
            nowTs,
            nowTs,
          ]
        );
        const payments = await client.query(
          `
            SELECT quote,
                   fiat_payment_details as details,
                   wallet_address
            FROM payments
            WHERE order_id = $1
          `,
          [
            orderId
          ]
        );
        if (payments.rows.length > 0) {
          const payment = payments.rows[0];
          const quote = JSON.parse(payment.quote);
          if (profile && profile.email) {
            const emailValues = {
              firstName: '-',
              lastName: '-',
              email: profile.email,
              referralCode: referralCode && referralCode.length > 0 ? referralCode : '-',
              date: new Date().toUTCString(),
              orderId,
              walletAddress: payment.wallet_address,
              nrTokens: quote.nr_drops_to_pay_for,
              price: `${quote.crypto.total_price_in_crypto} ${quote.crypto_currency}`,
              paymentMethod: 'CRYPTO',
              rrAgreed: 'Yes',
            };
            try {
              await messagingService.sendTemplatedEmail({
                from: 'The Kiss NFT <support@thekiss.art>',
                tos: [
                  profile.email
                ],
                bccs: [
                  'thekiss@belvedere.at'
                ],
                template: 'YourPaymentWasSuccessfullyReceivedV2',
                data: emailValues,
              });
            } catch (err) {
              getLogger().error(err);
            }
          } else {
            getLogger().error('no profile or email is set', profile);
          }
        } else {
          getLogger().error('payment record is not found', orderId);
        }
        resolve();
      } catch (e) {
        getLogger().error(e);
        reject(e);
      }
    });
  });
};

const startTxStatusChecker = async () => {

  // TODO(kam): remove this later!
  let firstRun = true;

  const _fn = async () => {
    // update the status of crypto transactions
    {
      getLogger().debug('[tx-status-checker] reading crypto txes ...');
      let cryptoTxes;
      await dbService.tx(async (client) => {
        let result =  await client.query(
          `
            SELECT DISTINCT
              order_id AS id,
              last_update_ts AS ts,
              fiat_status AS status,
              crypto_tx_hash AS hash
            FROM payments
            WHERE LENGTH(crypto_tx_hash) > 0 AND
                  type ilike 'crypto' AND
                  (fiat_status IS NULL OR fiat_status < 2)
          `,
          []
        );
        cryptoTxes = result.rows;
      });
      getLogger().debug('[tx-status-checker] checking crypto txes status ...');
      for (let i = 0; i < cryptoTxes.length; i++) {
        const cryptoTx = cryptoTxes[i];
        let status = -1;
        try {
          status = await onChainService.getTxStatus(cryptoTx.hash);
        } catch (e) {
          getLogger().error(`checking the status of crypto-tx ${cryptoTx.hash} (order id ${cryptoTx.id}) failed`);
        }
        if (status === -1) {
          status = 4;
        }
        try {
          if (status === 1 && ((new Date().getTime() / 1000) - cryptoTx.ts) > (3 * 24 * 3600)) {
            getLogger().warn(`crypto-tx ${cryptoTx.hash} has been pending for more than 3 days! marking it as failed.`);
            status = 3;
          }
          if (status > 1 && status != cryptoTx.status) {
            await dbService.tx(async (client) => {
              await client.query(
                `
                  UPDATE payments
                  SET fiat_status = $1
                  WHERE order_id = $2
                `,
                [
                  status,
                  cryptoTx.id
                ]
              );
            });
            getLogger().info(`status of crypto-tx '${cryptoTx.hash}' (order id '${cryptoTx.id}') is updated to ${status} from ${cryptoTx.status}`);
          }
        } catch (e) {
          getLogger().error(`updating the status of crypto-tx ${cryptoTx.hash} (order id ${cryptoTx.id}) failed`);
        }
        await new Promise((r) => setTimeout(r, 1000));
      }
      getLogger().debug('[tx-status-checker] crypto txes are done');
    }
    // update the status of fiat transactions
    {
      getLogger().debug('[tx-status-checker] reading fiat txes ...');
      let fiatTxes;
      await dbService.tx(async (client) => {
        let result =  await client.query(
          `
            SELECT DISTINCT
              order_id AS id,
              fiat_status AS status,
              last_update_ts AS ts
            FROM payments
            WHERE type ilike 'fiat' AND
                  (fiat_status IS NULL OR fiat_status = 1${firstRun ? ' OR fiat_status = 3' : ''})
          `,
          []
        );
        fiatTxes = result.rows;
      });
      getLogger().debug('[tx-status-checker] checking fiat txes status ...');
      for (let i = 0; i < fiatTxes.length; i++) {
        const fiatTx = fiatTxes[i];
        let status = -1;
        try {
          const result = await unzerService.checkChargeStatus(fiatTx.id);
          status = result.status;
        } catch (e) {
          getLogger().error(`checking the status of fiat-tx ${fiatTx.id} failed`);
        }
        if (status === -1) {
          status = 4;
        }
        try {
          if (status === 1 && ((new Date().getTime() / 1000) - fiatTx.ts) > (3 * 24 * 3600)) {
            getLogger().warn(`fiat-tx ${fiatTx.id} has been pending for more than 3 days! marking it as failed.`);
            status = 3;
          }
          if (status > 1 && status != fiatTx.status) {
            await dbService.tx(async (client) => {
              await client.query(
                `
                  UPDATE payments
                  SET fiat_status = $1
                  WHERE order_id = $2
                `,
                [
                  status,
                  fiatTx.id
                ]
              );
            });
            getLogger().info(`status of fiat-tx (order id '${fiatTx.id}') is updated to ${status} from ${fiatTx.status}`);
          }
        } catch (e) {
          getLogger().error(`updating the status of fiat-tx ${fiatTx.id} failed`);
        }
        await new Promise((r) => setTimeout(r, 1000));
      }
      getLogger().debug('[tx-status-checker] fiat txes are done');
    }

    firstRun = false;

    setTimeout(_fn, 15 * 60 * 1000); // call every 15 minutes
    // setTimeout(_fn, 20 * 1000);
  };

  setTimeout(_fn, 10 * 1000); // start 10 seconds after the first call
  getLogger().info('tx-status-checker routine is started');
};

const paymentService = {
  init,
  getPaymentHistory,
  getPaymentQuote,
  payFiat,
  confirmFiat,
  submitCryptoTx,
  startTxStatusChecker,
};

module.exports = paymentService;
