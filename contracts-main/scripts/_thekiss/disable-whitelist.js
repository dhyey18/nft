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

  console.log('whitelisting enabled: ',
    !(await artDropC.connect(admin1).canReserveWithoutBeingWhitelisted()));
  const taskId = await getApprovedTask();
  await runTx(artDropC.connect(admin1).setCanReserveWithoutBeingWhitelisted(taskId, true));
  console.log('new settings are applied');
  console.log('whitelisting enabled: ',
    !(await artDropC.connect(admin1).canReserveWithoutBeingWhitelisted()));
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
