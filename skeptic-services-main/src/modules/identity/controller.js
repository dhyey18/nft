const { validationResult } = require('express-validator');
const { service } = require('./service');
const { toCamelCase, makeFieldsCamelCase ,createError } = require('../common/utils.js');
const logger = require('../../logger');

const getSelfIdentity = async (req, resp) => {
  const identity = await service.getSelfIdentity(req.token);
  resp.json(identity);
};

const getBalances = async (req, resp) => {
  try {
    const balances = await service.getBalances(
      req.token,
      req.body,
    );
    resp.json(balances);
  } catch (err) {
    logger.error(err);
    createError(resp, 500, 'reading balances failed');
  }
};

const updateSelfIdentity = async (req, resp) => {
  const {errors} = validationResult(req);
  if (!errors.length) {
    try {
      await service.updateSelfIdentity(
        req.token,
        makeFieldsCamelCase(req.body.identity),
      );
      resp.json('ok');
    } catch (err) {
      logger.error(err);
      createError(resp, 400, 'updating identity failed');
    }
  } else {
    const msgs = [];
    errors.forEach((error) => msgs.push(error.msg));
    createError(resp, 400, msgs);
  }
};

const deleteSelfIdentityFields = async (req, resp) => {
  const {errors} = validationResult(req);
  if (!errors.length) {
    try {
      await service.deleteSelfIdentityFields(
        req.token,
        req.body.fields.map((field) => toCamelCase(field)),
      );
      resp.json('ok');
    } catch (err) {
      logger.error(err);
      createError(resp, 400, 'deleting identity fields failed');
    }
  } else {
    const msgs = [];
    errors.forEach((error) => msgs.push(error.msg));
    createError(resp, 400, msgs);
  }
};

const searchTFML = async (req, resp) => {
  const {errors} = validationResult(req);
  if (!errors.length) {
    const identities = await service.searchTFML(req.app, req.body.queries);
    resp.json({
      total_count: identities.length,
      page: 1,
      records: identities,
    });
  } else {
    const msgs = [];
    errors.forEach((error) => msgs.push(error.msg));
    createError(resp, 400, msgs);
  }
};

const searchReferral = async (req, resp) => {
  const {errors} = validationResult(req);
  if (!errors.length) {
    const identity = await service.searchReferral(req.app, req.body.referral_code);
    if (!identity) {
      resp.sendStatus(404);
      return;
    }
    resp.json(identity);
  } else {
    const msgs = [];
    errors.forEach((error) => msgs.push(error.msg));
    createError(resp, 400, msgs);
  }
};

const statGetEmailsAllowingMarketing = async (req, resp) => {
  try {
    const emails = await service.statGetEmailsAllowingMarketing();
    resp.json(emails);
  } catch (err) {
    logger.error(err);
    resp.sendStatus(400);
  }
};

module.exports = {
  controller: {
    getSelfIdentity,
    getBalances,
    updateSelfIdentity,
    deleteSelfIdentityFields,
    searchTFML,
    searchReferral,
    statGetEmailsAllowingMarketing,
  }
};
