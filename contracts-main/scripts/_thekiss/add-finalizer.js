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

  console.log('is artDropC a finalizer? ',
    await adminC.connect(admin1).isFinalizer(artDropC.address));
  const taskId = await getApprovedTask();
  await runTx(adminC.connect(admin1).addFinalizer(taskId, artDropC.address));
  console.log('artDropC is set as finalizer');
  console.log('is artDropC a finalizer? ',
    await adminC.connect(admin1).isFinalizer(artDropC.address));
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
