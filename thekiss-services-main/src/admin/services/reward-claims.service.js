const db = require('../../services/db.service');
const skepticService = require('../../services/skeptic.service');
const { getLogger } = require('../../services/logger.service');

const getRewardClaims = async ({
  insertTsFrom,
  insertTsTo,
  rewardCode,
  walletAddress,
  statusStr,
  logStr,
  sortField,
  sortType,
  pageNumber,
  pageLimit,
}) =>
  new Promise((resolve, reject) => {
    const selectClause = 'SELECT *, COUNT(*) OVER() AS full_count';
    const fromClause = 'FROM reward_claims';
    let whereClause = '';
    if (insertTsFrom) {
      whereClause += `insert_ts >= ${insertTsFrom}`;
    }
    if (insertTsTo) {
      whereClause += `${whereClause.length > 0 ? 'AND' : ''} insert_ts <= ${insertTsTo}`;
    }
    if (rewardCode) {
      whereClause +=
        `${whereClause.length > 0 ? 'AND' : ''} reward_code ILIKE '%${rewardCode}%'`;
    }
    if (walletAddress) {
      whereClause +=
        `${whereClause.length > 0 ? 'AND' : ''} wallet_address ILIKE '%${walletAddress}%'`;
    }
    if (statusStr) {
      whereClause += `${whereClause.length > 0 ? 'AND' : ''} status ILIKE '%${statusStr}%'`;
    }
    if (logStr) {
      whereClause +=
        `${whereClause.length > 0 ? 'AND' : ''} ARRAY_TO_STRING(logs, '$$$') ILIKE '%${logStr}%'`;
    }
    if (whereClause.length > 0) {
      whereClause = `WHERE ${whereClause}`;
    }
    let orderByClause = 'ORDER BY';
    if (!sortField) {
      orderByClause += ' insert_ts DESC';
    } else {
      orderByClause += ` ${sortField} ${sortType ? sortType : 'DESC'}`;
    }
    let limitOffsetClause = '';
    if (pageNumber !== undefined && pageLimit !== undefined) {
      limitOffsetClause = `LIMIT ${pageLimit} OFFSET ${pageNumber * pageLimit}`;
    }

    db.tx(async (client) => {
      try {
        const result =
          await client.query(
            `
              ${selectClause}
              ${fromClause}
              ${whereClause}
              ${orderByClause}
              ${limitOffsetClause}
            `,
            []
          );
        const totalCount = result?.rows?.[0]?.full_count
          ? Number(result?.rows?.[0]?.full_count)
          : 0;
        for (let i = 0; i < result?.rows?.length; i++) {
          const row = result.rows[i];
          row.address = 'No address';
          try {
            row.address = await skepticService.getAddressById(row.postal_address_id);
          } catch (e) {
            getLogger().warn(e);
          }
        }
        resolve({
          results: result?.rows,
          total_count: totalCount
        });
      } catch (err) {
        console.log(err);
        reject(err);
      }
    });
  });


module.exports = {
  getRewardClaims,
};
