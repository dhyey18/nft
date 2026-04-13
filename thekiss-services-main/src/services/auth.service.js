const { getLogger } = require('./logger.service');
const skepticService = require('./skeptic.service');

const init = async () => {
  getLogger().info('auth service initialized');
};

const getAddress = (token) => new Promise((resolve, reject) => {
  if (!token) {
    reject(null);
    return;
  }
  skepticService.getCryptoAddressByToken(token)
    .then((cryptoAddress) => {
      resolve(cryptoAddress.address.toLowerCase());
    })
    .catch((err) => {
      getLogger().error(err);
      reject(err);
    });
});

const authService = {
  init,
  getAddress,
};

module.exports = authService;
