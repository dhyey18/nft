const parseDataUrl = require('parse-data-url');
const logger = require('../../logger');

const validateChain = (chain) => {
  chain = chain.toLowerCase();
  if (chain && (chain === 'ethereum' || chain === 'polygon')) {
    return;
  }
  throw `invalid chain: '${chain}'`;
};

const validateNetwork = (chain, network) => {
  if (chain) {
    chain = chain.toLowerCase();
  }
  if (network) {
    network = network.toLowerCase();
  }
  if (network) {
    if (chain === 'ethereum') {
      if (network === 'mainnet' || network === 'rinkeby') {
        return;
      }
    } else if (chain === 'polygon') {
      if (network === 'mainnet' || network === 'mumbai') {
        return;
      }
    }
  }
  throw `invalid network for chain '${chain}': '${network}'`;
};

const validateUsername = (username) => {
  return String(username)
    .toLowerCase()
    .match(
      /^[a-zA-Z0-9]([._-](?![._-])|[a-zA-Z0-9]){3,18}[a-zA-Z0-9]$/
    );
};

const validateEmail = (email) => {
  return String(email)
    .toLowerCase()
    .match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    );
};

const validatePhoneNumber = (phoneNumber) => {
  return String(phoneNumber)
    .toLowerCase()
    .match(
      /^\+{0,2}([\-\. ])?(\(?\d{0,3}\))?([\-\. ])?\(?\d{0,3}\)?([\-\. ])?\d{3}([\-\. ])?\d{4}/
    );
};

const validateAvatar = (avatar) => {
  if (avatar === 'NO_AVATAR') {
    return true;
  }
  const parsedAvatar = parseDataUrl(avatar);
  if (!parsedAvatar) {
    logger.error('avatar is not data-url');
    return false;
  }
  logger.debug(parsedAvatar);
  if (!parsedAvatar.base64) {
    logger.error('avatar is not base64');
    return false;
  }
  if (parsedAvatar.contentType !== 'image/png' &&
      parsedAvatar.contentType !== 'image/jpeg' &&
      parsedAvatar.contentType !== 'image/jpg' &&
      parsedAvatar.contentType !== 'image/gif') {
    logger.error('avatar has wrong content type');
    return false;
  }
  if (parsedAvatar.data.length === 0) {
    logger.error('avatar has no data');
    return false;
  }
  if (parseInt((parsedAvatar.data.length * 3) / 4) > (200 * 1024)) {
    logger.error('avatar has exceeded the max data length');
    return false;
  }
  return true;
};

module.exports = {
  validateChain,
  validateNetwork,
  validateUsername,
  validateEmail,
  validatePhoneNumber,
  validateAvatar,
};
