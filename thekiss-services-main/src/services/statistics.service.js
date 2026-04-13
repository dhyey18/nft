const fs = require('fs');
const abiDecoder = require('abi-decoder');
const dbService = require('./db.service');
const redisService = require('./redis.service');
const onchainService = require('./onchain.service');
const skepticService = require('./skeptic.service');
const quoteService = require('./quote.service');
const { getLogger } = require('./logger.service');

const init = async () => {
  const arteQArtDropABIStr = fs.readFileSync('./arteQArtDrop.json');
  const arteQArtDropABI = JSON.parse(arteQArtDropABIStr).abi;
  abiDecoder.addABI(arteQArtDropABI);
  getLogger().info('arteQArtDrop ABI is loaded');
};

const countCandidates = () => {
  return new Promise((resolve) => {
    dbService.tx(async (client) => {
      let result = await client.query(
        'SELECT COUNT(*) AS count FROM candidates'
      );
      resolve(result.rows[0].count);
    });
  });
};

const nrDrops = () => {
  return new Promise((resolve) => {
    dbService.tx(async (client) => {
      let result = await client.query(
        'SELECT SUM(desired_nr_drops) AS sum FROM candidates'
      );
      resolve(result.rows[0].sum);
    });
  });
};

const arteQMaxSupply = () => {
  return 10 * 1000 * 1000 * 1000;
};

const arteQCirculatingSupply = () => {
  return 1103267085;
};

const notVerifiedEmails = () => {
  return new Promise((resolve) => {
    skepticService.getReportOfAllProfiles().then((profiles) => {
      resolve(
        profiles
          .filter((e) => !e.email_verified)
          .map((e) => {
            return {
              email: e.email,
              crypto_address: e.crypto_addresses[0].address,
              email_verified: e.email_verified,
              email_marketing_allowed: e.marketing_allowed,
            };
          })
      );
    });
  });
};

const allEmails = () => {
  return new Promise((resolve) => {
    skepticService.getReportOfAllProfiles().then((profiles) => {
      resolve(profiles.map((e) => {
        return {
          email: e.email,
          crypto_address: e.crypto_addresses[0].address,
          email_verified: e.email_verified,
          email_marketing_allowed: e.marketing_allowed,
        };
      }));
    });
  });
};

const getPayments = () => {
  return new Promise((resolve) => {
    dbService.tx(async (client) => {
      let result = await client.query(`
        SELECT
          order_id,
          wallet_address,
          chain,
          type,
          crypto_tx_hash,
          fiat_payment_details,
          fiat_status_message,
          payment_ts
        FROM payments
      `);
      resolve(result.rows);
    });
  });
};

