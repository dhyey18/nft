const logger = require('../../logger');

const delay = async (cb, addNoDelay) => {
  if (addNoDelay) {
    await cb();
  } else {
    setTimeout(cb, 500);
  }
};

const validateCryptoAddress = (ca) => {
  if (!ca.address || ca.address.length === 0) {
    return false;
  }
  if (!ca.chain || (ca.chain !== 'ethereum' && ca.chain !== 'polygon' && ca.chain !== 'telos')) {
    return false;
  }
  if (!ca.type || (ca.type !== 'account' && ca.type !== 'contract')) {
    return false;
  }
  return true;
};

const sanitizeCryptoAddress = (ca) => {
  if (ca.address) {
    ca.address = ca.address.toLowerCase();
  }
  if (ca.chain) {
    ca.chain = ca.chain.toLowerCase();
  }
  if (ca.type) {
    ca.type = ca.type.toLowerCase();
  }
  return ca;
};

const createError = (resp, statusCode, obj) => {
  if (process.env.NODE_ENV !== 'production') {
    logger.error(obj);
  }
  resp.status(statusCode).json(obj);
};

const now = () => {
  return Math.floor(Date.now() / 1000);
};

// returns an integer in the range of [0, max)
const getRandomInt = (max) => {
  return Math.floor(Math.random() * max);
};

const getRandomString = (len) => {
  const bytesLength = 128;
  return require('crypto')
    .randomBytes(bytesLength)
    .toString('base64')
    .substr(getRandomInt(bytesLength - len), len)
    .replace(new RegExp('\\+', 'g'), 'a')
    .replace(new RegExp('/', 'g'), 'b')
    .replace(new RegExp('=', 'g'), 'c')
    .replace(new RegExp('0', 'g'), 'd')
    .replace(new RegExp('1', 'g'), 'e')
    .replace(new RegExp('o', 'g'), 'f')
    .replace(new RegExp('O', 'g'), 'g')
    .replace(new RegExp('l', 'g'), 'h')
    .replace(new RegExp('L', 'g'), 'k')
    .replace(new RegExp('i', 'g'), 'm')
    .replace(new RegExp('I', 'g'), 'n')
    .replace(new RegExp('j', 'g'), 'p')
    .replace(new RegExp('J', 'g'), 'q');
};

const addHyphens = (str) => {
  return str.match(/.{1,3}/g).join('-');
};

const getReferralCode = () => {
  return getRandomString(9).toUpperCase();
};

const getAuthToken = () => {
  return getRandomString(32);
};

const toCamelCase = (str) => {
  return str.replace(/([-_][a-z])/ig, ($1) => {
    return $1.toUpperCase()
      .replace('-', '')
      .replace('_', '');
  });
};

const toSnakeCase = (str) => {
  return str.replace(/([0-9A-Z])/g, ($1) => {
    return `_${$1.toLowerCase()}`;
  });
};

const makeFieldsCamelCase = (obj) => _transferKeys(obj, toCamelCase);
const makeFieldsSnakeCase = (obj) => _transferKeys(obj, toSnakeCase);

const _transferKeys = function (obj, f) {
  const isObject = function (obj) {
    return obj === Object(obj) && !Array.isArray(obj) && typeof obj !== 'function';
  };
  if (isObject(obj)) {
    const n = {};
    Object.keys(obj)
      .forEach((k) => {
        n[f(k)] = _transferKeys(obj[k], f);
      });
    return n;
  } else if (Array.isArray(obj)) {
    return obj.map((i) => {
      return _transferKeys(i, f);
    });
  }
  return obj;
};

module.exports = {
  delay,
  validateCryptoAddress,
  sanitizeCryptoAddress,
  createError,
  now,
  addHyphens,
  getRandomInt,
  getRandomString,
  getReferralCode,
  getAuthToken,
  toCamelCase,
  toSnakeCase,
  makeFieldsCamelCase,
  makeFieldsSnakeCase,
};
