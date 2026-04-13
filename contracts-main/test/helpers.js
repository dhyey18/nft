const chai = require('chai');
const expect = chai.expect;

const ZeroAddress = '0x0000000000000000000000000000000000000000';
const ZeroHash = '0x0000000000000000000000000000000000000000000000000000000000000000';
const ZeroBytes32 = '0x0000000000000000000000000000000000000000000000000000000000000000';
const MaxInt = '115792089237316195423570985008687907853269984665640564039457584007913129639935';

const Erc165InterfaceId = '0x01ffc9a7';
const Erc20InterfaceId = '0x36372b07';
const Erc721InterfaceId = '0x80ac58cd';
const Erc721MetadataInterfaceId = '0x5b5e139f';
const Erc721TokenReceiverInterfaceId = '0x150b7a02';
const Erc1155InterfaceId = '0xd9b67a26';
const Erc1155MetadataURIInterfaceId = '0x0e89341c';
const Erc1155TokenReceiverInterfaceId = '0x4e2312e0';

/* eslint-disable no-undef */

const _nowTs = () => {
  return Math.floor(new Date().getTime() / 1000);
};

const _getChainTs = async () => {
  const latestBlock = await hre.ethers.provider.getBlock('latest');
  return latestBlock.timestamp;
};

const _setChainTs = async (ts) => {
  await ethers.provider.send('evm_setNextBlockTimestamp', [ ts ]);
  await ethers.provider.send('evm_mine');
};

const _getRandomInt = (max) => {
  return Math.floor(Math.random() * max);
};

