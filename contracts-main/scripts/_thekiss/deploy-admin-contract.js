/* eslint-disable no-undef */

const {
  getAccounts,
} = require('./common');

async function main() {

  const { admin1 } = await getAccounts();

  console.log('deploying ...');

  const arteQAdminContract = await hre.ethers.getContractFactory('arteQAdmin', admin1);
  adminC = await arteQAdminContract.deploy([
    admin1.address,
    admin2.address,
    admin3.address,
    admin4.address,
    admin5.address,
  ]);
  await adminC.deployed();
  console.log('adminC: ' + adminC.address);
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
