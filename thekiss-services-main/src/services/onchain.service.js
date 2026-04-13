const https = require('https');
const Web3 = require('web3');

const paymentAdapterAbiJson = require('./payment-adapter-abi.json');
const { getLogger } = require('./logger.service');
const redisService = require('./redis.service');

let network;
let provider;
let etherscanApiKey;
let mockBlockchain = false;

const init = async () => {

  // Mock mode: skip all RPC setup, return fake on-chain data
  if (process.env.MOCK_BLOCKCHAIN === 'true') {
    mockBlockchain = true;
    getLogger().warn('[WARNING] MOCK_BLOCKCHAIN=true — all on-chain calls will return mock data');
    return;
  }

  const infuraProjectId = process.env.INFURA_PROJECT_ID;
  if (!infuraProjectId) {
    getLogger().error('INFURA_PROJECT_ID is not set');
    process.exit(1);
  }
  etherscanApiKey = process.env.ETHERSCAN_API_KEY;
  if (!etherscanApiKey) {
    getLogger().error('ETHERSCAN_API_KEY is not set');
    process.exit(1);
  }
  network = process.env.NETWORK;
  if (!network) {
    getLogger().error('NETWORK is not set');
    process.exit(1);
  }

  const rpcUrl = process.env.RPC_URL ||
    `https://${network.toLowerCase()}.infura.io/v3/${infuraProjectId}`;

  provider = new Web3(new Web3.providers.HttpProvider(rpcUrl));

  getLogger().info(`on-chain service initialize (rpc: ${rpcUrl})`);
};

const getPricePerTokenETH = async (artDropContract) => {
  if (mockBlockchain) return '0.00001';

  const abi = `
    [
      {
        "constant": true,
        "inputs": [],
        "name": "pricePerToken",
        "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
        ],
        "payable": false,
        "stateMutability": "view",
        "type": "function"
      }
    ]
  `;
  provider.eth.handleRevert = true;
  const contractObj = new provider.eth.Contract(JSON.parse(abi), artDropContract);
  const pricePerTokenWei = await contractObj.methods.pricePerToken().call();
  return provider.utils.fromWei(pricePerTokenWei, 'ether');
};

const getServiceFeeETH = async (artDropContract) => {
  if (mockBlockchain) return '0';

  const abi = `
    [
      {
        "constant": true,
        "inputs": [],
        "name": "serviceFee",
        "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
        ],
        "payable": false,
        "stateMutability": "view",
        "type": "function"
      }
    ]
  `;
  provider.eth.handleRevert = true;
  const contractObj = new provider.eth.Contract(JSON.parse(abi), artDropContract);
  const serviceFeeWei = await contractObj.methods.serviceFee().call();
  return provider.utils.fromWei(serviceFeeWei, 'ether');
};

const getWhitelistedNrTokens = async (artDropContract, addr) => {
  if (mockBlockchain) return process.env.MOCK_WHITELISTED_NR_TOKENS || '5';

  const abi = `
    [
      {
        "constant": true,
        "inputs": [
        {
          "internalType": "address",
          "name": "account",
          "type": "address"
        }
        ],
        "name": "whitelistedNrOfTokens",
        "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
        ],
        "payable": false,
        "stateMutability": "view",
        "type": "function"
      }
    ]
  `;
  provider.eth.handleRevert = true;
  const contractObj = new provider.eth.Contract(JSON.parse(abi), artDropContract);
  return await contractObj.methods.whitelistedNrOfTokens(addr).call();
};

const getTxes = async (address) => {
  if (mockBlockchain) return { provider: null, txes: [] };
  address = address.toLowerCase();

  const _getJSON = (url) => new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        resolve(JSON.parse(data));
      });
    }).on('error', (err) => {
      reject(err);
    });
  });

  getLogger().debug('reading txes ...');
  const { result: txes } = await _getJSON(
    `https://api.etherscan.io/api?module=account&action=txlist&address=${address}&startblock=0&page=1&offset=10000&sort=asc&apikey=${etherscanApiKey}`);
  getLogger().debug('txes read');
  return { provider, txes };
};

const getTxReceipts = async (txes) => {
  getLogger().debug('reading tx receipts ...');
  const promises = [];
  txes.forEach((tx) => {
    promises.push(new Promise(async (resolve, reject) => {
      let txHash;
      if (tx.hash) {
        txHash = tx.hash;
      } else {
        txHash = tx;
      }
      const txRedisKey = `tx-${txHash}`;
      let txObject;
      let txObjectStr = await redisService.get(txRedisKey);
      if (!txObjectStr) {
        if (tx.hash) {
          txObject = tx;
        } else {
          txObject = await provider.eth.getTransaction(tx);
          const block = await provider.eth.getBlock(txObject.blockNumber);
          txObject.timeStamp = block.timestamp;
          txObject.gasUsed = txObject.gas;
        }
        await redisService.set(txRedisKey, JSON.stringify(txObject));
      } else {
        txObject = JSON.parse(txObjectStr);
      }
      const txReceiptRedisKey = `txReceipt-${txHash}`;
      let txReceiptStr = await redisService.get(txReceiptRedisKey);
      if (txReceiptStr) {
        resolve({ tx: txObject, txReceipt: JSON.parse(txReceiptStr) });
        return;
      }
      provider.eth.getTransactionReceipt(txObject.hash, async (err, txReceipt) => {
        if (err) {
          getLogger().error('error white reading receipt: ' + err);
          reject(err);
          return;
        }
        await redisService.set(txReceiptRedisKey, JSON.stringify(txReceipt));
        resolve({ tx: txObject, txReceipt });
      });
    }));
  });
  const txReceipts = await Promise.all(promises);
  getLogger().info('tx receipts are ready');
  return { provider, txReceipts };
};

