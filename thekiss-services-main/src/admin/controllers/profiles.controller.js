const { createResponse } = require('../../helpers');
const profilesService = require('../services/profiles.service');

const getProfiles = async (req, res) => {
  const results = await profilesService.getProfiles();
  if (!results) {
    res.sendStatus(500);
    return;
  }
  let processedResults = results;
  if (req.query?.crypto_addresses) {
    processedResults = processedResults.filter((row) =>
      row.crypto_addresses[0].address.toLowerCase().includes(
        req.query.crypto_addresses.toLowerCase())
    );
  }
  if (req.query?.email) {
    processedResults = processedResults.filter((row) =>
      row.email.toLowerCase().includes(req.query.email.toLowerCase())
    );
  }
  if (req.query?.marketing_allowed !== undefined &&
      req.query.marketing_allowed.length > 0) {
    processedResults = processedResults.filter((row) =>
      row.marketing_allowed === (req.query.marketing_allowed === 'true')
    );
  }
  if (req.query?.email_verified) {
    processedResults = processedResults.filter((row) =>
      row.email_verified?.toString().toLowerCase().includes(
        req.query.email_verified.toLowerCase())
    );
  }
  if (req.query?.export) {
    if (req.query.export === 'csv') {
      res.statusCode = 200;
      res.attachment(`thekiss-emails-${new Date().toISOString()}.csv`);
      res.setHeader('Content-Type', 'text/csv');
      res.write('"#","Wallet Address","Email","Email Marketing Allowed","Verified"\r\n');
      let ctr = 1;
      processedResults.forEach((row) => {
        res.write(
          `"${ctr}","${row.crypto_addresses[0].address}","${row.email}","${row.marketing_allowed}","${row.email_verified}"\r\n`);
        ctr += 1;
      });
      res.end();
    } else {
      res.sendStatus(400);
    }
  } else {
    let resultPage = processedResults;
    const pageNumber = req.query?.page_number;
    const pageLimit = req.query?.page_limit;
    if (Number(pageNumber) >= 0 && Number(pageLimit) > 0) {
      resultPage = processedResults
        .slice(Number(pageNumber) * Number(pageLimit),
          (Number(pageNumber) + 1) * Number(pageLimit));
    }
    res.json(createResponse(true, {
      results: resultPage,
      total_rows: processedResults.length,
    }));
  }
};

module.exports = {
  getProfiles,
};
