const { getLogger } = require('./logger.service');
const dbService = require('./db.service');
const onChainService = require('./onchain.service');
const tokensService = require('./tokens.service');

const init = async () => {
  getLogger().info('ticket service initialized');
};

const getMyCode = async (token, address) => {
  return new Promise((resolve, reject) => {
    dbService.tx(async (client) => {
      const contracts = tokensService.getArtDropContracts();
      let myTicketVouchers = await client.query(
        `
          SELECT * FROM ticket_vouchers
          WHERE owner_address = $1
        `,
        [
          address.toLowerCase()
        ]
      );
      if (myTicketVouchers.rows.length > 0) {
        resolve(myTicketVouchers.rows[0]);
        return;
      }
      const balance = await onChainService.balanceOf(contracts.artDrop, address);
      if (balance == 0) {
        resolve();
        return;
      }
      let availableTicketVouchers = await client.query(
        `
          SELECT * FROM ticket_vouchers
          WHERE owner_address = 'FREE' AND
                redeemed = FALSE AND
                disabled = FALSE
          ORDER BY insert_ts ASC
          LIMIT 1;
        `,
        []
      );
      if (availableTicketVouchers.rows.length === 0) {
        reject({ status: 500, message: 'no ticket voucher available' });
        return;
      }
      const ticketVoucher = availableTicketVouchers.rows[0];
      const nowTs = Math.round(Date.now() / 1000);
      await client.query(
        `
          UPDATE ticket_vouchers
          SET
          owner_address = $1,
          last_update_ts = $2
          WHERE code = $3
        `,
        [
          address.toLowerCase(),
          nowTs,
          ticketVoucher.code,
        ]
      );
      resolve(ticketVoucher);
    });
  });
};

exports.init = init;
exports.getMyCode = getMyCode;
