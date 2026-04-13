const { service } = require('./service');

const getBalance = async (address, { chain, network }) => {
  const provider = service.getProvider(chain, network);
  const balance = await provider.eth.getBalance(address);
  return {
    balance1: balance,
    balance2: provider.utils.fromWei(balance, 'ether'),
  };
};

module.exports = {
  coinService: {
    getBalance,
  }
};
