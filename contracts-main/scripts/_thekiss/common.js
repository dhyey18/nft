const hre = require('hardhat');
const readline = require('readline');

/* eslint-disable no-undef */

const ZeroAddress = '0x0000000000000000000000000000000000000000';

const _getNetwork = () => {
  const network = hre.network.name;
  if (network === 'goerli') {
    return {
      name: network,
      isGoerli: true,
      isSepolia: false,
      isMainnet: false,
    };
  }
  if (network === 'sepolia') {
    return {
      name: network,
      isGoerli: false,
      isSepolia: true,
      isMainnet: false,
    };
  }
  if (network === 'thekissmod') {
    return {
      name: network,
      isGoerli: false,
      isSepolia: false,
      isMainnet: true,
    };
  }
  console.log('FATAL: unknown network :', network);
  process.exit(1);
};

const getAccounts = async () => {
  const network = _getNetwork();
  if (network.isGoerli || network.isSepolia) {
    const [admin1, admin2, admin3, admin4, admin5] =
      await ethers.getSigners();
    console.log({
      admin1: admin1.address,
      admin2: admin2.address,
      admin3: admin3.address,
      admin4: admin4.address,
      admin5: admin5.address,
    });
    return {
      admin1,
      admin2,
      admin3,
      admin4,
      admin5,
    };
  } else if (network.isMainnet) {
    const [admin1] = await ethers.getSigners();
    console.log({
      admin1: admin1.address,
    });
    return { admin1 };
  }
};

const getAddresses = () => {
  const network = _getNetwork();
  let addresses;
  if (network.isGoerli) {
    addresses = {
      adminCAddress: '0xc95F437E16E27ee3e375528C54914a4E3c30b358',
      artDropCAddress: '0xbe4b576245Ae007C4052336e790db0DB12953599',
      egwCAddress: '0x9bc58851f8e68c7ebe68a4ab9680763a57c7488d',
      paymentAdapterCAddress: '0x6C675558cD4c34C816daf7B4B73eda81cb019E02',
      payoutAddress: '',
    };
  } else if (network.isSepolia) {
    // Populated after running deploy-sepolia-all.js
    addresses = {
      adminCAddress: process.env.SEPOLIA_ADMIN_CONTRACT || '',
      artDropCAddress: process.env.SEPOLIA_ART_DROP_CONTRACT || '',
      egwCAddress: process.env.SEPOLIA_MOCK_EGW_CONTRACT || '',
      paymentAdapterCAddress: process.env.SEPOLIA_PAYMENT_ADAPTER_CONTRACT || '',
      payoutAddress: '',
    };
  } else if (network.isMainnet) {
    addresses = {
      adminCAddress: '0x554823B9dDB01304252b84DAfedFB2214e7E5FD8',
      artDropCAddress: '0x54442d0a5849AC1CFedd78F892154328f2c5b238',
      egwCAddress: '0xcb44d956d90869b451a2ae19217ed09392be8dc5',
      paymentAdapterCAddress: '0xe29eA2B4A51f5D9821F206Df18c3473592997E30',
      payoutAddress: '0xb4e4C9957831c63421d98A89Bcaad055D42cB2D8',
    };
  }
  console.log(addresses);
  return addresses;
};

const getEgwPlanId = () => {
  const network = _getNetwork();
  if (network.isGoerli) {
    return 1;
  } else if (network.isMainnet) {
    return 2;
  }
};

const fromWei = ethers.utils.formatEther;
const toETH = ethers.utils.parseEther;

const runTx = async (call) => {
  const tx = await call;
  console.log('tx hash', tx.hash);
  const receipt = await tx.wait();
  return receipt;
};

const getApprovedTask = async () => {
  const network = _getNetwork();
  if (network.isGoerli) {
    console.log('creating the task ...');
    const receipt = await runTx(
      adminC.connect(admin1).createTask('Example task')
    );
    const taskId = receipt.events[0].args[1].toNumber();
    console.log('task ' + taskId + ' is created');

    console.log('admin 1 approving the task ...');
    await runTx(adminC.connect(admin1).approveTask(taskId));

    console.log('admin 2 approving the task ...');
    await runTx(adminC.connect(admin2).approveTask(taskId));

    console.log('admin 3 approving the task ...');
    await runTx(adminC.connect(admin3).approveTask(taskId));

    console.log('admin 4 approving the task ...');
    await runTx(adminC.connect(admin4).approveTask(taskId));

    return taskId;
  } else if (network.isMainnet) {
    let cont = true;
    while (cont) {
      const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
      });
      try {
        const taskId = await new Promise((resolve) => {
          rl.question('Enter the task Id? ', (taskId) => {
            rl.close();
            resolve(parseInt(taskId));
          });
        });
        if (Number.isInteger(taskId)) {
          return taskId;
        }
        console.log('ERR: invalid input');
        process.exit(1);
      } catch (e) {
        console.error(e);
        process.exit(1);
      }
    }
  }
};

module.exports = {
  ZeroAddress,
  getAccounts,
  getAddresses,
  getEgwPlanId,
  fromWei,
  toETH,
  runTx,
  getApprovedTask,
};