const getPayments2 = ({ startTs, endTs, useInsertTime }) => {
  if (!startTs) {
    startTs = 0;
  }
  if (!endTs) {
    endTs = Number.MAX_SAFE_INTEGER;
    // getLogger().verbose('used MAX_SAFE_INTEGER for end timestamp');
  }
  let tsField = 'payment_ts';
  if (useInsertTime) {
    tsField = 'insert_ts';
  }
  return new Promise(async (resolve) => {
    // update the status of crypto transactions
    {
      let txHashRows;
      await dbService.tx(async (client) => {
        let result =  await client.query(
          `
            SELECT DISTINCT
              order_id AS id,
              crypto_tx_hash AS hash
            FROM payments
            WHERE ${tsField} >= $1 AND ${tsField} <= $2 AND
                  LENGTH(crypto_tx_hash) > 0 AND
                  (fiat_status IS NULL OR fiat_status < 2)
          `,
          [
            startTs,
            endTs
          ]
        );
        txHashRows = result.rows;
      });
      for (let i = 0; i < txHashRows.length; i++) {
        const txHashRow = txHashRows[i];
        const status = await onchainService.getTxStatus(txHashRow.hash);
        if (status > 1) {
          await dbService.tx(async (client) => {
            await client.query(
              `
                UPDATE payments
                SET fiat_status = $1
                WHERE order_id = $2
              `,
              [
                status,
                txHashRow.id
              ]
            );
          });
          getLogger().info(`update the status of tx '${txHashRow.hash}' (order id '${txHashRow.id}') to ${status}`);
        }
      }
    }
    let rows;
    await dbService.tx(async (client) => {
      let result = await client.query(
        `
          SELECT
            order_id,
            wallet_address,
            chain,
            type,
            quote,
            crypto_tx_hash,
            fiat_status as status,
            fiat_payment_details,
            fiat_status_message,
            payment_ts,
            insert_ts
          FROM payments
          WHERE ${tsField} >= $1 AND ${tsField} <= $2
        `,
        [
          startTs,
          endTs
        ]
      );
      rows = result.rows;
    });

    const result = {
      successful: {
        nrTokens: 0,
        nrTransactions: 0,
        crypto: {
          nrTokens: 0,
          nrTransactions: 0,
          sumETH: 0,
        },
        fiat: {
          nrTokens: 0,
          nrTransactions: 0,
          sumEuro: 0,
        },
        unknown: {
          nrTokens: 0,
          nrTransactions: 0,
        },
      },
      pending: {
        nrTokens: 0,
        nrTransactions: 0,
        crypto: {
          nrTokens: 0,
          nrTransactions: 0,
          sumETH: 0,
        },
        fiat: {
          nrTokens: 0,
          nrTransactions: 0,
          sumEuro: 0,
        },
        unknown: {
          nrTokens: 0,
          nrTransactions: 0,
        },
      },
      failed: {
        nrTokens: 0,
        nrTransactions: 0,
        crypto: {
          nrTokens: 0,
          nrTransactions: 0,
          sumETH: 0,
        },
        fiat: {
          nrTokens: 0,
          nrTransactions: 0,
          sumEuro: 0,
        },
        unknown: {
          nrTokens: 0,
          nrTransactions: 0,
        },
      },
      unknown: {
        nrTokens: 0,
        nrTransactions: 0,
        crypto: {
          nrTokens: 0,
          nrTransactions: 0,
          sumETH: 0,
        },
        fiat: {
          nrTokens: 0,
          nrTransactions: 0,
          sumEuro: 0,
        },
        unknown: {
          nrTokens: 0,
          nrTransactions: 0,
        },
      },
      total: {
        nrTokens: 0,
        nrTransactions: 0,
        crypto: {
          nrTokens: 0,
          nrTransactions: 0,
          sumETH: 0,
        },
        fiat: {
          nrTokens: 0,
          nrTransactions: 0,
          sumEuro: 0,
        },
        unknown: {
          nrTokens: 0,
          nrTransactions: 0,
        },
      },
    };
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      row.status = parseInt(row.status);
      const quote = JSON.parse(row.quote);
      if (quote[row.type]) {
        quote.total_price_in_crypto = parseFloat(quote[row.type].total_price_in_crypto);
        quote.total_price_in_fiat = parseInt(quote[row.type].total_price_in_fiat);
      } else {
        quote.total_price_in_crypto = parseFloat(quote.total_price_in_crypto);
        quote.total_price_in_fiat = parseInt(quote.total_price_in_fiat);
      }
      quote.nr_drops_to_pay_for = parseInt(quote.nr_drops_to_pay_for);

      result.total.nrTokens += parseInt(quote.nr_drops_to_pay_for);
      result.total.nrTransactions += 1;

      if (row.type === 'fiat') {
        result.total.fiat.nrTokens += quote.nr_drops_to_pay_for;
        result.total.fiat.nrTransactions += 1;
        result.total.fiat.sumEuro += quote.total_price_in_fiat;
        if (row.status === 1) {
          result.pending.nrTokens += quote.nr_drops_to_pay_for;
          result.pending.nrTransactions += 1;
          result.pending.fiat.nrTokens += quote.nr_drops_to_pay_for;
          result.pending.fiat.nrTransactions += 1;
          result.pending.fiat.sumEuro += quote.total_price_in_fiat;
        } else if (row.status === 2) {
          result.successful.nrTokens += quote.nr_drops_to_pay_for;
          result.successful.nrTransactions += 1;
          result.successful.fiat.nrTokens += quote.nr_drops_to_pay_for;
          result.successful.fiat.nrTransactions += 1;
          result.successful.fiat.sumEuro += quote.total_price_in_fiat;
        } else if (row.status === 3) {
          result.failed.nrTokens += quote.nr_drops_to_pay_for;
          result.failed.nrTransactions += 1;
          result.failed.fiat.nrTokens += quote.nr_drops_to_pay_for;
          result.failed.fiat.nrTransactions += 1;
          result.failed.fiat.sumEuro += quote.total_price_in_fiat;
        } else {
          result.unknown.nrTokens += quote.nr_drops_to_pay_for;
          result.unknown.nrTransactions += 1;
          result.unknown.fiat.nrTransactions += 1;
          result.unknown.fiat.nrTokens += quote.nr_drops_to_pay_for;
          result.unknown.fiat.sumEuro += quote.total_price_in_fiat;
        }
      } else if (row.type === 'crypto') {
        result.total.crypto.nrTokens += quote.nr_drops_to_pay_for;
        result.total.crypto.nrTransactions += 1;
        result.total.crypto.sumETH += quote.total_price_in_crypto;
        if (row.status === 1) {
          result.pending.nrTokens += quote.nr_drops_to_pay_for;
          result.pending.nrTransactions += 1;
          result.pending.crypto.nrTokens += quote.nr_drops_to_pay_for;
          result.pending.crypto.nrTransactions += 1;
          result.pending.crypto.sumETH += quote.total_price_in_crypto;
        } else if (row.status === 2) {
          result.successful.nrTokens += quote.nr_drops_to_pay_for;
          result.successful.nrTransactions += 1;
          result.successful.crypto.nrTokens += quote.nr_drops_to_pay_for;
          result.successful.crypto.nrTransactions += 1;
          result.successful.crypto.sumETH += quote.total_price_in_crypto;
        } else if (row.status === 3) {
          result.failed.nrTokens += quote.nr_drops_to_pay_for;
          result.failed.nrTransactions += 1;
          result.failed.crypto.nrTokens += quote.nr_drops_to_pay_for;
          result.failed.crypto.nrTransactions += 1;
          result.failed.crypto.sumETH += quote.total_price_in_crypto;
        } else {
          result.unknown.nrTokens += quote.nr_drops_to_pay_for;
          result.unknown.nrTransactions += 1;
          result.unknown.crypto.nrTokens += quote.nr_drops_to_pay_for;
          result.unknown.crypto.nrTransactions += 1;
          result.unknown.crypto.sumETH += quote.total_price_in_crypto;
        }
      } else {
        result.total.unknown.nrTokens += quote.nr_drops_to_pay_for;
        result.total.unknown.nrTransactions += 1;
        if (row.status === 1) {
          result.pending.nrTokens += quote.nr_drops_to_pay_for;
          result.pending.nrTransactions += 1;
          result.pending.unknown.nrTokens += quote.nr_drops_to_pay_for;
          result.pending.unknown.nrTransactions += 1;
        } else if (row.status === 2) {
          result.successful.nrTokens += quote.nr_drops_to_pay_for;
          result.successful.nrTransactions += 1;
          result.successful.unknown.nrTokens += quote.nr_drops_to_pay_for;
          result.successful.unknown.nrTransactions += 1;
        } else if (row.status === 3) {
          result.failed.nrTokens += quote.nr_drops_to_pay_for;
          result.failed.nrTransactions += 1;
          result.failed.unknown.nrTokens += quote.nr_drops_to_pay_for;
          result.failed.unknown.nrTransactions += 1;
        } else {
          result.unknown.nrTokens += quote.nr_drops_to_pay_for;
          result.unknown.nrTransactions += 1;
          result.unknown.unknown.nrTokens += quote.nr_drops_to_pay_for;
          result.unknown.unknown.nrTransactions += 1;
        }
      }
    }
    resolve(result);
  });
};

