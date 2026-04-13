/* eslint-disable no-undef */

const {
  getAccounts,
  getAddresses,
  fromWei,
  toETH,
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

  console.log('current price:', fromWei(await artDropC.connect(admin1).pricePerToken()), 'ETH');
  const taskId = await getApprovedTask();
  await runTx(artDropC.connect(admin1).setPricePerToken(taskId, toETH('100000')));
  console.log('advancing the stage is complete');
  console.log('new price:', fromWei(await artDropC.connect(admin1).pricePerToken()), 'ETH');
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
