/* eslint-disable no-undef */

const {
  getAccounts,
  getAddresses,
} = require('./common');

async function main() {

  const { admin1 } = await getAccounts();
  const { egwCAddress } = getAddresses();

  const ElysiumAdminFacetContract = await hre.ethers.getContractFactory('ElysiumAdminFacet', admin1);
  egwC = await ElysiumAdminFacetContract.attach(egwCAddress);
  console.log('egwC: ' + egwC.address);

  const settings = await egwC.getElysiumSettings();
  console.log({
    initialied: settings[0],
    uniswapV2Factory: settings[1],
    wethAddress: settings[2],
    microUSDAddress: settings[3],
    feeCollector: settings[4],
  });
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
