const { validationResult } = require('express-validator');
const { createResponse } = require('../helpers');
const whitelistService = require('../services/whitelist.service');

const setEmail = async (req, res) => {
  const {errors} = validationResult(req);
  if (!errors.length) {
    const {
      email,
    } = req.body;
    const authToken = req.session.authToken;
    const walletAddress = req.session.walletAddress;
    await whitelistService.setEmailIfNotSet(authToken, walletAddress, email);
    res.json(createResponse(true, {...req.body, walletAddress}, 'Email is set'));
  } else {
    res.status(422).json(createResponse(false, errors.map(({msg, param}) => ({key: param, message: msg})), 'Invalid input(s)'));
  }
};

const updateDesiredNrDrops = async (req, res) => {
  const {errors} = validationResult(req);
  if (!errors.length) {
    const {
      desired_nr_drops,
    } = req.body;
    const authToken = req.session.authToken;
    const walletAddress = req.session.walletAddress;
    try {
      await whitelistService.updateDesiredNrDrops(
        authToken,
        walletAddress,
        desired_nr_drops,
        process.env.IGNORE_EMAIL_VERIFICATION
      );
      res.json(createResponse(true, {...req.body, walletAddress}, 'Registration successfull'));
    } catch (e) {
      res.status(400).json(createResponse(false, [], `${e}`));
    }
  } else {
    res.status(422).json(createResponse(false, errors.map(({msg, param}) => ({key: param, message: msg})), 'Invalid input(s)'));
  }
};

const getCandidateInfo = async (req, res) => {
  const authToken = req.session.authToken;
  const walletAddress = req.session.walletAddress;
  const obj = await whitelistService.getEmailAndDesiredNrDrops(authToken, walletAddress);
  if (!obj) {
    res.status(404).json(createResponse(false, undefined, 'Application not found'));
    return;
  }
  const { desired_nr_drops, email, email_verified, referral_code } = obj;
  res.json(createResponse(true, { desired_nr_drops, email, email_verified, referral_code }));
};

const whitelistController = {
  setEmail,
  updateDesiredNrDrops,
  getCandidateInfo,
};

module.exports = whitelistController;
