const AWS = require('aws-sdk');

const { getLogger } = require('./logger.service');

let AWS_S3;

const init = async () => {
  const S3_ACCESS_KEY_ID = process.env.S3_ACCESS_KEY_ID;
  if (!S3_ACCESS_KEY_ID){
    getLogger().error('S3_ACCESS_KEY_ID is not set');
    process.exit(1);
    return;
  }
  const S3_SECRET_ACCESS_KEY = process.env.S3_SECRET_ACCESS_KEY;
  if (!S3_SECRET_ACCESS_KEY) {
    getLogger().error('S3_SECRET_ACCESS_KEY is not set');
    process.exit(1);
    return;
  }
  const S3_REGION = process.env.S3_REGION;
  if (!S3_REGION) {
    getLogger().error('S3_REGION is not set');
    process.exit(1);
    return;
  }
  const S3_CONFIG = {
    accessKeyId: S3_ACCESS_KEY_ID,
    secretAccessKey: S3_SECRET_ACCESS_KEY,
    region: S3_REGION,
  };
  AWS_S3 = new AWS.S3(S3_CONFIG);
  getLogger().info('s3 is initiaized');
};

const downloadFile = async (bucket, fileName) => {
  var stream = AWS_S3.getObject({
    Bucket: bucket,
    Key: fileName
  }).createReadStream();
  const chunks = [];
  for await (const chunk of stream) {
    chunks.push(Buffer.from(chunk));
  }
  return Buffer.concat(chunks).toString('utf-8');
};

module.exports = {
  init,
  downloadFile,
};
