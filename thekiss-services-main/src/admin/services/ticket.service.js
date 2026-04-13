const db = require('../../services/db.service');

const getTickets = async ({
  code,
  expireTs,
  disabled,
  redeemed,
  sortType,
  sortField,
  pageLimit,
  pageNumber,
  validTsFrom,
  ownerAddress,
}) =>
  new Promise((resolve, reject) => {
    const selectClause = 'SELECT *, COUNT(*) OVER() AS full_count';
    const fromClause = 'FROM ticket_vouchers';
    let whereClause = '';
    if (validTsFrom) {
      whereClause += `valid_from_ts >= ${validTsFrom}`;
    }
    if (typeof expireTs !== 'undefined') {
      whereClause += `${whereClause.length > 0 ? 'AND' : ''} expire_ts <= ${expireTs}`;
    }
    if (ownerAddress) {
      whereClause += `${whereClause.length > 0 ? 'AND' : ''} owner_address ILIKE '%${ownerAddress}%'`;
    }
    if (code) {
      whereClause += `${whereClause.length > 0 ? 'AND' : ''} code ILIKE '%${code}%'`;
    }
    if (typeof disabled !== 'undefined') {
      whereClause += `${whereClause.length > 0 ? 'AND' : ''} disabled = ${disabled}`;
    }
    if (typeof redeemed !== 'undefined') {
      whereClause += `${whereClause.length > 0 ? 'AND' : ''} redeemed = ${redeemed}`;
    }
    if (whereClause.length > 0) {
      whereClause = `WHERE ${whereClause}`;
    }
    let orderByClause = 'ORDER BY';
    if (!sortField) {
      orderByClause += ' valid_from_ts DESC';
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
        resolve({
          results: result?.rows,
          rowCount: totalCount
        });
      } catch (err) {
        console.log(err);
        reject(err);
      }
    });
  });

const ticketServices = {
  getTickets
};

module.exports = ticketServices;
