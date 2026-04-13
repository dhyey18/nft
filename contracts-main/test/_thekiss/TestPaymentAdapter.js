/*
 * This file is part of the Qomet Technologies contracts (https://github.com/qomet-tech/contracts).
 * Copyright (c) 2022 Qomet Technologies (https://qomet.tech)
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, version 3.
 *
 * This program is distributed in the hope that it will be useful, but
 * WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU
 * General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program. If not, see <http://www.gnu.org/licenses/>.
 */

/* eslint-disable no-undef */

const chai = require('chai');
const expect = chai.expect;

const {
  ethers
} = require('hardhat');
const {
  ZeroAddress,
  _hashStr,
  _nowTs,
  _getApprovedAdminTask,
} = require('../helpers');

const expectPoolReserves = async ({
  token0,
  token1,
  amount0,
  amount1
}) => {
  const pair1 = await uniswapV2Factory.getPair(token0.address, token1.address);
  const pair2 = await uniswapV2Factory.getPair(token1.address, token0.address);
  expect(pair1).to.equal(pair2);
  const pairContract = await UniswapV2PairContractFactory.attach(pair1);
  const t0 = await pairContract.connect(trader1).token0();
  const t1 = await pairContract.connect(trader1).token1();
  if (t0 == token0.address) {
    expect(t1).to.equal(token1.address);
    const reserves = await pairContract.getReserves();
    expect(reserves[0]).to.equal(amount0);
    expect(reserves[1]).to.equal(amount1);
  } else {
    expect(t0).to.equal(token1.address);
    expect(t1).to.equal(token0.address);
    const reserves = await pairContract.getReserves();
    expect(reserves[0]).to.equal(amount1);
    expect(reserves[1]).to.equal(amount0);
  }
};
exports.expectPoolReserves = expectPoolReserves;

const addLiquidity = async ({
  token0,
  token1,
  amount0,
  amount1
}) => {
  await uniswapV2Router02.connect(deployer).addLiquidity(
    token0.address,
    token1.address,
    amount0,
    amount1,
    amount0,
    amount1,
    deployer.address,
    _nowTs() * 10,
  );
  await expectPoolReserves({
    token0,
    token1,
    amount0,
    amount1,
  });
  await expectPoolReserves({
    token0: token1,
    token1: token0,
    amount0: amount1,
    amount1: amount0,
  });
};
exports.addLiquidity = addLiquidity;

const createTask = async () => {
  await expect(arteQAdminContract.connect(trader1).createTask('createATask'))
    .to.be.revertedWith('arteQAdmin: not an admin account');
  const tx = await arteQAdminContract.connect(admin1).createTask('createATask');
  const receipt = await tx.wait();
  const topicId = _hashStr('TaskCreated(address,uint256,string)');
  let taskId = 0;
  for (const e of receipt.events) {
    if (topicId === e.topics[0]) {
      taskId = e.args.taskId;
      break;
    }
  }
  await arteQAdminContract.connect(admin2).approveTask(taskId);
  await arteQAdminContract.connect(admin3).approveTask(taskId);
  await arteQAdminContract.connect(admin4).approveTask(taskId);
  return taskId;
};
exports.createTask = createTask;

const advanceDropStage = async () => {
  const advanceStageTask = await createTask();
  const tx = await arteQArtDropContract.connect(admin1).advanceStage(advanceStageTask);
  const receipt = await tx.wait();
  const topicId = _hashStr('StageChanged(address,uint256,int256,int256)');
  let stageNumber = 0;
  for (const e of receipt.events) {
    if (topicId === e.topics[0]) {
      stageNumber = e.args[3];
      break;
    }
  }
  return stageNumber;
};

const retreatDropStage = async () => {
  const retreatStageTask = await createTask();
  const tx = await arteQArtDropContract.connect(admin1).retreatStage(retreatStageTask);
  const receipt = await tx.wait();
  const topicId = _hashStr('StageChanged(address,uint256,int256,int256)');
  let stageNumber = 0;
  for (const e of receipt.events) {
    if (topicId === e.topics[0]) {
      stageNumber = e.args[3];
      break;
    }
  }
  return stageNumber;
};

const check_whitelisting = async() =>{
  await expect(arteQArtDropContract.connect(admin1)
    .addToWhitelistedAccounts([trader1.address, trader2.address], [1, 2]))
    .to.be.revertedWith('arteQArtDrop: not an operator account');
  await expect(arteQArtDropContract.connect(operator)
    .addToWhitelistedAccounts([], [10, 20]))
    .to.be.revertedWith('arteQArtDrop: zero length');
  await expect(arteQArtDropContract.connect(operator)
    .addToWhitelistedAccounts([trader1.address, trader2.address], []))
    .to.be.revertedWith('arteQArtDrop: zero length');
  await expect(arteQArtDropContract.connect(operator)
    .addToWhitelistedAccounts([trader1.address], [1, 2]))
    .to.be.revertedWith('arteQArtDrop: different lengths');
  await expect(arteQArtDropContract.connect(operator)
    .addToWhitelistedAccounts([ZeroAddress], [1]))
    .to.be.revertedWith('arteQArtDrop: cannot whitelist zero address');
  await expect(arteQArtDropContract.connect(operator)
    .addToWhitelistedAccounts([trader1.address], [0]))
    .to.be.revertedWith('arteQArtDrop: invalid nr of tokens to obtain');
  await expect(arteQArtDropContract.connect(operator)
    .addToWhitelistedAccounts([arteQAdminContract.address], [5]))
    .to.be.revertedWith('arteQArtDrop: cannot whitelist a contract');
};

