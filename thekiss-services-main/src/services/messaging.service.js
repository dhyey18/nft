const ses = require('./ses.service');
const { getLogger } = require('./logger.service');

const init = async () => {
  await ses.init();
  getLogger().info('messaging service initialized');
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

exports.init = init;
exports.sendEmail = sendEmail;
exports.sendTemplatedEmail = sendTemplatedEmail;
