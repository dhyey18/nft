const { thekissDB } = require('../services/tokens.service');

const { validationResult } = require('express-validator');
const { createResponse, getRandomProperty } = require('../helpers');

const tokensService = require('../services/tokens.service');
const { getLogger } = require('../services/logger.service');


const getTokenInfo = async (req, res) => {
  try {
    const tokenId = thekissDB.db.ordsMap[req.params.ordinal];
    if (!tokenId) {
      getLogger().error('token id not found: ' + tokenId);
      res.sendStatus(404);
      return;
    }
    const tokenInfo = await tokensService.getTokenInfo(tokenId);
    if (req.session?.walletAddress &&
      req.session.walletAddress.toLowerCase() === tokenInfo.owner.toLowerCase()) {
      const tile2Link = thekissDB.tiles2DB.ordToLinkMap[req.params.ordinal];
      if (tile2Link) {
        tokenInfo.tile2 = tile2Link;
      }
    }
    res.json(createResponse(true, { tokenInfo }));
  } catch (err) {
    getLogger().error(err);
    res.sendStatus(500);
  }
};

const getOrdinalsFromTokenIds = async (req, res) => {
  const tokenIds = req.params.tokenIds.split('-');
  res.json(createResponse(true, tokenIds.slice(0, 25).map((tokenId) => thekissDB.db.tokensMap[tokenId] ? thekissDB.db.tokensMap[tokenId] : 0)));
};

const getDedication = async (req, res) => {
  try {
    const tokenId = thekissDB.db.ordsMap[req.params.ordinal];
    if (!tokenId) {
      res.sendStatus(404);
      return;
    }
    const dedication = await tokensService.getDedicationByTokenId(
      req.session.walletAddress,
      tokenId,
    );
    if (dedication) {
      res.json(createResponse(true, { dedication }));
    } else {
      res.sendStatus(404);
      return;
    }
    res.json(createResponse(true, { dedication }));
  } catch (err) {
    console.log(err);
    getLogger().error(err);
    res.sendStatus(401);
  }
};

const getDedicationIfPublic = async (req, res) => {
  try {
    const tokenId = thekissDB.db.ordsMap[req.params.ordinal];
    if (!tokenId) {
      res.sendStatus(404);
      return;
    }
    const dedication = await tokensService.getDedicationByTokenId(
      null,
      tokenId,
    );
    if (dedication && dedication.is_public) {
      dedication.email = undefined;
      res.json(createResponse(true, { dedication }));
    } else {
      res.sendStatus(404);
      return;
    }
  } catch (err) {
    console.log(err);
    getLogger().error(err);
    res.sendStatus(401);
  }
};

const getRandomDedicationsIfPublic2 = async (req, res) => {
  try {
    let count = req.params?.count ?? 5;
    count = count > 10 ? 10 : count;
    count = count < 1 ? 1 : count;
    const randomDedications = await tokensService.getRandomDedications(count);
    res.json(createResponse(true, randomDedications));
  } catch (err) {
    console.log(err);
    getLogger().error(err);
    res.sendStatus(401);
  }
};

const getRandomDedicationsIfPublic = async (req, res) => {
  try {
    let count = req.params?.count ?? 5;
    count = count > 10 ? 10 : count;
    count = count < 1 ? 1 : count;
    const allTokenIds = JSON.parse(JSON.stringify(thekissDB.db.ordsMap));
    const tokens = [];
    for (let i=0; i < count; i++) {
      const rndKey = getRandomProperty(allTokenIds);
      tokens.push(tokensService.getDedicationByTokenId(null, allTokenIds[rndKey]));
      delete allTokenIds[rndKey];
    }
    const resolvedTokens = await Promise.all(tokens);
    res.json(createResponse(true, resolvedTokens));
  } catch (err) {
    console.log(err);
    getLogger().error(err);
    res.sendStatus(401);
  }
};



const setDedication = async (req, res) => {
  const {errors} = validationResult(req);
  if (!errors.length) {
    const tokenId = thekissDB.db.ordsMap[req.params.ordinal];
    if (!tokenId) {
      res.sendStatus(404);
      return;
    }
    try {
      const reference = await tokensService.setDedication(
        req.session.walletAddress,
        tokenId,
        {
          from: req.body.from,
          to: req.body.to,
          message: req.body.message,
          email: req.body.email,
          isPublic: req.body.is_public === true,
        }
      );
      res.json(createResponse(true, { reference }));
    } catch (err) {
      getLogger().error(err);
      res.sendStatus(401);
    }
  } else {
    res.status(422).json(createResponse(false, errors.map(({msg, param}) => ({key: param, message: msg})), 'Invalid input(s)'));
  }
};

const deleteDedication = async (req, res) => {
  const tokenId = thekissDB.db.ordsMap[req.params.ordinal];
  if (!tokenId) {
    res.sendStatus(404);
    return;
  }
  await tokensService.deleteDedication(
    req.session.walletAddress,
    tokenId,
  );
  res.json(createResponse(true, {}));
};

const tokensController = {
  getTokenInfo,
  setDedication,
  getDedication,
  deleteDedication,
  getDedicationIfPublic,
  getOrdinalsFromTokenIds,
  getRandomDedicationsIfPublic,
  getRandomDedicationsIfPublic2,
};

module.exports = tokensController;
