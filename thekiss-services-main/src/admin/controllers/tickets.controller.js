const { createResponse } = require('../../helpers');
const ticketServices = require('../services/ticket.service');

const getTickets = async (req, resp) => {
  const validTsFrom = req.query?.['valid_from_ts^'];
  const code = req.query?.code;
  const expireTs = req.query?.['expire_ts$'];
  const ownerAddress = req.query?.owner_address;
  const disabled = req.query?.disabled;
  const redeemed = req.query?.redeemed;
  const sortField = req.query?.sort_field;
  const sortType = req.query?.sort_type;
  const { results, rowCount } = await ticketServices.getTickets({
    code,
    expireTs,
    disabled,
    redeemed,
    sortType,
    sortField,
    validTsFrom,
    ownerAddress,
    pageLimit: req.query?.page_limit,
    pageNumber: req.query?.page_number,
  });
  if (req.query?.export) {
    if (req.query.export === 'csv') {
      resp.statusCode = 200;
      resp.attachment(`thekiss-tickets${validTsFrom ? `-from_${new Date(parseInt(validTsFrom)).toUTCString()}` : ''}${expireTs ? `-to_${new Date(parseInt(expireTs)).toUTCString()}` : ''}-generated_at_${new Date().toUTCString()}.csv`);
      resp.setHeader('Content-Type', 'text/csv');
      resp.write('"#","Code","Owner Address","Valid From","Expire On","Redeemed","Disabled","Remarks"\r\n');
      let ctr = 1;
      results.forEach((row) => {
        resp.write(
          `"${ctr}","${row.code}","${row.owner_address}","${new Date(parseInt(row.valid_from_ts)).toUTCString()}","${new Date(parseInt(row.expire_ts)).toUTCString()}","${row.redeemed}","${row.disabled}","${row.remarks}"\r\n`);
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

const ticketController = {
  getTickets,
};

module.exports = ticketController;
