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

  console.log('stage: ', await artDropC.connect(admin1).stage());
  const taskId = await getApprovedTask();
  await runTx(artDropC.connect(admin1).retreatStage(taskId));
  console.log('retreating the stage is complete');
  console.log('stage: ', await artDropC.connect(admin1).stage());
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