const getFiatPaidWallets = () => {
  return new Promise(async (resolve) => {
    let rows;
    await dbService.tx(async (client) => {
      let result =  await client.query(
        `
          SELECT
            order_id AS id,
            wallet_address AS wallet,
            fiat_status AS status,
            quote,
            fiat_payment_details AS details
          FROM payments
          WHERE type = 'fiat' AND (fiat_status = 1 OR fiat_status = 2)
          ORDER BY insert_ts ASC
        `
      );
      rows = result.rows;
    });
    resolve(rows.map((row) => {
      const q = JSON.parse(row.quote);
      const d = JSON.parse(row.details);
      return {
        id: row.id,
        status: row.status == 1 ? 'Pending' : 'Successful',
        wallet: row.wallet.toLowerCase(),
        nrTokens: q.nr_drops_to_pay_for,
        method: d.method.toLowerCase(),
        price: q.fiat.total_price_in_fiat,
      };
    }));
  });
};

const getOnChainPaymentsSummary = async ({ startTs, endTs }) => {

  if (!startTs) {
    startTs = 0;
  }
  if (!endTs) {
    endTs = Number.MAX_SAFE_INTEGER;
    // getLogger().verbose('used MAX_SAFE_INTEGER for end timestamp');
  }

  const redisKey = `onChainPaymentsSummary-${startTs}-${endTs}`;
  const redisValue = await redisService.get(redisKey);

  if (redisValue) {
    return JSON.parse(redisValue);
  }

  const { provider, txReceipts } =
    await onchainService.getAddressTxReceipts(
      '0x54442d0a5849ac1cfedd78f892154328f2c5b238'.toLowerCase()
    );

  const { txReceipts: taskManagerTxReceipts } =
    await onchainService.getTxReceipts(
      [
        '0xc79e1c1a612ca55a6b3d8e037b4ced320dec5ea2ed4c6648f093807d6cf0863f',
        '0xeac6136d94ceaecac0415f05e9bc04239c1af420c3480c425689c01b9871fa96',
        '0xfa9395694f56090ff9ad85a9f3b0481bea047988ea465bd5a975b31ec5bdc4b6',
        '0x66773d6a1e487155344557594ed1809350917456eb93f49912d51ed2be7c9b54',
        '0xa5124fd774550fc31d3fc4d4d74b25597d004e18610711feb23e63b306c4084a', // 5
        '0xd1741847650ca9111a677e04920dd70fd95f897684ec614e5b46f9a7d8acfeb9',
        '0xef2328ff3eaff8cacb7e7e690b99fdcd829de7a15ebda1029dbcf4fbd1d096eb',
        '0xd133a4aa49580cacc2456ae28020ba5cba9d5fcea50097cde833313313ad06ed',
        '0x0306721caade7c4cae70fb785df8b59b8229718c2a128094308ceeb43577788a',
        '0xa5eec891366d32ae6f9f123051bb6ae1fb4bf3c0ce7fdc4bcbc1ffe815d7fc79', // 10
        '0x772665e569b45dea4058a4e10f66b08185bc85347027744b03fc242933a44e72',
        '0x4491ccfae7bda542567f393ab6edac3a04e7768b55805a21c80aa118b604b776',
        '0xa332cca5c22852475b7df464cffec108629d11fe84f127866c3c3a008ea64310',
        '0x8a840685d1ee39205d40ce35fa56ec6298a0e23d9944f355dd53284a0eaa2363',
        '0x68f163b45a326add8d9d9252bd2349e1a7ec0d676b4e5909ef88559095024005', // 15
        '0x47dc4d8c51f4154a81e1ae83734bec08ad958e469fbbe2f9b9a5105270b9ff7b',
        '0x0482458d7a8ec179d2da2be26c03c5803f223cd32070eb8aaeb0cf4edab22fbe',
        '0xaa517e7dace55d746c04e0edf0cb7323d5b012c623142f5439eea7aad24ded51',
        '0x6bbc992fdf90c61e3838d9c99bd751a2c320dffc055b97610874c77725017d5a',
        '0xc145f2e500716c3bc7d0085600ac8314866de3836b6682db9f83b08202496018', // 20
        '0x9dcf9468834c0143442650d11262c372010c03b0353fd13495cca3dad75f3c70',
        '0xf3928e3e043c4366bb955d51a6fb6afd15ef9484e44df4a32be8cbe54a71f1a4',
        '0xd3117e74c69dce007fdf27c76a2ddec71f5f42227368b8dc841b16a2e8bee70b',
        '0x806328e6b6329d97caf01322475d527fcd8b2a6468f4a678fbed71ca275d3378',
        '0xa9785edb9118a3548cdd567504ce0d2e01cc491a24e85f296dc49fec07a35ee2', // 25
        '0x0c2670212421e6386fde5bd2eb6bad7555db26e58deb5953d8d2c2cf589c3936',
        '0x40a8ec6456a66eae427f7d8695dc44f76243b6dff739839c1dbc6a88696a6214',
        '0x153290f2addeb47df16f66f6634f1256139173087addeaa6232518333e864e00',
        '0x85f97c15279e466b48ffcc6070cfb50b27d6c54df7547156826d147334e8b354',
        '0xadbb801d5c0fd5988b8e77ab53d53608c43978790ce725d426956de026e4fd80', // 30
        '0x4e38397a417bd587db12f97f4de155efed77f96b3ef6849ada030644056e938d',
      ]
    );

  const BN = provider.utils.BN;
  const fromWei = (bn) => parseFloat(parseFloat(provider.utils.fromWei(bn, 'ether')).toFixed(2));

  // ================================= TheKiss Contract =========================

  let nrReservedTokensByAccounts = 0;
  let nrReservedTokensForAccounts = 0;
  let nrUpdatedTokenURIs = 0;
  let nrReserveTokensTxes = 0;
  let nrReserveTokensForAccountsTxes = 0;
  let nrUpdateTokenURIsTxes = 0;
  let nrAdminTxes = 0;
  let weiPaidByBuyers = new BN(0);

  let cryptoGasCostUsedByAccountsToReserveTokens = new BN(0);
  let fiatGasCostUsedByAccountsToReserveTokens = 0;

  let cryptoGasCostUsedToReserveTokensForAccounts = new BN(0);
  let fiatGasCostUsedToReserveTokensForAccounts = 0;

  let cryptoGasCostUsedToUpdateTokenURIs = new BN(0);
  let fiatGasCostUsedToUpdateTokenURIs = 0;

  let cryptoGasCostUsedByAdminTasks = new BN(0);
  let fiatGasCostUsedByAdminTasks = 0;

  for (let txIndex = 0; txIndex < txReceipts.length; txIndex++) {
    const tx = txReceipts[txIndex].tx;
    const txReceipt = txReceipts[txIndex].txReceipt;
    if (txReceipt.status && tx.input) {
      if (tx.timeStamp >= startTs && tx.timeStamp <= endTs) {
        const { quote, hit } = await quoteService.getQuote({
          crypto: 'ethereum',
          fiat: 'eur',
          at: tx.timeStamp
        });
        if (!hit) {
          await new Promise((resolve) => setTimeout(resolve, 1500));
        }
        if (txIndex === 0) { // constructor
          nrAdminTxes += 1;
          const cryptoGasCost = new BN(tx.gasPrice).mul(new BN(tx.gasUsed));
          const fiatGasCost = parseFloat(provider.utils.fromWei(cryptoGasCost, 'ether')) * quote;
          cryptoGasCostUsedByAdminTasks = cryptoGasCostUsedByAdminTasks.add(cryptoGasCost);
          fiatGasCostUsedByAdminTasks += fiatGasCost;
        }
        const methodCall = abiDecoder.decodeMethod(tx.input);
        if (methodCall) {
          const cryptoGasCost = new BN(tx.gasPrice).mul(new BN(tx.gasUsed));
          const fiatGasCost = parseFloat(provider.utils.fromWei(cryptoGasCost, 'ether')) * quote;
          if (methodCall.name === 'reserveTokens') {
            nrReserveTokensTxes += 1;
            nrReservedTokensByAccounts += parseInt(methodCall.params[0].value);
            cryptoGasCostUsedByAccountsToReserveTokens =
              cryptoGasCostUsedByAccountsToReserveTokens.add(cryptoGasCost);
            fiatGasCostUsedByAccountsToReserveTokens += fiatGasCost;
            weiPaidByBuyers = weiPaidByBuyers.add(new BN(tx.value));
          } else if (methodCall.name === 'reserveTokensForAccounts') {
            nrReserveTokensForAccountsTxes += 1;
            nrReservedTokensForAccounts +=
              methodCall.params[1].value.reduce((acc, item) => acc + parseInt(item), 0);
            cryptoGasCostUsedToReserveTokensForAccounts =
              cryptoGasCostUsedToReserveTokensForAccounts.add(cryptoGasCost);
            fiatGasCostUsedToReserveTokensForAccounts += fiatGasCost;
          } else if (methodCall.name === 'updateTokenURIs') {
            nrUpdateTokenURIsTxes += 1;
            cryptoGasCostUsedToUpdateTokenURIs = cryptoGasCostUsedToUpdateTokenURIs.add(cryptoGasCost);
            fiatGasCostUsedToUpdateTokenURIs += fiatGasCost;
            nrUpdatedTokenURIs += methodCall.params[0].value.length;
          } else if (
            methodCall.name === 'addOperator' ||
            methodCall.name === 'preMint' ||
            methodCall.name === 'setCanReserveWithoutBeingWhitelisted' ||
            methodCall.name === 'addToWhitelistedAccounts' ||
            methodCall.name === 'advanceStage' ||
            methodCall.name === 'retreatStage' ||
            methodCall.name === 'setRoyaltyPercentage' ||
            methodCall.name === 'setRoyaltyWallet' ||
            methodCall.name === 'setPricePerToken' ||
            methodCall.name === 'transferTo'
          ) {
            nrAdminTxes += 1;
            cryptoGasCostUsedByAdminTasks = cryptoGasCostUsedByAdminTasks.add(cryptoGasCost);
            fiatGasCostUsedByAdminTasks += fiatGasCost;
          }
        }
      }
    }
  }

  // ================================= Task Manager =========================

  let cryptoGasCostUsedByTaskManager = new BN(0);
  let fiatGasCostUsedByTaskManager = 0;

  for (let txIndex = 0; txIndex < taskManagerTxReceipts.length; txIndex++) {
    const tx = taskManagerTxReceipts[txIndex].tx;
    const txReceipt = taskManagerTxReceipts[txIndex].txReceipt;
    if (txReceipt.status && tx.input) {
      if (tx.timeStamp >= startTs && tx.timeStamp <= endTs) {
        const { quote, hit } = await quoteService.getQuote({
          crypto: 'ethereum',
          fiat: 'eur',
          at: tx.timeStamp
        });
        if (!hit) {
          await new Promise((resolve) => setTimeout(resolve, 1500));
        }
        const cryptoGasCost = new BN(tx.gasPrice).mul(new BN(tx.gasUsed));
        const fiatGasCost = parseFloat(provider.utils.fromWei(cryptoGasCost, 'ether')) * quote;
        cryptoGasCostUsedByTaskManager = cryptoGasCostUsedByTaskManager.add(cryptoGasCost);
        fiatGasCostUsedByTaskManager += fiatGasCost;
      }
    }
  }

  const onChainPaymentsSummary = {

    nrReservedTokensByAccounts,
    nrReservedTokensForAccounts,
    nrReservedTokens: nrReservedTokensByAccounts + nrReservedTokensForAccounts,
    nrUpdatedTokenURIs,
    nrReserveTokensTxes,
    nrReserveTokensForAccountsTxes,
    nrUpdateTokenURIsTxes,
    nrAdminTxes,

    cryptoGasCostUsedByAccountsToReserveTokens: fromWei(cryptoGasCostUsedByAccountsToReserveTokens) + ' ETH',
    fiatGasCostUsedByAccountsToReserveTokens: Math.round(fiatGasCostUsedByAccountsToReserveTokens) + ' EUR',

    cryptoGasCostUsedToReserveTokensForAccounts: fromWei(cryptoGasCostUsedToReserveTokensForAccounts) + ' ETH',
    fiatGasCostUsedToReserveTokensForAccounts: Math.round(fiatGasCostUsedToReserveTokensForAccounts) + ' EUR',

    cryptoGasCostUsedToUpdateTokenURIs: fromWei(cryptoGasCostUsedToUpdateTokenURIs) + ' ETH',
    fiatCostUsedToUpdateTokenURIs: Math.round(fiatGasCostUsedToUpdateTokenURIs) + ' EUR',

    cryptoRevealGasCost: fromWei(
      cryptoGasCostUsedToReserveTokensForAccounts
        .add(cryptoGasCostUsedToUpdateTokenURIs)
    ) + ' ETH',
    fiatRevealGasCost: Math.round(
      fiatGasCostUsedToReserveTokensForAccounts + fiatGasCostUsedToUpdateTokenURIs
    ) + ' EUR',

    cryptoGasCostUsedByAdminTasks: fromWei(cryptoGasCostUsedByAdminTasks) + ' ETH',
    fiatGasCostUsedByAdminTasks: Math.round(fiatGasCostUsedByAdminTasks) + ' EUR',

    cryptoAdministrativeGasCost: fromWei(
      cryptoGasCostUsedToReserveTokensForAccounts
        .add(cryptoGasCostUsedToUpdateTokenURIs)
        .add(cryptoGasCostUsedByAdminTasks)
    ) + ' ETH',
    fiatAdministrativeGasCost: Math.round(
      fiatGasCostUsedToReserveTokensForAccounts +
      fiatGasCostUsedToUpdateTokenURIs +
      fiatGasCostUsedByAdminTasks
    ) + ' EUR',

    cryptoGasCostUsedByTaskManager: fromWei(cryptoGasCostUsedByTaskManager) + ' ETH',
    fiatGasCostUsedByTaskManager: Math.round(fiatGasCostUsedByTaskManager) + ' EUR',

    ethPaidByBuyers: fromWei(weiPaidByBuyers) + ' ETH',
  };

  await redisService.setAndTouch(redisKey, JSON.stringify(onChainPaymentsSummary), 15 * 60);

  return onChainPaymentsSummary;
};

