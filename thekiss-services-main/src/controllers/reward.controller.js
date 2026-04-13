const { validationResult } = require('express-validator');
const rewardService = require('../services/reward.service');

const { createResponse } = require('../helpers');

const getClaimables = async (req, resp) => {
  try {
    const claimables = await rewardService.getClaimables(
      req.session.authToken,
      req.session.walletAddress,
    );
    resp.json(createResponse(true, claimables));
  } catch (err) {
    console.log(err);
    if (err.status) {
      resp.sendStatus(err.status);
    } else {
      resp.sendStatus(500);
    }
  }
};

const claimReward = async (req, resp) => {
  const {errors} = validationResult(req);
  if (!errors.length) {
    try {
      await rewardService.claimReward(
        req.session.authToken,
        req.session.walletAddress,
        req.body.reward_code,
        req.body.postal_address_id,
      );
      resp.json('ok');
    } catch (err) {
      console.log(err);
      if (err.status) {
        resp.sendStatus(err.status);
      } else {
        resp.sendStatus(500);
      }
    }
  } else {
    resp.status(422).json(
      createResponse(false, errors.map(
        ({msg, param}) => ({key: param, message: msg})), 'Invalid input(s)'));
  }
};

const rewardController = {
  getClaimables,
  claimReward,
};

module.exports = rewardController;
