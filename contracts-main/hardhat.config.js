require('dotenv').config();
require('@nomiclabs/hardhat-waffle');
require('@nomiclabs/hardhat-etherscan');
require('solidity-coverage');
require('hardhat-contract-sizer');

/* eslint-disable no-undef */
const {
  TASK_COMPILE_SOLIDITY_GET_SOURCE_PATHS,
} = require('hardhat/builtin-tasks/task-names');

subtask(TASK_COMPILE_SOLIDITY_GET_SOURCE_PATHS).setAction(
  async (_, __, runSuper) => {
    const paths = await runSuper();
    return paths; //.filter((p) => /.*IntegerSet.*/.test(p));
  }
);

const crypto = require('crypto');
const SEPOLIA_RPC_URL = process.env.SEPOLIA_RPC_URL || 'https://ethereum-sepolia-rpc.publicnode.com';
const DEPLOYER_PRIVATE_KEY = process.env.DEPLOYER_PRIVATE_KEY;

// Build accounts array: user's key + 4 fixed keys for admin2-5
const getAccounts = () => {
  const accounts = [];
  if (DEPLOYER_PRIVATE_KEY) {
    accounts.push(DEPLOYER_PRIVATE_KEY);
  }
  // Use fixed keys from .env for multi-admin setup (ensures consistent addresses across runs)
  const admin2 = process.env.ADMIN2_PRIVATE_KEY;
  const admin3 = process.env.ADMIN3_PRIVATE_KEY;
  const admin4 = process.env.ADMIN4_PRIVATE_KEY;
  const admin5 = process.env.ADMIN5_PRIVATE_KEY;

  if (admin2) accounts.push(admin2);
  if (admin3) accounts.push(admin3);
  if (admin4) accounts.push(admin4);
  if (admin5) accounts.push(admin5);

  return accounts.length > 0 ? accounts : undefined;
};

module.exports = {
  paths: {
    tests: './test/facets/_prizma',
    sources: './contracts',
  },
  solidity: {
    version: '0.8.20',
    evmVersion: 'Constantinople',
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
      outputSelection: { '*': { '*': ['*'], '': ['*'] } },
    },
  },
  networks: {
    sepolia: {
      url: SEPOLIA_RPC_URL,
      accounts: getAccounts(),
      chainId: 11155111,
    },
  },
  etherscan: {
    apiKey: {
      sepolia: process.env.ETHERSCAN_API_KEY || '',
    },
  },
  mocha: {
    timeout: 100000000,
  },
};
