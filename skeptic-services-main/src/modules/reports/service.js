const logger = require('../../logger');
const { makeFieldsSnakeCase } = require('../common/utils');
const { dao: identityDao } = require('../common/dao/identity');

const init = async () => {
  logger.info('reports service is initialized');
};

const getReportOfAllProfiles = async (app) => {
  const emails = await identityDao.getAllProfiles(app.projectId);
  return emails.map((email) => makeFieldsSnakeCase(email));
};

const getReportOfMarketingAllowedEmails = async (app) => {
  const emails = await identityDao.getMarketingAllowedEmails(app.projectId);
  return emails.map((email) => makeFieldsSnakeCase(email));
};

module.exports = {
  service: {
    init,
    getReportOfAllProfiles,
    getReportOfMarketingAllowedEmails,
  }
};
