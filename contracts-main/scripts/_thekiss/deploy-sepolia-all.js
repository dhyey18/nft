/* eslint-disable no-undef */
/**
 * Comprehensive Sepolia deployment script for Kiss NFT.
 *
 * Deploys:
 *   1. arteQAdmin       (5 admin accounts from HD wallet)
 *   2. arteQArtDrop     (NFT drop contract)
 *   3. MockEGW          (mock exchange gateway for testing)
 *   4. arteQPaymentAdapter
 *
 * Then sets up:
 *   - admin1 as operator
 *   - Advance stage 0 → 1 (whitelist stage)
 *   - Whitelist admin1 address (5 tokens)
 *   - Advance stage 1 → 2
 *   - Advance stage 2 → 3 (reservation stage — where payments happen)
 *   - Set price to 0.00001 ETH
 *   - paymentAdapter as operator
 *
 * Usage:
 *   MNEMONIC="your 12 word phrase" npx hardhat run scripts/_thekiss/deploy-sepolia-all.js --network sepolia
 *
 * Requirements:
 *   - accounts[0] (admin1) needs ~0.2 Sepolia ETH
 *   - Sepolia faucets: https://sepoliafaucet.com/ or https://faucet.quicknode.com/ethereum/sepolia
 */

const { ethers } = require('hardhat');

const PRICE_PER_TOKEN_ETH = '0.00001'; // 0.00001 ETH per NFT
const FIAT_PRICE_PER_TOKEN_MICRO_EUR = 1850 * 10 ** 6; // 1850 EUR in MicroEUR

const GAS_FUNDING_AMOUNT = ethers.utils.parseEther('0.005'); // fund each approver with 0.005 ETH

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const runTx = async (call, label) => {
  process.stdout.write(`  ${label} ... `);
  const tx = await call;
  await tx.wait();
  console.log(`done (tx: ${tx.hash})`);
  return tx;
};

// Creates a task and gets 3 approvals (admin1, admin2, admin3) to reach the threshold
const getApprovedTask = async (adminC, admin1, admin2, admin3) => {
  await runTx(
    adminC.connect(admin1).createTask('Sepolia test task'),
    'creating task'
  );
  const filter = adminC.filters.TaskCreated();
  const events = await adminC.queryFilter(filter, 'latest');
  const taskId = events[events.length - 1].args[1].toNumber();
  console.log(`  task #${taskId} created`);

  await runTx(adminC.connect(admin1).approveTask(taskId), 'admin1 approves');
  await runTx(adminC.connect(admin2).approveTask(taskId), 'admin2 approves');
  await runTx(adminC.connect(admin3).approveTask(taskId), 'admin3 approves');

  return taskId;
};