const check_reserve_for_account = async() =>{
  await expect(arteQArtDropContract.connect(admin1)
    .reserveTokensForAccounts([trader1.address, trader2.address],[1, 2]))
    .to.be.revertedWith('arteQArtDrop: not an operator account');
  await expect(arteQArtDropContract.connect(operator)
    .reserveTokensForAccounts([trader1.address],[1, 2]))
    .to.be.revertedWith('arteQArtDrop: different lengths');
  await expect(arteQArtDropContract.connect(operator)
    .reserveTokensForAccounts([trader1.address],[]))
    .to.be.revertedWith('arteQArtDrop: zero length');
  await expect(arteQArtDropContract.connect(operator)
    .reserveTokensForAccounts([],[1, 2]))
    .to.be.revertedWith('arteQArtDrop: zero length');
  await expect(arteQArtDropContract.connect(operator)
    .reserveTokensForAccounts([ZeroAddress],[1]))
    .to.be.revertedWith('arteQArtDrop: cannot be zero address');
  await expect(arteQArtDropContract.connect(operator)
    .reserveTokensForAccounts([trader1.address],[2]))
    .to.be.revertedWith('arteQArtDrop: exceeding the reservation allowance');
};

const check_reserve_token = async() =>{
  await expect(arteQArtDropContract.connect(trader2).reserveTokens(1))
    .to.be.revertedWith('arteQArtDrop: zero funds');
  await expect(arteQArtDropContract.connect(trader2).reserveTokens(0, {value: ethers.utils.parseEther('1')}))
    .to.be.revertedWith('arteQArtDrop: zero tokens to reserve');
  await expect(arteQArtDropContract.connect(trader3).reserveTokens(2, {value: ethers.utils.parseEther('1')}))
    .to.be.revertedWith('arteQArtDrop: not a whitelisted account');
  await expect(arteQArtDropContract.connect(trader2).reserveTokens(4, {value: ethers.utils.parseEther('2')}))
    .to.be.revertedWith('arteQArtDrop: exceeding the reservation allowance');
  await expect( arteQArtDropContract.connect(trader2).reserveTokens(2, {value: ethers.utils.parseEther('2')}))
    .to.be.revertedWith('arteQArtDrop: insufficient funds');
};

