const { service } = require('./service');
const logger = require('../../logger');

const getReportOfAllProfiles = async (req, resp) => {
  try {
    const allEmails = await service.getReportOfAllProfiles(req.app);
    resp.json(allEmails);
  } catch (err) {
    logger.error(err);
    resp.sendStatus(400);
  }
};

const getReportOfMarketingAllowedEmails = async (req, resp) => {
  try {
    const marketingAllowedEmails = await service.getReportOfMarketingAllowedEmails(req.app);
    resp.json(marketingAllowedEmails);
  } catch (err) {
    logger.error(err);
    resp.sendStatus(400);
  }
};

module.exports = {
  controller: {
    getReportOfAllProfiles,
    getReportOfMarketingAllowedEmails
  }
};