async function main() {
  const signers = await ethers.getSigners();
  const [admin1, admin2, admin3, admin4, admin5] = signers;

  console.log('\n=== SEPOLIA DEPLOYMENT ===');
  console.log('admin1 (deployer):', admin1.address);
  console.log('admin2:', admin2.address);
  console.log('admin3:', admin3.address);
  console.log('admin4:', admin4.address);
  console.log('admin5:', admin5.address);

  const balance = await admin1.getBalance();
  console.log(`\nadmin1 balance: ${ethers.utils.formatEther(balance)} ETH`);
  if (balance.lt(ethers.utils.parseEther('0.05'))) {
    console.error('ERROR: admin1 needs at least 0.05 Sepolia ETH. Get some from https://sepoliafaucet.com/');
    process.exit(1);
  }

  // ── Step 1: Fund admin2 and admin3 for task approvals ──────────────────────
  console.log('\n[1/8] Funding admin2 and admin3 for approvals...');
  const admin2Balance = await admin2.getBalance();
  const admin3Balance = await admin3.getBalance();

  if (admin2Balance.lt(GAS_FUNDING_AMOUNT)) {
    await runTx(
      admin1.sendTransaction({ to: admin2.address, value: GAS_FUNDING_AMOUNT }),
      `funding admin2 with ${ethers.utils.formatEther(GAS_FUNDING_AMOUNT)} ETH`
    );
  } else {
    console.log('  admin2 already funded');
  }
  if (admin3Balance.lt(GAS_FUNDING_AMOUNT)) {
    await runTx(
      admin1.sendTransaction({ to: admin3.address, value: GAS_FUNDING_AMOUNT }),
      `funding admin3 with ${ethers.utils.formatEther(GAS_FUNDING_AMOUNT)} ETH`
    );
  } else {
    console.log('  admin3 already funded');
  }

  // ── Step 2: Deploy arteQAdmin ───────────────────────────────────────────────
  console.log('\n[2/8] Deploying arteQAdmin...');
  const arteQAdminFactory = await ethers.getContractFactory('arteQAdmin', admin1);
  const adminC = await arteQAdminFactory.deploy([
    admin1.address,
    admin2.address,
    admin3.address,
    admin4.address,
    admin5.address,
  ]);
  await adminC.deployed();
  console.log('  arteQAdmin deployed:', adminC.address);

  // ── Step 3: Deploy arteQArtDrop ────────────────────────────────────────────
  console.log('\n[3/8] Deploying arteQArtDrop...');
  const arteQArtDropFactory = await ethers.getContractFactory('arteQArtDrop', admin1);
  const artDropC = await arteQArtDropFactory.deploy(
    adminC.address,
    'The Kiss by Gustav Klimt - Belvedere + arteQ [Sepolia Test]',
    'TheKissNFTDropSepoliaTest',
    ethers.utils.parseEther(PRICE_PER_TOKEN_ETH),
    ethers.utils.parseEther('0.00'),
    'ipfs://QmR3bo4GZM3faHdSXrma1a3byN8MbEesCcKeXdufxoA2NU',
    'ipfs://QmPUBpKwmLHEM75xhPo8PdL9qR5kLd12zy8p9meNTvHWn7'
  );
  await artDropC.deployed();
  console.log('  arteQArtDrop deployed:', artDropC.address);

  // ── Step 4: Deploy MockEGW ─────────────────────────────────────────────────
  console.log('\n[4/8] Deploying MockEGW...');
  const mockEGWFactory = await ethers.getContractFactory('MockEGW', admin1);
  const mockEGW = await mockEGWFactory.deploy();
  await mockEGW.deployed();
  console.log('  MockEGW deployed:', mockEGW.address);

  // ── Step 5: Deploy arteQPaymentAdapter ────────────────────────────────────
  console.log('\n[5/8] Deploying arteQPaymentAdapter...');
  const arteQPaymentAdapterFactory = await ethers.getContractFactory('arteQPaymentAdapter', admin1);
  const paymentAdapterC = await arteQPaymentAdapterFactory.deploy(
    adminC.address,
    artDropC.address,
    mockEGW.address,
    1, // egwPlanId
    FIAT_PRICE_PER_TOKEN_MICRO_EUR,
    'MicroEUR',
    admin1.address, // payout address
  );
  await paymentAdapterC.deployed();
  console.log('  arteQPaymentAdapter deployed:', paymentAdapterC.address);

  // ── Step 6: Setup — add admin1 as finalizer first ────────────────────────
  console.log('\n[6/8] Setting up contracts...');

  // The arteQArtDrop contract calls finalizeTask on adminC via its adminApprovalRequired modifier.
  // Inside finalizeTask, msg.sender is the arteQArtDrop contract address (not admin1).
  // So we must register arteQArtDrop itself as a finalizer.
  console.log('\n  [6a] Add arteQArtDrop contract as finalizer');
  let taskId = await getApprovedTask(adminC, admin1, admin2, admin3);
  await runTx(adminC.connect(admin1).addFinalizer(taskId, artDropC.address), 'addFinalizer(artDropC)');

  console.log('\n  [6b] Advance stage 0 → 1 (whitelisting)');

  taskId = await getApprovedTask(adminC, admin1, admin2, admin3);
  await runTx(artDropC.connect(admin1).advanceStage(taskId), 'advancing stage');
  console.log('  stage is now:', (await artDropC.stage()).toString());

  // ── Step 7: Add admin1 as operator, whitelist, advance to stage 3 ─────────
  console.log('\n  [6c] Add admin1 as operator');
  taskId = await getApprovedTask(adminC, admin1, admin2, admin3);
  await runTx(artDropC.connect(admin1).addOperator(taskId, admin1.address), 'addOperator(admin1)');

  console.log('\n  [6d] Whitelisting addresses with 5 tokens each');
  const toWhitelist = [admin1.address];
  const whitelistTarget = process.env.WHITELIST_ADDRESS;
  if (whitelistTarget && ethers.utils.isAddress(whitelistTarget) && whitelistTarget.toLowerCase() !== admin1.address.toLowerCase()) {
    toWhitelist.push(whitelistTarget);
    console.log('  also whitelisting:', whitelistTarget);
  }
  await runTx(
    artDropC.connect(admin1).addToWhitelistedAccounts(
      toWhitelist,
      toWhitelist.map(() => 5)
    ),
    'whitelisting addresses'
  );

  console.log('\n  [6e] Advance stage 1 → 2');
  taskId = await getApprovedTask(adminC, admin1, admin2, admin3);
  await runTx(artDropC.connect(admin1).advanceStage(taskId), 'advancing stage');
  console.log('  stage is now:', (await artDropC.stage()).toString());

  console.log('\n  [6f] Advance stage 2 → 3 (reservation/purchase stage)');
  taskId = await getApprovedTask(adminC, admin1, admin2, admin3);
  await runTx(artDropC.connect(admin1).advanceStage(taskId), 'advancing stage');
  console.log('  stage is now:', (await artDropC.stage()).toString());

  console.log('\n  [6g] Add paymentAdapter as operator');
  taskId = await getApprovedTask(adminC, admin1, admin2, admin3);
  await runTx(
    artDropC.connect(admin1).addOperator(taskId, paymentAdapterC.address),
    'addOperator(paymentAdapter)'
  );

  console.log('\n  [6h] Set price to', PRICE_PER_TOKEN_ETH, 'ETH');
  taskId = await getApprovedTask(adminC, admin1, admin2, admin3);
  await runTx(
    artDropC.connect(admin1).setPricePerToken(taskId, ethers.utils.parseEther(PRICE_PER_TOKEN_ETH)),
    'setPricePerToken'
  );

  // ── Final: Print all addresses ─────────────────────────────────────────────
  console.log('\n========================================');
  console.log('DEPLOYMENT COMPLETE — Sepolia Addresses:');
  console.log('========================================');
  console.log('ADMIN_CONTRACT   :', adminC.address);
  console.log('ART_DROP_CONTRACT:', artDropC.address);
  console.log('MOCK_EGW         :', mockEGW.address);
  console.log('PAYMENT_ADAPTER  :', paymentAdapterC.address);
  console.log('DEPLOYER_ADDRESS :', admin1.address);
  console.log('\nUpdate your .env files with:');
  console.log(`ART_DROP_CONTRACT=${artDropC.address}`);
  console.log(`PAYMENT_ADAPTER_CONTRACT=${paymentAdapterC.address}`);
  console.log(`MOCK_BLOCKCHAIN=false`);
  console.log(`NETWORK=sepolia`);
  console.log(`RPC_URL=https://rpc.ankr.com/eth_sepolia`);
  console.log('\nUpdate your frontend .env.local with:');
  console.log(`VITE_PUBLIC_NETWORK=sepolia`);
  console.log(`VITE_PUBLIC_ART_DROP_CONTRACT=${artDropC.address}`);
  console.log(`VITE_PUBLIC_PAYMENT_ADAPTER_CONTRACT=${paymentAdapterC.address}`);
  console.log(`VITE_PUBLIC_RPC_URL=https://rpc.ankr.com/eth_sepolia`);
  console.log('\nSepolia Etherscan:');
  console.log(`https://sepolia.etherscan.io/address/${artDropC.address}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