/* eslint-disable no-undef */
describe('arteQ Payment Adapter Tests', () => {

  beforeEach(async () => {

    toBN = hre.ethers.BigNumber.from;
    int2bytes32 = (n) => ethers.utils.hexZeroPad(ethers.utils.hexlify(n), 32);
    provider = waffle.provider;
    ETH = ethers.utils.parseEther;
    str2bytes = ethers.utils.toUtf8Bytes;
    str2hex = (s) => ethers.utils.hexlify(ethers.utils.toUtf8Bytes(s));

    provider = waffle.provider;
    [
      deployer,
      admin1, admin2, admin3, admin4, admin5,
      creator,
      approver1, approver2, approver3,
      executor,
      authzAdmin1, authzAdmin2,
      diamondAdmin1, diamondAdmin2,
      trader1, trader2, trader3, trader4, trader5, trader6, trader7, trader8,
      vault1,
      egwModerator,
      egwFeeCollector,
      paymentCollector,
    ] = await ethers.getSigners();

    DiamondContractFactory =
      await hre.ethers.getContractFactory('Diamond', deployer);

    TestERC20Factory = await hre.ethers.getContractFactory('TestERC20', deployer);
    TestChainlinkAggregatorFactory =
      await hre.ethers.getContractFactory('TestChainlinkAggregator', deployer);
    UniswapV2FactoryContractFactory =
      await hre.ethers.getContractFactory('UniswapV2Factory', deployer);
    UniswapV2PairContractFactory =
      await hre.ethers.getContractFactory('UniswapV2Pair', deployer);
    UniswapV2Router02ContractFactory =
      await hre.ethers.getContractFactory('UniswapV2Router02', deployer);

    // =====================================================================
    // ===================== deploy uniswap-v2 factory =====================
    // =====================================================================
    uniswapV2Factory = await UniswapV2FactoryContractFactory.deploy(ZeroAddress);
    await uniswapV2Factory.deployed();

    // =====================================================================
    // ======================== deploy WETH contracts ======================
    // =====================================================================
    wethContract = await TestERC20Factory.deploy('WETH', 'WETH', ETH('' + 10 ** 9));
    await wethContract.deployed();
    expect(await wethContract.balanceOf(deployer.address)).to.equal(ETH('' + 10 ** 9));

    // =====================================================================
    // =================== deploy uniswap-v2i router02 =====================
    // =====================================================================
    uniswapV2Router02 = await UniswapV2Router02ContractFactory.deploy(
      uniswapV2Factory.address,
      wethContract.address,
    );
    await uniswapV2Router02.deployed();

    await wethContract.connect(deployer).approve(
      uniswapV2Router02.address, ETH('1000'));

    // =====================================================================
    // ======================== deploy USDT contract =======================
    // =====================================================================
    usdtContract = await TestERC20Factory.deploy('USDT', 'USDT', 10 ** 15); // 10^9 USDT
    await usdtContract.deployed();
    expect(await usdtContract.balanceOf(deployer.address)).to.equal(10 ** 15);

    await usdtContract.connect(deployer).approve(uniswapV2Router02.address, 10 ** 12);

    // set price of each WETH to 2000 USDT
    await addLiquidity({
      token0: wethContract,
      token1: usdtContract,
      amount0: ETH('10'),
      amount1: 10 * 2000 * 1000000, // 20,000 USDT
    });

    oneDollar = ethers.BigNumber.from(10 ** 6);
    oneDollarWei = ethers.BigNumber.from(5 * 10 ** 14);

    // =====================================================================
    // ======================= deploy ETHUSD contract ======================
    // =====================================================================
    ethUsdAggregator = await TestChainlinkAggregatorFactory.deploy();
    await ethUsdAggregator.deployed();
    await ethUsdAggregator.setDecimals(8);
    await ethUsdAggregator.setRatio(2000 * 10 ** 8); // 1 ETH = 2000 USD
    expect(await ethUsdAggregator.decimals()).to.equal(8);
    const [, ratio, , , ] = await ethUsdAggregator.latestRoundData();
    expect(ratio).to.equal(2000 * 10 ** 8);

    // =====================================================================
    // ======================= deploy EURUSD contract ======================
    // =====================================================================
    eurUsdAggregator = await TestChainlinkAggregatorFactory.deploy();
    await eurUsdAggregator.deployed();
    await eurUsdAggregator.setDecimals(8);
    await eurUsdAggregator.setRatio(2 * 10 ** 8); // 1 EUR = 2 USD
    expect(await eurUsdAggregator.decimals()).to.equal(8);
    const [, ratio2, , , ] = await eurUsdAggregator.latestRoundData();
    expect(ratio2).to.equal(2 * 10 ** 8);

    // =====================================================================
    // ======================= deploy GBPUSD contract ======================
    // =====================================================================
    gbpUsdAggregator = await TestChainlinkAggregatorFactory.deploy();
    await gbpUsdAggregator.deployed();
    await gbpUsdAggregator.setDecimals(8);
    await gbpUsdAggregator.setRatio(1.6 * 10 ** 8); // 1 GBP = 1.6 USD
    expect(await gbpUsdAggregator.decimals()).to.equal(8);
    const [, ratio3, , , ] = await gbpUsdAggregator.latestRoundData();
    expect(ratio3).to.equal(1.6 * 10 ** 8);

    // =====================================================================
    // ================ deploy the diamond factory contract ================
    // =====================================================================
    DiamondFactoryContractFactory =
      await hre.ethers.getContractFactory('DiamondFactory', deployer);
    diamondFactory = await DiamondFactoryContractFactory.deploy();
    await diamondFactory.deployed();

    // =====================================================================
    // ================ deploy the task-manager contract ===================
    // =====================================================================
    TaskManagerContractFactory =
      await hre.ethers.getContractFactory('TaskManager', deployer);
    tmContract = await TaskManagerContractFactory.deploy(
      [admin1, admin2, admin3, admin4].map((s) => s.address),
      [creator].map((s) => s.address),
      [approver1, approver2, approver3].map((s) => s.address),
      [executor].map((s) => s.address),
      false
    );
    await tmContract.deployed();

    // =====================================================================
    // ================ deploy authz diamond contract ======================
    // =====================================================================
    AuthDiamondContractFactory =
      await hre.ethers.getContractFactory('AuthzDiamond', deployer);
    authzDiamond = await AuthDiamondContractFactory.deploy(trader3.address);
    const tx = await authzDiamond.connect(trader3).initialize(
      'authz-diamond',
      tmContract.address,
      [authzAdmin1, authzAdmin2].map((s) => s.address),
      [diamondAdmin1, diamondAdmin2].map((s) => s.address),
    );
    const receipt = await tx.wait();
    expect(receipt.logs.length).to.equal(5);
    expect(await authzDiamond.connect(trader1).getTaskManager()).to.equal(tmContract.address);
    expect(await authzDiamond.connect(trader1).getDiamondName()).to.equal('authz-diamond');
    expect(await authzDiamond.connect(trader1).getDiamondVersion()).to.equal('2.3.0');
    contract = 1;
    const adminTaskId = await _getApprovedAdminTask(tmContract);
    await tmContract.connect(admin1).addFinalizer(adminTaskId, authzDiamond.address);

    // ================ deploy simple authz facet
    SimpleAuthzContractFactory =
      await hre.ethers.getContractFactory('SimpleAuthzFacet', deployer);
    simpleAuthzFacet = await SimpleAuthzContractFactory.deploy();
    expect(await simpleAuthzFacet.connect(trader1).getFacetName()).to.equal('simple-authz');
    expect(await simpleAuthzFacet.connect(trader1).getFacetVersion()).to.equal('1.0.0');
    const simpleAuthzFacetPI = await simpleAuthzFacet.connect(trader1).getFacetPI();
    expect(simpleAuthzFacetPI).to.deep.equal([
      'addAccount(bytes32)',
      'removeAccount(bytes32)',
      'authorize(bytes32,bytes32,bytes32[],uint256[])',
    ]);
    for (let i = 0; i < simpleAuthzFacetPI.length; i++) {
      expect(simpleAuthzFacet.functions[simpleAuthzFacetPI[i]]).to.be.not.undefined;
    }
    const simpleAuthzFacetPPI = await simpleAuthzFacet.connect(trader1).getFacetProtectedPI();
    expect(simpleAuthzFacetPPI).to.deep.equal([]);
    for (let i = 0; i < simpleAuthzFacetPPI.length; i++) {
      expect(simpleAuthzFacet.functions[simpleAuthzFacetPPI[i]]).to.be.not.undefined;
    }

    // ================ adding simple authz facet to authz diamond
    await authzDiamond.connect(diamondAdmin1).addFacets([simpleAuthzFacet.address]);
    proxyAuthzDiamond = await SimpleAuthzContractFactory.attach(authzDiamond.address);

    // =====================================================================
    // ================== deploying elysium gateway facet ==================
    // =====================================================================
    ElysiumFacetContractFactory =
      await hre.ethers.getContractFactory('ElysiumFacet', deployer);
    elysiumFacet = await ElysiumFacetContractFactory.deploy();
    expect(await elysiumFacet.connect(trader1).getFacetName()).to.equal('elysium');
    expect(await elysiumFacet.connect(trader1).getFacetVersion()).to.equal('2.3.0');
    const elysiumFacetPI = await elysiumFacet.connect(trader1).getFacetPI();
    expect(elysiumFacetPI).to.deep.equal([
      'isErc20Enabled(address)',
      'isErc20EnabledForPlan(uint256,address)',
      'getSupportedUsdPairs()',
      'isUsdPairEnabled(string)',
      'isUsdPairEnabledForPlan(uint256,string)',
      'getPlanPaymentIds(uint256)',
      'getPaymentInfo(uint256)',
      'convertMicroUSDToERC20(address,uint256)',
      'convertERC20ToMicroUSD(address,uint256)',
      'convertCurrencyToMicroUSD(uint256,string)',
      'convertMicroUSDToCurrency(uint256,string)',
      'generatePaymentQuote(uint256,(uint256,string,address)[],(address,address,uint256))',
      'processPayment(uint256,(uint256,string,address)[],(address,address,uint256),bytes)',
    ]);
    for (let i = 0; i < elysiumFacetPI.length; i++) {
      expect(elysiumFacet.functions[elysiumFacetPI[i]]).to.be.not.undefined;
    }
    expect(await elysiumFacet.connect(trader1).getFacetProtectedPI()).to.deep.equal([]);

    // =====================================================================
    // =================== deploying elysium admin facet ===================
    // =====================================================================
    ElysiumAdminFacetContractFactory =
      await hre.ethers.getContractFactory('ElysiumAdminFacet', deployer);
    elysiumAdminFacet = await ElysiumAdminFacetContractFactory.deploy();
    expect(await elysiumAdminFacet.connect(trader1)
      .getFacetName()).to.equal('elysium-admin');
    expect(await elysiumAdminFacet.connect(trader1).getFacetVersion()).to.equal('2.3.0');
    const elysiumAdminFacetPI = await elysiumAdminFacet.connect(trader1).getFacetPI();
    expect(elysiumAdminFacetPI).to.deep.equal([
      'initializeElysium((address,address,address,address,address,address,address))',
      'getElysiumSettings()',
      'setElysiumSettings(address,address,address,address)',
      'getErc20(address)',
      'updateErc20(address,bool)',
      'getUsdPair(string)',
      'updateUsdPair(string,address,int256,bool)',
      'getFeeModeTs(address)',
      'setFeeModeTs(address,uint256)',
      'getMultiTierPriceModifier(uint8,address)',
      'setMultiTierPriceModifier(uint8,address,uint256[],bool[],uint256[],uint256[],uint256[],uint256[])',
    ]);
    for (let i = 0; i < elysiumAdminFacetPI.length; i++) {
      expect(elysiumAdminFacet.functions[elysiumAdminFacetPI[i]]).to.be.not.undefined;
    }
    const elysiumAdminFacetPPI =
      await elysiumAdminFacet.connect(trader1).getFacetProtectedPI();
    expect(elysiumAdminFacetPPI).to.deep.equal([
      'setElysiumSettings(address,address,address,address)',
      'updateErc20(address,bool)',
      'updateUsdPair(string,address,int256,bool)',
      'setFeeModeTs(address,uint256)',
      'setMultiTierPriceModifier(uint8,address,uint256[],bool[],uint256[],uint256[],uint256[],uint256[])',
    ]);
    for (let i = 0; i < elysiumAdminFacetPPI.length; i++) {
      expect(elysiumAdminFacet.functions[elysiumAdminFacetPPI[i]]).to.be.not.undefined;
    }

    // =====================================================================
    // =============== deploying elysium plan manager facet ================
    // =====================================================================
    ElysiumPlanManagerFacetContractFactory =
      await hre.ethers.getContractFactory('ElysiumPlanManagerFacet', deployer);
    elysiumPlanManagerFacet = await ElysiumPlanManagerFacetContractFactory.deploy();
    expect(await elysiumPlanManagerFacet.connect(trader1)
      .getFacetName()).to.equal('elysium-plan-manager');
    expect(await elysiumPlanManagerFacet.connect(trader1).getFacetVersion()).to.equal('3.3.0');
    const elysiumPlanManagerFacetPI =
      await elysiumPlanManagerFacet.connect(trader1).getFacetPI();
    expect(elysiumPlanManagerFacetPI).to.deep.equal([
      'getNrOfPlans()',
      'setPlanInfo(uint256,string,bytes,uint256,uint256,uint256,bool,bool)',
      'addModeratorToPlan(uint256,address)',
      'removeModeratorFromPlan(uint256,address)',
      'getPlanFeeModeTs(uint256,address)',
      'setPlanFeeModeTs(uint256,address,uint256)',
      'getPlanMultiTierPriceModifier(uint256,uint8,address)',
      'setPlanMultiTierPriceModifier(uint256,uint8,address,uint256[],bool[],uint256[],uint256[],uint256[],uint256[])',
      'getNrOfPayments()',
      'addToPlanLogs(uint256,string)',
      'clearPlanLogs(uint256)',
      'planInfo(uint256)',
      'planUpdate(uint256,string,bytes,uint256)',
      'planModerators(uint256)',
      'planAddModerator(uint256,address)',
      'planRemoveModerator(uint256,address)',
      'planCallers(uint256)',
      'planAddCaller(uint256,address)',
      'planRemoveCaller(uint256,address)',
      'planEnableErc20(uint256,address,bool)',
      'planEnableUsdPair(uint256,string,bool)',
      'planGetDiscount(uint256,address)',
      'planSetDiscount(uint256,address,uint256[],bool[],uint256[],uint256[],uint256[],uint256[])',
      'createPlan(string,bytes,uint256,address,uint256,address[],address[],address[],string[])',
    ]);
    for (let i = 0; i < elysiumPlanManagerFacetPI.length; i++) {
      expect(elysiumPlanManagerFacet.functions[
        elysiumPlanManagerFacetPI[i]]).to.be.not.undefined;
    }
    const elysiumPlanManagerFacetPPI =
      await elysiumPlanManagerFacet.connect(trader1).getFacetProtectedPI();
    expect(elysiumPlanManagerFacetPPI).to.deep.equal([
      'setPlanInfo(uint256,string,bytes,uint256,uint256,uint256,bool,bool)',
      'addModeratorToPlan(uint256,address)',
      'removeModeratorFromPlan(uint256,address)',
      'setPlanFeeModeTs(uint256,address,uint256)',
      'setPlanMultiTierPriceModifier(uint256,uint8,address,uint256[],bool[],uint256[],uint256[],uint256[],uint256[])',
      'addToPlanLogs(uint256,string)',
      'clearPlanLogs(uint256)',
    ]);
    for (let i = 0; i < elysiumPlanManagerFacetPPI.length; i++) {
      expect(elysiumPlanManagerFacet.functions[
        elysiumPlanManagerFacetPPI[i]]).to.be.not.undefined;
    }

    // =====================================================================
    // ================ deploying elysium gateway diamond ==================
    // =====================================================================
    egwDiamond = await DiamondContractFactory.deploy([], trader4.address);
    await egwDiamond.deployed();
    await egwDiamond.connect(trader4).initialize(
      'elysium-gateway',
      tmContract.address,
      ZeroAddress,
      authzDiamond.address,
      'diamonds',
      [
        [],
        []
      ], // default apps
      [ // default facets
        elysiumFacet.address,
        elysiumAdminFacet.address,
        elysiumPlanManagerFacet.address,
      ],
      [
        [],
        []
      ], // default func sigs to protect and unprotect
      [], // default facets to freeze
      [false, false, false], // lock, freeze authz, freeze diamond
    );
    expect(await egwDiamond.connect(trader1)
      .getTaskManager()).to.equal(tmContract.address);

    egw = await ElysiumFacetContractFactory.attach(egwDiamond.address);
    egwAdmin = await ElysiumAdminFacetContractFactory.attach(egwDiamond.address);
    egwPM = await ElysiumPlanManagerFacetContractFactory.attach(egwDiamond.address);

    // =====================================================================
    // ===================== initialize elysium-gateway ====================
    // =====================================================================

    await egwAdmin.initializeElysium({
      uniswapV2Factory: uniswapV2Factory.address,
      wethAddress: wethContract.address,
      microUSDAddress: usdtContract.address,
      eurUsdPairAggregator: eurUsdAggregator.address,
      gbpUsdPairAggregator: gbpUsdAggregator.address,
      ethUsdPairAggregator: ethUsdAggregator.address,
      feeCollector: egwFeeCollector.address,
    });

    // =====================================================================
    // ======================== create an egw plan =========================
    // =====================================================================

    maxNegSlippage = 3; // 3%

    const tx2 = await egwPM.connect(egwModerator).createPlan(
      'test-plan',
      str2bytes('Test plan details'),
      maxNegSlippage,
      ZeroAddress, // payout
      0, // startTs
      [admin5.address], // moderators
      [], // callers
      [], // extraEnabledErc20s
      [], // extraEnabledUsdPairs
    );
    const receipt2 = await tx2.wait();
    const topicId = _hashStr('PlanUpdate(uint256)');
    egwPlanId = 0;
    for (const e of receipt2.events) {
      if (topicId === e.topics[0]) {
        egwPlanId = ethers.utils.defaultAbiCoder.decode(['uint256'], e.topics[1])[0];
        break;
      }
    }
    expect(egwPlanId).to.not.equal(0);
    expect(await egwPM.connect(admin5).getNrOfPlans()).to.be.equal(1) ;

    // =====================================================================
    // ==================== deploy the admin contract ======================
    // =====================================================================
    ArteQAdminContractFactory =
      await hre.ethers.getContractFactory('arteQAdmin', deployer);
    arteQAdminContract = await ArteQAdminContractFactory.deploy(
      [admin1, admin2, admin3, admin4, admin5].map((s) => s.address)
    );
    await arteQAdminContract.deployed();

    // =====================================================================
    // ================== deploy the art-drop contract =====================
    // =====================================================================
    ArteQArtDropContractFactory =
      await hre.ethers.getContractFactory('arteQArtDrop', deployer);
    arteQArtDropContract = await ArteQArtDropContractFactory.deploy(
      arteQAdminContract.address,
      'art-drop-name',
      'art-drop-symbol',
      ETH('1000'),
      0,
      'default-uri',
      'genesis-uri'
    );
    await arteQArtDropContract.deployed();

    // TODO(kam > soheil): please see if the following scenarios require their own test
    //                     case or they can be put here. I think you need to add new
    //                     functions to create tasks for admin contract and verify them
    //                     using admins. Admin Contract is a very simple form of our
    //                     task manger and it was the first implementation we had for
    //                     a multi-sig account.

    //Creating and approving a task to add a finalizer
    const addFinalizerTask1 = await createTask();
    await expect(arteQAdminContract.connect(admin1)
      .addFinalizer(12234, arteQArtDropContract.address))
      .to.be.revertedWith('arteQAdmin: task does not exist');
    await expect(arteQAdminContract.connect(trader1)
      .addFinalizer(addFinalizerTask1, arteQArtDropContract.address))
      .to.be.revertedWith('arteQAdmin: not an admin account');
    // TODO(kam > soheil): set art-drop as a finalizer for admin contract
    await arteQAdminContract.connect(admin1).addFinalizer(addFinalizerTask1, arteQArtDropContract.address);

    const setPriceTask1 = await createTask();
    await expect(arteQArtDropContract.setPricePerToken(setPriceTask1, 1000))
      .to.be.revertedWith('arteQArtDrop: only callable in not-locked stages');
    // TODO(kam > soheil): advance stages in order to mint tokens
    var stageNumber = await advanceDropStage();
    expect(stageNumber).to.be.equal(2); //WHITELISTING_STAGE
    await expect(arteQArtDropContract.connect(trader1).setPricePerToken(setPriceTask1, 1000))
      .to.be.revertedWith('arteQAdmin: not an admin account');
    // TODO(kam > soheil): set token price to 1000 ETH
    await arteQArtDropContract.connect(admin1).setPricePerToken(
      setPriceTask1, ethers.utils.parseEther('100000'));
    expect(await arteQArtDropContract.connect(trader1).pricePerToken())
      .to.be.equal(ethers.utils.parseEther('100000'));

    operator = trader3;
    // TODO(kam > soheil): set 'operator' as an operator for art-drop contract
    expect(await arteQArtDropContract.connect(trader1).isOperator(operator.address)).to.be.false;
    await expect(arteQArtDropContract.connect(admin1)
      .addOperator(123456, operator.address))
      .to.be.revertedWith('arteQAdmin: task does not exist');
    const addOperatorTask = await createTask();
    await arteQArtDropContract.connect(admin1).addOperator(addOperatorTask, operator.address);
    expect(await arteQArtDropContract.connect(trader1).isOperator(operator.address)).to.be.true;
    // TODO(kam > soheil): operator should be able to reserve tokens for accounts
    expect(await arteQArtDropContract.connect(trader1).nrOfReservedTokens()).to.be.equal(0);
    await expect(arteQArtDropContract.connect(operator)
      .reserveTokensForAccounts([trader1.address, trader2.address],[1, 2]))
      .to.be.revertedWith('arteQArtDrop: only callable in reservation and distribution stage');
    // Advance stage
    stageNumber = await advanceDropStage();
    expect(stageNumber).to.be.equal(3); //Reservation stage
    await expect(arteQArtDropContract.connect(operator)
      .reserveTokensForAccounts([trader1.address, trader2.address],[1, 2]))
      .to.be.revertedWith('arteQArtDrop: not a whitelisted account');
    // ================== whitelisting some accounts =====================
    await expect(arteQArtDropContract.connect(operator)
      .addToWhitelistedAccounts([trader1.address, trader2.address], [1, 2]))
      .to.be.revertedWith('arteQArtDrop: only callable in whitelisting stage');
    // Retreat Stage
    stageNumber = await retreatDropStage();
    expect(stageNumber).to.be.equal(2); //WHITELISTING_STAGE
    await check_whitelisting();
    await arteQArtDropContract.connect(operator)
      .addToWhitelistedAccounts([trader1.address, trader2.address],[1, 5]);
    // ================== reserve tokens for accounts =====================
    stageNumber = await advanceDropStage();
    expect(stageNumber).to.be.equal(3); //Reservation stage
    await check_reserve_for_account();
    await arteQArtDropContract.connect(operator)
      .reserveTokensForAccounts([trader1.address, trader2.address],[1, 2]);
    expect(await arteQArtDropContract.connect(trader1).nrOfReservedTokens()).to.be.equal(3);
    await check_reserve_token();
    expect(await arteQArtDropContract.connect(trader1).nrOfReservedTokens()).to.be.equal(3);
    expect(await arteQArtDropContract.connect(trader1).balanceOf(trader1.address)).to.be.equal(1);
    expect(await arteQArtDropContract.connect(trader1).balanceOf(trader2.address)).to.be.equal(2);
    // TODO(kam > soheil): normal trades should be able to reserve tokens for themeselves
    // =====================================================================
    // ================== deploy the art-drop contract =====================
    // =====================================================================
    ArteQPaymentAdapterContractFactory =
      await hre.ethers.getContractFactory('arteQPaymentAdapter', deployer);
    arteQPaymentAdapterContract = await ArteQPaymentAdapterContractFactory.deploy(
      arteQAdminContract.address,
      arteQArtDropContract.address,
      egwDiamond.address,
      egwPlanId,
      720 * 10 ** 6, // 500 EUR
      'MicroEUR',
      paymentCollector.address,
    );
    await arteQPaymentAdapterContract.deployed();

    // TODO(kam > soheil): set 'payment-adapter' as an operator for art-drop contract
    const addOperatorTask2 = await createTask();
    await arteQArtDropContract.connect(admin1)
      .addOperator(addOperatorTask2, arteQPaymentAdapterContract.address);
    expect(await arteQArtDropContract.connect(trader1)
      .isOperator(arteQPaymentAdapterContract.address)).to.be.true;
    // TODO(kam > soheil): 'payment-adapter' as an operator should be able to reserve
    //                     tokens for accounts via calling 'reserveTokens' function.
    await expect(arteQPaymentAdapterContract
      .reserveTokens(
        ZeroAddress,
        0,
        str2bytes('reserve 0 tokens'),
        {value: ethers.utils.parseEther('1')}))
      .to.be.revertedWith('AQPA:ZNT');
    await expect(arteQPaymentAdapterContract
      .reserveTokens(
        ZeroAddress,
        3,
        str2bytes('reserve 3 tokens'),
        {value: ethers.utils.parseEther('1')}))
      .to.be.revertedWith('EGWI:NOCALLER');
    // ================== adding arteQPaymentAdapterContract as a caller =====================

    await egwPM.connect(admin5).planAddCaller(egwPlanId, arteQPaymentAdapterContract.address);
    expect(await egwPM.planCallers(egwPlanId)).contains(arteQPaymentAdapterContract.address);

    expect(await provider.getBalance(trader1.address)).to.gt(ethers.utils.parseEther('2'));
    const disableWhitelisting = await createTask();
    await arteQArtDropContract.connect(admin1)
      .setCanReserveWithoutBeingWhitelisted(disableWhitelisting, true);
    // Check balances before reservation
    const trader1Balance = await provider.getBalance(trader1.address);
    const paymentCollectorBalance = await provider.getBalance(paymentCollector.address);
    const nrOfTokens = 3;
    await arteQPaymentAdapterContract.connect(trader1)
      .reserveTokens(
        ZeroAddress,
        nrOfTokens,
        str2bytes('reserve 3 tokens'),
        {value: ethers.utils.parseEther('3')});
    // TODO(kam > soheil): check balance of buyer after payment
    // TODO(kam > soheil): check balance of paymentCollector after payment
    const trader1NewBalance = await provider.getBalance(trader1.address);
    const paymentCollectorNewBalance = await provider.getBalance(paymentCollector.address);
    expect(Number((BigInt(trader1Balance) - BigInt(trader1NewBalance))/ BigInt(nrOfTokens*10**15)))
      .to.be.approximately(720,10);
    expect(Number(BigInt((BigInt(paymentCollectorNewBalance) - BigInt(paymentCollectorBalance)) / BigInt(nrOfTokens*10**15))))
      .to.be.equal(720);
    // TODO(kam > soheil): test read and set settings
    const adaptorSettings = await arteQPaymentAdapterContract.connect(trader1)
      .getAdapterSettings();
    expect(adaptorSettings.adminContract).to.be.equal(arteQAdminContract.address);
    expect(adaptorSettings.target).to.be.equal(arteQArtDropContract.address);
    expect(adaptorSettings.egw).to.be.equal(egwDiamond.address);
    expect(adaptorSettings.egwPlanId).to.be.equal(egwPlanId);
    expect(adaptorSettings.pricePerToken).to.be.equal(720 * 10 ** 6);
    expect(adaptorSettings.paymentCurrency).to.be.equal('MicroEUR');
    expect(adaptorSettings.payout).to.be.equal(paymentCollector.address);
    // TODO(kam > soheil): test buy after the price change to 1850 EUR
    const setPriceTask = await createTask();
    await expect(arteQPaymentAdapterContract.connect(admin4).setAdapterSettings(
      setPriceTask,
      egwDiamond.address,
      egwPlanId,
      1850 * 10**6,
      'MicroEUR',
      paymentCollector.address)).to.be.revertedWith('arteQAdmin: not a finalizer account');
    // ================== adding a finalizer =====================
    const addFinalizerTask = await createTask();
    await arteQAdminContract.connect(admin1).addFinalizer(addFinalizerTask, arteQPaymentAdapterContract.address);
    expect(await arteQAdminContract.connect(admin1).isFinalizer(arteQPaymentAdapterContract.address)).to.be.true;
    await arteQPaymentAdapterContract.connect(admin4).setAdapterSettings(
      setPriceTask,
      egwDiamond.address,
      egwPlanId,
      1850 * 10**6,
      'MicroEUR',
      paymentCollector.address);
    const trader2Balance = await provider.getBalance(trader2.address);
    const nrOfTokens1 = 1;
    await arteQPaymentAdapterContract.connect(trader2)
      .reserveTokens(
        ZeroAddress,
        nrOfTokens1,
        str2bytes('reserve 1 tokens'),
        {value: ethers.utils.parseEther('2')});
    // Checking balances after reservation
    const trader2NewBalance = await provider.getBalance(trader2.address);
    const paymentCollectorFinalBalance = await provider.getBalance(paymentCollector.address);
    expect(Number((BigInt(trader2Balance) - BigInt(trader2NewBalance))/ BigInt(nrOfTokens1*10**15)))
      .to.be.approximately(1850,20);
    expect(Number(BigInt((BigInt(paymentCollectorFinalBalance) - BigInt(paymentCollectorNewBalance)) / BigInt(nrOfTokens1*10**15))))
      .to.be.equal(1850);
    // TODO(kam > soheil): test quote generation
    const reservationQuote = await arteQPaymentAdapterContract.connect(trader1)
      .generateTokenReservationQuote(ZeroAddress, 3);
    expect(reservationQuote.quotes[0].amountMicroUSD).to.be.equal(1850 * 2 * 3 * 10**6);
    expect(reservationQuote.quotes[0].amountCrypto / 10**18).to.be.equal(1850 * 2 * 3 / 2000);

  });

  // =======================================================================================
  // ================================= supportsInterface ===================================
  // =======================================================================================

  it.only('[getAdapterSettings] must return the adapter settings ', async () => {
    const adaptorSettings = await arteQPaymentAdapterContract.connect(trader1)
      .getAdapterSettings();
    expect(adaptorSettings.adminContract).to.be.equal(arteQAdminContract.address);
    expect(adaptorSettings.target).to.be.equal(arteQArtDropContract.address);
    expect(adaptorSettings.egw).to.be.equal(egwDiamond.address);
    expect(adaptorSettings.egwPlanId).to.be.equal(egwPlanId);
    expect(adaptorSettings.pricePerToken).to.be.equal(1850 * 10 ** 6);
    expect(adaptorSettings.paymentCurrency).to.be.equal('MicroEUR');
    expect(adaptorSettings.payout).to.be.equal(paymentCollector.address);
  });

  it('[setAdapterSettings] must set the adapter settings ', async () => {
    const setSettingsTask = await createTask();
    await arteQPaymentAdapterContract.connect(admin4).setAdapterSettings(
      setSettingsTask,
      egwDiamond.address,
      egwPlanId,
      2222 * 10**6,
      'MicroUSD',
      trader1.address);
    const adaptorSettings = await arteQPaymentAdapterContract.connect(trader1)
      .getAdapterSettings();
    expect(adaptorSettings.adminContract).to.be.equal(arteQAdminContract.address);
    expect(adaptorSettings.target).to.be.equal(arteQArtDropContract.address);
    expect(adaptorSettings.egw).to.be.equal(egwDiamond.address);
    expect(adaptorSettings.egwPlanId).to.be.equal(egwPlanId);
    expect(adaptorSettings.pricePerToken).to.be.equal(2222 * 10 ** 6);
    expect(adaptorSettings.paymentCurrency).to.be.equal('MicroUSD');
    expect(adaptorSettings.payout).to.be.equal(trader1.address);
  });

  it('[generateTokenReservationQuote] must generate a quote ', async () => {
    const reservationQuote = await arteQPaymentAdapterContract.connect(trader1)
      .generateTokenReservationQuote(ZeroAddress, 3);
    expect(reservationQuote.quotes[0].amountMicroUSD).to.be.equal(1850 * 2 * 3 * 10**6);
    expect(reservationQuote.quotes[0].amountCrypto / 10**18).to.be.equal(1850 * 2 * 3 / 2000);
  });

  it('[reserveTokens] must reserve tokens ', async () => {
    expect(await arteQArtDropContract.connect(trader1).nrOfReservedTokens()).to.be.equal(7);

    var stageNumber = await retreatDropStage();
    expect(stageNumber).to.be.equal(2); //WHITELISTING_STAGE
    await arteQArtDropContract.connect(operator)
      .addToWhitelistedAccounts([trader3.address, trader4.address],[4, 5]);
    stageNumber = await advanceDropStage();
    expect(stageNumber).to.be.equal(3); //Reservation stage

    const reservationQuote2 = await arteQPaymentAdapterContract.connect(trader1)
      .generateTokenReservationQuote(ZeroAddress, 2);
    // console.log(reservationQuote2);
    const reservationQuote3 = await arteQPaymentAdapterContract.connect(trader1)
      .generateTokenReservationQuote(ZeroAddress, 3);

    const trader3Balance = await provider.getBalance(trader3.address);
    const trader4Balance = await provider.getBalance(trader4.address);
    const paymentCollectorBalance = await provider.getBalance(paymentCollector.address);

    await arteQPaymentAdapterContract.connect(trader3).reserveTokens(
      ZeroAddress, 2, str2bytes('Reserve 2 tokens'), {value: ethers.utils.parseEther('10')});
    await arteQPaymentAdapterContract.connect(trader4).reserveTokens(
      ZeroAddress, 3, str2bytes('Reserve 2 tokens'), {value: ethers.utils.parseEther('10')});

    const trader3NewBalance = await provider.getBalance(trader3.address);
    const trader4NewBalance = await provider.getBalance(trader4.address);

    expect(await arteQArtDropContract.connect(trader1).nrOfReservedTokens()).to.be.equal(12);
    expect(await arteQArtDropContract.connect(trader1).balanceOf(trader3.address)).to.be.equal(2);
    expect(await arteQArtDropContract.connect(trader1).balanceOf(trader4.address)).to.be.equal(3);

    // Checking balances after reservation
    const paymentCollectorNewBalance = await provider.getBalance(paymentCollector.address);
    expect(Number((BigInt(trader3Balance) - BigInt(trader3NewBalance))) / 10**18)
      .to.be.approximately(Number(BigInt(reservationQuote2.totalCrypto)) / 10**18, 0.01);
    expect(Number(BigInt(trader4Balance) - BigInt(trader4NewBalance))/ 10**18)
      .to.be.approximately(Number(BigInt(reservationQuote3.totalCrypto)) / 10**18, 0.1);
    expect(Number((BigInt(paymentCollectorNewBalance) - BigInt(paymentCollectorBalance))) / 10**18)
      .to.be.approximately(Number(BigInt(reservationQuote2.totalCrypto) +
        BigInt(reservationQuote3.totalCrypto)) / 10**18, 0.1);
  });
});
