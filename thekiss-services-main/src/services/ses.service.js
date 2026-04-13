const AWS = require('aws-sdk');

const { getLogger } = require('./logger.service');

let AWS_SES;

const init = async () => {
  const SES_ACCESS_KEY_ID = process.env.SES_ACCESS_KEY_ID;
  if (!SES_ACCESS_KEY_ID){
    getLogger().error('SES_ACCESS_KEY_ID is not set');
    process.exit(1);
    return;
  }
  const SES_SECRET_ACCESS_KEY = process.env.SES_SECRET_ACCESS_KEY;
  if (!SES_SECRET_ACCESS_KEY) {
    getLogger().error('SES_SECRET_ACCESS_KEY is not set');
    process.exit(1);
    return;
  }
  const SES_REGION = process.env.SES_REGION;
  if (!SES_REGION) {
    getLogger().error('SES_REGION is not set');
    process.exit(1);
    return;
  }
  const SES_CONFIG = {
    accessKeyId: SES_ACCESS_KEY_ID,
    secretAccessKey: SES_SECRET_ACCESS_KEY,
    region: SES_REGION,
  };
  AWS_SES = new AWS.SES(SES_CONFIG);
  getLogger().info('ses is initiaized');
};

const sendEmail = async (params) => {
  const result = await AWS_SES.sendEmail(params).promise();
  getLogger().debug(result);
};

const sendTemplatedEmail = (params) => {
  return new Promise((resolve, reject) => {
    AWS_SES.sendTemplatedEmail(params, (err, data) => {
      if (err) {
        reject(err);
      } else {
        getLogger().debug(data);
        resolve(data);
      }
    });
  });
};

module.exports = {
  init,
  sendEmail,
  sendTemplatedEmail,
};