const getAddressTxReceipts = async (address) => {
  const { provider, txes } = await getTxes(address);
  const { txReceipts } = await getTxReceipts(txes);
  return { provider, txReceipts };
};

const getTxStatus = (txHash) => {
  if (mockBlockchain) return Promise.resolve(2); // mock: always successful

  return new Promise((resolve) => {
    provider.eth.getTransactionReceipt(txHash, (err, receipt) => {
      getLogger().verbose(`reading receipt of '${txHash}'`);
      if (err) {
        getLogger().error(err);
        resolve(1);
        return;
      }
      if (!receipt) {
        resolve(1); // pending
        return;
      }
      resolve(receipt.status ? 2 /* success */ : 3 /* failed */);
    });
  });
};

const ownerOf = async (artDropContract, tokenId) => {
  if (mockBlockchain) return '0x0000000000000000000000000000000000000000';

  const abi = `
    [
      {
        "constant": true,
        "inputs": [
        {
          "internalType": "uint256",
          "name": "tokenId",
          "type": "uint256"
        }
        ],
        "name": "ownerOf",
        "outputs": [
        {
          "internalType": "address",
          "name": "",
          "type": "address"
        }
        ],
        "payable": false,
        "stateMutability": "view",
        "type": "function"
      }
    ]
  `;
  provider.eth.handleRevert = true;
  const contractObj = new provider.eth.Contract(JSON.parse(abi), artDropContract);
  const owner = await contractObj.methods.ownerOf(tokenId).call();
  return owner.toLowerCase();
};

const balanceOf = async (artDropContract, address) => {
  if (mockBlockchain) return '1';

  const abi = `
    [
      {
        "constant": true,
        "inputs": [
        {
          "internalType": "address",
          "name": "address",
          "type": "address"
        }
        ],
        "name": "balanceOf",
        "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
        ],
        "payable": false,
        "stateMutability": "view",
        "type": "function"
      }
    ]
  `;
  provider.eth.handleRevert = true;
  const contractObj = new provider.eth.Contract(JSON.parse(abi), artDropContract);
  const balance = await contractObj.methods.balanceOf(address).call();
  return balance;
};

const tokenURI = async (artDropContract, tokenId) => {
  if (mockBlockchain) return `https://mock-metadata.thekiss.art/tokens/${tokenId}`;

  const abi = `
    [
      {
        "constant": true,
        "inputs": [
        {
          "internalType": "uint256",
          "name": "tokenId",
          "type": "uint256"
        }
        ],
        "name": "tokenURI",
        "outputs": [
        {
          "internalType": "string",
          "name": "",
          "type": "string"
        }
        ],
        "payable": false,
        "stateMutability": "view",
        "type": "function"
      }
    ]
  `;
  provider.eth.handleRevert = true;
  const contractObj = new provider.eth.Contract(JSON.parse(abi), artDropContract);
  const uri = await contractObj.methods.tokenURI(tokenId).call();
  return uri;
};

const getPaymentAdapterQuote = async (paymentAdapterContract, payErc20, nrOfTokens) => {
  if (mockBlockchain) {
    const pricePerToken = 0.00001;
    return {
      per_token_eth: pricePerToken.toFixed(5),
      exchange_fee_eth: '0.00001',
      exchange_fee_musd: 10,
      tokens_eth: (nrOfTokens * pricePerToken).toFixed(5),
      total_eth: (nrOfTokens * pricePerToken + 0.00001).toFixed(5),
    };
  }

  provider.eth.handleRevert = true;
  const contractObj = new provider.eth.Contract(paymentAdapterAbiJson, paymentAdapterContract);
  const quotePerOneToken = await contractObj.methods.
    generateTokenReservationQuote(payErc20, 1).call();
  const quote = await contractObj.methods.
    generateTokenReservationQuote(payErc20, nrOfTokens).call();
  return {
    per_token_eth: provider.utils.fromWei(quotePerOneToken.quotes[0].amountCrypto, 'ether'),
    exchange_fee_eth: provider.utils.fromWei(quote.feeCrypto, 'ether'),
    exchange_fee_musd: parseInt(quote.feeMicroUSD),
    tokens_eth: provider.utils.fromWei(quote.quotes[0].amountCrypto, 'ether'),
    total_eth: provider.utils.fromWei(quote.totalCrypto, 'ether'),
  };
};

const onChainService = {
  init,
  getPricePerTokenETH,
  getServiceFeeETH,
  getWhitelistedNrTokens,
  getTxes,
  getTxReceipts,
  getAddressTxReceipts,
  getTxStatus,
  ownerOf,
  balanceOf,
  tokenURI,
  getPaymentAdapterQuote,
};

module.exports = onChainService;
