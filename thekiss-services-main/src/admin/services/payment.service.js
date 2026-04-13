const db = require('../../services/db.service');
const NodeCache = require( 'node-cache' );
const statisticsService = require('../../services/statistics.service');
const skepticService = require('../../services/skeptic.service');
const { getLogger } = require('../../services/logger.service');

const ONE_HOUR_IN_SEC = 1 * 60 * 60;

const paymentsCache = new NodeCache( { stdTTL: ONE_HOUR_IN_SEC, checkperiod: 0 } );

const getCachedPayments = async (query = {}) => {
  const queryArray = Object.values(query).sort();
  queryArray.unshift('Payments');
  const uniqueQueryKey = queryArray.join(',');

  if (!paymentsCache.has(uniqueQueryKey)) {
    const payments = await getPayments(query);
    paymentsCache.set(uniqueQueryKey, payments.results);
  }

  return paymentsCache.get(uniqueQueryKey);
};

const getPayments = async ({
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
  pageNumber,
  pageLimit,
}) =>
  new Promise((resolve, reject) => {
    const selectClause = 'SELECT *, COUNT(*) OVER() AS full_count';
    const fromClause = 'FROM payments';
    let whereClause = '';
    if (paymentTsFrom) {
      whereClause += `payment_ts >= ${paymentTsFrom}`;
    }
    if (paymentTsTo) {
      whereClause += `${whereClause.length > 0 ? 'AND' : ''} payment_ts <= ${paymentTsTo}`;
    }
    if (referralCode) {
      if (referralCode === '*') {
        whereClause += `${whereClause.length > 0 ? 'AND' : ''} LENGTH(referral_code) > 0`;
      } else {
        whereClause +=
          `${whereClause.length > 0 ? 'AND' : ''} referral_code ILIKE '%${referralCode}%'`;
      }
    }
    if (type) {
      whereClause += `${whereClause.length > 0 ? 'AND' : ''} type ILIKE '%${type}%'`;
    }
    if (fiatStatus !== undefined) {
      whereClause += `${whereClause.length > 0 ? 'AND' : ''} fiat_status = ${fiatStatus}`;
    }
    if (orderId) {
      whereClause += `${whereClause.length > 0 ? 'AND' : ''} order_id ILIKE '%${orderId}%'`;
    }
    if (whereClause.length > 0) {
      whereClause = `WHERE ${whereClause}`;
    }
    let orderByClause = 'ORDER BY';
    if (!sortField) {
      orderByClause += ' payment_ts DESC';
    } else {
      orderByClause += ` ${sortField} ${sortType ? sortType : 'DESC'}`;
    }
    /*let limitOffsetClause = '';
    if (pageNumber !== undefined && pageLimit !== undefined) {
      limitOffsetClause = `LIMIT ${pageLimit} OFFSET ${pageNumber * pageLimit}`;
    }*/

    const finalQuery =
      `
        ${selectClause}
        ${fromClause}
        ${whereClause}
        ${orderByClause}
      `;

    // getLogger().info(finalQuery);

    // this call populates profiles-email-map's cache
    skepticService.getReportOfAllProfiles().then(() => {
      const emailsMap = skepticService.profilesCache.get(skepticService.PROFILES_EMAILS_MAP_CACHE_KEY);
      db.tx(async (client) => {
        try {
          // calculate gas-fee per fiat sale
          let gasFeePerFiatSale = 0;
          try {
            const result2 =
              await client.query(
                `
                  SELECT count(*) AS full_count
                  FROM payments
                  WHERE fiat_status = 2 AND type = 'fiat'
                `,
                []
              );
            const onChainPayments =
              await statisticsService.getOnChainPaymentsSummary({});
            const nrOfFiatSales = result2.rows[0].full_count;
            gasFeePerFiatSale =
              parseFloat(onChainPayments.revealGasCost) / parseInt(nrOfFiatSales);
          } catch (e) {
            getLogger().warn(e);
          }
          let result =
            await client.query(
              finalQuery,
              []
            );
          let finalResults = result?.rows.filter((row) => {
            if (email || walletAddress) {
              if (email) {
                const rowEmail = emailsMap[row.wallet_address.toLowerCase()];
                if (rowEmail.toLowerCase().includes(email.toLowerCase())) {
                  return true;
                }
              }
              if (walletAddress) {
                if (row.wallet_address?.toLowerCase().includes(walletAddress.toLowerCase())) {
                  return true;
                }
              }
              return false;
            }
            return true;
          }).map((row) => {
            let nr_tokens = 0;
            let price = 0;
            try {
              const q = JSON.parse(row.quote);
              nr_tokens = q.nr_drops_to_pay_for;
              if (row.type === 'fiat') {
                price = q.total_price_in_fiat;
                if (!price) {
                  price = q.fiat.total_price_in_fiat;
                }
              } else {
                price = q.total_price_in_crypto;
                if (!price) {
                  price = q.crypto.total_price_in_crypto;
                }
              }
            /* eslint-disable no-empty */
            } catch(e) {}
            /* eslint-enable no-empty */
            let method = '';
            let rrAgreed = '';
            try {
              const d = JSON.parse(row.fiat_payment_details);
              method = d.method.toLowerCase();
              rrAgreed = d.rrAgreed;
            /* eslint-disable no-empty */
            } catch (e) {}
            /* eslint-enable no-empty */
            return {
              ...row,
              nr_tokens,
              method,
              rr_agreed: rrAgreed,
              price,
              email: emailsMap[row.wallet_address.toLowerCase()],
              gas_cost: row.type === 'fiat' ? gasFeePerFiatSale : 0,
            };
          });
          const totalCount = finalResults.length;
          if (pageNumber !== undefined && pageLimit !== undefined) {
            finalResults = finalResults.slice(pageNumber * pageLimit, (pageNumber + 1) * pageLimit);
          }
          resolve({
            results: finalResults,
            rowCount: totalCount,
          });
        } catch (err) {
          console.log(err);
          reject(err);
        }
      });
    });
  });

const updateMintTx = async (orderId, txHash) => {
  return new Promise((resolve, reject) => {
    const nowTs = Math.round(Date.now() / 1000);
    db.tx(async (client) => {
      try {
        await client.query(
          `
            UPDATE payments SET
              mint_tx = $1,
              last_update_ts = $2
            WHERE order_id = $3;
          `,
          [
            txHash,
            nowTs,
            orderId,
          ]);
        resolve();
      } catch (err) {
        reject(err);
      }
    });
  });
};


module.exports = {
  getPayments,
  getCachedPayments,
  updateMintTx,
};
