const logger = require('../../../logger');
const { service: ses } = require('./ses');

const init = async () => {
  await ses.init();
  logger.info('redis client initialized');
};

const sendEmail = async ({ from, tos, ccs = [], bccs = [], subject, body }) => {
  const params = {
    Source: from,
    Destination: {
      ToAddresses: tos,
      CcAddresses: ccs,
      BccAddresses: bccs,
    },
    Message: {
      Body: {
        Html: {
          Charset: 'UTF-8',
          Data: body
        },
      },
      Subject: {
        Charset: 'UTF-8',
        Data: subject,
      }
    }
  };
  await ses.sendEmail(params);
};

const sendTemplatedEmail = async ({ from, tos, ccs = [], bccs = [], template, data }) => {
  const params = {
    Source: from,
    Destination: {
      ToAddresses: tos,
      CcAddresses: ccs,
      BccAddresses: bccs,
    },
    Template: template,
    TemplateData: JSON.stringify(data),
  };
  await ses.sendTemplatedEmail(params);
};

module.exports = {
  service: {
    init,
    sendEmail,
    sendTemplatedEmail,
  }
};
