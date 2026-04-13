const { validationResult } = require('express-validator');
const { service } = require('./service');
const { makeFieldsCamelCase ,createError } = require('../common/utils.js');
const logger = require('../../logger');

const getPostalCountries = async (req, resp) => {
  try {
    const countries = await service.getCountries(req.app);
    resp.json(countries);
  } catch (err) {
    console.log(err);
    resp.sendStatus(500);
  }
};

const getPostalStatesByCountry = async (req, resp) => {
  if (!req.params.countryCode?.match(/^[a-zA-Z]{2}$/g)) {
    logger.error(`bad country code is provided: '${req.params.countryCode}'`);
    resp.sendStatus(400);
    return;
  }
  try {
    const states =
      await service.getStatesByCountry(
        req.app,
        req.params.countryCode.toUpperCase()
      );
    if (states.length === 0) {
      resp.sendStatus(404);
      return;
    }
    resp.json(states);
  } catch (err) {
    logger.error(err);
    if (err.status) {
      resp.sendStatus(err.status);
    } else {
      resp.sendStatus(500);
    }
  }
};

const getPostalCitiesByCountryAndState = async (req, resp) => {
  if (!req.params.countryCode?.match(/^[a-zA-Z]{2}$/g)) {
    logger.error(`bad country code is provided: '${req.params.countryCode}'`);
    resp.sendStatus(400);
    return;
  }
  try {
    const cities =
      await service.getPostalCitiesByCountryAndState(
        req.app,
        req.params.countryCode.toUpperCase(),
        req.params.stateCode.toUpperCase(),
      );
    if (cities.length === 0) {
      resp.sendStatus(404);
      return;
    }
    resp.json(cities);
  } catch (err) {
    logger.error(err);
    if (err.status) {
      resp.sendStatus(err.status);
    } else {
      resp.sendStatus(500);
    }
  }
};

const addSelfPostalAddress = async (req, resp) => {
  const {errors} = validationResult(req);
  if (!errors.length) {
    try {
      if (!req.body.address?.fields?.country_code?.match(/^[a-zA-Z]{2}$/g)) {
        logger.error('bad country code is provided');
        resp.sendStatus(400);
        return;
      }
      delete req.body.address.id;
      delete req.body.address.verification;
      req.body.address.fields.country_code =
        req.body.address.fields.country_code.toUpperCase();
      await service.addSelfPostalAddress(
        req.token,
        req.app,
        makeFieldsCamelCase(req.body.address),
      );
      resp.json('ok');
    } catch (err) {
      logger.error(err);
      if (err.status) {
        resp.sendStatus(err.status);
      } else {
        resp.sendStatus(500);
      }
    }
  } else {
    const msgs = [];
    errors.forEach((error) => msgs.push(error.msg));
    createError(resp, 400, msgs);
  }
};

const updateSelfPostalAddress = async (req, resp) => {
  const {errors} = validationResult(req);
  if (!errors.length) {
    try {
      if (!req.body.address?.fields?.country_code?.match(/^[a-zA-Z]{2}$/g)) {
        logger.error('bad country code is provided');
        resp.sendStatus(400);
        return;
      }
      // verification cannot be updated via this endpoint
      delete req.body.address.verification;
      req.body.address.fields.country_code =
        req.body.address.fields.country_code.toUpperCase();
      await service.updateSelfPostalAddress(
        req.token,
        req.app,
        makeFieldsCamelCase(req.body.address),
      );
      resp.json('ok');
    } catch (err) {
      logger.error(err);
      if (err.status) {
        resp.sendStatus(err.status);
      } else {
        if (err.modifiedCount === 0) {
          resp.sendStatus(404);
        } else {
          resp.sendStatus(500);
        }
      }
    }
  } else {
    const msgs = [];
    errors.forEach((error) => msgs.push(error.msg));
    createError(resp, 400, msgs);
  }
};

const deleteSelfPostalAddress = async (req, resp) => {
  const {errors} = validationResult(req);
  if (!errors.length) {
    try {
      await service.deleteSelfPostalAddress(
        req.token,
        req.body.address_id,
      );
      resp.json('ok');
    } catch (err) {
      logger.error(err);
      if (err.status) {
        resp.sendStatus(err.status);
      } else {
        if (err.modifiedCount === 0) {
          resp.sendStatus(404);
        } else {
          resp.sendStatus(500);
        }
      }
    }
  } else {
    const msgs = [];
    errors.forEach((error) => msgs.push(error.msg));
    createError(resp, 400, msgs);
  }
};

const getSelfPostalAddresses = async (req, resp) => {
  try {
    const addresses = await service.getSelfPostalAddresses(req.token);
    resp.json(addresses);
  } catch (err) {
    logger.error(err);
    if (err.status) {
      resp.sendStatus(err.status);
    } else {
      resp.sendStatus(500);
    }
  }
};

const getPostalAddressById = async (req, resp) => {
  try {
    if (!(req.params.id?.length > 0)) {
      resp.setStatus(400);
      return;
    }
    const address = await service.getPostalAddressById(req.params.id);
    if (!address) {
      resp.sendStatus(404);
      return;
    }
    resp.json(address);
  } catch (err) {
    logger.error(err);
    if (err.status) {
      resp.sendStatus(err.status);
    } else {
      resp.sendStatus(500);
    }
  }
};

module.exports = {
  controller: {
    getPostalCountries,
    getPostalStatesByCountry,
    getPostalCitiesByCountryAndState,
    addSelfPostalAddress,
    updateSelfPostalAddress,
    deleteSelfPostalAddress,
    getSelfPostalAddresses,
    getPostalAddressById,
  }
};
