const rewardClaimsService = require('../services/reward-claims.service');
const { createResponse } = require('../../helpers');

const getAllRewardClaims = async (req, res) => {
  const allRewardClaims = await rewardClaimsService.getRewardClaims({});
  res.json(allRewardClaims);
};

// TODO(kam): move to helpers
/*const isSafe = (str) => {
  return str.toString().match(/[!\$%^&*=#@§|\\\/{}:;+?<>"']/g) === null;
};

const checkAllSafe = (entries) =>
  Object
    .values(entries)
    .map(val => isSafe(val))
    .reduce((acc, curr) => acc && curr, true);

const updateRewardDef = async (req, res) => {
  const newDef = req.body;
  if (!checkAllSafe(newDef)) {
    res.sendStatus(403);
    return;
  }

  const id = req?.params?.id;
  if (typeof id === 'undefined') {
    const E404 = new Error('reward-def not found');
    E404.status = 404;
    throw E404;
  }
  const newDefFromDb = await rewardDefsService.updateRewardDef(id, newDef);
  res.json(createResponse(true, newDefFromDb));
};

const createRewardDef = async (req, res) => {
  const newDef = req?.body;
  if (!checkAllSafe(newDef)) {
    res.sendStatus(403);
    return;
  }
  const newDefFromDb = rewardDefsService.createRewardDef(newDef);
  res.json(createResponse(true, newDefFromDb));
};*/

module.exports = {
  getAllRewardClaims,
  /*updateRewardDef,
  createRewardDef,*/
};
