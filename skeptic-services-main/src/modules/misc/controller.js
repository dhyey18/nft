const { now, createError } = require('../common/utils');

const logger = require('../../logger');

const getNow = async (req, resp) => {
  resp.json(now());
}

module.exports = {
  controller: {
    getNow,
  }
}