const _getRandomString = (len) => {
  if (!len) {
    len = 12 + _getRandomInt(21);
  }
  const bytesLength = 128;
  return require('crypto')
    .randomBytes(bytesLength)
    .toString('base64')
    .substr(_getRandomInt(bytesLength - len), len)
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

const _hash = (blob) => {
  return ethers.utils.keccak256(blob);
};

const _hashStr = (str) => {
  return _hash(ethers.utils.solidityPack([ 'string' ], [ str ]));
};

const _hashAddress = (address) => {
  return _hash(ethers.utils.solidityPack([ 'address' ], [ address ]));
};

const _authzHashStr = (str) => {
  const salt = 'Dwt2wb1d976h';
  return _hash(ethers.utils.solidityPack([ 'string', 'string' ], [ salt, str ]));
};

const _authzHashAddress = (address) => {
  const salt = 'Dwt2wb1d976h';
  return _hash(ethers.utils.solidityPack([ 'string', 'address' ], [ salt, address ]));
};

const _authzHashSelector = (selector) => {
  const salt = 'Dwt2wb1d976h';
  return _hash(ethers.utils.solidityPack([ 'string', 'bytes4' ], [ salt, selector ]));
};

const _racAccountHash = (account) => {
  return _hash(ethers.utils.solidityPack([ 'string', 'address' ], [ 'ACCOUNT', account ]));
};

const _racVaultHash = (vault) => {
  return _hash(ethers.utils.solidityPack([ 'string', 'address' ], [ 'VAULT', vault ]));
};

const _racReserveIdHash = (reserveId) => {
  return _hash(ethers.utils.solidityPack([ 'string', 'uint256' ], [ 'RESERVEID', reserveId ]));
};

const _racContractHash = (contract) => {
  return _hash(ethers.utils.solidityPack([ 'string', 'address' ], [ 'CONTRACT', contract ]));
};

const _racTokenIdHash = (tokenId) => {
  return _hash(ethers.utils.solidityPack([ 'string', 'uint256' ], [ 'TOKENID', tokenId ]));
};

const _racLedgerIdHash = (ledger) => {
  return _hash(ethers.utils.solidityPack([ 'string', 'uint256' ], [ 'LEDGERID', ledger ]));
};

const _racMix2Hash = (hash1,hash2) => {
  return _hash(ethers.utils.solidityPack([ 'string', 'bytes32', 'bytes32' ], [ 'MIX2_', hash1, hash2 ]));
};

const _racMix3Hash = (hash1,hash2,hash3) => {
  return _hash(ethers.utils.solidityPack([ 'string', 'bytes32', 'bytes32', 'bytes32' ], [ 'MIX3_', hash1, hash2, hash3 ]));
};

const _racMix4Hash = (hash1,hash2,hash3,hash4) => {
  return _hash(ethers.utils.solidityPack([ 'string', 'bytes32', 'bytes32', 'bytes32', 'bytes32' ], [ 'MIX4_', hash1, hash2, hash3, hash4 ]));
};

const _getAgoraSpecialPeriodId = (startTs,endTs) => {
  return _hash(ethers.utils.solidityPack([ 'uint256', 'uint256'], [ startTs, endTs ]));
};

const _getApprovedAdminTask = async (tmContract) => {
  let theContract = contract;
  if (tmContract) {
    theContract = tmContract;
  }
  const beforeNrOfTasks = await theContract.connect(admin3).getNrOfTasks();
  const tx = await theContract.connect(admin1).createAdminTask('https://details');
  const receipt = await tx.wait();
  expect(await theContract.connect(admin3).getNrOfTasks()).to.equal(beforeNrOfTasks.add(1));
  const taskId = receipt.events[0].args['taskId'].toNumber();
  expect(await theContract.connect(admin3).isTaskAdministrative(taskId)).to.be.true;
  expect(await theContract.connect(admin4).getTaskURI(taskId)).to.equal('https://details');

  // TODO(kam): move the following check to another place
  await expect(
    theContract.connect(creator).setTaskURI(taskId, 'https://another-details')
  ).to.be.revertedWith('TaskManager: not an admin account');
  await theContract.connect(admin1).setTaskURI(taskId, 'https://another-details');
  expect(await theContract.connect(admin4).getTaskURI(taskId)).to.equal('https://another-details');

  const nrOfAdmins = await theContract.connect(admin1).getNrAdmins();
  await theContract.connect(admin1).approveAdminTask(taskId);
  await theContract.connect(admin2).approveAdminTask(taskId);
  await theContract.connect(admin3).approveAdminTask(taskId);
  if (nrOfAdmins > 5) {
    await theContract.connect(admin4).approveAdminTask(taskId);
  }
  if (nrOfAdmins > 7) {
    await theContract.connect(trader1).approveAdminTask(taskId);
  }
  if (nrOfAdmins > 9) {
    await theContract.connect(trader2).approveAdminTask(taskId);
  }
  return taskId;
};

const _getNonApprovedAdminTask = async (tmContract) => {
  let theContract = contract;
  if (tmContract) {
    theContract = tmContract;
  }
  const tx = await theContract.connect(admin1).createAdminTask('https://details');
  const receipt = await tx.wait();
  const taskId = receipt.events[0].args['taskId'].toNumber();
  // const nrOfAdmins = await theContract.connect(admin1).getNrAdmins();
  await theContract.connect(admin1).approveAdminTask(taskId);
  await theContract.connect(admin2).approveAdminTask(taskId);
  return taskId;
};

const _getApprovedTask = async (tmContract) => {
  let theContract = contract;
  if (tmContract) {
    theContract = tmContract;
  }
  const beforeNrOfTasks = await theContract.connect(admin3).getNrOfTasks();
  const tx = await theContract.connect(creator).createTask('https://details');
  const receipt = await tx.wait();
  expect(await theContract.connect(admin3).getNrOfTasks()).to.equal(beforeNrOfTasks.add(1));
  const taskId = receipt.events[0].args['taskId'].toNumber();
  expect(await theContract.connect(admin3).isTaskAdministrative(taskId)).to.be.false;

  // TODO(kam): move the following check to another place
  await theContract.connect(creator).setTaskURI(taskId, 'https://another-details');
  expect(await theContract.connect(creator).getTaskURI(taskId)).to.equal('https://another-details');

  await theContract.connect(approver1).approveTask(taskId);
  await theContract.connect(approver2).approveTask(taskId);
  return taskId;
};

const _getNonApprovedTask = async (tmContract) => {
  let theContract = contract;
  if (tmContract) {
    theContract = tmContract;
  }
  const tx = await theContract.connect(creator).createTask('https://details');
  const receipt = await tx.wait();
  const taskId = receipt.events[0].args['taskId'].toNumber();
  await theContract.connect(approver1).approveTask(taskId);
  return taskId;
};

const _createReserve = async ({ operator, diamond, zoneId, name }) => {
  const toBN = hre.ethers.BigNumber.from;
  const tx = await diamond.connect(operator).createReserve(zoneId, name, 0, []);
  const receipt = await tx.wait();
  return toBN(receipt.events[0].topics[2]).toNumber();
};

const _createLedger = async ({ operator, diamond, name, slave }) => {
  const toBN = hre.ethers.BigNumber.from;
  const tx = await diamond.connect(operator).createLedger(name, slave, []);
  const receipt = await tx.wait();
  return toBN(receipt.events[0].topics[1]).toNumber();
};

module.exports = {
  ZeroAddress,
  ZeroHash,
  ZeroBytes32,
  MaxInt,
  Erc165InterfaceId,
  Erc20InterfaceId,
  Erc721InterfaceId,
  Erc721MetadataInterfaceId,
  Erc721TokenReceiverInterfaceId,
  Erc1155InterfaceId,
  Erc1155MetadataURIInterfaceId,
  Erc1155TokenReceiverInterfaceId,
  _nowTs,
  _setChainTs,
  _getChainTs,
  _getRandomInt,
  _getRandomString,
  _hash,
  _hashStr,
  _hashAddress,
  _authzHashStr,
  _authzHashAddress,
  _authzHashSelector,
  _racAccountHash,
  _racVaultHash,
  _racReserveIdHash,
  _racMix2Hash,
  _racMix3Hash,
  _racMix4Hash,
  _racContractHash,
  _racTokenIdHash,
  _racLedgerIdHash,
  _getAgoraSpecialPeriodId,
  _getApprovedAdminTask,
  _getNonApprovedAdminTask,
  _getApprovedTask,
  _getNonApprovedTask,
  _createReserve,
  _createLedger,
};
