const { validationResult } = require('express-validator');
const { createResponse } = require('../helpers');
const { getLogger } = require('../services/logger.service');

const tokensService = require('../services/tokens.service');
const whitelistService = require('../services/whitelist.service');

const isSafe = (str) => {
  return str.match(/[!\$%^&*=#@§|\\\/{}:;+?<>"']/g) === null;
};

const getDedicationByReference = async (req, res) => {
  const dedication = await tokensService.getDedicationByReference(req.params.reference);
  if (dedication) {
    res.json(createResponse(true, { dedication }));
  } else {
    res.sendStatus(404);
  }
};

const search = async (req, res) => {
  if (!isSafe(req.params.query)) {
    res.sendStatus(403);
    return;
  }
  const queries = req.params.query.split(' ');
  const results = await tokensService.search(queries);
  res.json(createResponse(true, results));
};

const getSettings = async (req, res) => {
  try {
    const profileInfo = await whitelistService.getProfileInfo(req.session.authToken);
    res.json(createResponse(true, { profileInfo }));
  } catch (err) {
    getLogger().error(err);
    res.sendStatus(500);
  }
};

const setSettings = async (req, res) => {
  const {errors} = validationResult(req);
  if (!errors.length) {
    const {
      title,
      first_name,
      middle_name,
      last_name,
      include_in_searches,
    } = req.body;
    if (!isSafe(title) ||
        !isSafe(first_name) ||
        !isSafe(middle_name) ||
        !isSafe(last_name)) {
      res.sendStatus(403);
      return;
    }
    await whitelistService.setProfileInfo(
      req.session.authToken,
      {
        title,
        firstName: first_name,
        middleName: middle_name,
        lastName: last_name,
        includeInSearches: include_in_searches === true,
      }
    );
    res.json(createResponse(true, {}));
  } else {
    res.status(422).json(createResponse(false, errors.map(({msg, param}) => ({key: param, message: msg})), 'Invalid input(s)'));
  }
};

const dedicationController = {
  getDedicationByReference,
  search,
  getSettings,
  setSettings,
};

module.exports = dedicationController;
