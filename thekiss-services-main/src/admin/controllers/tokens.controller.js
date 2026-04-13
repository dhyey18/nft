const { createResponse } = require('../../helpers');
const tokensService = require('../services/tokens.service');
const skepticService = require('../../services/skeptic.service');

const getTokens = async (req, res) => {
  const results = await tokensService.getTokens();
  if (!results) {
    res.sendStatus(500);
    return;
  }
  let processedResults = results.sort((a, b) =>
    parseInt(a.token_id) > parseInt(b.token_id) ? 1 : -1);
  if (req.query?.owner_of) {
    processedResults = processedResults.filter((token) =>
      token.owner_of.toLowerCase().includes(
        req.query.owner_of.toLowerCase())
    );
  }
  if (req.query?.token_id) {
    processedResults = processedResults.filter((token) =>
      token.token_id.toLowerCase().includes(
        req.query.token_id.toLowerCase())
    );
  }
  if (req.query?.ordinal) {
    processedResults = processedResults.filter((token) => {
      if (!token.metadata) {
        return false;
      }
      try {
        const md = JSON.parse(token.metadata);
        return md.id?.toString().toLowerCase().includes(req.query.ordinal.toLowerCase());
      } catch (e) {
        return false;
      }
    });
  }
  if (req.query?.email) {
    processedResults = processedResults.filter((row) =>
      row.email?.toLowerCase().includes(req.query.email.toLowerCase())
    );
  }
  if (req.query?.export) {
    if (req.query.export === 'csv') {
      res.statusCode = 200;
      res.attachment(`thekiss-tokens-${new Date().toISOString()}.csv`);
      res.setHeader('Content-Type', 'text/csv');
      res.write('"#","Token ID","Owner","Email"\r\n');
      let ctr = 1;
      processedResults.forEach((row) => {
        res.write(
          `"${ctr}","${row.token_id}","${row.owner_of}","${row.email ?? ''}"\r\n`);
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

const syncToken = async (req, resp) => {
  const tokenId = req?.params?.tokenId;
  if (typeof tokenId === 'undefined') {
    resp.sendStatus(400);
    return;
  }
  try {
    const emailsMap =
      skepticService.profilesCache.get(skepticService.PROFILES_EMAILS_MAP_CACHE_KEY);
    await tokensService.syncToken(tokenId, emailsMap, 1);
    resp.sendStatus(200);
  } catch (e) {
    console.error('error when syncing token', e);
  }
};

module.exports = {
  getTokens,
  syncToken,
};