const getOnChainPayments = async ({ startTs, endTs }) => {

  if (!startTs) {
    startTs = 0;
  }
  if (!endTs) {
    endTs = Number.MAX_SAFE_INTEGER;
    // getLogger().verbose('used MAX_SAFE_INTEGER for end timestamp');
  }
  const { provider, txReceipts } =
    await onchainService.getTxReceipts(
      '0x54442d0a5849ac1cfedd78f892154328f2c5b238'.toLowerCase()
    );

  const BN = provider.utils.BN;
  const fromWei = (bn) => parseFloat(parseFloat(provider.utils.fromWei(bn)).toFixed(2));

  const records = [];
  txReceipts.forEach(({ tx, txReceipt }) => {
    if (txReceipt.status && tx.input) {
      if (tx.timeStamp >= startTs && tx.timeStamp <= endTs) {
        const methodCall = abiDecoder.decodeMethod(tx.input);
        if (methodCall) {
          if (methodCall.name === 'reserveTokens') {
            records.push({
              wallet: txReceipt.from.toLowerCase(),
              txHash: tx.hash,
              payment_ts: tx.timeStamp,
              price_eth: fromWei(new BN(tx.value)),
            });
          }
        }
      }
    }
  });

  return records;
};

const getProfiles = async () => {
  return {
    name: 'kam',
    family: 'amini',
  };
};

const statisticsService = {
  init,
  countCandidates,
  nrDrops,
  getPayments,
  arteQMaxSupply,
  arteQCirculatingSupply,
  notVerifiedEmails,
  allEmails,
  getPayments2,
  getFiatPaidWallets,
  getOnChainPaymentsSummary,
  getOnChainPayments,
  getProfiles,
};

module.exports = statisticsService;
