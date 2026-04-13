require('@nomiclabs/hardhat-waffle');
require('solidity-coverage');
require('hardhat-contract-sizer');
require('@nomiclabs/hardhat-etherscan');

/* eslint-disable no-undef */
module.exports = {
  solidity: {
    version: '0.8.20',
    evmVersion: 'Constantinople',
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
    },
  },
  mocha: {
    timeout: 100000000
  },
};
