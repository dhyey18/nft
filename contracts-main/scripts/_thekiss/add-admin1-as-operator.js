/* eslint-disable no-undef */

const {
  getAccounts,
  getAddresses,
  runTx,
  getApprovedTask,
} = require('./common');

async function main() {

  const { admin1 } = await getAccounts();
  const { adminCAddress, artDropCAddress } = getAddresses();

  const arteQAdminContract = await hre.ethers.getContractFactory('arteQAdmin', admin1);
  adminC = await arteQAdminContract.attach(adminCAddress);
  console.log('adminC: ' + adminC.address);

  const arteQArtDropContract = await ethers.getContractFactory('arteQArtDrop', admin1);
  const artDropC = await arteQArtDropContract.attach(artDropCAddress);
  console.log('artDropC:', artDropC.address);

  const operator = admin1;

  console.log('is admin1 an operator? ',
    await artDropC.connect(admin1).isOperator(operator.address));
  const taskId = await getApprovedTask();
  await runTx(artDropC.connect(admin1).addOperator(taskId, operator.address));
  console.log('admin1 is set as operator');
  console.log('is admin1 an operator? ',
    await artDropC.connect(admin1).isOperator(operator.address));
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
